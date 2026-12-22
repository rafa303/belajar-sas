(() => {
  const SP = window.SASProfile;
  const k = (base) => (SP ? SP.getStorageKey(base) : base);
  const STORAGE_KEY = k('sas_cbt_history_v3');
  const ATTEMPTS_KEY = k('sas_cbt_attempts_v3');
  const SESSION_KEY = k('sas_cbt_session_v1');
  const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
  try {
    localStorage.removeItem('sas_cbt_history_v1');
    localStorage.removeItem('sas_cbt_attempts_v1');
    localStorage.removeItem('sas_cbt_topics_v1');
    localStorage.removeItem('sas_cbt_history_v2');
    localStorage.removeItem('sas_cbt_attempts_v2');
  } catch {
    // Ignore storage errors
  }
  function ensureSubjectNumbers(sub) {
    if (!sub || !Array.isArray(sub.questions)) return;
    sub.questions.forEach((q, idx) => {
      if (q && typeof q === 'object' && !(Number(q.no) > 0)) q.no = idx + 1;
    });
  }

  function isEssayType(q) {
    return Boolean(q && (q.type === 'essay' || q.type === 'uraian'));
  }

  const subjects = window.SAS_SUBJECTS || [];
  const questionBank = window.SAS_QUESTIONS || {};
  subjects.forEach((s) => {
    if (Array.isArray(questionBank[s.id]) && questionBank[s.id].length) s.questions = questionBank[s.id];
    ensureSubjectNumbers(s);
  });

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function isCorrectAnswer(q, idx) {
    const a = state.answers[idx];
    if (q.type === 'pg') return a === q.answer;
    if (q.type === 'pgk') {
      if (!Array.isArray(a) || a.length !== q.answers.length) return false;
      return q.answers.every((k) => a.includes(k));
    }
    return false;
  }

  const state = {
    view: 'dashboard',
    activeTab: 'ujian',
    filterDay: 'all',
    selectedTopicSubjectId: subjects[0] ? subjects[0].id : '',
    collapsedTopics: {},
    expandedSubtopics: {},
    activeSubject: null,
    currentIndex: 0,
    answers: {},
    essays: {},
    flagged: {},
    secondsLeft: 0,
    timerId: null,
    history: loadJson(STORAGE_KEY, {}),
    attempts: loadJson(ATTEMPTS_KEY, [])
  };

  const els = {
    body: document.body,
    liveClock: document.getElementById('liveClock'),
    btnHome: document.getElementById('btnHome'),
    viewDashboard: document.getElementById('viewDashboard'),
    viewExam: document.getElementById('viewExam'),
    viewResult: document.getElementById('viewResult'),
    statProgress: document.getElementById('statProgress'),
    panelUjian: document.getElementById('panelUjian'),
    panelAnalisis: document.getElementById('panelAnalisis'),
    panelModul: document.getElementById('panelModul'),
    subjectGroups: document.getElementById('subjectGroups'),
    analysisKpis: document.getElementById('analysisKpis'),
    analysisChart: document.getElementById('analysisChart'),
    analysisSubjectList: document.getElementById('analysisSubjectList'),
    btnClearAnalysis: document.getElementById('btnClearAnalysis'),
    examSubjectTitle: document.getElementById('examSubjectTitle'),
    examSessionMeta: document.getElementById('examSessionMeta'),
    examPercentText: document.getElementById('examPercentText'),
    examCountText: document.getElementById('examCountText'),
    examProgressBar: document.getElementById('examProgressBar'),
    examProgressFill: document.getElementById('examProgressFill'),
    btnMarkReview: document.getElementById('btnMarkReview'),
    examTimerValue: document.getElementById('examTimerValue'),
    questionSliderTrack: document.getElementById('questionSliderTrack'),
    questionLabel: document.getElementById('questionLabel'),
    questionTypeTag: document.getElementById('questionTypeTag'),
    questionStem: document.getElementById('questionStem'),
    optionsList: document.getElementById('optionsList'),
    essayBox: document.getElementById('essayBox'),
    essayInput: document.getElementById('essayInput'),
    essayWordCount: document.getElementById('essayWordCount'),
    btnExitExam: document.getElementById('btnExitExam'),
    btnPrev: document.getElementById('btnPrev'),
    btnNext: document.getElementById('btnNext'),
    btnFinish: document.getElementById('btnFinish'),
    finishModal: document.getElementById('finishModal'),
    finishModalSummary: document.getElementById('finishModalSummary'),
    btnCancelFinish: document.getElementById('btnCancelFinish'),
    btnConfirmFinish: document.getElementById('btnConfirmFinish'),
    deleteSubjectModal: document.getElementById('deleteSubjectModal'),
    deleteSubjectTitle: document.getElementById('deleteSubjectTitle'),
    deleteSubjectDesc: document.getElementById('deleteSubjectDesc'),
    btnCancelDeleteSubject: document.getElementById('btnCancelDeleteSubject'),
    btnConfirmDeleteSubject: document.getElementById('btnConfirmDeleteSubject'),
    resultMeta: document.getElementById('resultMeta'),
    resultTitle: document.getElementById('resultTitle'),
    resultScore: document.getElementById('resultScore'),
    resultStats: document.getElementById('resultStats'),
    reviewFilterBar: document.getElementById('reviewFilterBar'),
    reviewList: document.getElementById('reviewList'),
    btnRetryExam: document.getElementById('btnRetryExam'),
    btnBackToSchedule: document.getElementById('btnBackToSchedule'),
    btnToggleTools: document.getElementById('btnToggleTools'),
    toolsPopup: document.getElementById('toolsPopup'),
    toolsPopupHead: document.getElementById('toolsPopupHead'),
    btnCloseTools: document.getElementById('btnCloseTools'),
    toolPanelNotes: document.getElementById('toolPanelNotes'),
    toolPanelCalc: document.getElementById('toolPanelCalc'),
    notesTextarea: document.getElementById('notesTextarea'),
    btnClearNotes: document.getElementById('btnClearNotes'),
    calcExpr: document.getElementById('calcExpr'),
    calcDisplay: document.getElementById('calcDisplay'),
    calcGrid: document.getElementById('calcGrid')
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function saveHistory() {
    saveJson(STORAGE_KEY, state.history);
  }

  function persistSession(extra = {}) {
    const prev = loadJson(SESSION_KEY, {});
    const payload = {
      ...prev,
      view: state.view,
      activeTab: state.activeTab,
      filterDay: state.filterDay,
      selectedTopicSubjectId: state.selectedTopicSubjectId,
      subjectId: state.activeSubject ? state.activeSubject.id : null,
      currentIndex: state.currentIndex,
      answers: state.answers,
      essays: state.essays,
      flagged: state.flagged,
      secondsLeft: state.secondsLeft,
      ...extra
    };
    saveJson(SESSION_KEY, payload);
  }

  function buildRouteUrl() {
    if (state.view === 'exam' && state.activeSubject) {
      return `/ujiansas?mapel=${encodeURIComponent(state.activeSubject.id)}`;
    }
    if (state.view === 'result' && state.activeSubject) {
      return `/hasil?mapel=${encodeURIComponent(state.activeSubject.id)}`;
    }
    if (state.activeTab === 'analisis') return '/analisis';
    if (state.activeTab === 'modul') {
      const mNo = modState.tab === 'quiz' && modState.viewMode === 'single' ? `&no=${modState.currentNo}` : '';
      return `/modul?mapel=${encodeURIComponent(modState.subjectId)}&tab=${encodeURIComponent(modState.tab)}${mNo}`;
    }
    return state.filterDay && state.filterDay !== 'all'
      ? `/ujian?hari=${encodeURIComponent(state.filterDay)}`
      : '/ujian';
  }

  function syncUrl(replace = false) {
    if (!isHttp) return;
    const target = buildRouteUrl();
    const current = location.pathname + location.search;
    if (current === target) return;
    try {
      if (replace) history.replaceState(null, '', target);
      else history.pushState(null, '', target);
    } catch {
      // Ignore history errors
    }
  }

  function findSubjectFromSearch(searchStr) {
    const params = new URLSearchParams(searchStr);
    const byKey = params.get('mapel') || params.get('ujian') || params.get('subject');
    if (byKey) {
      const found = subjects.find((s) => s.id === byKey);
      if (found) return found;
    }
    for (const [k] of params.entries()) {
      const found = subjects.find((s) => s.id === k);
      if (found) return found;
    }
    return null;
  }

  function startClock() {
    const update = () => {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      els.liveClock.textContent = `${pad(now.getHours())}.${pad(now.getMinutes())}.${pad(now.getSeconds())}`;
    };
    update();
    setInterval(update, 1000);
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenisInstance = null;

  function initLenis() {
    if (prefersReducedMotion || !window.Lenis) return;
    lenisInstance = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      autoRaf: true
    });
  }

  function animateDashboardEntrance() {
    if (prefersReducedMotion || !window.gsap) return;
    window.gsap.from('.hero-strip', {
      y: 16,
      opacity: 0,
      duration: 0.45,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
    window.gsap.from('.filter-pill', {
      y: 10,
      opacity: 0,
      duration: 0.3,
      stagger: 0.04,
      delay: 0.05,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });
    window.gsap.from('.day-group', {
      y: 18,
      opacity: 0,
      duration: 0.4,
      stagger: 0.06,
      delay: 0.1,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });
  }

  function animateExamCardEntrance() {
    if (prefersReducedMotion || !window.gsap) return;
    window.gsap.fromTo(
      '.exam-card',
      { y: 18, opacity: 0, scale: 0.99 },
      { y: 0, opacity: 1, scale: 1, duration: 0.38, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }

  function animateQuestionTransition() {
    if (prefersReducedMotion || !window.MotionLib) return;
    const { animate, stagger } = window.MotionLib;
    animate(
      '.question-stem',
      { opacity: [0, 1], y: [8, 0] },
      { duration: 0.24, easing: 'ease-out' }
    );
    const items = document.querySelectorAll('.option-btn');
    if (items.length) {
      animate(
        items,
        { opacity: [0, 1], x: [-8, 0] },
        { duration: 0.22, delay: stagger(0.035), easing: 'ease-out' }
      );
    }
  }

  function animateResultEntrance() {
    if (prefersReducedMotion || !window.gsap) return;
    window.gsap.from('.result-card', {
      y: 16,
      opacity: 0,
      duration: 0.42,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });
    window.gsap.from('.review-item', {
      y: 14,
      opacity: 0,
      duration: 0.35,
      stagger: 0.05,
      delay: 0.1,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });
  }

  function setView(viewName) {
    state.view = viewName;
    els.body.dataset.view = viewName;
    els.viewDashboard.hidden = viewName !== 'dashboard';
    els.viewExam.hidden = viewName !== 'exam';
    els.viewResult.hidden = viewName !== 'result';
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
      if (viewName === 'exam') lenisInstance.stop();
      else lenisInstance.start();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function shortDayPillLabel(dayLabel, dateStr) {
    const parts = String(dayLabel || '').split(',');
    if (parts.length >= 2) {
      const dayShort = parts[0].trim().slice(0, 3);
      const rest = parts[1].trim().split(/\s+/);
      if (rest.length >= 2) return `${dayShort}, ${rest[0]} ${rest[1].slice(0, 3)}`;
    }
    return dayLabel || dateStr || 'Jadwal';
  }

  function renderFilterPills() {
    const container = document.getElementById('filterPills');
    if (!container) return;
    const seenDates = new Map();
    for (const s of subjects) {
      if (s.date && !seenDates.has(s.date)) {
        seenDates.set(s.date, shortDayPillLabel(s.dayLabel, s.date));
      }
    }
    if (state.filterDay !== 'all' && !seenDates.has(state.filterDay)) {
      state.filterDay = 'all';
    }
    const pills = [
      { day: 'all', label: `Semua (${subjects.length})` },
      ...Array.from(seenDates.entries()).map(([day, label]) => ({ day, label }))
    ];
    container.innerHTML = pills.map((p) => {
      const active = state.filterDay === p.day;
      return `<button type="button" class="filter-pill${active ? ' is-active' : ''}" data-day="${esc(p.day)}" role="tab" aria-selected="${active}">${esc(p.label)}</button>`;
    }).join('');
  }

  function renderDashboard() {
    renderFilterPills();
    const completedActive = subjects.filter((s) => state.history[s.id]).length;
    els.statProgress.textContent = `${completedActive} / ${subjects.length}`;
    if (state.activeTab === 'analisis') renderAnalysis();

    const filtered = state.filterDay === 'all'
      ? subjects
      : subjects.filter((s) => s.date === state.filterDay);

    if (!filtered.length) {
      els.subjectGroups.innerHTML = `
        <div class="empty-schedule-card">
          <span class="empty-badge">Panduan Pertama Kali Masuk</span>
          <h3>Selamat Datang! Yuk Siapkan Jadwal &amp; Soalmu</h3>
          <p>Belum ada jadwal ujian yang tersimpan. Ikuti 4 langkah singkat ini untuk mengisi jadwal, peta materi, dan bank soal otomatis dari PDF kisi-kisimu:</p>
          <ol class="empty-tutorial-steps">
            <li><strong>Buka ChatGPT atau Gemini</strong> lalu pilih model <b>Thinking / High Reasoning</b> (misal <em>Gemini 2.5 Pro / Thinking</em> atau <em>ChatGPT o3 / GPT-5 Thinking</em>).</li>
            <li>Klik tombol <strong>+ Ujian Baru</strong> di bawah, pilih <b>Tujuan Prompt</b> (1, 2, atau 3), lalu klik <b>Salin Prompt AI</b>.</li>
            <li>Upload <b>PDF Kisi-Kisi</b> (dan buku/materi tambahan jika ada) ke chat AI, tempel prompt tersebut, lalu kirim.</li>
            <li>Salin blok <b>JSON</b> hasil jawaban AI, tempel ke kotak JSON di menu <strong>+ Ujian Baru</strong>, lalu klik <b>Tambah</b>!</li>
          </ol>
          <button type="button" class="btn-start empty-cta-btn" data-open-builder>+ Ujian Baru Sekarang</button>
        </div>
      `;
      return;
    }

    const grouped = new Map();
    for (const sub of filtered) {
      if (!grouped.has(sub.dayLabel)) grouped.set(sub.dayLabel, []);
      grouped.get(sub.dayLabel).push(sub);
    }

    els.subjectGroups.innerHTML = '';
    for (const [dayLabel, list] of grouped.entries()) {
      const section = document.createElement('section');
      section.className = 'day-group';

      const head = document.createElement('div');
      head.className = 'day-group-head';
      head.innerHTML = `<h2>${esc(dayLabel)}</h2><span>${list.length} mapel</span>`;
      section.appendChild(head);

      const listEl = document.createElement('div');
      listEl.className = 'subject-list';

      for (const sub of list) {
        const record = state.history[sub.id];
        const row = document.createElement('article');
        row.className = 'subject-row';

        const scoreHtml = record
          ? `<span class="score-pill">${record.pgCount > 0 ? `Skor PG: ${record.score}` : 'Uraian Selesai'}</span>`
          : '';

        const sessionLabel = sub.session.split('·')[0].trim();
        const isSesi2 = sessionLabel.toLowerCase().includes('2');
        row.innerHTML = `
          <div class="subject-info">
            <div class="session-time ${isSesi2 ? 'is-sesi-2' : 'is-sesi-1'}">
              <span class="session-cal-head">${esc(sessionLabel)}</span>
              <span class="session-cal-body">
                <strong>${esc(sub.timeStart)}</strong>
                <small>WIB</small>
              </span>
            </div>
            <div class="subject-title">
              <h3>${esc(sub.title)}</h3>
              <p>${esc(sub.officialFormat)}</p>
            </div>
          </div>
          <div class="subject-actions">
            ${scoreHtml}
            <button type="button" class="btn-start" data-start="${esc(sub.id)}">
              ${record ? 'Ujian Ulang' : 'Mulai Ujian'}
            </button>
            <button type="button" class="btn-delete-subject" data-delete-subject="${esc(sub.id)}" title="Hapus mapel ${esc(sub.title)}" aria-label="Hapus mapel ${esc(sub.title)}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            </button>
          </div>
        `;
        listEl.appendChild(row);
      }

      section.appendChild(listEl);
      els.subjectGroups.appendChild(section);
    }
  }

  const NOTES_KEY = k('sas_cbt_notes_v1');

  function setToolsOpen(open) {
    els.toolsPopup.hidden = !open;
    els.btnToggleTools.setAttribute('aria-expanded', String(open));
    if (open && !prefersReducedMotion && window.MotionLib) {
      window.MotionLib.animate(
        els.toolsPopup,
        { opacity: [0, 1], scale: [0.95, 1], y: [-6, 0] },
        { duration: 0.2, easing: 'ease-out' }
      );
    }
  }

  function enterExamFullscreen() {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // Ignore fullscreen errors
    }
  }

  function exitExamFullscreen() {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Ignore fullscreen errors
    }
  }

  function startExam(subjectId, opts = {}) {
    const { resumeSession = null, skipUrlPush = false, skipFullscreen = false } = opts;
    const sub = subjects.find((s) => s.id === subjectId);
    if (!sub) return;

    stopTimer();
    state.activeSubject = sub;
    state.currentIndex = resumeSession ? Math.min(sub.questions.length - 1, Math.max(0, resumeSession.currentIndex || 0)) : 0;
    state.answers = resumeSession && resumeSession.answers ? resumeSession.answers : {};
    state.essays = resumeSession && resumeSession.essays ? resumeSession.essays : {};
    state.flagged = resumeSession && resumeSession.flagged ? resumeSession.flagged : {};
    state.secondsLeft = resumeSession && typeof resumeSession.secondsLeft === 'number' && resumeSession.secondsLeft > 0
      ? resumeSession.secondsLeft
      : sub.durationMinutes * 60;

    els.examSubjectTitle.textContent = sub.title;
    els.examSessionMeta.textContent = sub.session;

    if (!skipFullscreen) enterExamFullscreen();
    setView('exam');
    if (!skipUrlPush) syncUrl(false);
    persistSession();
    renderQuestion(true);
    animateExamCardEntrance();
    startTimer();
  }

  function startTimer() {
    updateTimerDisplay();
    state.timerId = setInterval(() => {
      state.secondsLeft = Math.max(0, state.secondsLeft - 1);
      updateTimerDisplay();
      if (state.secondsLeft % 5 === 0) persistSession();
      if (state.secondsLeft === 0) {
        stopTimer();
        finishExam();
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const mins = Math.floor(state.secondsLeft / 60);
    const secs = state.secondsLeft % 60;
    const pad = (n) => String(n).padStart(2, '0');
    els.examTimerValue.textContent = `${pad(mins)}:${pad(secs)}`;
    els.examTimerValue.closest('.exam-timer').classList.toggle('is-warning', state.secondsLeft <= 300);
  }

  function isAnswered(index) {
    const q = state.activeSubject.questions[index];
    if (q.type === 'pg') return state.answers[index] !== undefined;
    if (q.type === 'pgk') return Array.isArray(state.answers[index]) && state.answers[index].length > 0;
    return (state.essays[index] || '').trim().length > 0;
  }

  function updateProgress() {
    const total = state.activeSubject.questions.length;
    let answered = 0;
    for (let i = 0; i < total; i++) {
      if (isAnswered(i)) answered++;
    }
    const pct = total ? Math.round((answered / total) * 100) : 0;
    els.examPercentText.textContent = `${pct}%`;
    els.examCountText.textContent = `${answered}/${total} dijawab`;
    els.examProgressBar.setAttribute('aria-valuenow', String(pct));
    els.examProgressFill.style.width = `${pct}%`;
  }

  function renderQuestionSlider() {
    const total = state.activeSubject.questions.length;
    els.questionSliderTrack.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slider-num';
      btn.textContent = String(i + 1);
      btn.setAttribute('aria-label', `Soal ${i + 1}`);
      if (state.flagged[i]) btn.classList.add('is-review');
      else if (isAnswered(i)) btn.classList.add('is-answered');
      if (i === state.currentIndex) {
        btn.classList.add('is-current');
        btn.setAttribute('aria-current', 'step');
      }
      btn.addEventListener('click', () => {
        if (state.currentIndex === i) return;
        state.currentIndex = i;
        renderQuestion(true);
        if (!prefersReducedMotion && window.MotionLib) {
          const activeBtn = els.questionSliderTrack.children[i];
          if (activeBtn) {
            window.MotionLib.animate(activeBtn, { scale: [0.9, 1.1, 1.06] }, { duration: 0.22 });
          }
        }
      });
      els.questionSliderTrack.appendChild(btn);
    }
    const currentBtn = els.questionSliderTrack.children[state.currentIndex];
    if (currentBtn) {
      currentBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  function renderQuestion(shouldAnimate = false) {
    const sub = state.activeSubject;
    const idx = state.currentIndex;
    const q = sub.questions[idx];
    const total = sub.questions.length;

    els.questionLabel.textContent = `Soal ${idx + 1} dari ${total}`;
    els.questionTypeTag.textContent = q.type === 'pg' ? 'Pilihan Ganda' : q.type === 'pgk' ? 'Pilihan Ganda Kompleks' : 'Uraian';
    els.questionStem.textContent = q.stem;

    const isFlagged = Boolean(state.flagged[idx]);
    els.btnMarkReview.setAttribute('aria-pressed', String(isFlagged));
    els.btnMarkReview.setAttribute('aria-label', isFlagged ? 'Hapus tanda ragu-ragu' : 'Tandai ragu-ragu');
    els.btnMarkReview.title = isFlagged ? 'Ditandai ragu-ragu' : 'Tandai ragu-ragu';

    if (q.type === 'pg' || q.type === 'pgk') {
      const isMulti = q.type === 'pgk';
      els.optionsList.hidden = false;
      els.essayBox.hidden = true;
      els.optionsList.innerHTML = '';

      const keys = ['A', 'B', 'C', 'D', 'E'];
      q.options.forEach((optText, optIdx) => {
        const selected = isMulti ? (state.answers[idx] || []).includes(optIdx) : state.answers[idx] === optIdx;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `option-btn${selected ? ' is-selected' : ''}`;
        btn.setAttribute('role', isMulti ? 'checkbox' : 'radio');
        btn.setAttribute('aria-checked', String(selected));
        btn.innerHTML = `
          <span class="option-content">
            <span class="option-key">${keys[optIdx]}.</span>
            <span class="option-text">${esc(optText)}</span>
          </span>
          <span class="option-radio${isMulti ? ' is-checkbox' : ''}" aria-hidden="true"></span>
        `;
        btn.addEventListener('click', () => {
          if (isMulti) {
            const current = Array.isArray(state.answers[idx]) ? state.answers[idx].slice() : [];
            const pos = current.indexOf(optIdx);
            if (pos >= 0) current.splice(pos, 1);
            else current.push(optIdx);
            if (current.length) state.answers[idx] = current;
            else delete state.answers[idx];
          } else {
            state.answers[idx] = optIdx;
          }
          renderQuestion(false);
          if (!prefersReducedMotion && window.MotionLib) {
            const selectedBtn = els.optionsList.children[optIdx];
            if (selectedBtn) {
              window.MotionLib.animate(
                selectedBtn,
                { scale: [0.985, 1.01, 1] },
                { duration: 0.24, easing: 'ease-out' }
              );
            }
          }
        });
        els.optionsList.appendChild(btn);
      });
    } else {
      els.optionsList.hidden = true;
      els.essayBox.hidden = false;
      const val = state.essays[idx] || '';
      els.essayInput.value = val;
      updateEssayWords(val);
    }

    const isLast = idx === total - 1;
    els.btnPrev.disabled = idx === 0;
    els.btnNext.hidden = isLast;
    els.btnFinish.hidden = !isLast;
    updateProgress();
    renderQuestionSlider();
    if (state.view === 'exam') persistSession();
    if (shouldAnimate) animateQuestionTransition();
  }

  function updateEssayWords(text) {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    els.essayWordCount.textContent = `${words} kata`;
  }

  function openFinishModal() {
    if (lenisInstance) lenisInstance.stop();
    const total = state.activeSubject.questions.length;
    let answered = 0;
    let flagged = 0;
    for (let i = 0; i < total; i++) {
      if (isAnswered(i)) answered++;
      if (state.flagged[i]) flagged++;
    }
    const empty = total - answered;
    els.finishModalSummary.innerHTML = `
      <div><dt>Dijawab</dt><dd>${answered}</dd></div>
      <div><dt>Ragu-ragu</dt><dd>${flagged}</dd></div>
      <div><dt>Kosong</dt><dd>${empty}</dd></div>
    `;
    els.finishModal.hidden = false;
    if (!prefersReducedMotion && window.MotionLib) {
      window.MotionLib.animate(
        '.modal-box',
        { opacity: [0, 1], scale: [0.94, 1], y: [12, 0] },
        { duration: 0.24, easing: 'ease-out' }
      );
    }
    els.btnConfirmFinish.focus();
  }

  function closeFinishModal() {
    els.finishModal.hidden = true;
    if (lenisInstance && state.view !== 'exam') lenisInstance.start();
  }

  function finishExam() {
    stopTimer();
    closeFinishModal();
    setToolsOpen(false);
    exitExamFullscreen();

    const sub = state.activeSubject;
    let pgCount = 0;
    let pgCorrect = 0;
    let essayCount = 0;

    sub.questions.forEach((q, idx) => {
      if (q.type === 'pg' || q.type === 'pgk') {
        pgCount++;
        if (isCorrectAnswer(q, idx)) pgCorrect++;
      } else {
        essayCount++;
      }
    });

    const prevRecord = state.history[sub.id];
    const score = pgCount > 0 ? Math.round((pgCorrect / pgCount) * 100) : 100;
    state.history[sub.id] = {
      score,
      bestScore: prevRecord ? Math.max(prevRecord.bestScore ?? prevRecord.score, score) : score,
      attemptsCount: (prevRecord ? prevRecord.attemptsCount || 1 : 0) + 1,
      pgCount,
      pgCorrect,
      essayCount,
      finishedAt: Date.now()
    };
    saveHistory();

    if (pgCount > 0) {
      state.attempts.push({
        subjectId: sub.id,
        title: sub.title,
        score,
        finishedAt: Date.now()
      });
      saveJson(ATTEMPTS_KEY, state.attempts);
    }

    renderResult(sub, score, pgCount, pgCorrect, essayCount);
    setView('result');
    syncUrl(false);
    persistSession({
      lastResult: {
        subjectId: sub.id,
        score,
        pgCount,
        pgCorrect,
        essayCount,
        answers: state.answers,
        essays: state.essays
      }
    });
    animateResultEntrance();
  }

  let activeReviewFilter = 'all';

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

  function renderReviewItems(sub) {
    const keys = ['A', 'B', 'C', 'D', 'E'];
    els.reviewList.innerHTML = '';

    sub.questions.forEach((q, idx) => {
      const isPgLike = q.type === 'pg' || q.type === 'pgk';
      const isCorrect = isPgLike ? isCorrectAnswer(q, idx) : false;

      if (activeReviewFilter === 'wrong' && (!isPgLike || isCorrect)) return;
      if (activeReviewFilter === 'correct' && (!isPgLike || !isCorrect)) return;
      if (activeReviewFilter === 'essay' && !isEssayType(q)) return;

      const item = document.createElement('article');
      item.className = 'review-item';
      const levelHtml = q.level ? `<span class="review-level-tag">${esc(q.level)}</span>` : '';
      const related = findRelatedFormula(sub, q);
      const formulaHtml = related
        ? `<div class="review-formula-box"><strong>Rumus &amp; Hafalan (${esc(related.name)}):</strong>${related.formulas.map((f) => `<div class="tree-formula-box">${esc(f)}</div>`).join('')}</div>`
        : '';

      if (isPgLike) {
        const userAns = state.answers[idx];
        const typeLabel = q.type === 'pgk' ? 'Pilihan Ganda Kompleks' : 'Pilihan Ganda';
        const userList = q.type === 'pgk' ? (Array.isArray(userAns) ? userAns.slice().sort() : []) : (userAns !== undefined ? [userAns] : []);
        const keyList = q.type === 'pgk' ? q.answers.slice().sort() : [q.answer];
        const userLabel = userList.length ? userList.map((k) => `${keys[k]}. ${esc(q.options[k])}`).join('<br>') : 'Tidak dijawab';
        const keyLabel = keyList.map((k) => `${keys[k]}. ${esc(q.options[k])}`).join('<br>');

        item.innerHTML = `
          <div class="review-item-head">
            <div><strong>Soal ${idx + 1} · ${typeLabel}</strong>${levelHtml}</div>
            <span class="status-badge ${isCorrect ? 'is-correct' : 'is-wrong'}">${isCorrect ? 'Benar' : 'Perlu Cek'}</span>
          </div>
          <p class="review-stem">${esc(q.stem)}</p>
          <p class="review-answer-line"><strong>Jawabanmu:</strong><br>${userLabel}</p>
          <p class="review-answer-line"><strong>Kunci Jawaban:</strong><br>${keyLabel}</p>
          <div class="review-explain"><strong>Pembahasan Lengkap:</strong><br>${esc(q.explanation)}${formulaHtml}</div>
        `;
      } else {
        const essayAns = (state.essays[idx] || '').trim() || 'Belum diisi';
        const essayExplain = q.explanation && q.explanation !== q.rubric ? `<br><br><strong>Pembahasan:</strong><br>${esc(q.explanation)}` : '';
        item.innerHTML = `
          <div class="review-item-head">
            <div><strong>Soal ${idx + 1} · Uraian</strong>${levelHtml}</div>
            <span class="status-badge is-essay">Cek Mandiri</span>
          </div>
          <p class="review-stem">${esc(q.stem)}</p>
          <p class="review-answer-line"><strong>Jawabanmu:</strong><br>${esc(essayAns)}</p>
          <div class="review-explain"><strong>Poin Kunci & Pembahasan Uraian:</strong><br>${esc(q.rubric || q.explanation || '')}${essayExplain}${formulaHtml}</div>
        `;
      }

      els.reviewList.appendChild(item);
    });
  }

  function renderResult(sub, score, pgCount, pgCorrect, essayCount) {
    els.resultMeta.textContent = `${sub.dayLabel} · ${sub.session}`;
    els.resultTitle.textContent = sub.title;
    els.resultScore.textContent = pgCount > 0 ? String(score) : 'Selesai';
    els.resultScore.nextElementSibling.textContent = pgCount > 0 ? 'Nilai PG' : 'Uraian';

    els.resultStats.innerHTML = `
      <div><dt>PG Benar</dt><dd>${pgCorrect} / ${pgCount}</dd></div>
      <div><dt>Soal Uraian</dt><dd>${essayCount} soal</dd></div>
      <div><dt>Total Soal</dt><dd>${sub.questions.length} soal</dd></div>
    `;

    const wrongCount = pgCount - pgCorrect;
    activeReviewFilter = 'all';
    const filters = [
      { id: 'all', label: `Semua (${sub.questions.length})` },
      ...(pgCount > 0 ? [
        { id: 'wrong', label: `Perlu Cek (${wrongCount})` },
        { id: 'correct', label: `Benar (${pgCorrect})` }
      ] : []),
      ...(essayCount > 0 ? [{ id: 'essay', label: `Uraian (${essayCount})` }] : [])
    ];

    els.reviewFilterBar.innerHTML = '';
    filters.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill${f.id === activeReviewFilter ? ' is-active' : ''}`;
      btn.textContent = f.label;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(f.id === activeReviewFilter));
      btn.addEventListener('click', () => {
        activeReviewFilter = f.id;
        els.reviewFilterBar.querySelectorAll('.filter-pill').forEach((p) => {
          const on = p === btn;
          p.classList.toggle('is-active', on);
          p.setAttribute('aria-selected', String(on));
        });
        renderReviewItems(sub);
      });
      els.reviewFilterBar.appendChild(btn);
    });

    renderReviewItems(sub);
  }

  function switchMainTab(tabName, opts = {}) {
    const { skipUrlPush = false } = opts;
    state.activeTab = tabName === 'analisis' ? 'analisis' : tabName === 'modul' ? 'modul' : 'ujian';
    document.querySelectorAll('.main-tab[data-tab]').forEach((btn) => {
      const active = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    els.panelUjian.hidden = state.activeTab !== 'ujian';
    els.panelAnalisis.hidden = state.activeTab !== 'analisis';
    els.panelModul.hidden = state.activeTab !== 'modul';

    if (state.activeTab === 'analisis') renderAnalysis();
    if (state.activeTab === 'modul') renderModulPanel();
    if (!skipUrlPush) syncUrl(false);
    persistSession();

    if (!prefersReducedMotion && window.gsap) {
      const activePanel = state.activeTab === 'ujian' ? '#panelUjian' : state.activeTab === 'analisis' ? '#panelAnalisis' : '#panelModul';
      window.gsap.fromTo(activePanel, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
  }

  function renderAnalysis() {
    const timeline = state.attempts.map((a, idx) => ({
      label: `${a.title.split(' ')[0]} #${idx + 1}`,
      score: a.score
    }));

    const avgScore = timeline.length
      ? (timeline.reduce((sum, p) => sum + p.score, 0) / timeline.length).toFixed(1).replace(/\.0$/, '')
      : '0';
    const maxScore = timeline.length
      ? Math.max(...timeline.map((p) => p.score)).toFixed(1).replace(/\.0$/, '')
      : '0';
    const completedSubjects = subjects.filter((s) => state.history[s.id]).length;

    els.analysisKpis.innerHTML = `
      <div class="kpi-card"><span>Rata-Rata Nilai</span><strong>${avgScore}</strong><small>Dari ${timeline.length} sesi tercatat</small></div>
      <div class="kpi-card"><span>Nilai Tertinggi</span><strong>${maxScore}</strong><small>Skor PG terbaikmu</small></div>
      <div class="kpi-card"><span>Mapel Dilatih</span><strong>${completedSubjects} / ${subjects.length}</strong><small>Dari total ${subjects.length} mapel</small></div>
      <div class="kpi-card"><span>Total Ujian</span><strong>${state.attempts.length}</strong><small>Percobaan selesai</small></div>
    `;

    if (!timeline.length) {
      els.analysisChart.innerHTML = '<p class="builder-empty" style="padding:24px 0;text-align:center;">Belum ada riwayat nilai ujian. Selesaikan minimal 1 ujian untuk melihat grafik perkembangan nilaimu.</p>';
      els.analysisSubjectList.innerHTML = '';
      subjects.forEach((sub) => {
        const row = document.createElement('div');
        row.className = 'analysis-row';
        row.innerHTML = `
          <div><strong>${esc(sub.title)}</strong><small>${esc(sub.dayLabel)} · Belum dikerjakan</small></div>
          <button type="button" class="btn-start" data-start-analysis="${sub.id}">Mulai Ujian</button>
        `;
        els.analysisSubjectList.appendChild(row);
      });
      return;
    }

    const w = 680;
    const h = 220;
    const padL = 40;
    const padR = 24;
    const padT = 22;
    const padB = 38;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const pts = timeline.map((item, i) => {
      const x = timeline.length === 1 ? padL + plotW / 2 : padL + (i / (timeline.length - 1)) * plotW;
      const y = padT + plotH - (Math.min(100, Math.max(0, item.score)) / 100) * plotH;
      return { ...item, x, y };
    });

    const polyline = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = pts.length > 1
      ? `M ${pts[0].x.toFixed(1)},${padT + plotH} ` + pts.map((p) => `L ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ` L ${pts[pts.length - 1].x.toFixed(1)},${padT + plotH} Z`
      : '';

    const gridLines = [0, 50, 75, 100].map((val) => {
      const y = padT + plotH - (val / 100) * plotH;
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#dce8f5" stroke-dasharray="4 4"/>
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#4b617d">${val}</text>
      `;
    }).join('');

    const dots = pts.map((p) => `
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" fill="#2c68a5" stroke="#ffffff" stroke-width="2.5"/>
      <text x="${p.x.toFixed(1)}" y="${(p.y - 11).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0e1b31">${p.score}</text>
      <text x="${p.x.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#4b617d">${p.label}</text>
    `).join('');

    els.analysisChart.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik perkembangan nilai ujian">
        ${gridLines}
        ${areaPath ? `<path d="${areaPath}" fill="rgba(87, 152, 215, 0.16)"/>` : ''}
        ${pts.length > 1 ? `<polyline fill="none" stroke="#2c68a5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polyline}"/>` : ''}
        ${dots}
      </svg>
    `;

    els.analysisSubjectList.innerHTML = '';
    subjects.forEach((sub) => {
      const rec = state.history[sub.id];
      const latestScore = rec ? (rec.pgCount > 0 ? rec.score : 100) : 0;
      const bestScore = rec ? (rec.bestScore ?? latestScore) : 0;
      const count = rec ? (rec.attemptsCount || 1) : 0;

      const row = document.createElement('div');
      row.className = 'analysis-row';
      row.innerHTML = `
        <div class="analysis-row-title">
          <strong>${sub.title}</strong>
          <small>${rec ? `${count}x ujian · Skor terbaik ${rec.pgCount > 0 ? bestScore : 'Uraian Selesai'}` : 'Belum pernah diujikan'}</small>
        </div>
        <div class="analysis-bar-wrap">
          <div class="analysis-bar-meta">
            <span>${rec ? (rec.pgCount > 0 ? `Skor terakhir: ${latestScore}` : 'Uraian selesai') : 'Belum ada data'}</span>
            <span>${rec ? `${latestScore}%` : '0%'}</span>
          </div>
          <div class="analysis-bar-track">
            <div class="analysis-bar-fill" style="width: ${rec ? latestScore : 0}%"></div>
          </div>
        </div>
        <button type="button" class="btn-start btn-sm" data-start-analysis="${sub.id}">${rec ? 'Ujian Lagi' : 'Mulai Ujian'}</button>
      `;
      els.analysisSubjectList.appendChild(row);
    });
  }

  // ===== MODUL BELAJAR PANEL =====
  const MOD_KEY = k('sas_modul_state_v1');
  const modSaved = loadJson(MOD_KEY, {});
  const modState = {
    subjectId: subjects.some((s) => s.id === modSaved.subjectId) ? modSaved.subjectId : (subjects[0] ? subjects[0].id : ''),
    tab: ['quiz', 'materials', 'mapping', 'method'].includes(modSaved.tab) ? modSaved.tab : 'quiz',
    viewMode: modSaved.viewMode || 'single',
    currentNo: modSaved.currentNo || 1,
    answers: modSaved.answers || {},
    checked: modSaved.checked || {},
    marked: modSaved.marked || {}
  };

  function persistMod() {
    saveJson(MOD_KEY, modState);
  }

  function modActiveSubject() {
    return subjects.find((s) => s.id === modState.subjectId) || subjects[0];
  }

  function modQKey(subId, no) {
    return `${subId}:${no}`;
  }

  function modIsCorrect(subId, q, noFallback) {
    const no = q.no || noFallback;
    const ans = modState.answers[modQKey(subId, no)];
    if (q.type === 'pg') return ans === q.answer;
    if (q.type === 'pgk') {
      if (!Array.isArray(ans) || !Array.isArray(q.answers) || ans.length !== q.answers.length) return false;
      return q.answers.every((x) => ans.includes(x));
    }
    return false;
  }

  function modUpdateStats() {
    const sub = modActiveSubject();
    if (!sub) {
      document.getElementById('modStatTotal').textContent = '0';
      document.getElementById('modStatAnswered').textContent = '0';
      document.getElementById('modStatChecked').textContent = '0';
      document.getElementById('modStatAccuracy').textContent = '—';
      document.getElementById('modAccuracyBar').style.width = '0%';
      return;
    }
    let answered = 0;
    let checked = 0;
    let objChecked = 0;
    let objCorrect = 0;
    sub.questions.forEach((q, i) => {
      const no = q.no || i + 1;
      const key = modQKey(sub.id, no);
      const a = modState.answers[key];
      const hasAns = isEssayType(q) ? (typeof a === 'string' && a.trim().length > 0) : (q.type === 'pgk' ? (Array.isArray(a) && a.length > 0) : a !== undefined);
      if (hasAns) answered++;
      if (modState.checked[key]) {
        checked++;
        if (!isEssayType(q)) {
          objChecked++;
          if (modIsCorrect(sub.id, q, no)) objCorrect++;
        }
      }
    });
    document.getElementById('modStatTotal').textContent = String(sub.questions.length);
    document.getElementById('modStatAnswered').textContent = String(answered);
    document.getElementById('modStatChecked').textContent = String(checked);
    const pct = objChecked ? Math.round((objCorrect / objChecked) * 100) : null;
    document.getElementById('modStatAccuracy').textContent = pct === null ? '—' : `${pct}%`;
    document.getElementById('modAccuracyBar').style.width = `${pct || 0}%`;
  }

  function modRenderCard(sub, q, idx, noOverride) {
    const no = noOverride || q.no || idx + 1;
    const key = modQKey(sub.id, no);
    const ans = modState.answers[key];
    const isChecked = Boolean(modState.checked[key]);
    const isMarked = Boolean(modState.marked[key]);
    const isEssay = isEssayType(q);
    const typeLabel = q.type === 'pg' ? 'Pilihan Ganda Tunggal' : q.type === 'pgk' ? 'Pilihan Ganda Kompleks' : 'Uraian';

    let controls = '';
    if (isEssay) {
      controls = `<textarea class="mod-essay-ta" data-mod-action="essay" data-no="${no}" placeholder="Tulis jawaban uraianmu di sini...">${esc(typeof ans === 'string' ? ans : '')}</textarea>`;
    } else {
      const picked = q.type === 'pgk' ? (Array.isArray(ans) ? ans : []) : (ans !== undefined ? [ans] : []);
      controls = `<div class="mod-options">${q.options.map((opt, i) => `
        <label class="mod-opt">
          <input data-mod-action="answer" data-no="${no}" data-index="${i}" type="${q.type === 'pgk' ? 'checkbox' : 'radio'}" name="mq_${sub.id}_${no}" value="${i}" ${picked.includes(i) ? 'checked' : ''}>
          <span><b>${String.fromCharCode(65 + i)}.</b> ${esc(opt)}</span>
        </label>
      `).join('')}</div>`;
    }

    let explainHtml = '';
    if (isChecked) {
      const related = findRelatedFormula(sub, q);
      const formulaHtml = related
        ? `<div class="review-formula-box"><strong>Rumus &amp; Hafalan (${esc(related.name)}):</strong>${related.formulas.map((f) => `<div class="tree-formula-box">${esc(f)}</div>`).join('')}</div>`
        : '';
      if (isEssay) {
        const extraExplain = q.explanation && q.explanation !== q.rubric ? `<p style="margin-top:8px;">${esc(q.explanation)}</p>` : '';
        explainHtml = `
          <div class="mod-explain">
            <div class="mod-feedback neutral">Rubrik &amp; pembahasan uraian — bandingkan dengan jawabanmu.</div>
            <h4>Poin Kunci &amp; Pembahasan</h4>
            <p>${esc(q.rubric || q.explanation || '')}</p>
            ${extraExplain}
            ${formulaHtml}
          </div>
        `;
      } else {
        const good = modIsCorrect(sub.id, q, no);
        const keyLetters = (q.type === 'pgk' ? q.answers : [q.answer]).slice().sort().map((i) => String.fromCharCode(65 + i)).join(', ');
        explainHtml = `
          <div class="mod-explain">
            <div class="mod-feedback ${good ? 'good' : 'bad'}">${good ? 'Benar!' : 'Belum tepat.'} ${q.type === 'pgk' ? '(Semua pilihan kunci harus dipilih tanpa tambahan.)' : ''}</div>
            <div class="mod-answerkey">Kunci jawaban: ${keyLetters}</div>
            <h4>Pembahasan Lengkap</h4>
            <p>${esc(q.explanation)}</p>
            ${formulaHtml}
          </div>
        `;
      }
    }

    return `
      <article class="mod-q-card">
        <div class="mod-q-top">
          <div class="mod-q-meta">
            ${q.level ? `<span class="mod-chip">${esc(q.level)}</span>` : ''}
            <span class="mod-chip kind">${typeLabel}</span>
            ${isMarked ? '<span class="mod-chip marked">Ditandai untuk diulang</span>' : ''}
          </div>
          <span class="mod-qnum">No. ${no}</span>
        </div>
        <p class="mod-prompt">${esc(q.stem)}</p>
        ${controls}
        <div class="mod-q-actions">
          <button type="button" class="btn-start btn-sm" data-mod-action="check" data-no="${no}">${isEssay ? 'Lihat Pembahasan' : 'Periksa Jawaban'}</button>
          <button type="button" class="btn-outline btn-sm" data-mod-action="mark" data-no="${no}">${isMarked ? 'Batalkan Tanda' : 'Tandai untuk Diulang'}</button>
          <button type="button" class="btn-outline btn-sm" data-mod-action="clear" data-no="${no}">Hapus Jawaban</button>
        </div>
        ${explainHtml}
      </article>
    `;
  }

  function renderModQuiz() {
    const sub = modActiveSubject();
    if (!sub) {
      document.getElementById('modQuizTitle').textContent = 'Latihan Soal';
      document.getElementById('modVisibleCount').textContent = '0 soal';
      document.getElementById('modSingleNavWrap').classList.add('hidden');
      document.getElementById('modSingleFooterNav').classList.add('hidden');
      document.getElementById('modQuestionList').innerHTML = '<div class="analysis-card"><p>Belum ada mata pelajaran. Tambahkan mapel melalui tombol <b>+ Ujian Baru</b> di tab Ujian.</p></div>';
      modUpdateStats();
      return;
    }
    const search = document.getElementById('modSearchInput').value.trim().toLowerCase();
    const level = document.getElementById('modLevelFilter').value;
    const type = document.getElementById('modTypeFilter').value;
    const mark = document.getElementById('modMarkFilter').value;

    const filtered = sub.questions
      .map((q, i) => ({ q, no: q.no || i + 1 }))
      .filter(({ q, no }) => {
        const key = modQKey(sub.id, no);
        if (level && q.level !== level) return false;
        if (type && (type === 'essay' ? !isEssayType(q) : q.type !== type)) return false;
        if (mark === 'marked' && !modState.marked[key]) return false;
        if (mark === 'unchecked' && modState.checked[key]) return false;
        if (search) {
          const hay = [q.stem, q.explanation, q.rubric, ...(q.options || [])].join(' ').toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      });

    document.querySelectorAll('.mod-mode-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.modmode === modState.viewMode);
    });
    document.getElementById('modQuizTitle').textContent = `Latihan ${sub.title}`;
    document.getElementById('modVisibleCount').textContent = `${filtered.length} dari ${sub.questions.length} soal`;

    const navWrap = document.getElementById('modSingleNavWrap');
    const footNav = document.getElementById('modSingleFooterNav');
    const listEl = document.getElementById('modQuestionList');

    if (!filtered.length) {
      navWrap.classList.add('hidden');
      footNav.classList.add('hidden');
      listEl.innerHTML = '<div class="analysis-card"><p>Tidak ada soal yang cocok dengan filter ini.</p></div>';
      modUpdateStats();
      return;
    }

    if (modState.viewMode === 'single') {
      let curIdx = filtered.findIndex((item) => item.no === modState.currentNo);
      if (curIdx < 0) curIdx = 0;
      const curItem = filtered[curIdx];
      modState.currentNo = curItem.no;

      navWrap.classList.remove('hidden');
      footNav.classList.remove('hidden');

      document.getElementById('modSingleNavPills').innerHTML = filtered.map(({ q, no }) => {
        const key = modQKey(sub.id, no);
        const cls = ['mod-snav-btn'];
        if (no === modState.currentNo) cls.push('is-current');
        if (modState.checked[key]) {
          if (isEssayType(q)) cls.push('is-essay-done');
          else cls.push(modIsCorrect(sub.id, q, no) ? 'is-good' : 'is-bad');
        } else {
          const a = modState.answers[key];
          const hasAns = isEssayType(q) ? (typeof a === 'string' && a.trim().length > 0) : (q.type === 'pgk' ? (Array.isArray(a) && a.length > 0) : a !== undefined);
          if (hasAns) cls.push('is-answered');
        }
        return `<button type="button" class="${cls.join(' ')}" data-modjump="${no}">${no}</button>`;
      }).join('');

      listEl.innerHTML = modRenderCard(sub, curItem.q, curIdx, curItem.no);
      document.getElementById('modSinglePosLabel').textContent = `Soal ${curIdx + 1} dari ${filtered.length} (No. ${modState.currentNo})`;
      document.getElementById('modBtnPrev').disabled = curIdx === 0;
      document.getElementById('modBtnNext').disabled = curIdx === filtered.length - 1;
      if (state.activeTab === 'modul') syncUrl(true);
    } else {
      navWrap.classList.add('hidden');
      footNav.classList.add('hidden');
      listEl.innerHTML = filtered.map(({ q, no }, i) => modRenderCard(sub, q, i, no)).join('');
    }
    modUpdateStats();
  }

  function renderModMaterials() {
    const sub = modActiveSubject();
    if (!sub) {
      document.getElementById('modMaterialsTitle').textContent = 'Peta Materi';
      document.getElementById('modMaterialsList').innerHTML = '<p class="builder-empty">Belum ada peta materi karena daftar mapel masih kosong.</p>';
      return;
    }
    document.getElementById('modMaterialsTitle').textContent = `Peta Materi ${sub.title}`;
    const topics = sub.topics || [];
    const totalSub = topics.reduce((acc, t) => acc + (t.subtopics ? t.subtopics.length : 0), 0);

    const overviewHtml = `
      <div class="mod-map-root">
        <div class="mod-map-node-main">${esc(sub.title)}</div>
        <div class="mod-map-arrow" aria-hidden="true">→</div>
        <div class="mod-map-node-stat">${topics.length} Bab Utama</div>
        <div class="mod-map-arrow" aria-hidden="true">→</div>
        <div class="mod-map-node-stat is-olive">${totalSub} Subtopik Materi</div>
      </div>
    `;

    const cardsHtml = topics.map((t, tIdx) => `
      <article class="mod-guide-card">
        <div class="mod-guide-head">
          <span class="mod-bab-badge">BAB 0${tIdx + 1}</span>
          <h3>${esc(t.title)}</h3>
        </div>
        <div class="mod-tree-flow">
          ${t.subtopics.map((st, sIdx) => `
            <div class="mod-tree-node">
              <span class="mod-tree-dot" aria-hidden="true">${tIdx + 1}.${sIdx + 1}</span>
              <div class="mod-guide-item">
                <strong>${esc(st.name)}</strong>
                <p class="mod-summary-text">${esc(st.summary)}</p>
                ${Array.isArray(st.points) && st.points.length ? `
                  <div class="mod-subblock">
                    <span class="mod-block-label">Pembagian &amp; Ruang Lingkup</span>
                    <ul class="mod-point-list">${st.points.map((p) => `<li>${p}</li>`).join('')}</ul>
                  </div>` : ''}
                ${Array.isArray(st.formulas) && st.formulas.length ? `
                  <div class="mod-subblock">
                    <span class="mod-block-label">Rumus / Pola Utama</span>
                    ${st.formulas.map((f) => `<div class="mod-formula-visual"><span class="mod-fx">fx</span><div>${esc(f)}</div></div>`).join('')}
                  </div>` : ''}
                ${st.example ? `
                  <div class="mod-example-visual">
                    <span class="mod-block-label">Contoh Penerapan</span>
                    <p>${esc(st.example)}</p>
                  </div>` : ''}
                <div class="mod-tip-visual">
                  <span class="mod-tip-tag">Tips Ujian</span>
                  <span>${esc(st.tip)}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </article>
    `).join('');

    document.getElementById('modMaterialsList').innerHTML = overviewHtml + `<div class="mod-guide-grid">${cardsHtml}</div>`;
  }

  function renderModMapping() {
    const sub = modActiveSubject();
    if (!sub) {
      document.getElementById('modMappingTitle').textContent = 'Pemetaan Soal';
      document.getElementById('modMappingBody').innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--ink-muted);">Belum ada data soal.</td></tr>';
      return;
    }
    document.getElementById('modMappingTitle').textContent = `Pemetaan Soal ${sub.title}`;
    document.getElementById('modMappingBody').innerHTML = sub.questions.map((q, i) => {
      const no = q.no || i + 1;
      const typeLabel = q.type === 'pg' ? 'Pilihan Ganda Tunggal' : q.type === 'pgk' ? 'Pilihan Ganda Kompleks' : 'Uraian';
      const snippet = q.stem.replace(/\s+/g, ' ').slice(0, 140) + (q.stem.length > 140 ? '...' : '');
      return `<tr data-jump-no="${no}" title="Klik untuk buka soal No. ${no}"><td>${no}</td><td>${esc(q.level || '—')}</td><td>${typeLabel}</td><td>${esc(snippet)}</td></tr>`;
    }).join('');
  }

  function setModDropdownOpen(open) {
    const menu = document.getElementById('modDropdownMenu');
    const btn = document.getElementById('modDropdownBtn');
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open && !prefersReducedMotion && window.MotionLib) {
      window.MotionLib.animate(menu, { opacity: [0, 1], y: [-6, 0], scale: [0.98, 1] }, { duration: 0.18, easing: 'ease-out' });
    }
  }

  function renderModulPanel() {
    const activeSub = modActiveSubject();
    const menu = document.getElementById('modDropdownMenu');
    document.getElementById('modDropdownText').textContent = activeSub ? activeSub.title : 'Belum ada mapel';
    menu.innerHTML = '';
    subjects.forEach((s) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = `custom-dropdown-item${activeSub && s.id === activeSub.id ? ' is-selected' : ''}`;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(Boolean(activeSub && s.id === activeSub.id)));
      item.innerHTML = `<span>${esc(s.title)}</span>${activeSub && s.id === activeSub.id ? '<span aria-hidden="true">✓</span>' : ''}`;
      item.addEventListener('click', () => {
        modState.subjectId = s.id;
        setModDropdownOpen(false);
        persistMod();
        renderModulPanel();
        syncUrl(false);
      });
      menu.appendChild(item);
    });

    document.querySelectorAll('#modTabs .mod-tab-btn').forEach((btn) => {
      const on = btn.dataset.modtab === modState.tab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    document.getElementById('modViewQuiz').classList.toggle('hidden', modState.tab !== 'quiz');
    document.getElementById('modViewMaterials').classList.toggle('hidden', modState.tab !== 'materials');
    document.getElementById('modViewMapping').classList.toggle('hidden', modState.tab !== 'mapping');
    document.getElementById('modViewMethod').classList.toggle('hidden', modState.tab !== 'method');

    if (modState.tab === 'quiz') renderModQuiz();
    else {
      modUpdateStats();
      if (modState.tab === 'materials') renderModMaterials();
      if (modState.tab === 'mapping') renderModMapping();
    }
  }

  document.getElementById('modDropdownBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    setModDropdownOpen(document.getElementById('modDropdownMenu').hidden);
  });

  document.addEventListener('click', (e) => {
    const dd = document.getElementById('modDropdown');
    const menu = document.getElementById('modDropdownMenu');
    if (menu && !menu.hidden && dd && !dd.contains(e.target)) {
      setModDropdownOpen(false);
    }
  });

  document.getElementById('modTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modtab]');
    if (!btn) return;
    modState.tab = btn.dataset.modtab;
    persistMod();
    renderModulPanel();
    syncUrl(false);
  });

  document.querySelectorAll('.mod-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      modState.viewMode = btn.dataset.modmode;
      persistMod();
      renderModQuiz();
    });
  });

  ['modSearchInput', 'modLevelFilter', 'modTypeFilter', 'modMarkFilter'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderModQuiz);
    document.getElementById(id).addEventListener('change', renderModQuiz);
  });

  document.getElementById('modSingleNavPills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modjump]');
    if (!btn) return;
    modState.currentNo = Number(btn.dataset.modjump);
    persistMod();
    renderModQuiz();
  });

  document.getElementById('modBtnPrev').addEventListener('click', () => {
    const btns = Array.from(document.querySelectorAll('#modSingleNavPills [data-modjump]'));
    const idx = btns.findIndex((b) => Number(b.dataset.modjump) === modState.currentNo);
    if (idx > 0) {
      modState.currentNo = Number(btns[idx - 1].dataset.modjump);
      persistMod();
      renderModQuiz();
    }
  });

  document.getElementById('modBtnNext').addEventListener('click', () => {
    const btns = Array.from(document.querySelectorAll('#modSingleNavPills [data-modjump]'));
    const idx = btns.findIndex((b) => Number(b.dataset.modjump) === modState.currentNo);
    if (idx >= 0 && idx < btns.length - 1) {
      modState.currentNo = Number(btns[idx + 1].dataset.modjump);
      persistMod();
      renderModQuiz();
    }
  });

  document.getElementById('modMappingBody').addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-jump-no]');
    if (!row) return;
    modState.currentNo = Number(row.dataset.jumpNo);
    modState.viewMode = 'single';
    modState.tab = 'quiz';
    persistMod();
    renderModulPanel();
    syncUrl(false);
  });

  document.getElementById('modQuestionList').addEventListener('change', (e) => {
    const input = e.target.closest('[data-mod-action="answer"]');
    if (!input) return;
    const sub = modActiveSubject();
    const key = modQKey(sub.id, Number(input.dataset.no));
    const idx = Number(input.dataset.index);
    if (input.type === 'checkbox') {
      const cur = Array.isArray(modState.answers[key]) ? modState.answers[key].slice() : [];
      const pos = cur.indexOf(idx);
      if (input.checked && pos < 0) cur.push(idx);
      if (!input.checked && pos >= 0) cur.splice(pos, 1);
      if (cur.length) modState.answers[key] = cur;
      else delete modState.answers[key];
    } else {
      modState.answers[key] = idx;
    }
    persistMod();
    modUpdateStats();
  });

  document.getElementById('modQuestionList').addEventListener('input', (e) => {
    const ta = e.target.closest('[data-mod-action="essay"]');
    if (!ta) return;
    const sub = modActiveSubject();
    modState.answers[modQKey(sub.id, Number(ta.dataset.no))] = ta.value;
    persistMod();
    modUpdateStats();
  });

  document.getElementById('modQuestionList').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mod-action]');
    if (!btn) return;
    const sub = modActiveSubject();
    const key = modQKey(sub.id, Number(btn.dataset.no));
    const action = btn.dataset.modAction;
    if (action === 'check') modState.checked[key] = true;
    else if (action === 'mark') {
      if (modState.marked[key]) delete modState.marked[key];
      else modState.marked[key] = true;
    } else if (action === 'clear') {
      delete modState.answers[key];
      delete modState.checked[key];
    }
    persistMod();
    renderModQuiz();
  });

  document.getElementById('modPrintBtn').addEventListener('click', () => window.print());
  document.getElementById('modResetBtn').addEventListener('click', () => {
    modState.answers = {};
    modState.checked = {};
    modState.marked = {};
    persistMod();
    renderModQuiz();
  });

  // Event listeners
  document.querySelectorAll('.main-tab[data-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      switchMainTab(tabBtn.dataset.tab);
      if (!prefersReducedMotion && window.MotionLib) {
        window.MotionLib.animate(tabBtn, { scale: [0.94, 1.04, 1] }, { duration: 0.22 });
      }
    });
  });

  els.btnClearAnalysis.addEventListener('click', () => {
    state.history = {};
    state.attempts = [];
    saveHistory();
    saveJson(ATTEMPTS_KEY, state.attempts);
    renderDashboard();
    renderAnalysis();
  });

  els.analysisSubjectList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-start-analysis]');
    if (btn) startExam(btn.dataset.startAnalysis);
  });

  const filterPillsEl = document.getElementById('filterPills');
  if (filterPillsEl) {
    filterPillsEl.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      state.filterDay = pill.dataset.day;
      renderDashboard();
      const activePill = filterPillsEl.querySelector('.filter-pill.is-active');
      if (activePill && !prefersReducedMotion && window.MotionLib) {
        window.MotionLib.animate(activePill, { scale: [0.92, 1.06, 1] }, { duration: 0.25, easing: 'ease-out' });
      }
      syncUrl(false);
      persistSession();
      if (!prefersReducedMotion && window.gsap) {
        window.gsap.fromTo(
          '.day-group',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.3, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    });
  }

  const btnNewExam = document.getElementById('btnNewExam');
  if (btnNewExam) {
    btnNewExam.addEventListener('click', () => {
      if (window.SASExamBuilder) window.SASExamBuilder.openModal('ai');
    });
  }

  let pendingDeleteSubjectId = null;

  function openDeleteSubjectModal(subjectId) {
    const sub = subjects.find((s) => s.id === subjectId);
    if (!sub || !els.deleteSubjectModal) return;
    pendingDeleteSubjectId = subjectId;
    if (els.deleteSubjectTitle) els.deleteSubjectTitle.textContent = `Hapus ${sub.title}?`;
    if (els.deleteSubjectDesc) {
      const qCount = Array.isArray(sub.questions) ? sub.questions.length : 0;
      els.deleteSubjectDesc.textContent = `Mapel "${sub.title}" (${qCount} soal, peta materi, dan riwayat ujiannya) akan dihapus dari daftar jadwal.`;
    }
    els.deleteSubjectModal.hidden = false;
    if (!prefersReducedMotion && window.MotionLib) {
      const box = els.deleteSubjectModal.querySelector('.modal-box');
      if (box) {
        window.MotionLib.animate(box, { opacity: [0, 1], scale: [0.94, 1], y: [12, 0] }, { duration: 0.22, easing: 'ease-out' });
      }
    }
    els.btnCancelDeleteSubject?.focus();
  }

  function closeDeleteSubjectModal() {
    pendingDeleteSubjectId = null;
    if (els.deleteSubjectModal) els.deleteSubjectModal.hidden = true;
  }

  function deleteSubjectAndData(subjectId) {
    if (!subjectId) return;

    if (state.history[subjectId]) {
      delete state.history[subjectId];
      saveHistory();
    }
    const nextAttempts = state.attempts.filter((a) => a.subjectId !== subjectId);
    if (nextAttempts.length !== state.attempts.length) {
      state.attempts = nextAttempts;
      saveJson(ATTEMPTS_KEY, state.attempts);
    }

    const prefix = `${subjectId}:`;
    [modState.answers, modState.checked, modState.marked].forEach((bucket) => {
      Object.keys(bucket).forEach((key) => {
        if (key.startsWith(prefix)) delete bucket[key];
      });
    });

    const savedSession = loadJson(SESSION_KEY, {});
    const sessionUpdates = {};
    if (savedSession.subjectId === subjectId) {
      sessionUpdates.subjectId = null;
      sessionUpdates.answers = {};
      sessionUpdates.essays = {};
      sessionUpdates.flagged = {};
    }
    if (savedSession.lastResult && savedSession.lastResult.subjectId === subjectId) {
      sessionUpdates.lastResult = null;
    }
    if (state.activeSubject && state.activeSubject.id === subjectId) {
      state.activeSubject = null;
    }

    if (window.SASExamBuilder && typeof window.SASExamBuilder.deleteSubject === 'function') {
      window.SASExamBuilder.deleteSubject(subjectId);
    } else {
      const idx = subjects.findIndex((s) => s.id === subjectId);
      if (idx >= 0) subjects.splice(idx, 1);
      delete questionBank[subjectId];
      if (typeof window.onSASDataChanged === 'function') window.onSASDataChanged();
    }

    if (modState.subjectId === subjectId || !subjects.some((s) => s.id === modState.subjectId)) {
      modState.subjectId = subjects[0] ? subjects[0].id : '';
      modState.currentNo = 1;
    }
    persistMod();
    persistSession(sessionUpdates);
    syncUrl(true);
  }

  els.subjectGroups.addEventListener('click', (e) => {
    const openBuilder = e.target.closest('[data-open-builder]');
    if (openBuilder) {
      if (window.SASExamBuilder) window.SASExamBuilder.openModal();
      return;
    }
    const delBtn = e.target.closest('[data-delete-subject]');
    if (delBtn) {
      openDeleteSubjectModal(delBtn.dataset.deleteSubject);
      return;
    }
    const btn = e.target.closest('[data-start]');
    if (btn) startExam(btn.dataset.start);
  });

  if (els.btnCancelDeleteSubject) {
    els.btnCancelDeleteSubject.addEventListener('click', closeDeleteSubjectModal);
  }
  if (els.btnConfirmDeleteSubject) {
    els.btnConfirmDeleteSubject.addEventListener('click', () => {
      const targetId = pendingDeleteSubjectId;
      closeDeleteSubjectModal();
      if (targetId) deleteSubjectAndData(targetId);
    });
  }
  if (els.deleteSubjectModal) {
    els.deleteSubjectModal.addEventListener('click', (e) => {
      if (e.target === els.deleteSubjectModal) closeDeleteSubjectModal();
    });
  }

  els.btnHome.addEventListener('click', () => {
    stopTimer();
    renderDashboard();
    setView('dashboard');
    switchMainTab('ujian');
  });

  els.btnExitExam.addEventListener('click', () => {
    stopTimer();
    setToolsOpen(false);
    exitExamFullscreen();
    renderDashboard();
    setView('dashboard');
    syncUrl(false);
    persistSession();
  });

  els.btnMarkReview.addEventListener('click', () => {
    const idx = state.currentIndex;
    state.flagged[idx] = !state.flagged[idx];
    renderQuestion(false);
    if (!prefersReducedMotion && window.MotionLib) {
      window.MotionLib.animate(els.btnMarkReview, { scale: [0.9, 1.1, 1] }, { duration: 0.25 });
    }
  });

  els.essayInput.addEventListener('input', (e) => {
    const val = e.target.value;
    state.essays[state.currentIndex] = val;
    updateEssayWords(val);
    updateProgress();
    renderQuestionSlider();
  });

  els.btnPrev.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion(true);
    }
  });

  els.btnNext.addEventListener('click', () => {
    if (state.currentIndex < state.activeSubject.questions.length - 1) {
      state.currentIndex++;
      renderQuestion(true);
    }
  });

  els.btnFinish.addEventListener('click', openFinishModal);
  els.btnCancelFinish.addEventListener('click', closeFinishModal);
  els.btnConfirmFinish.addEventListener('click', finishExam);

  els.btnRetryExam.addEventListener('click', () => {
    if (state.activeSubject) startExam(state.activeSubject.id);
  });

  els.btnBackToSchedule.addEventListener('click', () => {
    renderDashboard();
    setView('dashboard');
    syncUrl(false);
    persistSession();
  });

  // Catatan & Kalkulator Pop-up
  try {
    els.notesTextarea.value = localStorage.getItem(NOTES_KEY) || '';
  } catch { /* ignore */ }

  els.notesTextarea.addEventListener('input', () => {
    try { localStorage.setItem(NOTES_KEY, els.notesTextarea.value); } catch { /* ignore */ }
  });

  els.btnClearNotes.addEventListener('click', () => {
    els.notesTextarea.value = '';
    try { localStorage.removeItem(NOTES_KEY); } catch { /* ignore */ }
  });

  els.btnToggleTools.addEventListener('click', () => setToolsOpen(els.toolsPopup.hidden));
  els.btnCloseTools.addEventListener('click', () => setToolsOpen(false));

  document.querySelectorAll('.tools-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tool;
      document.querySelectorAll('.tools-tab').forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      els.toolPanelNotes.hidden = target !== 'notes';
      els.toolPanelCalc.hidden = target !== 'calc';
    });
  });

  // Drag popup by header
  (() => {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    els.toolsPopupHead.addEventListener('mousedown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      const rect = els.toolsPopup.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      els.toolsPopup.style.right = 'auto';
      els.toolsPopup.style.left = `${origLeft}px`;
      els.toolsPopup.style.top = `${origTop}px`;
    });
    document.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const nx = Math.max(8, Math.min(window.innerWidth - 120, origLeft + (e.clientX - startX)));
      const ny = Math.max(8, Math.min(window.innerHeight - 80, origTop + (e.clientY - startY)));
      els.toolsPopup.style.left = `${nx}px`;
      els.toolsPopup.style.top = `${ny}px`;
    });
    document.addEventListener('mouseup', () => { dragging = false; });
  })();

  // Kalkulator sederhana
  (() => {
    let expr = '';
    const formatNum = (n) => {
      if (!Number.isFinite(n)) return 'Error';
      return String(Math.round(n * 1e10) / 1e10);
    };
    const safeEval = (str) => {
      if (!/^[0-9+\-*/.%()\s]+$/.test(str)) return NaN;
      const normalized = str.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
      return Function(`"use strict"; return (${normalized});`)();
    };
    els.calcGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-calc]');
      if (!btn) return;
      const val = btn.dataset.calc;
      if (val === 'C') {
        expr = '';
        els.calcExpr.textContent = '';
        els.calcDisplay.textContent = '0';
      } else if (val === 'DEL') {
        expr = expr.slice(0, -1);
        els.calcDisplay.textContent = expr || '0';
      } else if (val === '=') {
        if (!expr) return;
        try {
          const res = safeEval(expr);
          els.calcExpr.textContent = `${expr} =`;
          const out = formatNum(res);
          els.calcDisplay.textContent = out;
          expr = out === 'Error' ? '' : out;
        } catch {
          els.calcDisplay.textContent = 'Error';
          expr = '';
        }
      } else {
        expr += val;
        els.calcDisplay.textContent = expr;
      }
    });
  })();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.toolsPopup.hidden) {
        setToolsOpen(false);
        return;
      }
      if (!els.finishModal.hidden) {
        closeFinishModal();
        return;
      }
      if (els.deleteSubjectModal && !els.deleteSubjectModal.hidden) {
        closeDeleteSubjectModal();
        return;
      }
      if (state.view === 'exam') {
        exitExamFullscreen();
        return;
      }
    }
    if (state.view !== 'exam' || !els.finishModal.hidden) return;
    if (document.activeElement === els.essayInput || document.activeElement === els.notesTextarea) return;

    if (e.key === 'ArrowLeft' && state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion(true);
    } else if (e.key === 'ArrowRight' && state.currentIndex < state.activeSubject.questions.length - 1) {
      state.currentIndex++;
      renderQuestion(true);
    }
  });

  function applyRoute(fromPopstate = false) {
    const saved = loadJson(SESSION_KEY, {});
    const path = isHttp ? location.pathname.replace(/\/+$/, '') || '/' : '/';
    const params = new URLSearchParams(isHttp ? location.search : '');

    if (path === '/ujiansas') {
      const sub = findSubjectFromSearch(location.search) || subjects.find((s) => s.id === saved.subjectId) || subjects[0];
      if (sub) {
        const resume = saved.subjectId === sub.id ? saved : null;
        startExam(sub.id, { resumeSession: resume, skipUrlPush: true, skipFullscreen: true });
        syncUrl(true);
        return;
      }
    }

    if (path === '/hasil') {
      const sub = findSubjectFromSearch(location.search) || subjects.find((s) => s.id === (saved.lastResult && saved.lastResult.subjectId));
      if (sub && saved.lastResult && saved.lastResult.subjectId === sub.id) {
        state.activeSubject = sub;
        state.answers = saved.lastResult.answers || {};
        state.essays = saved.lastResult.essays || {};
        renderResult(sub, saved.lastResult.score, saved.lastResult.pgCount, saved.lastResult.pgCorrect, saved.lastResult.essayCount);
        setView('result');
        syncUrl(true);
        return;
      }
    }

    stopTimer();
    setView('dashboard');

    if (path === '/analisis') {
      renderDashboard();
      switchMainTab('analisis', { skipUrlPush: true });
      syncUrl(true);
      return;
    }

    if (path === '/modul') {
      const sub = findSubjectFromSearch(location.search);
      if (sub) modState.subjectId = sub.id;
      const mTab = params.get('tab');
      if (['quiz', 'materials', 'mapping', 'method'].includes(mTab)) modState.tab = mTab;
      const mNo = Number(params.get('no'));
      if (mNo > 0) modState.currentNo = mNo;
      renderDashboard();
      switchMainTab('modul', { skipUrlPush: true });
      syncUrl(true);
      return;
    }

    if (path === '/' && !fromPopstate && saved.view === 'exam' && saved.subjectId) {
      startExam(saved.subjectId, { resumeSession: saved, skipUrlPush: true, skipFullscreen: true });
      syncUrl(true);
      return;
    }

    const hari = params.get('hari') || (path === '/' ? saved.filterDay : null);
    if (hari) {
      state.filterDay = hari;
      document.querySelectorAll('.filter-pill').forEach((p) => {
        const on = p.dataset.day === hari;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-selected', String(on));
      });
    }

    const fallbackTab = path === '/' && !fromPopstate && saved.activeTab ? saved.activeTab : 'ujian';
    renderDashboard();
    switchMainTab(fallbackTab, { skipUrlPush: true });
    if (isHttp) syncUrl(true);
    if (!fromPopstate && fallbackTab === 'ujian') animateDashboardEntrance();
  }

  window.addEventListener('popstate', () => {
    applyRoute(true);
  });

  function applyMetaToUI(meta) {
    if (!meta) return;
    const bt = document.getElementById('brandTitleText');
    const hs = document.getElementById('heroSubtitle');
    const fs = document.getElementById('factSchedule');
    const gr = document.getElementById('heroGreeting');
    if (bt && meta.brandTitle) bt.textContent = meta.brandTitle;
    if (hs && meta.subtitle) hs.textContent = meta.subtitle;
    if (fs && meta.scheduleRange) fs.textContent = meta.scheduleRange;
    if (gr && meta.title) {
      const activeProfile = SP ? SP.getActiveProfile() : null;
      gr.textContent = activeProfile ? `${meta.title}, ${SP.getFirstName(activeProfile.name)}` : meta.title;
    }
  }

  window.onSASDataChanged = (meta) => {
    subjects.forEach((s) => {
      if (Array.isArray(questionBank[s.id])) s.questions = questionBank[s.id];
      ensureSubjectNumbers(s);
    });
    if (!subjects.some((s) => s.id === modState.subjectId)) {
      modState.subjectId = subjects[0] ? subjects[0].id : '';
    }
    applyMetaToUI(meta);
    renderDashboard();
    if (state.activeTab === 'analisis') renderAnalysis();
    if (state.activeTab === 'modul') renderModulPanel();
  };

  if (SP) {
    const activeProfile = SP.getActiveProfile();
    const chipBtn = document.getElementById('btnProfileChip');
    if (chipBtn) chipBtn.addEventListener('click', () => SP.openProfileModal(false));
    if (activeProfile) {
      const av = document.getElementById('profileAvatar');
      const nm = document.getElementById('profileName');
      const mt = document.getElementById('profileMeta');
      const fc = document.getElementById('factClass');
      if (av) av.textContent = SP.getInitials(activeProfile.name);
      if (nm) nm.textContent = activeProfile.name;
      if (mt) mt.textContent = activeProfile.className;
      if (fc) fc.textContent = activeProfile.className;
    } else {
      SP.openProfileModal(true);
    }
  }
  if (window.SASExamBuilder) {
    applyMetaToUI(window.SASExamBuilder.getCurrentMeta());
  }

  startClock();
  initLenis();
  applyRoute(false);
})();
