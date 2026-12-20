// =============================================================================
// Drilling CPNS 2027 — Calm Studio Engine (v5.0)
// Fokus 100% Latihan HOTS TIU, TWK, TKP (KepmenPANRB 674/2026)
// =============================================================================
(function () {
  const G = window.DRILL_GENERATORS;
  const CURATED_BANKS = window.CURATED_BANKS || {};
  const KAMUS = window.KAMUS_POLA || {};
  const LETTERS = G.LETTERS;

  const KEYS = {
    STATS: 'skd_wb_stats_v3',
    SEEN: 'skd_wb_seen_v3',
    VAULT: 'skd_wb_vault_v3',
    QUAD: 'skd_wb_quad_v3',
    STREAK: 'skd_wb_streak_v3',
    THEME: 'skd_wb_theme_v3'
  };

  const SRS_DAYS = [1, 3, 7, 14];

  // ===========================================================================
  // SEEN QUEUE & HYBRID BUILDERS
  // ===========================================================================
  let seenMemory = {};
  function loadSeenMap() {
    try {
      const raw = localStorage.getItem(KEYS.SEEN);
      if (raw) { seenMemory = JSON.parse(raw); return seenMemory; }
    } catch (e) {}
    return seenMemory;
  }
  function saveSeenMap(map) {
    seenMemory = map;
    try { localStorage.setItem(KEYS.SEEN, JSON.stringify(map)); } catch (e) {}
  }
  function drawUnseenCurated(topicId, n) {
    const bank = CURATED_BANKS[topicId] || [];
    if (!bank.length || n <= 0) return [];
    const map = loadSeenMap();
    let seenSet = new Set(Array.isArray(map[topicId]) ? map[topicId] : []);
    const unseen = bank.filter(q => !seenSet.has(q.id));
    let picked = [];
    if (unseen.length >= n) {
      picked = G.shuffle(unseen).slice(0, n);
    } else {
      picked = G.shuffle(unseen);
      const pickedIds = new Set(picked.map(q => q.id));
      const refill = G.shuffle(bank.filter(q => !pickedIds.has(q.id))).slice(0, Math.max(0, n - picked.length));
      picked = picked.concat(refill);
      seenSet = new Set();
    }
    picked.forEach(q => seenSet.add(q.id));
    map[topicId] = Array.from(seenSet);
    saveSeenMap(map);
    return picked.map(G.shuffleQuestionOptions);
  }
  function buildHybridDSSet(n) {
    const procCount = Math.ceil(n * 0.5);
    const curCount = n - procCount;
    return G.shuffle(
      G.buildProceduralSet(G.generateDSQuestion, procCount, 7)
        .concat(drawUnseenCurated('tiu-ds', curCount))
    );
  }

  // ===========================================================================
  // 13 MATERI LATIHAN HOTS (TIU · TWK · TKP)
  // ===========================================================================
  const TOPICS = [
    {
      id: 'tiu-analitis-pro', subtest: 'TIU',
      title: 'Penalaran Analitis & Urutan',
      desc: 'Latihan urutan posisi, kotak angka bersyarat "hanya", dan tabel seleksi dua tahap.',
      targetSec: 50, infinite: true, countLabel: 'Soal acak tak terbatas',
      buildSet: (n) => G.buildProceduralSet(G.generateAnalitisProseduralQuestion, n, 4)
    },
    {
      id: 'tiu-fig-anaser', subtest: 'TIU',
      title: 'Figural Analogi & Serial Gambar',
      desc: 'Pola rotasi gambar, perubahan warna, jumlah sisi bangun, dan kelanjutan pola.',
      targetSec: 40, infinite: true, countLabel: 'Soal gambar tak terbatas',
      buildSet: (n) => G.buildProceduralSet(G.generateFiguralAnalogySerialQuestion, n, 6)
    },
    {
      id: 'tiu-matrix', subtest: 'TIU',
      title: 'Matriks Gambar 3×3',
      desc: 'Menebak gambar kosong pada pola baris dan kolom 3×3 sesuai kisi-kisi terbaru.',
      targetSec: 45, infinite: true, countLabel: 'Soal gambar tak terbatas',
      buildSet: (n) => G.buildProceduralSet(G.generateMatrixFiguralQuestion, n, 6)
    },
    {
      id: 'tiu-ds', subtest: 'TIU',
      title: 'Kecukupan Data & Perbandingan',
      desc: 'Kecukupan data 5 opsi baku & perbandingan 2–3 nilai dengan jebakan nol, negatif, serta pecahan.',
      targetSec: 55, infinite: true, countLabel: 'Acak + 35 soal HOTS',
      buildSet: (n) => buildHybridDSSet(n)
    },
    {
      id: 'tiu-word', subtest: 'TIU',
      title: 'Soal Cerita Hitungan',
      desc: 'Berpapasan & menyusul, tambahan pekerja proyek, diskon ganda, dan rata-rata.',
      targetSec: 50, infinite: true, countLabel: 'Soal acak tak terbatas',
      buildSet: (n) => G.buildProceduralSet(G.generateWordProblemQuestion, n, 5)
    },
    {
      id: 'tiu-induktif', subtest: 'TIU',
      title: 'Silogisme & Penalaran Induktif',
      desc: 'Memperlemah/memperkuat argumen, generalisasi tren data, silogisme kontraposisi, & wacana analitis.',
      targetSec: 55, infinite: false, countLabel: '45 soal HOTS',
      buildSet: (n) => drawUnseenCurated('tiu-induktif', n)
    },
    {
      id: 'tiu-box', subtest: 'TIU',
      title: 'Pola Angka Kotak & Tabel',
      desc: 'Mencari angka tersembunyi di kotak 2×2 dan tabel 4×4 secara cepat.',
      targetSec: 45, infinite: true, countLabel: 'Soal acak tak terbatas',
      buildSet: (n) => G.buildProceduralSet(G.generateBoxOrTableQuestion, n, 8)
    },
    {
      id: 'tiu-equiv', subtest: 'TIU',
      title: 'Berhitung Cepat & Estimasi',
      desc: 'Perkalian setara 4-digit, pendekatan desimal, pecahan campuran, dan persen.',
      targetSec: 40, infinite: true, countLabel: 'Soal acak tak terbatas',
      buildSet: (n) => G.buildProceduralSet(G.generateEquivOpQuestion, n, 6)
    },
    {
      id: 'tiu-series', subtest: 'TIU',
      title: 'Deret Angka & Tabel Urutan',
      desc: 'Deret 2–3 larik, deret pecahan, serta tabel angka menurun hingga negatif.',
      targetSec: 45, infinite: true, countLabel: 'Soal acak tak terbatas',
      buildSet: (n) => G.buildProceduralSet(G.generateSeriesQuestion, n, 8)
    },
    {
      id: 'twk-eyd', subtest: 'TWK',
      title: 'Bahasa Indonesia & EYD V',
      desc: 'Paragraf bernomor (1)–(5), gagasan utama vs penjelas, kalimat efektif, tanda koma, & kata baku.',
      targetSec: 45, infinite: false, countLabel: '40 soal HOTS',
      buildSet: (n) => drawUnseenCurated('twk-eyd', n)
    },
    {
      id: 'twk-konsensus', subtest: 'TWK',
      title: 'Pilar Negara, Integritas & Bela Negara',
      desc: 'Studi kasus HOTS Bhinneka Tunggal Ika, adu Sila, kombinasi 1–5, integritas mutlak, & bela negara.',
      targetSec: 45, infinite: false, countLabel: '45 soal HOTS',
      buildSet: (n) => drawUnseenCurated('twk-konsensus', n)
    },
    {
      id: 'tkp-pelayanan', subtest: 'TKP',
      title: 'Pelayanan Publik & Jejaring Kerja',
      desc: 'Kasus singkat tanpa label aspek dengan 5 opsi setara — latih insting tajam Skor 5 vs Skor 4.',
      targetSec: 35, infinite: false, countLabel: '40 soal HOTS',
      buildSet: (n) => drawUnseenCurated('tkp-pelayanan', n)
    },
    {
      id: 'tkp-tik', subtest: 'TKP',
      title: 'Adaptasi TIK, Profesional & Anti-Radikalisme',
      desc: 'Kasus etika AI/keamanan digital, sosial budaya, profesionalisme, & anti-radikalisme tanpa label aspek.',
      targetSec: 35, infinite: false, countLabel: '40 soal HOTS',
      buildSet: (n) => drawUnseenCurated('tkp-tik', n)
    }
  ];

  // ===========================================================================
  // STATE
  // ===========================================================================
  const state = {
    view: 'beranda',
    lastTab: 'beranda',
    selectedCat: 'tiu',
    drillMode: 'guided', // 'guided' (Mode Belajar) | 'pace' (Uji Kecepatan)
    drillCount: 10,
    clinicTab: 'due',
    kamusTab: 'tiu',

    // Active session
    activeTopic: null,
    isFlash: false,
    isReview: false,
    questions: [],
    currIdx: 0,
    answers: {},
    checked: {},
    clues: {},
    eliminated: {},
    ragu: {},
    qTimes: {},
    qStartMs: 0,
    timerHandle: null,
    lastSummaryWrong: []
  };

  // ===========================================================================
  // LOCAL STORAGE HELPERS
  // ===========================================================================
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function getStats() { return readJSON(KEYS.STATS, {}); }
  function saveStats(s) { writeJSON(KEYS.STATS, s); }

  function getVault() { return readJSON(KEYS.VAULT, {}); }
  function saveVault(v) { writeJSON(KEYS.VAULT, v); }

  function getQuad() {
    return readJSON(KEYS.QUAD, { fastRight: 0, slowRight: 0, fastWrong: 0, slowWrong: 0 });
  }
  function saveQuad(q) { writeJSON(KEYS.QUAD, q); }

  function getStreak() { return readJSON(KEYS.STREAK, { count: 0, lastDate: '' }); }
  function bumpStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const s = getStreak();
    if (s.lastDate === today) return s;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const next = {
      count: s.lastDate === yesterday ? (s.count || 0) + 1 : 1,
      lastDate: today
    };
    writeJSON(KEYS.STREAK, next);
    return next;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatInline(str) {
    // Allow simple **bold** markdown inside question/explanation text safely
    const safe = escapeHtml(str);
    return safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function stripHtml(html) {
    return String(html == null ? '' : html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function getQuestionTextPlain(q) {
    if (!q) return '';
    if (q.question) return q.question;
    return stripHtml(q.stemHtml || '');
  }

  function getQuestionScore(q, optIdx) {
    if (optIdx === undefined || optIdx === null) return 0;
    if (Array.isArray(q.scores)) return Number(q.scores[optIdx]) || 0;
    const keyIdx = q.answer !== undefined ? q.answer : q.correct;
    return optIdx === keyIdx ? 5 : 0;
  }

  function getBestOptionIdx(q) {
    if (Array.isArray(q.scores)) {
      let best = 0;
      for (let i = 1; i < q.scores.length; i++) {
        if (q.scores[i] > q.scores[best]) best = i;
      }
      return best;
    }
    return q.answer !== undefined ? q.answer : q.correct;
  }

  function isCorrectAnswer(q, optIdx) {
    if (optIdx === undefined || optIdx === null) return false;
    return getQuestionScore(q, optIdx) === 5;
  }

  function getTopicMastery(topicId) {
    const st = getStats()[topicId];
    if (!st || !st.total) return null;
    return Math.round((st.correct / st.total) * 100);
  }

  function getDueVaultItems() {
    const now = Date.now();
    const vault = getVault();
    return Object.values(vault).filter(item => item.nextDue && item.nextDue <= now);
  }

  function getRecommendedTopic() {
    const stats = getStats();
    let pick = TOPICS[0];
    let lowest = 101;
    for (const t of TOPICS) {
      const st = stats[t.id];
      const acc = st && st.total ? Math.round((st.correct / st.total) * 100) : -1;
      if (acc === -1) return t; // First unpracticed priority topic
      if (acc < lowest) { lowest = acc; pick = t; }
    }
    return pick;
  }

  // ===========================================================================
  // UI HELPERS: TOAST & MODAL & THEME
  // ===========================================================================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  let modalConfirmCb = null;
  function openModal(title, desc, confirmLabel, onConfirm) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-desc').textContent = desc;
    document.getElementById('modal-confirm').textContent = confirmLabel || 'Lanjutkan';
    modalConfirmCb = onConfirm;
    document.getElementById('confirm-modal').classList.remove('is-hidden');
  }
  function closeModal() {
    document.getElementById('confirm-modal').classList.add('is-hidden');
    modalConfirmCb = null;
  }

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', !!dark);
    const moon = document.getElementById('theme-icon-moon');
    const sun = document.getElementById('theme-icon-sun');
    if (moon) moon.classList.toggle('is-hidden', !!dark);
    if (sun) sun.classList.toggle('is-hidden', !dark);
    writeJSON(KEYS.THEME, dark ? 'dark' : 'light');
  }
  function initTheme() {
    const saved = readJSON(KEYS.THEME, 'light');
    applyTheme(saved === 'dark');
  }
  function toggleTheme() {
    applyTheme(!document.documentElement.classList.contains('dark'));
  }

  // ===========================================================================
  // NAVIGATION
  // ===========================================================================
  function setView(viewName) {
    state.view = viewName;
    const isDrill = viewName === 'drill';

    document.getElementById('main-topbar').classList.toggle('is-hidden', isDrill);
    document.getElementById('drill-topbar').classList.toggle('is-hidden', !isDrill);
    document.getElementById('mobile-nav').classList.toggle('is-hidden', isDrill);

    ['beranda', 'evaluasi', 'ringkasan', 'drill', 'summary'].forEach(v => {
      const el = document.getElementById('view-' + v);
      if (el) el.classList.toggle('is-hidden', v !== viewName);
    });

    if (viewName === 'beranda' || viewName === 'evaluasi' || viewName === 'ringkasan') {
      state.lastTab = viewName;
      document.querySelectorAll('[data-nav]').forEach(btn => {
        btn.classList.toggle('is-active', btn.dataset.nav === viewName);
      });
    }

    if (viewName === 'beranda') renderBeranda();
    if (viewName === 'evaluasi') renderEvaluasi();
    if (viewName === 'ringkasan') renderRingkasan();

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateGlobalChrome() {
    const streak = getStreak();
    const sEl = document.getElementById('nav-streak');
    if (sEl) sEl.textContent = (streak.count || 0) + ' hari';

    const dueCount = getDueVaultItems().length;
    const badge = document.getElementById('nav-eval-badge');
    if (badge) {
      badge.textContent = String(dueCount);
      badge.classList.toggle('is-hidden', dueCount === 0);
    }
  }

  // ===========================================================================
  // VIEW 1: BERANDA
  // ===========================================================================
  function renderBeranda() {
    updateGlobalChrome();
    const stats = getStats();
    let totalDone = 0;
    let totalCorrect = 0;
    Object.values(stats).forEach(s => {
      totalDone += s.total || 0;
      totalCorrect += s.correct || 0;
    });

    const avgAcc = totalDone > 0 ? Math.round((totalCorrect / totalDone) * 100) + '%' : '—';
    const dueItems = getDueVaultItems();
    const recTopic = getRecommendedTopic();

    // Hero copy adapts naturally once user has started
    const titleEl = document.getElementById('hero-title');
    const descEl = document.getElementById('hero-desc');
    const btnLabelEl = document.getElementById('btn-hero-start-label');

    if (totalDone === 0) {
      titleEl.textContent = 'Siap latihan soal CPNS 2027?';
      descEl.textContent = 'Mulai dari 10 soal HOTS sesuai kisi-kisi terbaru. Setiap soal dilengkapi petunjuk bertahap, coret opsi, dan pembahasan cara cepat.';
      btnLabelEl.textContent = 'Mulai Latihan Hari Ini (10 Soal)';
    } else {
      titleEl.textContent = 'Lanjutkan latihanmu hari ini';
      descEl.textContent = 'Materi prioritas berikutnya: ' + recTopic.title + ' (' + recTopic.subtest + ').';
      btnLabelEl.textContent = 'Latih ' + recTopic.subtest + ': ' + state.drillCount + ' Soal';
    }

    document.getElementById('home-total-done').textContent = String(totalDone);
    document.getElementById('home-avg-acc').textContent = avgAcc;
    document.getElementById('home-due-count').textContent = dueItems.length > 0 ? (dueItems.length + ' soal') : 'Belum ada';

    const remBar = document.getElementById('home-reminder-bar');
    if (dueItems.length > 0) {
      remBar.classList.remove('is-hidden');
      document.getElementById('home-reminder-msg').textContent =
        'Ada ' + dueItems.length + ' soal yang siap kamu ulang hari ini agar polanya makin melekat.';
    } else {
      remBar.classList.add('is-hidden');
    }

    // Update mode helper text
    const helper = document.getElementById('mode-helper-text');
    if (state.drillMode === 'guided') {
      helper.textContent = 'Mode Belajar: dilengkapi petunjuk bertahap, coret opsi, dan pembahasan langsung tiap soal.';
    } else {
      helper.textContent = 'Uji Kecepatan: kerjakan seluruh soal beruntun tanpa petunjuk, lalu lihat pembahasan di akhir sesi.';
    }

    renderTopicGrid();
  }

  function renderTopicGrid() {
    const container = document.getElementById('topic-list');
    const filtered = state.selectedCat === 'all'
      ? TOPICS
      : TOPICS.filter(t => t.subtest.toLowerCase() === state.selectedCat);

    container.innerHTML = filtered.map(topic => {
      const catCls = 'is-' + topic.subtest.toLowerCase();
      const acc = getTopicMastery(topic.id);
      const st = getStats()[topic.id];
      const done = st ? (st.total || 0) : 0;
      const pct = acc === null ? 0 : acc;
      const progText = acc === null ? 'Belum dicoba' : (acc + '% benar · ' + done + ' soal');

      return `
        <button type="button" class="topic-card" data-topic-id="${topic.id}">
          <div class="topic-card-top">
            <span class="cat-badge ${catCls}">${topic.subtest}</span>
            <span class="topic-meta-right">Target &plusmn;${topic.targetSec} dtk/soal</span>
          </div>
          <div class="topic-card-title">${escapeHtml(topic.title)}</div>
          <div class="topic-card-desc">${escapeHtml(topic.desc)}</div>
          <div class="topic-card-foot">
            <div class="topic-prog-wrap">
              <div class="topic-prog-track"><div class="topic-prog-fill" style="width:${pct}%"></div></div>
              <span class="topic-prog-label">${progText}</span>
            </div>
            <span class="topic-start-cue">
              Mulai
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </div>
        </button>
      `;
    }).join('');
  }

  // ===========================================================================
  // VIEW 2: EVALUASI
  // ===========================================================================
  const WEEKLY_TIPS = [
    'Minggu: Ulangi catatan soal yang keliru selama 10 menit, lalu istirahat.',
    'Senin: Fokus pemanasan hitung cepat & penalaran analitis TIU.',
    'Selasa: Latih figural gambar 3×3 & analogi agar mata terbiasa pola rotasi.',
    'Rabu: Mantapkan TWK Bahasa Indonesia & EYD V.',
    'Kamis: Latih soal cerita dan kecukupan data TIU.',
    'Jumat: Asah ketepatan skor 5 TKP pada kasus pelayanan & TIK.',
    'Sabtu: Ulangi seluruh daftar soal yang masih salah di Evaluasi.'
  ];

  function renderEvaluasi() {
    updateGlobalChrome();
    const stats = getStats();
    let mastered = 0;
    let totalQ = 0;
    let totalCorrect = 0;
    let sessions = 0;

    TOPICS.forEach(t => {
      const s = stats[t.id];
      if (s && s.total) {
        totalQ += s.total;
        totalCorrect += s.correct || 0;
        sessions += s.sessions || 0;
        if ((s.correct / s.total) >= 0.8 && s.total >= 5) mastered++;
      }
    });

    document.getElementById('eval-mastered').textContent = String(mastered);
    document.getElementById('eval-total-q').textContent = String(totalQ);
    document.getElementById('eval-sessions').textContent = String(sessions);
    document.getElementById('eval-avg-acc').textContent = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) + '%' : '—';
    document.getElementById('eval-weekly-tip').textContent = WEEKLY_TIPS[new Date().getDay()];

    const q = getQuad();
    document.getElementById('q-fast-right').textContent = String(q.fastRight || 0);
    document.getElementById('q-slow-right').textContent = String(q.slowRight || 0);
    document.getElementById('q-fast-wrong').textContent = String(q.fastWrong || 0);
    document.getElementById('q-slow-wrong').textContent = String(q.slowWrong || 0);

    const sumQ = (q.fastRight || 0) + (q.slowRight || 0) + (q.fastWrong || 0) + (q.slowWrong || 0);
    const advEl = document.getElementById('quad-advice');
    if (sumQ === 0) {
      advEl.textContent = 'Selesaikan 1 sesi latihan untuk melihat peta kecepatan dan ketepatan menjawabmu.';
    } else if ((q.fastWrong || 0) >= (q.slowRight || 0) && (q.fastWrong || 0) > 0) {
      advEl.textContent = 'Banyak jawaban terburu-buru yang keliru — biasakan mencoret 2 opsi jebakan sebelum memilih.';
    } else if ((q.slowRight || 0) > (q.fastRight || 0)) {
      advEl.textContent = 'Pemahamanmu sudah bagus! Sekarang mulai latih Uji Kecepatan agar makin refleks.';
    } else {
      advEl.textContent = 'Ritme latihanmu sudah seimbang. Pertahankan konsistensi dan ulangi soal yang keliru.';
    }

    renderClinicList();
  }

  function getFilteredVaultItems() {
    const now = Date.now();
    const all = Object.values(getVault()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const due = all.filter(i => i.nextDue && i.nextDue <= now);
    const wrong = all.filter(i => i.isWrong);
    const saved = all.filter(i => i.saved);

    document.getElementById('count-due').textContent = String(due.length);
    document.getElementById('count-wrong').textContent = String(wrong.length);
    document.getElementById('count-saved').textContent = String(saved.length);

    if (state.clinicTab === 'due') return due;
    if (state.clinicTab === 'wrong') return wrong;
    return saved;
  }

  function renderClinicList() {
    const items = getFilteredVaultItems();
    const listEl = document.getElementById('clinic-list');
    const drillBtn = document.getElementById('btn-eval-drill-all');
    drillBtn.disabled = items.length === 0;
    drillBtn.style.opacity = items.length === 0 ? '0.45' : '1';

    if (items.length === 0) {
      const emptyCopy = state.clinicTab === 'due'
        ? { title: 'Belum ada soal yang jatuh tempo diulang', desc: 'Soal yang keliru saat latihan akan otomatis masuk ke sini untuk diulang secara berkala.' }
        : state.clinicTab === 'wrong'
        ? { title: 'Belum ada catatan soal salah', desc: 'Setiap soal yang belum tepat akan tersimpan rapi di sini agar mudah dipelajari ulang.' }
        : { title: 'Belum ada soal yang disimpan', desc: 'Klik tombol "Simpan" saat mengerjakan soal penting untuk menaruhnya di daftar ini.' };
      listEl.innerHTML = `<div class="empty-state"><h3>${emptyCopy.title}</h3><p>${emptyCopy.desc}</p></div>`;
      return;
    }

    listEl.innerHTML = items.map(item => {
      const sub = (item.subtest || 'TIU').toUpperCase();
      const catCls = 'is-' + sub.toLowerCase();
      const qText = getQuestionTextPlain(item.q) || 'Soal latihan tersimpan';
      const snippet = qText.length > 170 ? qText.slice(0, 170) + '…' : qText;
      const noteHtml = item.note ? `<div class="review-row-note">Catatan: ${escapeHtml(item.note)}</div>` : '';

      return `
        <div class="review-row">
          <div class="review-row-main">
            <div class="review-row-meta">
              <span class="cat-badge ${catCls}">${sub}</span>
              <span>${escapeHtml(item.topicTitle || 'Materi HOTS')}</span>
            </div>
            <div class="review-row-q">${formatInline(snippet)}</div>
            ${noteHtml}
          </div>
          <button type="button" class="btn-outline btn-sm" data-retry-key="${escapeHtml(item.key)}">Latih Soal</button>
        </div>
      `;
    }).join('');
  }

  // ===========================================================================
  // VIEW 3: RINGKASAN (KAMUS)
  // ===========================================================================
  function renderRingkasan() {
    const box = document.getElementById('kamus-content');
    const tab = state.kamusTab;

    if (tab === 'tiu') {
      const rumusRows = (KAMUS.tiuRumus || []).map(r => `
        <tr>
          <td><strong>${escapeHtml(r.judul)}</strong></td>
          <td><span class="mono-code">${escapeHtml(r.rumus)}</span></td>
          <td>${escapeHtml(r.catatan)}</td>
        </tr>
      `).join('');
      const fracRows = (KAMUS.tiuPecahan || []).map(f => `
        <div class="baku-item">
          <span class="mono-code">${escapeHtml(f.frac)}</span>
          <div style="font-size:12.5px;color:var(--ink-2);margin-top:2px;">${escapeHtml(f.dec)} &middot; <strong>${escapeHtml(f.pct)}</strong></div>
        </div>
      `).join('');

      box.innerHTML = `
        <div class="kamus-card">
          <div class="kamus-card-head"><h2 class="kamus-card-title">Rumus &amp; Trik Cepat TIU</h2></div>
          <table class="kamus-table">
            <thead><tr><th>Pola Soal</th><th>Rumus Singkat</th><th>Catatan Penting</th></tr></thead>
            <tbody>${rumusRows}</tbody>
          </table>
        </div>
        <div class="kamus-card">
          <div class="kamus-card-head"><h2 class="kamus-card-title">Pecahan Istimewa Wajib Hafal</h2></div>
          <div class="baku-grid">${fracRows}</div>
        </div>
      `;
      return;
    }

    if (tab === 'twk') {
      const konsepRows = (KAMUS.twkKonsepKembar || []).map(k => `
        <tr>
          <td><strong>${escapeHtml(k.konsep)}</strong></td>
          <td>${escapeHtml(k.inti)}</td>
          <td>${escapeHtml(k.pembeda)}</td>
        </tr>
      `).join('');

      const eydRows = ((KAMUS.twkEyd && KAMUS.twkEyd.penyakitKalimat) || []).map(p => `
        <tr>
          <td><strong>${escapeHtml(p.nama)}</strong></td>
          <td style="color:var(--err);">${escapeHtml(p.salah)}</td>
          <td style="color:var(--ok);">${escapeHtml(p.benar)}</td>
        </tr>
      `).join('');

      const pasalRows = ((KAMUS.twkEyd && KAMUS.twkEyd.pasalUud) || []).map(p => `
        <tr>
          <td><span class="mono-code">${escapeHtml(p.pasal)}</span></td>
          <td>${escapeHtml(p.isi)}</td>
        </tr>
      `).join('');

      box.innerHTML = `
        <div class="kamus-card">
          <div class="kamus-card-head"><h2 class="kamus-card-title">Pembeda Konsep TWK</h2></div>
          <table class="kamus-table">
            <thead><tr><th>Konsep</th><th>Inti Materi</th><th>Cara Membedakan di Soal</th></tr></thead>
            <tbody>${konsepRows}</tbody>
          </table>
        </div>
        <div class="kamus-card">
          <div class="kamus-card-head"><h2 class="kamus-card-title">4 Kesalahan Kalimat Paling Sering (EYD V)</h2></div>
          <table class="kamus-table">
            <thead><tr><th>Jenis</th><th>Contoh Keliru</th><th>Perbaikan Baku</th></tr></thead>
            <tbody>${eydRows}</tbody>
          </table>
        </div>
        <div class="kamus-card">
          <div class="kamus-card-head">
            <h2 class="kamus-card-title">Daftar Kata Baku vs Tidak Baku</h2>
            <input type="search" id="kamus-baku-search" class="baku-search" placeholder="Cari kata (mis. apotek, risiko)..." />
          </div>
          <div class="baku-grid" id="kamus-baku-grid"></div>
        </div>
        <div class="kamus-card">
          <div class="kamus-card-head"><h2 class="kamus-card-title">Pasal Penting UUD 1945</h2></div>
          <table class="kamus-table">
            <thead><tr><th>Pasal</th><th>Ringkasan Isi</th></tr></thead>
            <tbody>${pasalRows}</tbody>
          </table>
        </div>
      `;

      const renderBaku = (query) => {
        const list = ((KAMUS.twkEyd && KAMUS.twkEyd.kataBaku) || []).filter(([ok, no]) => {
          if (!query) return true;
          const q = query.toLowerCase();
          return ok.toLowerCase().includes(q) || no.toLowerCase().includes(q);
        });
        const grid = document.getElementById('kamus-baku-grid');
        if (!grid) return;
        grid.innerHTML = list.length
          ? list.map(([ok, no]) => `<div class="baku-item"><span class="baku-ok">${escapeHtml(ok)}</span><span class="baku-no">${escapeHtml(no)}</span></div>`).join('')
          : '<p style="font-size:13.5px;color:var(--ink-3);">Kata tidak ditemukan di daftar ringkasan.</p>';
      };

      renderBaku('');
      const inp = document.getElementById('kamus-baku-search');
      if (inp) inp.addEventListener('input', (e) => renderBaku(e.target.value.trim()));
      return;
    }

    if (tab === 'tkp') {
      const steps = (KAMUS.tkpFilter || []).map(s => `
        <div class="tkp-step-box">
          <div class="tkp-step-num">${escapeHtml(s.langkah)}</div>
          <div class="tkp-step-title">${escapeHtml(s.judul)}</div>
          <div class="tkp-step-desc">${escapeHtml(s.detail)}</div>
        </div>
      `).join('');

      const aspekRows = (KAMUS.tkpAspek || []).map(a => `
        <tr>
          <td><strong>${escapeHtml(a.aspek)}</strong></td>
          <td style="color:var(--ok);">${escapeHtml(a.skor5)}</td>
          <td>${escapeHtml(a.jebakan4)}</td>
        </tr>
      `).join('');

      box.innerHTML = `
        <div class="kamus-card">
          <div class="kamus-card-head"><h2 class="kamus-card-title">3 Langkah Memilih Jawaban Skor 5</h2></div>
          <div class="tkp-steps-grid">${steps}</div>
        </div>
        <div class="kamus-card">
          <div class="kamus-card-head"><h2 class="kamus-card-title">Ciri Skor 5 vs Jebakan Skor 4 per Aspek</h2></div>
          <table class="kamus-table">
            <thead><tr><th>Aspek TKP</th><th>Ciri Jawaban Skor 5</th><th>Jebakan Umum Skor 4</th></tr></thead>
            <tbody>${aspekRows}</tbody>
          </table>
        </div>
      `;
      return;
    }

    // Kisi-kisi 2027
    const reg = KAMUS.regulasi || {};
    const rows = (reg.ringkasan || []).map(r => `
      <tr>
        <td><strong>${escapeHtml(r.subtes)}</strong></td>
        <td><span class="mono-code">${escapeHtml(r.jumlah)}</span></td>
        <td>${escapeHtml(r.pg)} &middot; Target aman <strong>${escapeHtml(r.aman)}</strong></td>
        <td>${escapeHtml(r.update)}</td>
      </tr>
    `).join('');

    box.innerHTML = `
      <div class="kamus-card">
        <div class="kamus-card-head">
          <h2 class="kamus-card-title">Acuan Resmi: ${escapeHtml(reg.nomor || 'KepmenPANRB 674/2026')}</h2>
        </div>
        <table class="kamus-table">
          <thead><tr><th>Subtes</th><th>Jumlah</th><th>Ambang Batas</th><th>Pembaruan Penting</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  // ===========================================================================
  // VIEW 4: RUANG LATIHAN (ACTIVE DRILLING)
  // ===========================================================================
  function stopTimer() {
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
  }

  function recordCurrentTime() {
    if (!state.qStartMs) return;
    const elapsed = Math.max(0, Math.round((Date.now() - state.qStartMs) / 1000));
    state.qTimes[state.currIdx] = (state.qTimes[state.currIdx] || 0) + elapsed;
    state.qStartMs = Date.now();
  }

  function updateTimerDisplay() {
    const base = state.qTimes[state.currIdx] || 0;
    const live = state.qStartMs ? Math.max(0, Math.round((Date.now() - state.qStartMs) / 1000)) : 0;
    const sec = base + live;
    const target = state.activeTopic ? state.activeTopic.targetSec : 45;

    document.getElementById('timer-elapsed').textContent = sec + ' dtk';
    document.getElementById('timer-target').textContent = target + ' dtk';
    document.getElementById('timer-pill').classList.toggle('is-over', sec > target);
  }

  function startSession(topic, questions, opts) {
    stopTimer();
    const o = opts || {};
    state.activeTopic = topic;
    state.isFlash = !!o.isFlash;
    state.isReview = !!o.isReview;
    state.questions = questions;
    state.currIdx = 0;
    state.answers = {};
    state.checked = {};
    state.clues = {};
    state.eliminated = {};
    state.ragu = {};
    state.qTimes = {};
    state.qStartMs = Date.now();

    const badge = document.getElementById('drill-cat-badge');
    badge.textContent = topic.subtest;
    badge.className = 'cat-badge is-' + topic.subtest.toLowerCase();
    document.getElementById('drill-topic-title').textContent = topic.title;
    document.getElementById('drill-mode-badge').textContent =
      state.isFlash ? 'Hitung Cepat' : (state.drillMode === 'guided' ? 'Mode Belajar' : 'Uji Kecepatan');

    setView('drill');
    renderQuestion();
    state.timerHandle = setInterval(updateTimerDisplay, 500);
  }

  function startTopicById(topicId) {
    const topic = TOPICS.find(t => t.id === topicId);
    if (!topic) return;
    const qs = topic.buildSet(state.drillCount);
    if (!qs.length) { showToast('Soal belum tersedia untuk materi ini.'); return; }
    startSession(topic, qs);
  }

  function startFlashSession() {
    const qs = [];
    for (let i = 0; i < 10; i++) qs.push(G.generateFlashDrillQuestion(i));
    startSession({
      id: 'tiu-flash', subtest: 'TIU',
      title: 'Hitung Cepat 15 Detik',
      targetSec: 15
    }, qs, { isFlash: true });
  }

  function startReviewSession(items) {
    if (!items || !items.length) {
      showToast('Belum ada soal di daftar ini.');
      return;
    }
    const qs = items.slice(0, 15).map(i => Object.assign({}, i.q, { _vaultKey: i.key, _topicTitle: i.topicTitle }));
    startSession({
      id: 'review-session', subtest: items[0].subtest || 'TIU',
      title: 'Latihan Ulang Soal Evaluasi',
      targetSec: 45
    }, qs, { isReview: true });
  }

  function getVaultKey(q, idx) {
    if (q._vaultKey) return q._vaultKey;
    const tid = state.activeTopic ? state.activeTopic.id : 'drill';
    return q.id ? (tid + ':' + q.id) : (tid + ':q:' + getQuestionTextPlain(q).slice(0, 48) + ':' + idx);
  }

  function renderQuestion() {
    const idx = state.currIdx;
    const total = state.questions.length;
    const q = state.questions[idx];
    if (!q) return;

    const isChecked = !!state.checked[idx];
    const selected = state.answers[idx];
    const elimSet = state.eliminated[idx] || {};
    const clueLevel = state.clues[idx] || 0;
    const vKey = getVaultKey(q, idx);
    const vaultEntry = getVault()[vKey];

    // Header progress
    document.getElementById('drill-step-label').textContent = 'Soal ' + (idx + 1) + ' dari ' + total;
    document.getElementById('drill-progress-fill').style.width = (((idx + 1) / total) * 100) + '%';
    document.getElementById('q-counter').textContent = 'Soal ' + (idx + 1) + ' / ' + total;

    // Clue button visibility (hidden in Uji Kecepatan or Flash)
    const allowClue = state.drillMode === 'guided' && !state.isFlash;
    const clueBtn = document.getElementById('btn-clue');
    clueBtn.classList.toggle('is-hidden', !allowClue || isChecked);
    clueBtn.classList.toggle('is-active', clueLevel > 0);
    document.getElementById('btn-clue-label').textContent =
      clueLevel === 0 ? 'Petunjuk' : (clueLevel === 1 ? 'Petunjuk 2' : 'Petunjuk Aktif');

    // Clue drawer
    const clueBox = document.getElementById('clue-box');
    if (allowClue && clueLevel > 0) {
      clueBox.classList.remove('is-hidden');
      const c1 = q.clue1 || q.hint || 'Identifikasi kata kunci paling menentukan pada soal terlebih dahulu.';
      const c2 = q.clue2 || 'Coret 2–3 opsi yang paling tidak masuk akal untuk mempersempit pilihan.';
      document.getElementById('clue-title').textContent =
        clueLevel === 1 ? 'Petunjuk 1 · Langkah Awal' : 'Petunjuk 2 · Fokus Eliminasi';
      document.getElementById('clue-text').innerHTML =
        clueLevel === 1
          ? formatInline(c1)
          : formatInline(c1) + '<br><br><strong>Langkah lanjut:</strong> ' + formatInline(c2);
    } else {
      clueBox.classList.add('is-hidden');
    }

    // Ragu & Simpan pills
    const raguBtn = document.getElementById('btn-ragu');
    raguBtn.classList.toggle('is-ragu-on', !!state.ragu[idx]);
    const saveBtn = document.getElementById('btn-bookmark');
    const isSaved = !!(vaultEntry && vaultEntry.saved);
    saveBtn.classList.toggle('is-active', isSaved);
    saveBtn.textContent = isSaved ? 'Tersimpan' : 'Simpan';

    // Visual (SVG / Table)
    const visEl = document.getElementById('q-visual');
    const visualMarkup = q.svg || q.visual || q.tableHtml || '';
    if (visualMarkup) {
      visEl.innerHTML = visualMarkup;
      visEl.classList.remove('is-hidden');
    } else {
      visEl.innerHTML = '';
      visEl.classList.add('is-hidden');
    }

    // Question text (supports trusted stemHtml from banks.js / generators.js)
    const qTextEl = document.getElementById('q-text');
    if (q.stemHtml) {
      qTextEl.innerHTML = q.stemHtml;
    } else {
      qTextEl.innerHTML = formatInline(q.question || '');
    }

    // Options A-E
    const optList = document.getElementById('options-list');
    const bestIdx = getBestOptionIdx(q);
    optList.innerHTML = (q.options || []).map((opt, i) => {
      const isSel = selected === i;
      const isElim = !!elimSet[i] && !isChecked;
      let cls = 'opt-btn';
      let tagHtml = '';

      if (isChecked) {
        if (Array.isArray(q.scores)) {
          const pts = q.scores[i];
          if (i === bestIdx) {
            cls += ' is-correct';
            tagHtml = `<span class="opt-tag">${isSel ? 'Pilihanmu · ' : ''}Kunci +${pts} Poin</span>`;
          } else if (isSel) {
            cls += pts >= 4 ? ' is-selected' : ' is-wrong';
            tagHtml = `<span class="opt-tag">Pilihanmu (+${pts} Poin)</span>`;
          } else {
            tagHtml = `<span class="opt-tag" style="background:var(--surface-muted);color:var(--ink-3);">Bobot: +${pts} Poin</span>`;
          }
        } else {
          if (i === bestIdx) {
            cls += ' is-correct';
            tagHtml = `<span class="opt-tag">${isSel ? 'Pilihanmu · Benar' : 'Kunci Jawaban'}</span>`;
          } else if (isSel) {
            cls += ' is-wrong';
            tagHtml = `<span class="opt-tag">Pilihanmu</span>`;
          }
        }
      } else {
        if (isSel) cls += ' is-selected';
        if (isElim) cls += ' is-eliminated';
      }

      const isHtmlOpt = typeof opt === 'string' && /<(?:svg|div|span|table|sup|sub|strong|em|br)\b/i.test(opt);
      const optInner = isHtmlOpt ? opt : formatInline(opt);

      return `
        <div class="opt-row">
          <button type="button" class="${cls}" data-opt-idx="${i}" ${isChecked ? 'disabled' : ''}>
            <span class="opt-letter">${LETTERS[i] || (i + 1)}</span>
            <span class="opt-content">${optInner}</span>
            ${tagHtml}
          </button>
          ${!isChecked ? `<button type="button" class="opt-strike-btn ${isElim ? 'is-on' : ''}" data-strike-idx="${i}" title="Coret opsi ${LETTERS[i]}" aria-label="Coret opsi ${LETTERS[i]}">&times;</button>` : ''}
        </div>
      `;
    }).join('');

    // Explanation panel (when checked)
    const expBox = document.getElementById('explain-box');
    if (isChecked) {
      const score = getQuestionScore(q, selected);
      const sec = state.qTimes[idx] || 0;
      const target = state.activeTopic ? state.activeTopic.targetSec : 45;
      const fastLabel = sec <= target ? 'Cepat' : 'Masih bisa lebih cepat';

      expBox.classList.remove('is-hidden', 'is-wrong', 'is-partial');
      if (score === 5) {
        document.getElementById('explain-status').textContent = 'Jawaban Tepat (+5 poin) · ' + fastLabel;
      } else if (score >= 3) {
        expBox.classList.add('is-partial');
        document.getElementById('explain-status').textContent = 'Cukup Baik (Skor ' + score + '/5) · Cek opsi Skor 5';
      } else {
        expBox.classList.add('is-wrong');
        document.getElementById('explain-status').textContent = 'Belum Tepat · Pelajari trik di bawah';
      }

      document.getElementById('explain-time').textContent = sec + ' dtk / target ' + target + ' dtk';

      const trick = q.trick || q.explanation || 'Periksa kembali hubungan antar informasi utama pada soal.';
      const trap = q.trap ? `<div class="explain-trap"><strong>Jebakan yang sering terjadi:</strong> ${formatInline(q.trap)}</div>` : '';
      document.getElementById('explain-body').innerHTML = `<div><strong>Cara cepat:</strong> ${formatInline(trick)}</div>${trap}`;

      // Personal note collapsible state
      const noteInput = document.getElementById('inline-note-input');
      const noteWrap = document.getElementById('note-editor-wrap');
      const noteToggle = document.getElementById('btn-toggle-note');
      const existingNote = (vaultEntry && vaultEntry.note) || '';
      noteInput.value = existingNote;
      if (existingNote) {
        noteWrap.classList.remove('is-hidden');
        noteToggle.textContent = 'Edit catatan pribadi';
      } else {
        noteWrap.classList.add('is-hidden');
        noteToggle.textContent = '+ Tambah catatan pribadi';
      }
    } else {
      expBox.classList.add('is-hidden');
    }

    // Bottom navigation buttons
    const prevBtn = document.getElementById('btn-prev-q');
    const checkBtn = document.getElementById('btn-check-q');
    const nextBtn = document.getElementById('btn-next-q');
    const finBtn = document.getElementById('btn-finish-q');

    prevBtn.disabled = idx === 0;
    prevBtn.style.opacity = idx === 0 ? '0.45' : '1';

    const showCheck = state.drillMode === 'guided' && !isChecked && selected !== undefined;
    checkBtn.classList.toggle('is-hidden', !showCheck);

    const isLast = idx === total - 1;
    nextBtn.classList.toggle('is-hidden', isLast || showCheck);
    finBtn.classList.toggle('is-hidden', !isLast || showCheck);

    renderQuestionRail();
    updateTimerDisplay();
  }

  function renderQuestionRail() {
    const grid = document.getElementById('q-nav-grid');
    const total = state.questions.length;
    const answeredCount = Object.keys(state.answers).length;
    document.getElementById('nav-answered').textContent = answeredCount + ' / ' + total;

    grid.innerHTML = state.questions.map((q, i) => {
      let cls = 'q-dot';
      if (i === state.currIdx) cls += ' is-current';
      if (state.checked[i]) {
        cls += isCorrectAnswer(q, state.answers[i]) ? ' is-ok' : ' is-err';
      } else if (state.ragu[i]) {
        cls += ' is-ragu';
      } else if (state.answers[i] !== undefined) {
        cls += ' is-ans';
      }
      return `<button type="button" class="${cls}" data-jump-idx="${i}">${i + 1}</button>`;
    }).join('');
  }

  function selectOption(optIdx) {
    const idx = state.currIdx;
    if (state.checked[idx]) return;
    state.answers[idx] = optIdx;
    if (state.eliminated[idx]) delete state.eliminated[idx][optIdx];

    if (state.isFlash) {
      checkCurrentQuestion();
      return;
    }
    renderQuestion();
  }

  function toggleEliminate(optIdx) {
    const idx = state.currIdx;
    if (state.checked[idx]) return;
    if (!state.eliminated[idx]) state.eliminated[idx] = {};
    state.eliminated[idx][optIdx] = !state.eliminated[idx][optIdx];
    if (state.eliminated[idx][optIdx] && state.answers[idx] === optIdx) {
      delete state.answers[idx];
    }
    renderQuestion();
  }

  function updateVaultForQuestion(idx, score) {
    const q = state.questions[idx];
    const vKey = getVaultKey(q, idx);
    const vault = getVault();
    const existing = vault[vKey] || {
      key: vKey,
      subtest: state.activeTopic ? state.activeTopic.subtest : 'TIU',
      topicTitle: q._topicTitle || (state.activeTopic ? state.activeTopic.title : 'Latihan HOTS'),
      q: q,
      srsStep: 0,
      saved: false,
      note: ''
    };

    if (score < 5) {
      existing.isWrong = true;
      existing.srsStep = 0;
      existing.nextDue = Date.now() + SRS_DAYS[0] * 86400000;
    } else if (existing.isWrong) {
      existing.srsStep = Math.min((existing.srsStep || 0) + 1, SRS_DAYS.length - 1);
      existing.nextDue = Date.now() + SRS_DAYS[existing.srsStep] * 86400000;
      if (existing.srsStep >= SRS_DAYS.length - 1) existing.isWrong = false;
    }

    existing.updatedAt = Date.now();
    if (existing.isWrong || existing.saved || existing.note) {
      vault[vKey] = existing;
      saveVault(vault);
    }
  }

  function checkCurrentQuestion() {
    const idx = state.currIdx;
    if (state.checked[idx] || state.answers[idx] === undefined) return;
    recordCurrentTime();
    state.checked[idx] = true;
    const score = getQuestionScore(state.questions[idx], state.answers[idx]);
    updateVaultForQuestion(idx, score);
    renderQuestion();
  }

  function goToQuestion(nextIdx) {
    if (nextIdx < 0 || nextIdx >= state.questions.length) return;
    recordCurrentTime();
    state.currIdx = nextIdx;
    state.qStartMs = Date.now();
    renderQuestion();
  }

  function finishSession() {
    stopTimer();
    recordCurrentTime();
    bumpStreak();

    const total = state.questions.length;
    const target = state.activeTopic ? state.activeTopic.targetSec : 45;
    let totalScore = 0;
    let rightCount = 0;
    let fastRight = 0;
    let totalSec = 0;
    const wrongList = [];

    const quad = getQuad();
    state.questions.forEach((q, i) => {
      const ans = state.answers[i];
      const sc = getQuestionScore(q, ans);
      const sec = state.qTimes[i] || 0;
      const isRight = sc === 5;
      const isFast = sec <= target;

      totalScore += sc;
      totalSec += sec;
      if (isRight) {
        rightCount++;
        if (isFast) { fastRight++; quad.fastRight++; }
        else { quad.slowRight++; }
      } else {
        if (isFast) quad.fastWrong++;
        else quad.slowWrong++;
        wrongList.push(q);
      }
      if (!state.checked[i]) updateVaultForQuestion(i, sc);
    });
    saveQuad(quad);

    // Update topic stats (for real 13 topics)
    if (state.activeTopic && TOPICS.some(t => t.id === state.activeTopic.id)) {
      const stats = getStats();
      const s = stats[state.activeTopic.id] || { total: 0, correct: 0, sessions: 0 };
      s.total += total;
      s.correct += rightCount;
      s.sessions += 1;
      stats[state.activeTopic.id] = s;
      saveStats(stats);
    }

    state.lastSummaryWrong = wrongList;
    const acc = Math.round((rightCount / Math.max(1, total)) * 100);
    const avgSec = Math.round(totalSec / Math.max(1, total));

    document.getElementById('sum-topic-title').textContent = state.activeTopic ? state.activeTopic.title : 'Hasil Latihan';
    document.getElementById('sum-verdict-msg').textContent =
      acc >= 80
        ? 'Mantap! Pola materi ini sudah mulai kamu kuasai dengan baik.'
        : acc >= 50
        ? 'Progres yang bagus. Coba ulangi soal yang keliru agar nilaimu tembus 80%+.'
        : 'Tidak apa-apa, ini bagian dari proses belajar. Baca trik cepat di bawah lalu ulangi soal yang salah.';

    document.getElementById('sum-accuracy').textContent = acc + '%';
    document.getElementById('sum-score').textContent = totalScore + ' / ' + (total * 5);
    document.getElementById('sum-avg-time').textContent = avgSec + ' dtk';
    document.getElementById('sum-fast-right').textContent = fastRight + ' / ' + total;

    const retryBtn = document.getElementById('btn-sum-retry-wrong');
    retryBtn.classList.toggle('is-hidden', wrongList.length === 0);
    retryBtn.textContent = 'Ulangi ' + wrongList.length + ' Soal yang Salah';

    document.getElementById('sum-review-list').innerHTML = state.questions.map((q, i) => {
      const ans = state.answers[i];
      const sc = getQuestionScore(q, ans);
      const ok = sc === 5;
      const bestLetter = LETTERS[getBestOptionIdx(q)];
      const userLetter = ans !== undefined ? LETTERS[ans] : '—';
      const trick = q.trick || q.explanation || '';

      return `
        <div class="sum-item">
          <div class="sum-item-top ${ok ? 'is-ok' : 'is-err'}">
            <span>Soal ${i + 1} · ${ok ? 'Benar (+5)' : 'Skor ' + sc + '/5 (Jawabanmu: ' + userLetter + ', Kunci: ' + bestLetter + ')'}</span>
            <span>${state.qTimes[i] || 0} dtk</span>
          </div>
          <div class="sum-item-q">${escapeHtml(getQuestionTextPlain(q))}</div>
          <div class="sum-item-trick"><strong>Cara cepat:</strong> ${formatInline(trick)}</div>
        </div>
      `;
    }).join('');

    updateGlobalChrome();
    setView('summary');
  }

  // ===========================================================================
  // EVENT BINDINGS
  // ===========================================================================
  function bindEvents() {
    // Top & mobile nav
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => setView(btn.dataset.nav));
    });
    document.getElementById('btn-brand-home').addEventListener('click', () => setView('beranda'));

    // Theme toggles
    document.getElementById('btn-theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('btn-drill-theme').addEventListener('click', toggleTheme);

    // Beranda Hero buttons
    document.getElementById('btn-hero-start').addEventListener('click', () => {
      const rec = getRecommendedTopic();
      startTopicById(rec.id);
    });
    document.getElementById('btn-hero-flash').addEventListener('click', startFlashSession);
    document.getElementById('btn-home-due').addEventListener('click', () => setView('evaluasi'));
    document.getElementById('btn-home-review-now').addEventListener('click', () => {
      startReviewSession(getDueVaultItems());
    });

    // Mode & count toggles
    document.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.drillMode = btn.dataset.mode;
        document.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('is-active', b === btn));
        renderBeranda();
      });
    });

    document.querySelectorAll('[data-count]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.drillCount = Number(btn.dataset.count) || 10;
        document.querySelectorAll('[data-count]').forEach(b => b.classList.toggle('is-active', b === btn));
        renderBeranda();
      });
    });

    // Subtes tabs
    document.getElementById('subtes-tabs').addEventListener('click', (e) => {
      const tab = e.target.closest('[data-cat]');
      if (!tab) return;
      state.selectedCat = tab.dataset.cat;
      document.querySelectorAll('#subtes-tabs [data-cat]').forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderTopicGrid();
    });

    // Topic card click
    document.getElementById('topic-list').addEventListener('click', (e) => {
      const card = e.target.closest('[data-topic-id]');
      if (card) startTopicById(card.dataset.topicId);
    });

    // Evaluasi tabs & buttons
    document.getElementById('clinic-filter-bar').addEventListener('click', (e) => {
      const pill = e.target.closest('[data-clinic]');
      if (!pill) return;
      state.clinicTab = pill.dataset.clinic;
      document.querySelectorAll('#clinic-filter-bar [data-clinic]').forEach(p => p.classList.toggle('is-active', p === pill));
      renderClinicList();
    });

    document.getElementById('btn-eval-drill-all').addEventListener('click', () => {
      startReviewSession(getFilteredVaultItems());
    });

    document.getElementById('clinic-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-retry-key]');
      if (!btn) return;
      const item = getVault()[btn.dataset.retryKey];
      if (item) startReviewSession([item]);
    });

    document.getElementById('btn-reset-stats').addEventListener('click', () => {
      openModal(
        'Reset Semua Data Latihan?',
        'Statistik penguasaan, peta kecepatan, dan daftar soal tersimpan di browser ini akan dikosongkan.',
        'Ya, Reset',
        () => {
          Object.values(KEYS).forEach(k => { if (k !== KEYS.THEME) localStorage.removeItem(k); });
          seenMemory = {};
          showToast('Data latihan berhasil direset.');
          renderEvaluasi();
        }
      );
    });

    // Ringkasan tabs
    document.getElementById('kamus-tabs').addEventListener('click', (e) => {
      const pill = e.target.closest('[data-kamus]');
      if (!pill) return;
      state.kamusTab = pill.dataset.kamus;
      document.querySelectorAll('#kamus-tabs [data-kamus]').forEach(p => p.classList.toggle('is-active', p === pill));
      renderRingkasan();
    });

    // Drill workspace interactions
    document.getElementById('btn-exit-drill').addEventListener('click', () => {
      openModal(
        'Keluar dari Latihan?',
        'Progres sesi yang sedang berjalan belum akan disimpan ke hasil akhir.',
        'Ya, Keluar',
        () => {
          stopTimer();
          setView(state.lastTab);
        }
      );
    });

    document.getElementById('btn-clue').addEventListener('click', () => {
      const idx = state.currIdx;
      state.clues[idx] = Math.min(2, (state.clues[idx] || 0) + 1);
      renderQuestion();
    });

    document.getElementById('btn-ragu').addEventListener('click', () => {
      state.ragu[state.currIdx] = !state.ragu[state.currIdx];
      renderQuestion();
    });

    document.getElementById('btn-bookmark').addEventListener('click', () => {
      const idx = state.currIdx;
      const q = state.questions[idx];
      const vKey = getVaultKey(q, idx);
      const vault = getVault();
      const entry = vault[vKey] || {
        key: vKey,
        subtest: state.activeTopic ? state.activeTopic.subtest : 'TIU',
        topicTitle: state.activeTopic ? state.activeTopic.title : 'Latihan HOTS',
        q: q,
        srsStep: 0,
        saved: false,
        note: ''
      };
      entry.saved = !entry.saved;
      entry.updatedAt = Date.now();
      vault[vKey] = entry;
      saveVault(vault);
      showToast(entry.saved ? 'Soal disimpan ke Evaluasi.' : 'Soal dihapus dari simpanan.');
      renderQuestion();
    });

    document.getElementById('options-list').addEventListener('click', (e) => {
      const strikeBtn = e.target.closest('[data-strike-idx]');
      if (strikeBtn) {
        toggleEliminate(Number(strikeBtn.dataset.strikeIdx));
        return;
      }
      const optBtn = e.target.closest('[data-opt-idx]');
      if (optBtn && !optBtn.disabled) {
        selectOption(Number(optBtn.dataset.optIdx));
      }
    });

    document.getElementById('btn-toggle-note').addEventListener('click', () => {
      const wrap = document.getElementById('note-editor-wrap');
      wrap.classList.toggle('is-hidden');
      if (!wrap.classList.contains('is-hidden')) {
        document.getElementById('inline-note-input').focus();
      }
    });

    document.getElementById('btn-save-inline-note').addEventListener('click', () => {
      const idx = state.currIdx;
      const q = state.questions[idx];
      const vKey = getVaultKey(q, idx);
      const text = document.getElementById('inline-note-input').value.trim();
      const vault = getVault();
      const entry = vault[vKey] || {
        key: vKey,
        subtest: state.activeTopic ? state.activeTopic.subtest : 'TIU',
        topicTitle: state.activeTopic ? state.activeTopic.title : 'Latihan HOTS',
        q: q,
        srsStep: 0,
        saved: true,
        note: ''
      };
      entry.note = text;
      if (text) entry.saved = true;
      entry.updatedAt = Date.now();
      vault[vKey] = entry;
      saveVault(vault);
      showToast('Catatan pribadi tersimpan.');
      renderQuestion();
    });

    document.getElementById('btn-prev-q').addEventListener('click', () => goToQuestion(state.currIdx - 1));
    document.getElementById('btn-check-q').addEventListener('click', checkCurrentQuestion);
    document.getElementById('btn-next-q').addEventListener('click', () => goToQuestion(state.currIdx + 1));
    document.getElementById('btn-finish-q').addEventListener('click', finishSession);
    document.getElementById('btn-rail-finish').addEventListener('click', () => {
      const unanswered = state.questions.length - Object.keys(state.answers).length;
      if (unanswered > 0) {
        openModal(
          'Selesaikan Sesi Sekarang?',
          'Masih ada ' + unanswered + ' soal yang belum dijawab. Tetap lanjut lihat hasil?',
          'Lihat Hasil',
          finishSession
        );
      } else {
        finishSession();
      }
    });

    document.getElementById('q-nav-grid').addEventListener('click', (e) => {
      const dot = e.target.closest('[data-jump-idx]');
      if (dot) goToQuestion(Number(dot.dataset.jumpIdx));
    });

    // Summary actions
    document.getElementById('btn-sum-retry-wrong').addEventListener('click', () => {
      if (!state.lastSummaryWrong.length) return;
      startSession(state.activeTopic, state.lastSummaryWrong.map(G.shuffleQuestionOptions));
    });
    document.getElementById('btn-sum-next-set').addEventListener('click', () => {
      if (state.isFlash) { startFlashSession(); return; }
      if (state.activeTopic && TOPICS.some(t => t.id === state.activeTopic.id)) {
        startTopicById(state.activeTopic.id);
      } else {
        setView('beranda');
      }
    });
    document.getElementById('btn-sum-home').addEventListener('click', () => setView('beranda'));

    // Modal
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('modal-confirm').addEventListener('click', () => {
      const cb = modalConfirmCb;
      closeModal();
      if (cb) cb();
    });
    document.getElementById('confirm-modal').addEventListener('click', (e) => {
      if (e.target.id === 'confirm-modal') closeModal();
    });

    // Keyboard shortcuts inside active drill
    document.addEventListener('keydown', (e) => {
      if (state.view !== 'drill') return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      const idxMap = { a: 0, b: 1, c: 2, d: 3, e: 4, '1': 0, '2': 1, '3': 2, '4': 3, '5': 4 };
      if (key in idxMap) {
        selectOption(idxMap[key]);
      } else if (key === 'enter') {
        if (state.drillMode === 'guided' && !state.checked[state.currIdx] && state.answers[state.currIdx] !== undefined) {
          checkCurrentQuestion();
        } else if (state.currIdx < state.questions.length - 1) {
          goToQuestion(state.currIdx + 1);
        }
      } else if (e.key === 'ArrowRight' && state.currIdx < state.questions.length - 1) {
        goToQuestion(state.currIdx + 1);
      } else if (e.key === 'ArrowLeft' && state.currIdx > 0) {
        goToQuestion(state.currIdx - 1);
      }
    });
  }

  // ===========================================================================
  // INIT
  // ===========================================================================
  initTheme();
  bindEvents();
  setView('beranda');
})();
