(() => {
  const SP = window.SASProfile;
  const getKey = (base) => (SP ? SP.getStorageKey(base) : base);
  const CUSTOM_DATA_KEY = getKey('sas_custom_data_v1');

  const DEFAULT_META = {
    brandTitle: 'Ujian CBT · Persiapan Ujian',
    title: 'Persiapan Ujian',
    subtitle: 'Tambahkan jadwal, peta materi, dan bank soalmu dari PDF kisi-kisi melalui tombol Ujian Baru.',
    scheduleRange: 'Belum diatur'
  };

  const AI_MODES = [
    {
      id: 'add_subjects',
      label: '1. Tambah Mapel Baru'
    },
    {
      id: 'replace_all',
      label: '2. Ganti Semua Jadwal & Mapel'
    },
    {
      id: 'update_subject_content',
      label: '3. Update Materi & Soal Mapel'
    }
  ];

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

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
      return true;
    } catch {
      return false;
    }
  }

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || ('mapel-' + Date.now().toString(36));
  }

  // Mulai kosong dari awal — seluruh mapel, jadwal, dan soal diisi dari respon AI (localStorage)
  const DEFAULT_SUBJECTS = [];
  const DEFAULT_QUESTIONS = {};

  if (!window.SAS_SUBJECTS) window.SAS_SUBJECTS = [];
  if (!window.SAS_QUESTIONS) window.SAS_QUESTIONS = {};

  function getStoredData() {
    return loadJson(CUSTOM_DATA_KEY, null);
  }

  function getCurrentMeta() {
    const stored = getStoredData();
    return { ...DEFAULT_META, ...(stored && stored.meta ? stored.meta : {}) };
  }

  function parseAnswerIndex(val) {
    if (Number.isInteger(val) && val >= 0) return val;
    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (/^[A-Za-z]$/.test(trimmed)) {
        return trimmed.toUpperCase().charCodeAt(0) - 65;
      }
      const num = Number(trimmed);
      if (Number.isInteger(num) && num >= 0) return num;
    }
    const num = Number(val);
    return Number.isInteger(num) && num >= 0 ? num : 0;
  }

  function titleFromSlug(slug) {
    return String(slug || '')
      .split(/[-_]+/)
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ') || 'Mata Pelajaran';
  }

  function formatOfficialSummary(dur, qList) {
    const list = Array.isArray(qList) ? qList : [];
    const pg = list.filter((q) => q.type === 'pg').length;
    const pgk = list.filter((q) => q.type === 'pgk').length;
    const uraian = list.filter((q) => q.type === 'uraian' || q.type === 'essay').length;
    const parts = [];
    if (pg) parts.push(`${pg} PG`);
    if (pgk) parts.push(`${pgk} PGK`);
    if (uraian) parts.push(`${uraian} uraian`);
    return `${dur} menit · ${parts.length ? parts.join(' + ') : `${list.length} soal`}`;
  }

  function ensureQuestionNumbers(list) {
    if (!Array.isArray(list)) return [];
    list.forEach((q, idx) => {
      if (!q || typeof q !== 'object') return;
      if (!(Number(q.no) > 0)) q.no = idx + 1;
    });
    return list;
  }

  function applyDataToGlobals(data) {
    const sourceSubjects = Array.isArray(data?.subjects) ? data.subjects : deepClone(DEFAULT_SUBJECTS);
    const sourceQuestions = data?.questions && typeof data.questions === 'object' ? data.questions : deepClone(DEFAULT_QUESTIONS);

    window.SAS_SUBJECTS.length = 0;
    sourceSubjects.forEach((s) => window.SAS_SUBJECTS.push(deepClone(s)));

    Object.keys(window.SAS_QUESTIONS).forEach((k) => delete window.SAS_QUESTIONS[k]);
    Object.keys(sourceQuestions).forEach((k) => {
      window.SAS_QUESTIONS[k] = ensureQuestionNumbers(deepClone(sourceQuestions[k]));
    });

    window.SAS_SUBJECTS.forEach((s) => {
      if (Array.isArray(window.SAS_QUESTIONS[s.id])) {
        s.questions = ensureQuestionNumbers(window.SAS_QUESTIONS[s.id]);
      } else if (Array.isArray(s.questions)) {
        window.SAS_QUESTIONS[s.id] = ensureQuestionNumbers(deepClone(s.questions));
        s.questions = window.SAS_QUESTIONS[s.id];
      } else {
        s.questions = [];
        window.SAS_QUESTIONS[s.id] = [];
      }
    });
  }

  function persistCurrentState(metaOverride) {
    const meta = { ...getCurrentMeta(), ...(metaOverride || {}) };
    const cleanSubjects = window.SAS_SUBJECTS.map((s) => {
      const copy = deepClone(s);
      delete copy.questions;
      return copy;
    });
    const cleanQuestions = {};
    window.SAS_SUBJECTS.forEach((s) => {
      cleanQuestions[s.id] = deepClone(window.SAS_QUESTIONS[s.id] || s.questions || []);
    });
    const ok = saveJson(CUSTOM_DATA_KEY, {
      updatedAt: Date.now(),
      meta,
      subjects: cleanSubjects,
      questions: cleanQuestions
    });
    applyDataToGlobals({ meta, subjects: cleanSubjects, questions: cleanQuestions });
    if (typeof window.onSASDataChanged === 'function') window.onSASDataChanged(meta);
    return ok;
  }

  function deleteSubject(subjectId) {
    if (!subjectId) return false;
    const prevLen = window.SAS_SUBJECTS.length;
    const remaining = window.SAS_SUBJECTS.filter((s) => s.id !== subjectId);
    const hadQuestions = Object.prototype.hasOwnProperty.call(window.SAS_QUESTIONS, subjectId);
    if (remaining.length === prevLen && !hadQuestions) return false;

    window.SAS_SUBJECTS.length = 0;
    remaining.forEach((s) => window.SAS_SUBJECTS.push(s));
    delete window.SAS_QUESTIONS[subjectId];

    return persistCurrentState();
  }

  // Boot: apply localStorage override if present
  const initialStored = getStoredData();
  if (initialStored) {
    applyDataToGlobals(initialStored);
  }

  // ---------------- AI PROMPT GENERATOR ----------------
  function buildAIPrompt(mode) {
    const modeInstruction = mode === 'replace_all'
      ? 'Susun ulang SELURUH jadwal ujian, peta materi, dan bank soal untuk semua mapel dari PDF kisi-kisi yang saya lampirkan.'
      : mode === 'update_subject_content'
        ? 'Perbarui peta materi (topics) dan bank soal (questions) untuk mapel pada PDF kisi-kisi yang saya lampirkan.'
        : 'Tambahkan mapel baru lengkap dengan jadwal, peta materi, dan bank soal berdasarkan PDF kisi-kisi yang saya lampirkan.';

    return `Bantu aku susun data CBT & modul belajar lengkap dari PDF kisi-kisi serta PDF/buku/materi tambahan apa pun yang aku lampirkan (dan jadwal ujian jika ada), menggunakan model Thinking / High Reasoning agar 100% akurat.

TUGAS UTAMA:
${modeInstruction}

SYARAT KUALITAS MATERI & SOAL (WAJIB):
1. Rujukan Utama & Sumber Terpercaya:
   - Wajib menggunakan seluruh PDF kisi-kisi, buku paket, modul, atau materi lain yang saya lampirkan sebagai rujukan utama.
   - Padukan dengan sumber akademik/kurikulum yang terpercaya (Kurikulum Merdeka / Kemendikbudristek / buku teks resmi SMA), dan sesuaikan otomatis dengan jenjang kelasnya (bisa untuk Kelas X, XI, maupun XII sesuai lampiran).
2. Ikuti PERSIS isi PDF kisi-kisi: ruang lingkup materi, indikator/deskripsi soal, komposisi bentuk soal (PG tunggal, PG kompleks, Uraian), dan level kognitif (C2–C6) sesuai nomor soal pada kisi-kisi asli. (Soalnya orisinal berdasarkan indikator, bukan klaim bocoran).
3. Pilihan Ganda Tunggal (\`pg\`) MAUPUN Pilihan Ganda Kompleks (\`pgk\`) WAJIB memiliki TEPAT 5 pilihan jawaban (A–E).
4. Petakan materi & submateri secara menyeluruh seperti menjelaskan ke orang yang BELUM PERNAH belajar materi ini dari nol:
   - Jelaskan konsep dasar & pembagian ruang lingkupnya.
   - Untuk setiap rumus, jelaskan arti setiap huruf/variabel di \`points\` dengan format:
     \`"<strong>Arti Huruf NamaRumus:</strong> <em>Y</em> = ..., <em>C</em> = ..."\`
   - Di array \`formulas\`, pisahkan setiap kelompok rumus menjadi 1 elemen string tersendiri agar website merendernya menjadi kotak rumus terpisah. Gunakan \`\\n\` untuk baris baru dan tulis jembatan keledainya persis dengan format:
     \`"Rumus: Y = C + I + G + (X − M)\\n↳ Hafalan (Y = C-I-G-X-M): \\"Yang Cuan Investasi, Grosir (eXpor − Modal)\\""\`
     (Kata-kata hafalan WAJIB pakai kata umum, sesuai huruf awal variabel rumus, dan nyambung dengan konteks mapelnya).
   - Sertakan contoh penerapan langkah demi langkah + tips ujian.
5. Aturan Jadwal Ujian (WAJIB):
   - Setiap 1 hari ujian terdiri dari 2 sesi (umumnya Sesi 1 \`07.30–09.00\` dan Sesi 2 \`09.30–11.00\`; khusus Sabtu 26 Des: Sesi 1 \`08.00–09.30\` dan Sesi 2 \`09.30–10.30\`).
   - Rentang tanggal jadwal ujian adalah **21–31 Desember 2026** (kecuali jika saya melampirkan jadwal berbeda):
     • Sen, 21 Des: Sesi 1 Ekonomi (07.30–09.00) | Sesi 2 Bahasa Indonesia (09.30–11.00)
     • Sel, 22 Des: Sesi 1 Olahraga (07.30–09.00) | Sesi 2 Bahasa Inggris (09.30–11.00)
     • Rab, 23 Des: Sesi 1 Matematika Wajib (07.30–09.00) | Sesi 2 Bahasa Arab (09.30–11.00)
     • Kam, 24 Des: Sesi 1 Fisika (07.30–09.00) | Sesi 2 Sejarah (09.30–11.00)
     • Jum, 25 Des: Libur Hari Raya Natal (tidak ada ujian)
     • Sab, 26 Des: Sesi 1 Bahasa Jawa (08.00–09.30) | Sesi 2 Pendidikan Pancasila dan Kewarganegaraan (09.30–10.30)
     • Sen, 28 Des: Sesi 1 Seni Budaya (07.30–09.00) | Sesi 2 Sejarah Peminatan (World History) (09.30–11.00)
     • Sel, 29 Des: Sesi 1 Sosiologi (07.30–09.00) | Sesi 2 Remidi (09.30–11.00)
     • Rab, 30 Des: Sesi 1 Try out (07.30–09.00) | Sesi 2 Try out (09.30–11.00)
     • Kam, 31 Des: Sesi 1 Praktik ujian olahraga (07.30–09.00) | Sesi 2 Pisa/sc (09.30–11.00)
6. Untuk SETIAP soal, tulis pembahasan (\`explanation\`) yang FULL MENYELURUH:
   - Konsep dasar & istilah yang dipakai
   - Rumus dari awal, identifikasi variabel dari soal, dan substitusi angkanya
   - Langkah berpikir sampai ketemu jawaban akhir, serta alasan mengapa pilihan benar tepat dan pilihan lain salah (dari A sampai E).

FORMAT OUTPUT WAJIB (HANYA 1 BLOK JSON VALID AGAR DITERIMA WEB CBT):
Keluarkan HANYA 1 blok \`\`\`json ... \`\`\` tanpa teks apa pun di luar blok JSON, dengan struktur persis seperti ini:

{
  "meta": {
    "brandTitle": "Ujian CBT · SAS Ganjil",
    "title": "Persiapan SAS Ganjil",
    "subtitle": "Simulasi CBT lengkap sesuai kisi-kisi dengan timer, peta materi, dan pembahasan menyeluruh.",
    "scheduleRange": "21–26 Des"
  },
  "subjects": [
    {
      "id": "ekonomi",
      "title": "Ekonomi",
      "date": "2026-12-21",
      "dayLabel": "Senin, 21 Desember",
      "session": "Sesi 1 · 07.30–09.00",
      "timeStart": "07.30",
      "durationMinutes": 90,
      "officialFormat": "90 menit · 25 PG + 10 PGK + 5 uraian",
      "topics": [
        {
          "title": "Bab 1: Ruang Lingkup sesuai Kisi-Kisi",
          "subtopics": [
            {
              "name": "Nama Submateri 1.1",
              "summary": "Penjelasan konsep dasar dari nol agar pemula langsung paham.",
              "points": [
                "<strong>Arti Variabel / Konsep:</strong> Jelaskan tiap huruf rumus atau klasifikasi materi secara rinci."
              ],
              "formulas": [
                "Rumus: Y = C + I + G + (X − M)\\n↳ Hafalan: 'Yang Cuan Investasi, Grosir (eXpor − Modal)'"
              ],
              "example": "Contoh soal beserta substitusi angka dan langkah penyelesaian dari awal.",
              "tip": "Tips jitu menaklukkan indikator soal ini saat ujian."
            }
          ]
        }
      ]
    }
  ],
  "questions": {
    "ekonomi": [
      {
        "type": "pg",
        "topic": "Nama Bab / Submateri",
        "level": "C4",
        "indicator": "Indikator soal sesuai kisi-kisi",
        "stem": "Teks soal pilihan ganda tunggal...",
        "options": ["Opsi A", "Opsi B", "Opsi C", "Opsi D", "Opsi E"],
        "answer": 0,
        "hafalan": "Jembatan keledai / rumus cepat terkait soal ini",
        "explanation": "Pembahasan full menyeluruh dari nol: konsep dasar, rumus, variabel diketahui, substitusi angka, hasil akhir, dan alasan tiap opsi benar/salah."
      },
      {
        "type": "pgk",
        "topic": "Nama Bab / Submateri",
        "level": "C4",
        "indicator": "Indikator soal sesuai kisi-kisi",
        "stem": "Teks soal pilihan ganda kompleks (pilih lebih dari 1 jawaban benar)...",
        "options": ["Opsi A", "Opsi B", "Opsi C", "Opsi D", "Opsi E"],
        "answers": [0, 2],
        "explanation": "Pembahasan lengkap mengapa opsi A & C benar dan opsi B, D, E salah."
      },
      {
        "type": "uraian",
        "topic": "Nama Bab / Submateri",
        "level": "C5",
        "indicator": "Indikator soal uraian sesuai kisi-kisi",
        "stem": "Pertanyaan uraian...",
        "rubric": "Poin kunci jawaban & rubrik penilaian.",
        "explanation": "Contoh jawaban ideal langkah demi langkah dari awal."
      }
    ]
  }
}

Aturan skema:
- \`answer\` (untuk \`pg\`) dan \`answers\` (untuk \`pgk\`) memakai index 0-based (0 = opsi pertama).
- Key di \`questions\` harus sama persis dengan \`id\` di \`subjects\`.
- Jika tidak perlu mengubah header utama web, \`meta\` boleh dihilangkan.`;
  }

  function extractJsonFromText(rawText) {
    const text = String(rawText || '').trim();
    if (!text) throw new Error('Teks JSON masih kosong. Tempel respon dari ChatGPT / Gemini terlebih dahulu.');
    const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenceMatch ? fenceMatch[1].trim() : text;
    try {
      return JSON.parse(candidate);
    } catch (e) {
      const firstBrace = candidate.indexOf('{');
      const lastBrace = candidate.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
      }
      throw new Error('Format JSON tidak valid: ' + e.message);
    }
  }

  function normalizeImportedPayload(parsed) {
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Root JSON harus berupa object { ... }.');
    }
    const subjects = Array.isArray(parsed.subjects) ? parsed.subjects : [];
    const questions = parsed.questions && typeof parsed.questions === 'object' ? parsed.questions : {};
    const questionsBySlug = {};
    Object.keys(questions).forEach((k) => {
      const sk = slugify(k);
      if (!questionsBySlug[sk] || (Array.isArray(questions[k]) && questions[k].length)) {
        questionsBySlug[sk] = questions[k];
      }
    });

    const normalizedSubjects = subjects.map((s, idx) => {
      const id = slugify(s.id || s.title || `mapel-${idx + 1}`);
      const qs = Array.isArray(questions[id])
        ? questions[id]
        : (Array.isArray(questions[s.id])
          ? questions[s.id]
          : (Array.isArray(questionsBySlug[id])
            ? questionsBySlug[id]
            : (Array.isArray(s.questions) ? s.questions : [])));
      const dur = Number(s.durationMinutes) > 0 ? Number(s.durationMinutes) : 90;

      return {
        id,
        title: String(s.title || `Mata Pelajaran ${idx + 1}`).trim(),
        date: String(s.date || new Date().toISOString().slice(0, 10)).trim(),
        dayLabel: String(s.dayLabel || 'Jadwal Ujian').trim(),
        session: String(s.session || 'Sesi 1 · 07.30–09.00').trim(),
        timeStart: String(s.timeStart || '07.30').trim(),
        durationMinutes: dur,
        officialFormat: String(s.officialFormat || formatOfficialSummary(dur, qs)).trim(),
        topics: Array.isArray(s.topics) ? s.topics.map((t, tIdx) => ({
          title: String(t.title || `Bab ${tIdx + 1}`).trim(),
          subtopics: Array.isArray(t.subtopics) ? t.subtopics.map((st, stIdx) => ({
            name: String(st.name || `Subtopik ${stIdx + 1}`).trim(),
            summary: String(st.summary || '').trim(),
            points: Array.isArray(st.points) ? st.points.map(String) : [],
            formulas: Array.isArray(st.formulas) ? st.formulas.map(String) : [],
            example: String(st.example || '').trim(),
            tip: String(st.tip || '').trim()
          })) : []
        })) : []
      };
    });

    const normalizedQuestions = {};
    const normalizeQList = (list) => (Array.isArray(list) ? list.map((q, qIdx) => {
      const type = (q.type === 'uraian' || q.type === 'essay') ? 'uraian' : (q.type === 'pgk' ? 'pgk' : 'pg');
      const base = {
        no: Number(q.no) > 0 ? Number(q.no) : qIdx + 1,
        type,
        topic: String(q.topic || '').trim(),
        stem: String(q.stem || '').trim(),
        explanation: String(q.explanation || '').trim()
      };
      if (q.level) base.level = String(q.level).trim();
      if (q.indicator) base.indicator = String(q.indicator).trim();
      if (q.hafalan) base.hafalan = String(q.hafalan).trim();
      if (type === 'uraian') {
        base.rubric = String(q.rubric || '').trim();
      } else if (type === 'pgk') {
        base.options = Array.isArray(q.options) ? q.options.map(String) : ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D', 'Opsi E'];
        const rawAnswers = Array.isArray(q.answers) ? q.answers.map(parseAnswerIndex) : [0];
        base.answers = Array.from(new Set(rawAnswers));
      } else {
        base.options = Array.isArray(q.options) ? q.options.map(String) : ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D', 'Opsi E'];
        base.answer = parseAnswerIndex(q.answer);
      }
      return base;
    }) : []);

    normalizedSubjects.forEach((s) => {
      const origSubject = subjects.find((x, idx) => slugify(x.id || x.title || `mapel-${idx + 1}`) === s.id);
      const rawQ = (Array.isArray(questions[s.id]) && questions[s.id])
        || (origSubject && Array.isArray(questions[origSubject.id]) && questions[origSubject.id])
        || (Array.isArray(questionsBySlug[s.id]) && questionsBySlug[s.id])
        || (origSubject && Array.isArray(origSubject.questions) && origSubject.questions)
        || [];
      normalizedQuestions[s.id] = normalizeQList(rawQ);
    });

    Object.keys(questions).forEach((k) => {
      const normKey = slugify(k);
      if (!normalizedQuestions[normKey] || !normalizedQuestions[normKey].length) {
        normalizedQuestions[normKey] = normalizeQList(questions[k]);
      }
    });

    return {
      meta: parsed.meta && typeof parsed.meta === 'object' ? parsed.meta : null,
      subjects: normalizedSubjects,
      questions: normalizedQuestions
    };
  }

  // ---------------- SHARE CODE (UJIAN BARENG) ----------------
  function bytesToBase64Url(bytes) {
    let bin = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(b64u) {
    let b64 = b64u.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  const B16384_OFFSET = 0x4e00;
  const B16384_PAD = 0x8e00;

  function bytesToBase16384(bytes) {
    let out = '';
    let buf = 0;
    let bits = 0;
    for (let i = 0; i < bytes.length; i++) {
      buf = (buf << 8) | bytes[i];
      bits += 8;
      while (bits >= 14) {
        bits -= 14;
        out += String.fromCharCode(B16384_OFFSET + ((buf >> bits) & 0x3fff));
        buf &= (1 << bits) - 1;
      }
    }
    if (bits > 0) {
      const padBits = 14 - bits;
      out += String.fromCharCode(B16384_OFFSET + ((buf << padBits) & 0x3fff));
      if (padBits >= 8) out += String.fromCharCode(B16384_PAD);
    }
    return out;
  }

  function base16384ToBytes(str) {
    if (!str) return new Uint8Array(0);
    const hasPad = str.charCodeAt(str.length - 1) === B16384_PAD;
    const dataLen = hasPad ? str.length - 1 : str.length;
    const outLen = Math.floor((dataLen * 14) / 8) - (hasPad ? 1 : 0);
    const out = new Uint8Array(Math.max(0, outLen));
    let buf = 0;
    let bits = 0;
    let pos = 0;
    for (let i = 0; i < dataLen; i++) {
      const code = str.charCodeAt(i) - B16384_OFFSET;
      if (code < 0 || code >= 16384) {
        throw new Error('Kode CBT2 rusak atau karakter terpotong.');
      }
      buf = (buf << 14) | code;
      bits += 14;
      while (bits >= 8 && pos < outLen) {
        bits -= 8;
        out[pos++] = (buf >> bits) & 0xff;
        buf &= (1 << bits) - 1;
      }
    }
    return out;
  }

  function trimTrailingEmpty(arr) {
    let end = arr.length;
    while (end > 0) {
      const v = arr[end - 1];
      const empty = v === '' || v === null || v === undefined || (Array.isArray(v) && v.length === 0);
      if (!empty) break;
      end--;
    }
    return arr.slice(0, end);
  }

  function packSharePayload(payload, opts = {}) {
    const compactOnly = Boolean(opts.compactOnly);
    const metaIn = payload?.meta && typeof payload.meta === 'object' ? payload.meta : null;
    let packedMeta = 0;
    if (metaIn) {
      const m = trimTrailingEmpty([
        metaIn.brandTitle && metaIn.brandTitle !== DEFAULT_META.brandTitle ? metaIn.brandTitle : '',
        metaIn.title && metaIn.title !== DEFAULT_META.title ? metaIn.title : '',
        metaIn.subtitle && metaIn.subtitle !== DEFAULT_META.subtitle ? metaIn.subtitle : '',
        metaIn.scheduleRange && metaIn.scheduleRange !== DEFAULT_META.scheduleRange ? metaIn.scheduleRange : ''
      ]);
      if (m.length) packedMeta = m;
    }

    const subjectsList = Array.isArray(payload?.subjects) ? payload.subjects : [];
    const questionsObj = payload?.questions && typeof payload.questions === 'object' ? payload.questions : {};

    const packedSubjects = subjectsList.map((s) => trimTrailingEmpty([
      s.id || '',
      s.title || '',
      s.date || '',
      s.dayLabel || '',
      s.session || '',
      s.timeStart || '',
      Number(s.durationMinutes) && Number(s.durationMinutes) !== 90 ? Number(s.durationMinutes) : '',
      s.officialFormat || '',
      compactOnly ? [] : (s.topics || []).map((t) => [
        t.title || '',
        (t.subtopics || []).map((st) => trimTrailingEmpty([
          st.name || '',
          st.summary || '',
          st.points || [],
          st.formulas || [],
          st.example || '',
          st.tip || ''
        ]))
      ])
    ]));

    const packedQuestions = subjectsList.map((s) => {
      const qList = Array.isArray(questionsObj[s.id]) ? questionsObj[s.id] : [];
      return qList.map((q, idx) => {
        const typeCode = (q.type === 'uraian' || q.type === 'essay') ? 2 : (q.type === 'pgk' ? 1 : 0);
        const optOrRubric = typeCode === 2 ? (q.rubric || '') : (q.options || []);
        const ans = typeCode === 2 ? '' : (typeCode === 1 ? (q.answers || []) : (q.answer ?? 0));
        const customNo = Number(q.no) > 0 && Number(q.no) !== idx + 1 ? Number(q.no) : '';
        if (compactOnly) {
          return trimTrailingEmpty([typeCode, q.stem || '', optOrRubric, ans, '', '', q.level || '', '', '', customNo]);
        }
        return trimTrailingEmpty([
          typeCode,
          q.stem || '',
          optOrRubric,
          ans,
          q.explanation || '',
          q.topic || '',
          q.level || '',
          q.indicator || '',
          q.hafalan || '',
          customNo
        ]);
      });
    });

    return [packedMeta, packedSubjects, packedQuestions];
  }

  function unpackSharePayload(packed) {
    const [packedMeta, packedSubjects, packedQuestions] = packed;
    let meta = null;
    if (Array.isArray(packedMeta) && packedMeta.length) {
      meta = {};
      if (packedMeta[0]) meta.brandTitle = packedMeta[0];
      if (packedMeta[1]) meta.title = packedMeta[1];
      if (packedMeta[2]) meta.subtitle = packedMeta[2];
      if (packedMeta[3]) meta.scheduleRange = packedMeta[3];
    }

    const subjects = (Array.isArray(packedSubjects) ? packedSubjects : []).map((s) => ({
      id: s[0] || '',
      title: s[1] || '',
      date: s[2] || '',
      dayLabel: s[3] || '',
      session: s[4] || '',
      timeStart: s[5] || '',
      durationMinutes: Number(s[6]) > 0 ? Number(s[6]) : 90,
      officialFormat: s[7] || '',
      topics: (Array.isArray(s[8]) ? s[8] : []).map((t) => ({
        title: t[0] || '',
        subtopics: (Array.isArray(t[1]) ? t[1] : []).map((st) => ({
          name: st[0] || '',
          summary: st[1] || '',
          points: Array.isArray(st[2]) ? st[2] : [],
          formulas: Array.isArray(st[3]) ? st[3] : [],
          example: st[4] || '',
          tip: st[5] || ''
        }))
      }))
    }));

    const questions = {};
    subjects.forEach((s, sIdx) => {
      const qArr = Array.isArray(packedQuestions?.[sIdx]) ? packedQuestions[sIdx] : [];
      questions[s.id] = qArr.map((q, qIdx) => {
        const typeCode = q[0];
        const type = typeCode === 2 ? 'uraian' : (typeCode === 1 ? 'pgk' : 'pg');
        const obj = {
          no: Number(q[9]) > 0 ? Number(q[9]) : qIdx + 1,
          type,
          stem: q[1] || '',
          explanation: q[4] || '',
          topic: q[5] || ''
        };
        if (q[6]) obj.level = q[6];
        if (q[7]) obj.indicator = q[7];
        if (q[8]) obj.hafalan = q[8];
        if (type === 'uraian') {
          obj.rubric = q[2] || '';
        } else if (type === 'pgk') {
          obj.options = Array.isArray(q[2]) ? q[2] : [];
          obj.answers = Array.isArray(q[3]) ? q[3] : [];
        } else {
          obj.options = Array.isArray(q[2]) ? q[2] : [];
          obj.answer = q[3] ?? 0;
        }
        return obj;
      });
    });

    return { meta, subjects, questions };
  }

  async function compressBytes(bytes, format) {
    const cs = new CompressionStream(format);
    const writer = cs.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function decompressBytes(bytes, format) {
    const ds = new DecompressionStream(format);
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const text = await new Response(ds.readable).text();
    return JSON.parse(text);
  }

  async function encodeShareCode(payload, opts = {}) {
    if (typeof CompressionStream === 'function') {
      try {
        const packedBytes = new TextEncoder().encode(JSON.stringify(packSharePayload(payload, opts)));
        const compressed = await compressBytes(packedBytes, 'deflate-raw');
        return 'CBT2.' + bytesToBase16384(compressed);
      } catch {
        // Fallback to CBT1 gzip+base64url if deflate-raw is unavailable
        const jsonBytes = new TextEncoder().encode(JSON.stringify(payload));
        const compressed = await compressBytes(jsonBytes, 'gzip');
        return 'CBT1.' + bytesToBase64Url(compressed);
      }
    }
    const jsonBytes = new TextEncoder().encode(JSON.stringify(payload));
    return 'CBT0.' + bytesToBase64Url(jsonBytes);
  }

  async function decodeShareCode(rawCode) {
    const trimmed = String(rawCode || '').trim();
    if (!trimmed) throw new Error('Kode ujian masih kosong.');
    if (trimmed.startsWith('{')) return JSON.parse(trimmed);

    const clean = trimmed.replace(/\s+/g, '');

    if (clean.startsWith('CBT2.')) {
      if (typeof DecompressionStream !== 'function') {
        throw new Error('Browser ini tidak mendukung dekompresi CBT2. Gunakan Chrome/Safari/Edge versi terbaru.');
      }
      const bytes = base16384ToBytes(clean.slice(5));
      const packed = await decompressBytes(bytes, 'deflate-raw');
      return unpackSharePayload(packed);
    }

    if (clean.startsWith('CBT1.')) {
      if (typeof DecompressionStream !== 'function') {
        throw new Error('Browser ini tidak mendukung dekompresi CBT1. Gunakan Chrome/Safari/Edge versi terbaru.');
      }
      const bytes = base64UrlToBytes(clean.slice(5));
      return decompressBytes(bytes, 'gzip');
    }

    if (clean.startsWith('CBT0.')) {
      const bytes = base64UrlToBytes(clean.slice(5));
      return JSON.parse(new TextDecoder().decode(bytes));
    }

    throw new Error('Format kode tidak dikenali. Pastikan kode diawali CBT2., CBT1., atau CBT0.');
  }

  // ---------------- MODAL UI ----------------
  const els = {
    modal: document.getElementById('builderModal'),
    btnClose: document.getElementById('btnCloseBuilder'),
    tabs: () => document.querySelectorAll('[data-builder-tab]'),
    panelAi: document.getElementById('builderPanelAi'),
    panelCode: document.getElementById('builderPanelCode'),
    dropdown: document.getElementById('aiModeDropdown'),
    dropdownBtn: document.getElementById('aiModeDropdownBtn'),
    dropdownText: document.getElementById('aiModeDropdownText'),
    dropdownMenu: document.getElementById('aiModeDropdownMenu'),
    aiPromptPreview: document.getElementById('aiPromptPreview'),
    btnCopyPrompt: document.getElementById('btnCopyPrompt'),
    aiJsonInput: document.getElementById('aiJsonInput'),
    btnImportSubmit: document.getElementById('btnImportSubmit'),
    aiPreviewStatus: document.getElementById('aiPreviewStatus'),
    shareCodeInput: document.getElementById('shareCodeInput'),
    btnImportCode: document.getElementById('btnImportCode'),
    codeImportStatus: document.getElementById('codeImportStatus'),
    shareSubjectList: document.getElementById('shareSubjectList'),
    btnToggleAllShare: document.getElementById('btnToggleAllShare'),
    shareCompactOnly: document.getElementById('shareCompactOnly'),
    btnGenerateShareCode: document.getElementById('btnGenerateShareCode'),
    btnCopyShareCode: document.getElementById('btnCopyShareCode'),
    shareCodeOutput: document.getElementById('shareCodeOutput'),
    codeExportStatus: document.getElementById('codeExportStatus')
  };

  let currentMode = 'add_subjects';
  let currentBuilderTab = 'ai';

  function updateShareToggleLabel() {
    if (!els.btnToggleAllShare || !els.shareSubjectList) return;
    const boxes = Array.from(els.shareSubjectList.querySelectorAll('input[type="checkbox"]'));
    const allChecked = boxes.length > 0 && boxes.every((b) => b.checked);
    els.btnToggleAllShare.textContent = allChecked ? 'Kosongkan' : 'Pilih Semua';
    els.btnToggleAllShare.disabled = boxes.length === 0;
  }

  function renderShareSubjectOptions() {
    if (!els.shareSubjectList) return;
    const existingBoxes = Array.from(els.shareSubjectList.querySelectorAll('input[type="checkbox"]'));
    const prevKnown = new Set(existingBoxes.map((b) => b.value));
    const prevChecked = new Set(existingBoxes.filter((b) => b.checked).map((b) => b.value));

    els.shareSubjectList.innerHTML = '';
    if (!window.SAS_SUBJECTS.length) {
      els.shareSubjectList.innerHTML = '<span class="builder-empty">Belum ada mapel tersimpan.</span>';
      updateShareToggleLabel();
      return;
    }

    window.SAS_SUBJECTS.forEach((s) => {
      const qCount = Array.isArray(window.SAS_QUESTIONS[s.id]) ? window.SAS_QUESTIONS[s.id].length : (s.questions?.length || 0);
      const chip = document.createElement('label');
      chip.className = 'builder-share-chip';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = s.id;
      cb.checked = prevKnown.has(s.id) ? prevChecked.has(s.id) : true;
      cb.addEventListener('change', updateShareToggleLabel);

      const titleSpan = document.createElement('span');
      titleSpan.textContent = s.title;

      const countEl = document.createElement('small');
      countEl.textContent = `${qCount} soal`;

      chip.appendChild(cb);
      chip.appendChild(titleSpan);
      chip.appendChild(countEl);
      els.shareSubjectList.appendChild(chip);
    });

    updateShareToggleLabel();
  }

  function switchBuilderTab(tabName) {
    currentBuilderTab = tabName === 'code' ? 'code' : 'ai';
    els.tabs().forEach((btn) => {
      const on = btn.dataset.builderTab === currentBuilderTab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    if (els.panelAi) els.panelAi.hidden = currentBuilderTab !== 'ai';
    if (els.panelCode) els.panelCode.hidden = currentBuilderTab !== 'code';
    if (currentBuilderTab === 'code') renderShareSubjectOptions();
    setDropdownOpen(false);
  }

  function renderModeDropdown() {
    if (!els.dropdownMenu || !els.dropdownText) return;
    const active = AI_MODES.find((m) => m.id === currentMode) || AI_MODES[0];
    els.dropdownText.textContent = active.label;
    els.dropdownMenu.innerHTML = '';
    AI_MODES.forEach((m) => {
      const item = document.createElement('button');
      item.type = 'button';
      const isSelected = m.id === currentMode;
      item.className = `custom-dropdown-item${isSelected ? ' is-selected' : ''}`;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(isSelected));
      item.innerHTML = `<span>${m.label}</span>${isSelected ? '<span aria-hidden="true">✓</span>' : ''}`;
      item.addEventListener('click', () => {
        currentMode = m.id;
        setDropdownOpen(false);
        renderModeDropdown();
        refreshPromptPreview();
      });
      els.dropdownMenu.appendChild(item);
    });
  }

  function setDropdownOpen(open) {
    if (!els.dropdownMenu || !els.dropdownBtn) return;
    els.dropdownMenu.hidden = !open;
    els.dropdownBtn.setAttribute('aria-expanded', String(open));
  }

  function refreshPromptPreview() {
    if (!els.aiPromptPreview) return;
    els.aiPromptPreview.value = buildAIPrompt(currentMode);
  }

  function openModal(tab = 'ai') {
    if (!els.modal) return;
    els.modal.hidden = false;
    setDropdownOpen(false);
    renderModeDropdown();
    refreshPromptPreview();
    switchBuilderTab(tab);
  }

  function closeModal() {
    if (els.modal) els.modal.hidden = true;
    setDropdownOpen(false);
  }

  function bindEvents() {
    if (!els.modal) return;

    els.btnClose?.addEventListener('click', closeModal);
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeModal();
      else if (els.dropdown && !els.dropdown.contains(e.target)) setDropdownOpen(false);
    });

    els.tabs().forEach((btn) => {
      btn.addEventListener('click', () => switchBuilderTab(btn.dataset.builderTab));
    });

    els.dropdownBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdownOpen(els.dropdownMenu.hidden);
    });

    els.btnCopyPrompt?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(els.aiPromptPreview.value);
        const orig = els.btnCopyPrompt.textContent;
        els.btnCopyPrompt.textContent = 'Tersalin!';
        setTimeout(() => { els.btnCopyPrompt.textContent = orig; }, 1800);
      } catch {
        els.aiPromptPreview.select();
        document.execCommand('copy');
      }
    });

    function mergeValidatedPayload(validated) {
      validated.subjects.forEach((incoming) => {
        const idx = window.SAS_SUBJECTS.findIndex((s) => s.id === incoming.id);
        if (idx >= 0) window.SAS_SUBJECTS[idx] = incoming;
        else window.SAS_SUBJECTS.push(incoming);
      });
      Object.entries(validated.questions).forEach(([subId, qList]) => {
        if (!qList.length) return;
        window.SAS_QUESTIONS[subId] = qList;
        const existing = window.SAS_SUBJECTS.find((s) => s.id === subId);
        if (!existing) {
          const dur = 90;
          window.SAS_SUBJECTS.push({
            id: subId,
            title: titleFromSlug(subId),
            date: new Date().toISOString().slice(0, 10),
            dayLabel: 'Jadwal Ujian',
            session: 'Sesi 1 · 07.30–09.00',
            timeStart: '07.30',
            durationMinutes: dur,
            officialFormat: formatOfficialSummary(dur, qList),
            topics: []
          });
        } else if (!validated.subjects.some((s) => s.id === subId)) {
          existing.officialFormat = formatOfficialSummary(existing.durationMinutes || 90, qList);
        }
      });
    }

    els.btnImportSubmit?.addEventListener('click', () => {
      try {
        const parsed = extractJsonFromText(els.aiJsonInput.value);
        const validated = normalizeImportedPayload(parsed);
        const totalSub = validated.subjects.length;
        const totalTopics = validated.subjects.reduce((acc, s) => acc + (s.topics?.length || 0), 0);
        const totalQ = Object.values(validated.questions).reduce((acc, arr) => acc + arr.length, 0);

        if (!totalSub && !totalQ) {
          throw new Error('JSON tidak berisi data mapel atau soal yang valid.');
        }

        if (currentMode === 'replace_all') {
          if (!totalSub) {
            throw new Error('Untuk mode Ganti Semua, JSON harus berisi minimal 1 mapel di dalam "subjects".');
          }
          window.SAS_SUBJECTS.length = 0;
          validated.subjects.forEach((s) => window.SAS_SUBJECTS.push(s));
          Object.keys(window.SAS_QUESTIONS).forEach((k) => delete window.SAS_QUESTIONS[k]);
          Object.entries(validated.questions).forEach(([subId, qList]) => {
            window.SAS_QUESTIONS[subId] = qList;
          });
        } else {
          mergeValidatedPayload(validated);
        }

        persistCurrentState(validated.meta || undefined);
        renderShareSubjectOptions();
        const savedSubCount = totalSub || Object.keys(validated.questions).filter((k) => validated.questions[k].length).length;
        els.aiPreviewStatus.className = 'builder-status is-ok';
        els.aiPreviewStatus.innerHTML = `<strong>Berhasil disimpan!</strong> (${savedSubCount} mapel, ${totalTopics} bab materi, ${totalQ} soal tersimpan ke localStorage).`;
        els.aiJsonInput.value = '';
      } catch (err) {
        els.aiPreviewStatus.className = 'builder-status is-err';
        els.aiPreviewStatus.textContent = err.message;
      }
    });

    // Ujian Bareng: Import dari Kode
    els.btnImportCode?.addEventListener('click', async () => {
      try {
        const parsed = await decodeShareCode(els.shareCodeInput.value);
        const validated = normalizeImportedPayload(parsed);
        const totalSub = validated.subjects.length;
        const totalTopics = validated.subjects.reduce((acc, s) => acc + (s.topics?.length || 0), 0);
        const totalQ = Object.values(validated.questions).reduce((acc, arr) => acc + arr.length, 0);

        if (!totalSub && !totalQ) {
          throw new Error('Kode tidak berisi data mapel atau soal yang valid.');
        }

        mergeValidatedPayload(validated);

        persistCurrentState(validated.meta || undefined);
        renderShareSubjectOptions();
        const savedSubCount = totalSub || Object.keys(validated.questions).filter((k) => validated.questions[k].length).length;
        els.codeImportStatus.className = 'builder-status is-ok';
        els.codeImportStatus.innerHTML = `<strong>Berhasil bergabung!</strong> Ditambahkan <b>${savedSubCount}</b> mapel, <b>${totalTopics}</b> bab materi, dan <b>${totalQ}</b> soal ke perangkatmu.`;
        els.shareCodeInput.value = '';
      } catch (err) {
        els.codeImportStatus.className = 'builder-status is-err';
        els.codeImportStatus.textContent = err.message || 'Kode ujian tidak valid.';
      }
    });

    els.btnToggleAllShare?.addEventListener('click', () => {
      if (!els.shareSubjectList) return;
      const boxes = Array.from(els.shareSubjectList.querySelectorAll('input[type="checkbox"]'));
      const allChecked = boxes.length > 0 && boxes.every((b) => b.checked);
      boxes.forEach((b) => { b.checked = !allChecked; });
      updateShareToggleLabel();
    });

    // Ujian Bareng: Buat Kode dari Ujian Saat Ini
    els.btnGenerateShareCode?.addEventListener('click', async () => {
      try {
        if (!window.SAS_SUBJECTS.length) {
          throw new Error('Belum ada mapel untuk dibagikan. Tambahkan ujian via AI terlebih dahulu.');
        }
        const selectedIds = els.shareSubjectList
          ? Array.from(els.shareSubjectList.querySelectorAll('input[type="checkbox"]:checked')).map((b) => b.value)
          : window.SAS_SUBJECTS.map((s) => s.id);
        const selectedSet = new Set(selectedIds);
        const targetSubjects = window.SAS_SUBJECTS.filter((s) => selectedSet.has(s.id));
        if (!targetSubjects.length) {
          throw new Error('Pilih minimal 1 mapel yang ingin dibagikan.');
        }
        const compactOnly = Boolean(els.shareCompactOnly && els.shareCompactOnly.checked);
        const targetQuestions = {};
        targetSubjects.forEach((s) => {
          targetQuestions[s.id] = window.SAS_QUESTIONS[s.id] || s.questions || [];
        });
        const includeAll = targetSubjects.length === window.SAS_SUBJECTS.length;
        const payload = {
          meta: includeAll ? getCurrentMeta() : null,
          subjects: targetSubjects.map((s) => {
            const copy = deepClone(s);
            delete copy.questions;
            return copy;
          }),
          questions: targetQuestions
        };
        const code = await encodeShareCode(payload, { compactOnly });
        const totalQ = Object.values(targetQuestions).reduce((acc, arr) => acc + (arr?.length || 0), 0);
        els.shareCodeOutput.value = code;
        els.btnCopyShareCode.disabled = false;
        els.codeExportStatus.className = 'builder-status is-ok';
        els.codeExportStatus.innerHTML = `<strong>Kode siap dibagikan!</strong> Berisi <b>${targetSubjects.length}</b> mapel &amp; <b>${totalQ}</b> soal (<b>${code.length.toLocaleString('id-ID')}</b> karakter${compactOnly ? ' · mode super ringkas' : ''}). Klik <b>Salin Kode</b> lalu kirim ke temanmu.`;
      } catch (err) {
        els.codeExportStatus.className = 'builder-status is-err';
        els.codeExportStatus.textContent = err.message;
      }
    });

    els.btnCopyShareCode?.addEventListener('click', async () => {
      if (!els.shareCodeOutput.value) return;
      try {
        await navigator.clipboard.writeText(els.shareCodeOutput.value);
        const orig = els.btnCopyShareCode.textContent;
        els.btnCopyShareCode.textContent = 'Tersalin!';
        setTimeout(() => { els.btnCopyShareCode.textContent = orig; }, 1800);
      } catch {
        els.shareCodeOutput.select();
        document.execCommand('copy');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    const meta = getCurrentMeta();
    if (typeof window.onSASDataChanged === 'function') window.onSASDataChanged(meta);
  });

  window.SASExamBuilder = {
    openModal,
    closeModal,
    getCurrentMeta,
    deleteSubject
  };
})();
