(() => {
  const SP = window.SASProfile;
  const STORAGE_KEY = SP ? SP.getStorageKey('sas_modul_state_v1') : 'sas_modul_state_v1';
  const subjects = window.SAS_SUBJECTS || [];
  const questionBank = window.SAS_QUESTIONS || {};
  subjects.forEach((s) => {
    if (Array.isArray(questionBank[s.id]) && questionBank[s.id].length) {
      s.questions = questionBank[s.id];
    }
  });

  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
  })();

  const urlParams = new URLSearchParams(location.search);
  const initialMapel = urlParams.get('mapel');
  const initialTab = urlParams.get('tab');
  const initialNo = Number(urlParams.get('no')) || 0;

  const state = {
    subjectId: subjects.some((s) => s.id === initialMapel)
      ? initialMapel
      : (subjects.some((s) => s.id === saved.subjectId) ? saved.subjectId : (subjects[0] ? subjects[0].id : '')),
    tab: ['quiz', 'materials', 'mapping', 'method'].includes(initialTab)
      ? initialTab
      : (saved.tab || 'quiz'),
    viewMode: saved.viewMode || 'single',
    currentNo: initialNo || saved.currentNo || 1,
    answers: saved.answers || {},
    checked: saved.checked || {},
    marked: saved.marked || {}
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        subjectId: state.subjectId,
        tab: state.tab,
        viewMode: state.viewMode,
        currentNo: state.currentNo,
        answers: state.answers,
        checked: state.checked,
        marked: state.marked
      }));
    } catch { /* ignore */ }
  }

  function syncUrl() {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    const noPart = state.tab === 'quiz' && state.viewMode === 'single' ? `&no=${state.currentNo}` : '';
    const target = `/modul?mapel=${encodeURIComponent(state.subjectId)}&tab=${encodeURIComponent(state.tab)}${noPart}`;
    if (location.pathname + location.search !== target) {
      history.replaceState(null, '', target);
    }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function activeSubject() {
    return subjects.find((s) => s.id === state.subjectId) || subjects[0];
  }

  function qKey(subId, no) {
    return `${subId}:${no}`;
  }

  function isCorrect(subId, q) {
    const ans = state.answers[qKey(subId, q.no)];
    if (q.type === 'pg') return ans === q.answer;
    if (q.type === 'pgk') {
      if (!Array.isArray(ans) || ans.length !== q.answers.length) return false;
      return q.answers.every((k) => ans.includes(k));
    }
    return false;
  }

  function renderSubjectSwitch() {
    const wrap = document.getElementById('subjectSwitch');
    wrap.innerHTML = subjects.map((s) => (
      `<button type="button" class="switch-btn${s.id === state.subjectId ? ' active' : ''}" data-sub="${s.id}" role="tab" aria-selected="${s.id === state.subjectId}">${esc(s.title)}</button>`
    )).join('');
  }

  function renderHero() {
    const sub = activeSubject();
    if (!sub) return;
    document.getElementById('heroTitle').textContent = `${sub.title} · Kelas XI`;
    document.getElementById('heroSubjectCount').textContent = `${sub.questions.length} soal mapel aktif`;
    document.getElementById('heroFormat').textContent = sub.officialFormat;
  }

  function updateStats() {
    const sub = activeSubject();
    if (!sub) return;
    const qs = sub.questions;
    let answered = 0;
    let checked = 0;
    let objChecked = 0;
    let objCorrect = 0;

    qs.forEach((q) => {
      const k = qKey(sub.id, q.no);
      const a = state.answers[k];
      const hasAns = q.type === 'essay' ? (typeof a === 'string' && a.trim().length > 0) : (q.type === 'pgk' ? (Array.isArray(a) && a.length > 0) : a !== undefined);
      if (hasAns) answered++;
      if (state.checked[k]) {
        checked++;
        if (q.type !== 'essay') {
          objChecked++;
          if (isCorrect(sub.id, q)) objCorrect++;
        }
      }
    });

    document.getElementById('statTotal').textContent = String(qs.length);
    document.getElementById('statAnswered').textContent = String(answered);
    document.getElementById('statChecked').textContent = String(checked);
    const pct = objChecked ? Math.round((objCorrect / objChecked) * 100) : null;
    document.getElementById('statAccuracy').textContent = pct === null ? '—' : `${pct}%`;
    document.getElementById('accuracyBar').style.width = `${pct || 0}%`;
  }

  function findRelatedFormula(sub, q) {
    const text = `${q.stem || ''} ${q.explanation || ''} ${q.rubric || ''}`.toLowerCase();
    let best = null;
    let bestScore = 0;
    (sub.topics || []).forEach((t) => {
      (t.subtopics || []).forEach((st) => {
        if (!Array.isArray(st.formulas) || !st.formulas.length) return;
        const words = st.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3);
        const formulaWords = st.formulas.join(' ').toLowerCase().match(/\b(pdb|pnb|nnp|nni|pi|di|tpak|tpt|gini|pertumbuhan|pengeluaran|pendapatan|jazm|maf'ul|taukid|krama|macapat)\b/g) || [];
        let score = 0;
        words.forEach((w) => { if (text.includes(w)) score += 1; });
        formulaWords.forEach((w) => { if (text.includes(w)) score += 2; });
        if (score > bestScore) {
          bestScore = score;
          best = st;
        }
      });
    });
    return bestScore > 0 ? best : null;
  }

  function renderQuestionCard(sub, q, idx) {
    const no = q.no || idx + 1;
    const k = qKey(sub.id, no);
    const ans = state.answers[k];
    const isChecked = Boolean(state.checked[k]);
    const isMarked = Boolean(state.marked[k]);
    const typeLabel = q.type === 'pg' ? 'Pilihan Ganda Tunggal' : q.type === 'pgk' ? 'Pilihan Ganda Kompleks' : 'Uraian';

    let controls = '';
    if (q.type === 'essay') {
      controls = `<textarea class="essay-answer" data-action="essay" data-no="${no}" placeholder="Tulis jawaban uraianmu di sini...">${esc(typeof ans === 'string' ? ans : '')}</textarea>`;
    } else {
      const picked = q.type === 'pgk' ? (Array.isArray(ans) ? ans : []) : (ans !== undefined ? [ans] : []);
      controls = `<div class="options">${q.options.map((opt, i) => `
        <label class="option">
          <input data-action="answer" data-no="${no}" data-index="${i}" type="${q.type === 'pgk' ? 'checkbox' : 'radio'}" name="q_${sub.id}_${no}" value="${i}" ${picked.includes(i) ? 'checked' : ''}>
          <span><b>${String.fromCharCode(65 + i)}.</b> ${esc(opt)}</span>
        </label>
      `).join('')}</div>`;
    }

    let explainHtml = '';
    if (isChecked) {
      const related = findRelatedFormula(sub, q);
      const formulaHtml = related
        ? `<div class="review-formula-box"><strong>Rumus &amp; Hafalan (${esc(related.name)}):</strong>${related.formulas.map((f) => `<div class="formula-box">${esc(f)}</div>`).join('')}</div>`
        : '';
      if (q.type === 'essay') {
        explainHtml = `
          <div class="explain">
            <div class="feedback neutral">Rubrik &amp; pembahasan uraian — bandingkan dengan jawabanmu.</div>
            <h4>Poin Kunci &amp; Pembahasan</h4>
            <p>${esc(q.rubric)}</p>
            ${formulaHtml}
          </div>
        `;
      } else {
        const good = isCorrect(sub.id, q);
        const keyLetters = (q.type === 'pgk' ? q.answers : [q.answer]).slice().sort().map((i) => String.fromCharCode(65 + i)).join(', ');
        explainHtml = `
          <div class="explain">
            <div class="feedback ${good ? 'good' : 'bad'}">${good ? 'Benar!' : 'Belum tepat.'} ${q.type === 'pgk' ? '(Semua pilihan kunci harus dipilih tanpa tambahan.)' : ''}</div>
            <div class="answerkey">Kunci jawaban: ${keyLetters}</div>
            <h4>Pembahasan Lengkap</h4>
            <p>${esc(q.explanation)}</p>
            ${formulaHtml}
          </div>
        `;
      }
    }

    return `
      <article class="question" id="q-${sub.id}-${no}">
        <div class="qtop">
          <div class="qmeta">
            ${q.level ? `<span class="chip">${esc(q.level)}</span>` : ''}
            <span class="chip kind">${typeLabel}</span>
            ${isMarked ? '<span class="chip marked">Ditandai untuk diulang</span>' : ''}
          </div>
          <span class="qnum">No. ${no}</span>
        </div>
        <p class="prompt">${esc(q.stem)}</p>
        ${controls}
        <div class="qactions">
          <button type="button" class="primary-btn" data-action="check" data-no="${no}">${q.type === 'essay' ? 'Lihat Pembahasan' : 'Periksa Jawaban'}</button>
          <button type="button" class="soft-btn" data-action="mark" data-no="${no}">${isMarked ? 'Batalkan Tanda' : 'Tandai untuk Diulang'}</button>
          <button type="button" class="action-btn" data-action="clear" data-no="${no}">Hapus Jawaban</button>
        </div>
        ${explainHtml}
      </article>
    `;
  }

  function renderQuiz() {
    const sub = activeSubject();
    if (!sub) return;
    const search = document.getElementById('searchInput').value.trim().toLowerCase();
    const level = document.getElementById('levelFilter').value;
    const type = document.getElementById('typeFilter').value;
    const mark = document.getElementById('markFilter').value;

    const filtered = sub.questions.filter((q, i) => {
      const no = q.no || i + 1;
      const k = qKey(sub.id, no);
      if (level && q.level !== level) return false;
      if (type && q.type !== type) return false;
      if (mark === 'marked' && !state.marked[k]) return false;
      if (mark === 'unchecked' && state.checked[k]) return false;
      if (search) {
        const hay = [q.stem, q.explanation, q.rubric, ...(q.options || [])].join(' ').toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    document.querySelectorAll('.mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === state.viewMode);
    });

    document.getElementById('quizTitle').textContent = `Latihan ${sub.title}`;
    document.getElementById('visibleCount').textContent = `${filtered.length} dari ${sub.questions.length} soal`;

    const singleNavWrap = document.getElementById('singleNavWrap');
    const singleFooterNav = document.getElementById('singleFooterNav');

    if (!filtered.length) {
      singleNavWrap.classList.add('hidden');
      singleFooterNav.classList.add('hidden');
      document.getElementById('questionList').innerHTML = '<div class="empty">Tidak ada soal yang cocok dengan filter ini.</div>';
      updateStats();
      return;
    }

    if (state.viewMode === 'single') {
      let curIdx = filtered.findIndex((q, i) => (q.no || i + 1) === state.currentNo);
      if (curIdx < 0) curIdx = 0;
      const curQ = filtered[curIdx];
      state.currentNo = curQ.no || curIdx + 1;

      singleNavWrap.classList.remove('hidden');
      singleFooterNav.classList.remove('hidden');

      document.getElementById('singleNavPills').innerHTML = filtered.map((q, i) => {
        const no = q.no || i + 1;
        const k = qKey(sub.id, no);
        const cls = ['snav-btn'];
        if (no === state.currentNo) cls.push('is-current');
        if (state.checked[k]) {
          if (q.type === 'essay') cls.push('is-essay-done');
          else cls.push(isCorrect(sub.id, q) ? 'is-good' : 'is-bad');
        } else {
          const a = state.answers[k];
          const hasAns = q.type === 'essay' ? (typeof a === 'string' && a.trim().length > 0) : (q.type === 'pgk' ? (Array.isArray(a) && a.length > 0) : a !== undefined);
          if (hasAns) cls.push('is-answered');
        }
        return `<button type="button" class="${cls.join(' ')}" data-jump="${no}">${no}</button>`;
      }).join('');

      document.getElementById('questionList').innerHTML = renderQuestionCard(sub, curQ, curIdx);
      document.getElementById('singlePosLabel').textContent = `Soal ${curIdx + 1} dari ${filtered.length} (No. ${state.currentNo})`;
      document.getElementById('btnSinglePrev').disabled = curIdx === 0;
      document.getElementById('btnSingleNext').disabled = curIdx === filtered.length - 1;
      syncUrl();
    } else {
      singleNavWrap.classList.add('hidden');
      singleFooterNav.classList.add('hidden');
      document.getElementById('questionList').innerHTML = filtered.map((q, i) => renderQuestionCard(sub, q, i)).join('');
    }
    updateStats();
  }

  function renderMaterials() {
    const sub = activeSubject();
    if (!sub) return;
    document.getElementById('materialsTitle').textContent = `Peta Materi ${sub.title}`;
    document.getElementById('materialsList').innerHTML = (sub.topics || []).map((t) => `
      <article class="guide-card">
        <h3>${esc(t.title)}</h3>
        ${t.subtopics.map((st) => `
          <div class="guide-item">
            <strong>${esc(st.name)}</strong>
            <p>${esc(st.summary)}</p>
            ${Array.isArray(st.points) && st.points.length ? `<ul class="guide-sublist">${st.points.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}
            ${Array.isArray(st.formulas) && st.formulas.length ? st.formulas.map((f) => `<div class="formula-box">${esc(f)}</div>`).join('') : ''}
            ${st.example ? `<p style="margin-top:6px"><b>Contoh:</b> ${esc(st.example)}</p>` : ''}
            <div class="tip-box"><b>Tips Ujian:</b> ${esc(st.tip)}</div>
          </div>
        `).join('')}
      </article>
    `).join('');
  }

  function renderMapping() {
    const sub = activeSubject();
    if (!sub) return;
    document.getElementById('mappingTitle').textContent = `Pemetaan Soal ${sub.title}`;
    document.getElementById('mappingBody').innerHTML = sub.questions.map((q, i) => {
      const no = q.no || i + 1;
      const typeLabel = q.type === 'pg' ? 'Pilihan Ganda Tunggal' : q.type === 'pgk' ? 'Pilihan Ganda Kompleks' : 'Uraian';
      const snippet = q.stem.replace(/\s+/g, ' ').slice(0, 140) + (q.stem.length > 140 ? '...' : '');
      return `<tr data-jump-no="${no}" title="Klik untuk buka soal No. ${no}"><td>${no}</td><td>${esc(q.level || '—')}</td><td>${typeLabel}</td><td>${esc(snippet)}</td></tr>`;
    }).join('');
  }

  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll('#mainTabs .tab-btn').forEach((btn) => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    ['quiz', 'materials', 'mapping', 'method'].forEach((t) => {
      document.getElementById(`view-${t}`).classList.toggle('hidden', t !== tab);
    });
    if (tab === 'quiz') renderQuiz();
    if (tab === 'materials') renderMaterials();
    if (tab === 'mapping') renderMapping();
    persist();
    syncUrl();
  }

  document.getElementById('subjectSwitch').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sub]');
    if (!btn) return;
    state.subjectId = btn.dataset.sub;
    if (SP) {
    const activeProfile = SP.getActiveProfile();
    const profBtn = document.getElementById('btnModulProfile');
    if (profBtn) {
      profBtn.textContent = activeProfile ? `Profil: ${SP.getFirstName(activeProfile.name)}` : 'Buat Profil';
      profBtn.addEventListener('click', () => SP.openProfileModal(false));
    }
    if (activeProfile) {
      const subEl = document.getElementById('modulBrandSub');
      const footEl = document.getElementById('modulFooter');
      if (subEl) subEl.textContent = `SMA Progresif Bumi Shalawat · ${activeProfile.className}`;
      if (footEl) footEl.textContent = `Modul Belajar Mandiri SAS Ganjil · ${activeProfile.name} (${activeProfile.className})`;
    } else {
      SP.openProfileModal(true);
    }
  }

  renderSubjectSwitch();
    renderHero();
    switchTab(state.tab);
  });

  document.getElementById('mainTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (btn) switchTab(btn.dataset.tab);
  });

  ['searchInput', 'levelFilter', 'typeFilter', 'markFilter'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderQuiz);
    document.getElementById(id).addEventListener('change', renderQuiz);
  });

  document.getElementById('questionList').addEventListener('change', (e) => {
    const input = e.target.closest('[data-action="answer"]');
    if (!input) return;
    const sub = activeSubject();
    const no = Number(input.dataset.no);
    const idx = Number(input.dataset.index);
    const k = qKey(sub.id, no);
    if (input.type === 'checkbox') {
      const cur = Array.isArray(state.answers[k]) ? state.answers[k].slice() : [];
      const pos = cur.indexOf(idx);
      if (input.checked && pos < 0) cur.push(idx);
      if (!input.checked && pos >= 0) cur.splice(pos, 1);
      if (cur.length) state.answers[k] = cur;
      else delete state.answers[k];
    } else {
      state.answers[k] = idx;
    }
    persist();
    updateStats();
  });

  document.getElementById('questionList').addEventListener('input', (e) => {
    const ta = e.target.closest('[data-action="essay"]');
    if (!ta) return;
    const sub = activeSubject();
    const k = qKey(sub.id, Number(ta.dataset.no));
    state.answers[k] = ta.value;
    persist();
    updateStats();
  });

  document.getElementById('questionList').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const sub = activeSubject();
    const no = Number(btn.dataset.no);
    const k = qKey(sub.id, no);
    const action = btn.dataset.action;

    if (action === 'check') {
      state.checked[k] = true;
    } else if (action === 'mark') {
      if (state.marked[k]) delete state.marked[k];
      else state.marked[k] = true;
    } else if (action === 'clear') {
      delete state.answers[k];
      delete state.checked[k];
    }
    persist();
    renderQuiz();
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.mode;
      persist();
      syncUrl();
      renderQuiz();
    });
  });

  document.getElementById('singleNavPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump]');
    if (!btn) return;
    state.currentNo = Number(btn.dataset.jump);
    persist();
    renderQuiz();
  });

  document.getElementById('btnSinglePrev').addEventListener('click', () => {
    const buttons = Array.from(document.querySelectorAll('#singleNavPills [data-jump]'));
    const idx = buttons.findIndex((b) => Number(b.dataset.jump) === state.currentNo);
    if (idx > 0) {
      state.currentNo = Number(buttons[idx - 1].dataset.jump);
      persist();
      renderQuiz();
    }
  });

  document.getElementById('btnSingleNext').addEventListener('click', () => {
    const buttons = Array.from(document.querySelectorAll('#singleNavPills [data-jump]'));
    const idx = buttons.findIndex((b) => Number(b.dataset.jump) === state.currentNo);
    if (idx >= 0 && idx < buttons.length - 1) {
      state.currentNo = Number(buttons[idx + 1].dataset.jump);
      persist();
      renderQuiz();
    }
  });

  document.getElementById('mappingBody').addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-jump-no]');
    if (!row) return;
    state.currentNo = Number(row.dataset.jumpNo);
    state.viewMode = 'single';
    switchTab('quiz');
  });

  document.getElementById('printBtn').addEventListener('click', () => window.print());
  document.getElementById('resetBtn').addEventListener('click', () => {
    state.answers = {};
    state.checked = {};
    state.marked = {};
    persist();
    renderQuiz();
  });

  if (SP) {
    const activeProfile = SP.getActiveProfile();
    const profBtn = document.getElementById('btnModulProfile');
    if (profBtn) {
      profBtn.textContent = activeProfile ? `Profil: ${SP.getFirstName(activeProfile.name)}` : 'Buat Profil';
      profBtn.addEventListener('click', () => SP.openProfileModal(false));
    }
    if (activeProfile) {
      const subEl = document.getElementById('modulBrandSub');
      const footEl = document.getElementById('modulFooter');
      if (subEl) subEl.textContent = `SMA Progresif Bumi Shalawat · ${activeProfile.className}`;
      if (footEl) footEl.textContent = `Modul Belajar Mandiri SAS Ganjil · ${activeProfile.name} (${activeProfile.className})`;
    } else {
      SP.openProfileModal(true);
    }
  }

  renderSubjectSwitch();
  renderHero();
  switchTab(state.tab);
})();
