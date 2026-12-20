// =============================================================================
// Drilling Studio HOTS · CPNS 2027 — Core Engine (v3.0 Whiteboard Study Desk)
// Fokus 100% Drilling Cepat · Tepat · Paham (KepmenPANRB 674/2026)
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
    HISTORY: 'skd_wb_history_v3',
    QUAD: 'skd_wb_quad_v3',
    STREAK: 'skd_wb_streak_v3',
    THEME: 'skd_wb_theme_v3'
  };

  const SRS_DAYS = [1, 3, 7, 14];
  const ERROR_TAGS = [
    { id: 'SalahPola', label: '#SalahPola' },
    { id: 'KenaJebakan', label: '#KenaJebakan' },
    { id: 'SalahHitung', label: '#SalahHitung' },
    { id: 'Kelamaan', label: '#Kelamaan' }
  ];

  // ===========================================================================
  // SEEN QUEUE & HYBRID TOPIC BUILDERS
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
  function getUnseenCount(topicId) {
    const bank = CURATED_BANKS[topicId] || [];
    const seen = new Set(loadSeenMap()[topicId] || []);
    return bank.filter(q => !seen.has(q.id)).length;
  }
  function drawUnseenCurated(topicId, n) {
    const bank = CURATED_BANKS[topicId] || [];
    if (bank.length === 0 || n <= 0) return [];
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
  // 13 HOTS TOPICS (KEPMENPANRB 674/2026 + EVALUASI TO AL FAIZ)
  // ===========================================================================
  const TOPICS = [
    {
      id: 'tiu-analitis-pro', subtest: 'TIU',
      title: 'Analitis Kotak Angka, Urutan & Tabel 2 Syarat',
      desc: 'Fokus kelemahan TO: kotak angka 1–8/1–9 kata kunci "hanya", tabel seleksi 2 tahap, urutan 5 orang, & silogisme ganda.',
      targetSec: 50, infinite: true, badge: '4 Pola Prosedural', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateAnalitisProseduralQuestion, n, 4)
    },
    {
      id: 'tiu-fig-anaser', subtest: 'TIU',
      title: 'Figural Analogi 4 Kotak & Serial Rotasi SVG',
      desc: '6 pola SVG resmi 674/2026: analogi (1)(2)=(3)(4), rotasi ganda + balik warna, +1 sisi poligon, dan serial progresif.',
      targetSec: 40, infinite: true, badge: '6 Pola SVG', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateFiguralAnalogySerialQuestion, n, 6)
    },
    {
      id: 'tiu-matrix', subtest: 'TIU',
      title: 'Penalaran Matriks 3×3 Figural (674/2026)',
      desc: '6 pola SVG acak: 3 simbol berderet geser+flip, pola titik cermin horizontal, grid 3×3 AND, XOR garis, dan Latin Square.',
      targetSec: 45, infinite: true, badge: '6 Pola SVG', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateMatrixFiguralQuestion, n, 6)
    },
    {
      id: 'tiu-ds', subtest: 'TIU',
      title: 'Kecukupan Data & Perbandingan 2–3 Data',
      desc: 'Generator DS acak (jebakan 0/negatif/pecahan) + 40 soal terkurasi perbandingan kuantitatif & analisis data.',
      targetSec: 55, infinite: true, badge: 'DS + 40 HOTS', priority: true,
      buildSet: (n) => buildHybridDSSet(n)
    },
    {
      id: 'tiu-word', subtest: 'TIU',
      title: 'Soal Cerita HOTS (Papas/Susul, Proyek, Diskon)',
      desc: '5 pola FR 2024–2026: kecepatan berpapasan & menyusul, proyek terhenti (tambahan pekerja), diskon ganda, & rata-rata gabungan.',
      targetSec: 50, infinite: true, badge: '5 Pola Cerita', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateWordProblemQuestion, n, 5)
    },
    {
      id: 'tiu-induktif', subtest: 'TIU',
      title: 'Penalaran Induktif, Silogisme & Wacana Analitis',
      desc: '80 soal HOTS terkurasi: evaluasi 2 argumen, generalisasi tren data, fakta pelemah, kursi 8 orang, & silogisme.',
      targetSec: 55, infinite: false, badge: '80 Soal HOTS', priority: true,
      buildSet: (n) => drawUnseenCurated('tiu-induktif', n)
    },
    {
      id: 'tiu-box', subtest: 'TIU',
      title: 'Pola Kotak 2×2, Kotak I/II & Tabel 4×4',
      desc: '8 pola acak bertingkat: Kotak I/II 2×2, Tabel 4×4, diagonal 2 tahap, x di baris 1, dan operasi non-linear.',
      targetSec: 45, infinite: true, badge: '8 Pola Acak', priority: false,
      buildSet: (n) => G.buildProceduralSet(G.generateBoxOrTableQuestion, n, 8)
    },
    {
      id: 'tiu-equiv', subtest: 'TIU',
      title: 'Operasi Setara 4-Digit & Estimasi Desimal',
      desc: '6 pola acak: perkalian & pembagian 4-digit setara, estimasi pendekatan desimal, pecahan campuran, dan persen istimewa.',
      targetSec: 40, infinite: true, badge: '6 Pola Acak', priority: false,
      buildSet: (n) => G.buildProceduralSet(G.generateEquivOpQuestion, n, 6)
    },
    {
      id: 'tiu-series', subtest: 'TIU',
      title: 'Deret Tabel Negatif, 2–3 Larik & Pecahan',
      desc: '8 pola acak: tabel urutan menurun hingga negatif (Al Faiz), suku ke-12, 3 larik, 2 larik, pecahan, & Fibonacci modifikasi.',
      targetSec: 45, infinite: true, badge: '8 Pola Acak', priority: false,
      buildSet: (n) => G.buildProceduralSet(G.generateSeriesQuestion, n, 8)
    },
    {
      id: 'twk-eyd', subtest: 'TWK',
      title: 'Bahasa Indonesia, Gagasan Utama & EYD V',
      desc: '80 soal HOTS terkurasi: paragraf bernomor (1)–(5), gagasan utama vs kalimat penjelas, SPOK, kata baku, & luluh K-P-T-S.',
      targetSec: 45, infinite: false, badge: '80 Soal HOTS', priority: true,
      buildSet: (n) => drawUnseenCurated('twk-eyd', n)
    },
    {
      id: 'twk-konsensus', subtest: 'TWK',
      title: 'Empat Konsensus, Integritas & Bela Negara',
      desc: '100 soal HOTS "TWK Rasa TKP": pembeda Sila 2+3 vs 4, Integritas anti-kompromi, Bela Negara digital, & Pasal UUD 1945.',
      targetSec: 45, infinite: false, badge: '100 Soal HOTS', priority: false,
      buildSet: (n) => drawUnseenCurated('twk-konsensus', n)
    },
    {
      id: 'tkp-pelayanan', subtest: 'TKP',
      title: 'Pelayanan Publik & Jejaring Kerja (Skor 5 vs 4)',
      desc: '90 kasus tanpa label aspek: adu Skor 5 vs 4 pada loket darurat, keluhan viral, pemohon rentan, & kolaborasi lintas unit.',
      targetSec: 35, infinite: false, badge: '90 Soal · 1–5', priority: false,
      buildSet: (n) => drawUnseenCurated('tkp-pelayanan', n)
    },
    {
      id: 'tkp-tik', subtest: 'TKP',
      title: 'Adaptasi TIK, Sosbud, Prof & Anti-Radikalisme',
      desc: '90 kasus tanpa label aspek: keamanan aplikasi/AI kantor, pendampingan senior gaptek, konten intoleran, & kemajemukan.',
      targetSec: 35, infinite: false, badge: '90 Soal · 1–5', priority: true,
      buildSet: (n) => drawUnseenCurated('tkp-tik', n)
    }
  ];

  // ===========================================================================
  // STATE & STORAGE HELPERS
  // ===========================================================================
  const state = {
    view: 'daily',        // daily | topics | clinic | kamus | drill | summary
    lastIdleView: 'daily',
    subFilter: 'ALL',
    drillMode: 'learn',   // learn (Bedah Pola) | pace (Refleks Pace)
    drillCount: 10,
    isFlashMode: false,
    isSrsSession: false,
    activeTopic: null,
    questions: [],
    currIdx: 0,
    answers: {},
    checked: {},
    flagged: {},
    eliminated: {},       // { [qId]: { [optIdx]: true } }
    clueLevel: {},        // { [qId]: 0 | 1 | 2 }
    timeSpent: {},
    flashLeft: 15,
    timerId: null,
    reviewFilter: 'ALL',
    clinicTab: 'bank',    // bank | history
    clinicFilter: 'ALL',
    kamusTab: 'peta',     // peta | tiu | twk | tkp
    kamusSearch: '',
    scratchOpen: false,
    modalAction: null
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function loadStats() { return readJson(KEYS.STATS, {}); }
  function saveTopicStat(topicId, pct, avgSec, solvedCount) {
    if (!topicId || ['adaptive-10', 'flash-15s', 'srs-drill', 'vault-drill'].includes(topicId)) return;
    const stats = loadStats();
    const prev = stats[topicId] || { bestPct: 0, bestAvgSec: null, sessions: 0, totalSolved: 0, lastAt: 0 };
    stats[topicId] = {
      bestPct: Math.max(prev.bestPct, pct),
      bestAvgSec: prev.bestAvgSec === null ? avgSec : Math.min(prev.bestAvgSec, avgSec),
      sessions: prev.sessions + 1,
      totalSolved: prev.totalSolved + solvedCount,
      lastAt: Date.now()
    };
    writeJson(KEYS.STATS, stats);
  }

  function loadQuad() { return readJson(KEYS.QUAD, { fastRight: 0, slowRight: 0, fastWrong: 0, slowWrong: 0 }); }
  function addQuadDelta(delta) {
    const q = loadQuad();
    q.fastRight += delta.fastRight;
    q.slowRight += delta.slowRight;
    q.fastWrong += delta.fastWrong;
    q.slowWrong += delta.slowWrong;
    writeJson(KEYS.QUAD, q);
  }

  function loadVault() { return readJson(KEYS.VAULT, {}); }
  function saveVault(vault) {
    const entries = Object.entries(vault);
    if (entries.length > 150) {
      entries.sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
      vault = Object.fromEntries(entries.slice(0, 150));
    }
    writeJson(KEYS.VAULT, vault);
    updateNavBadges();
  }

  function loadHistory() { return readJson(KEYS.HISTORY, []); }
  function pushHistory(item) {
    const list = loadHistory();
    list.unshift(item);
    writeJson(KEYS.HISTORY, list.slice(0, 25));
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function loadStreak() { return readJson(KEYS.STREAK, { count: 0, lastDate: null, todaySolved: 0 }); }
  function recordDailyPractice(solvedN) {
    const st = loadStreak();
    const today = todayIso();
    if (st.lastDate === today) {
      st.todaySolved = (st.todaySolved || 0) + solvedN;
    } else {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yIso = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
      st.count = st.lastDate === yIso ? (st.count || 0) + 1 : 1;
      st.lastDate = today;
      st.todaySolved = solvedN;
    }
    writeJson(KEYS.STREAK, st);
    updateNavBadges();
  }

  // SRS Helpers (Box 1: H+1, Box 2: H+3, Box 3: H+7, Box 4: H+14)
  function isItemDue(item) {
    if (!item || !item.nextReviewAt) return false;
    return Date.now() >= item.nextReviewAt;
  }
  function getDueEntries() {
    return Object.entries(loadVault()).filter(([, it]) => isItemDue(it));
  }
  function upsertVaultItem(q, topicTitle, opts = {}) {
    const vault = loadVault();
    const key = q.id;
    const prev = vault[key] || {
      question: q,
      topicTitle: topicTitle || q.subtest,
      wrongCount: 0,
      bookmarked: false,
      box: 1,
      nextReviewAt: null,
      errorTags: [],
      note: '',
      updatedAt: Date.now()
    };
    const next = { ...prev, question: q, topicTitle: topicTitle || prev.topicTitle, updatedAt: Date.now() };
    if (opts.missed) {
      next.wrongCount = (prev.wrongCount || 0) + 1;
      next.box = 1;
      next.nextReviewAt = Date.now() + SRS_DAYS[0] * 86400000;
    }
    if (opts.passedFast) {
      const nextBox = Math.min(4, (prev.box || 1) + 1);
      next.box = nextBox;
      next.nextReviewAt = Date.now() + SRS_DAYS[nextBox - 1] * 86400000;
    }
    if (typeof opts.bookmarked === 'boolean') next.bookmarked = opts.bookmarked;
    if (Array.isArray(opts.errorTags)) next.errorTags = opts.errorTags;
    if (typeof opts.note === 'string') next.note = opts.note;
    vault[key] = next;
    saveVault(vault);
    return next;
  }
  function toggleBookmark(q, topicTitle) {
    const vault = loadVault();
    const prev = vault[q.id];
    if (prev && prev.bookmarked) {
      if (prev.wrongCount > 0 || prev.note || (prev.errorTags && prev.errorTags.length)) {
        prev.bookmarked = false;
        prev.updatedAt = Date.now();
        vault[q.id] = prev;
      } else {
        delete vault[q.id];
      }
      saveVault(vault);
      showToast('Simpanan dihapus');
      return false;
    }
    upsertVaultItem(q, topicTitle, { bookmarked: true });
    showToast('Soal disimpan ke Klinik Salah');
    return true;
  }
  function toggleErrorTag(q, topicTitle, tagId) {
    const vault = loadVault();
    const prev = vault[q.id];
    const tags = new Set((prev && prev.errorTags) || []);
    if (tags.has(tagId)) tags.delete(tagId);
    else tags.add(tagId);
    upsertVaultItem(q, topicTitle, { errorTags: Array.from(tags) });
  }
  function savePersonalNote(q, topicTitle, noteText) {
    upsertVaultItem(q, topicTitle, { note: noteText.trim() });
    showToast('Catatan pribadi tersimpan');
  }

  // Toast & Modal
  let toastTimer = null;
  function showToast(msg) {
    const box = document.getElementById('toast-box');
    if (!box) return;
    box.textContent = msg;
    box.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.add('hidden'), 2400);
  }
  function openModal(title, desc, okLabel, onOk) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-desc').textContent = desc;
    document.getElementById('btn-modal-ok').textContent = okLabel || 'Ya, Lanjutkan';
    state.modalAction = onOk;
    document.getElementById('modal-confirm').classList.remove('hidden');
  }
  function closeModal() {
    document.getElementById('modal-confirm').classList.add('hidden');
    state.modalAction = null;
  }

  function stopTimer() {
    if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
  }

  // ===========================================================================
  // THEME TOGGLE (WHITEBOARD DAYLIGHT <-> MIDNIGHT STUDY BOARD)
  // ===========================================================================
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const lbl = document.getElementById('theme-toggle-label');
    if (lbl) lbl.textContent = isDark ? 'Whiteboard Daylight' : 'Midnight Study Board';
    try { localStorage.setItem(KEYS.THEME, theme); } catch (e) {}
  }
  function initTheme() {
    const saved = localStorage.getItem(KEYS.THEME);
    applyTheme(saved === 'dark' ? 'dark' : 'light');
  }

  // ===========================================================================
  // NAVIGATION & BADGES
  // ===========================================================================
  function updateNavBadges() {
    const vault = loadVault();
    const totalVault = Object.keys(vault).length;
    const dueCount = Object.values(vault).filter(isItemDue).length;
    const st = loadStreak();

    const dueBdg = document.getElementById('spine-due-badge');
    if (dueBdg) {
      dueBdg.textContent = dueCount;
      dueBdg.classList.toggle('hidden', dueCount === 0);
    }
    const vBdg = document.getElementById('spine-vault-badge');
    if (vBdg) {
      vBdg.textContent = totalVault;
      vBdg.classList.toggle('hidden', totalVault === 0);
    }
    const sVal = document.getElementById('spine-streak-val');
    if (sVal) sVal.textContent = `${st.count || 0} hari`;
    const mVal = document.getElementById('mob-streak-pill');
    if (mVal) mVal.textContent = `${st.count || 0} hari`;
  }

  function showView(v) {
    state.view = v;
    if (['daily', 'topics', 'clinic', 'kamus'].includes(v)) state.lastIdleView = v;
    ['daily', 'topics', 'clinic', 'kamus', 'drill', 'summary'].forEach(id => {
      const el = document.getElementById('view-' + id);
      if (el) el.classList.toggle('hidden', id !== v);
    });

    document.querySelectorAll('[data-nav]').forEach(btn => {
      const target = btn.getAttribute('data-nav');
      const active = target === v || (v === 'summary' && target === state.lastIdleView);
      btn.classList.toggle('is-active', active);
    });

    updateNavBadges();
    if (v === 'daily') renderDailyView();
    else if (v === 'topics') renderTopicsView();
    else if (v === 'clinic') renderClinicView();
    else if (v === 'kamus') renderKamusView();
    window.scrollTo(0, 0);
  }

  // ===========================================================================
  // VIEW 01: DRILLING HARIAN (COACH DASHBOARD)
  // ===========================================================================
  function getWeakestTopic() {
    const stats = loadStats();
    // Prioritize TIU priority topics first if untouched, then lowest bestPct
    const scored = TOPICS.map(t => {
      const st = stats[t.id];
      const pct = st ? st.bestPct : -1;
      const prioBoost = t.priority ? -10 : 0;
      const tiuBoost = t.subtest === 'TIU' ? -5 : 0;
      return { topic: t, rank: pct + prioBoost + tiuBoost, pct: st ? st.bestPct : 0 };
    }).sort((a, b) => a.rank - b.rank);
    return scored[0].topic;
  }

  function renderDailyView() {
    const d = new Date();
    const dateEl = document.getElementById('daily-date-label');
    if (dateEl) {
      dateEl.textContent = d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
    }

    const dueEntries = getDueEntries();
    const weakTopic = getWeakestTopic();
    const streak = loadStreak();
    const solvedToday = streak.lastDate === todayIso() ? (streak.todaySolved || 0) : 0;

    // 1. Misi Hari Ini
    const mList = document.getElementById('daily-mission-list');
    mList.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
        <div class="space-y-0.5">
          <div class="font-heading text-sm font-extrabold">1. Review Spaced Repetition Jatuh Tempo</div>
          <div class="text-xs text-[var(--dry-erase-muted)]">${dueEntries.length > 0 ? `${dueEntries.length} soal siap direview hari ini agar pola tidak lupa.` : 'Belum ada antrean jatuh tempo hari ini — lanjut ke topik prioritas.'}</div>
        </div>
        <button id="btn-mission-srs" type="button" class="${dueEntries.length > 0 ? 'btn-wb-primary' : 'btn-wb-outline'} !py-1.5 !px-3.5 !text-xs" ${dueEntries.length === 0 ? 'disabled' : ''}>
          ${dueEntries.length > 0 ? `Review (${Math.min(dueEntries.length, 10)})` : 'Tuntas'}
        </button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
        <div class="space-y-0.5">
          <div class="font-heading text-sm font-extrabold">2. Topik Prioritas Hari Ini: ${weakTopic.title}</div>
          <div class="text-xs text-[var(--dry-erase-muted)]">${weakTopic.subtest} · Target pace ≤ ${weakTopic.targetSec} dtk/soal · Fokus kunci pola dulu.</div>
        </div>
        <button id="btn-mission-weak" type="button" class="btn-wb-primary !py-1.5 !px-3.5 !text-xs">Mulai 10 Soal</button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
        <div class="space-y-0.5">
          <div class="font-heading text-sm font-extrabold">3. Pemanasan Refleks Hitung Kilat (15 dtk/soal)</div>
          <div class="text-xs text-[var(--dry-erase-muted)]">Pecahan istimewa, ×125/×25, &amp; kuadrat cepat. Progres hari ini: <strong class="text-[var(--marker-cobalt)]">${solvedToday} soal</strong>.</div>
        </div>
        <button id="btn-mission-flash" type="button" class="btn-wb-outline !py-1.5 !px-3.5 !text-xs">Gas 10 Soal</button>
      </div>
    `;

    const bSrs = document.getElementById('btn-mission-srs');
    if (bSrs && dueEntries.length > 0) {
      bSrs.addEventListener('click', () => startSrsDrill(dueEntries));
    }
    document.getElementById('btn-mission-weak').addEventListener('click', () => startTopicDrill(weakTopic.id));
    document.getElementById('btn-mission-flash').addEventListener('click', startFlashDrill);

    // 2. Weekly Tutor Schedule Tip
    const dayIdx = d.getDay();
    const schedules = [
      '<strong>Minggu (Konsolidasi Ringan):</strong> Cukup buka Klinik Salah 10 menit, baca catatan pribadi Anda, dan istirahatkan otak agar memori jangka panjang menguat.',
      '<strong>Senin (TIU Prioritas — Analitis &amp; Kuantitatif):</strong> Fokus 1 sesi Analitis Kotak Angka/Tabel 2 Syarat + 1 sesi Kecukupan Data, tutup dengan 10 soal Hitung Kilat 15 detik.',
      '<strong>Selasa (TIU Figural &amp; Deret):</strong> Asah mata lewat 1 sesi Figural Analogi 4 Kotak &amp; Matriks 3×3 (eliminasi 1 elemen!), lalu review SRS jatuh tempo.',
      '<strong>Rabu (TWK HOTS — EYD V &amp; Konsep Kembar):</strong> Bedah paragraf bernomor (1)–(5) &amp; adu konsep Sila/Integritas/Bela Negara. Wajib baca pertanyaan terakhir dulu.',
      '<strong>Kamis (TIU Soal Cerita &amp; Analitis):</strong> Latih berpapasan/menyusul, proyek stop, dan diskon ganda pakai Scratchpad papan tulis.',
      '<strong>Jumat (TIU Refleks Pace + Review SRS):</strong> Ubah mode ke <em>Refleks Pace</em> pada topik yang akurasinya sudah ≥ 80% untuk memangkas detik per soal.',
      '<strong>Sabtu (TKP Skor 5 vs 4 + Micro-Drill Adaptif):</strong> Tajamkan insting Skor 5 vs 4 di Pelayanan Publik &amp; Adaptasi TIK, lalu tutup dengan 10 soal Micro-Drill Adaptif.'
    ];
    document.getElementById('daily-tutor-tip').innerHTML = schedules[dayIdx];

    // 3. Matriks 4 Kuadran
    const qd = loadQuad();
    const totalQ = qd.fastRight + qd.slowRight + qd.fastWrong + qd.slowWrong;
    document.getElementById('quadrant-grid').innerHTML = `
      <div class="p-3.5 rounded-xl border border-[var(--correct-emerald)] bg-[var(--correct-tint)]">
        <div class="text-[11px] font-extrabold text-[var(--correct-emerald)]">CEPAT &amp; TEPAT</div>
        <div class="font-marker text-3xl text-[var(--correct-emerald)] mt-0.5">${qd.fastRight}</div>
        <div class="text-[11px] text-[var(--dry-erase-muted)]">Refleks terbentuk</div>
      </div>
      <div class="p-3.5 rounded-xl border border-[var(--ragu-amber)] bg-[var(--ragu-tint)]">
        <div class="text-[11px] font-extrabold text-[var(--ragu-amber)]">LAMBAT · TEPAT</div>
        <div class="font-marker text-3xl text-[var(--ragu-amber)] mt-0.5">${qd.slowRight}</div>
        <div class="text-[11px] text-[var(--dry-erase-muted)]">Paham, butuh pintas</div>
      </div>
      <div class="p-3.5 rounded-xl border border-[var(--trap-crimson)] bg-[var(--trap-tint)]">
        <div class="text-[11px] font-extrabold text-[var(--trap-crimson)]">CEPAT · SALAH</div>
        <div class="font-marker text-3xl text-[var(--trap-crimson)] mt-0.5">${qd.fastWrong}</div>
        <div class="text-[11px] text-[var(--dry-erase-muted)]">Kena jebakan / buru-buru</div>
      </div>
      <div class="p-3.5 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
        <div class="text-[11px] font-extrabold text-[var(--dry-erase-ink)]">LAMBAT · SALAH</div>
        <div class="font-marker text-3xl text-[var(--dry-erase-ink)] mt-0.5">${qd.slowWrong}</div>
        <div class="text-[11px] text-[var(--dry-erase-muted)]">Belum kunci pola</div>
      </div>
    `;

    let diag = 'Selesaikan 1 sesi drilling untuk mulai memetakan profil Kecepatan × Akurasi Anda.';
    if (totalQ > 0) {
      const frPct = Math.round((qd.fastRight / totalQ) * 100);
      if (qd.slowWrong >= qd.fastWrong && qd.slowWrong >= qd.slowRight && qd.slowWrong > 0) {
        diag = `<strong>Saran Tutor:</strong> Dominasi masalah di <em>Lambat &amp; Salah</em> (${qd.slowWrong} soal). Tetap pakai mode <strong>Bedah Pola</strong> dan manfaatkan <strong>Clue 2 Lapis</strong> sebelum mengejar waktu.`;
      } else if (qd.fastWrong > qd.slowRight && qd.fastWrong > 0) {
        diag = `<strong>Saran Tutor:</strong> Banyak tergelincir di <em>Cepat &amp; Salah</em> (${qd.fastWrong} soal). Aktifkan kebiasaan <strong>Coret Opsi</strong> dan cek kata kunci jebakan ("hanya", negatif, kalimat penjelas).`;
      } else if (qd.slowRight > 0 && frPct < 65) {
        diag = `<strong>Saran Tutor:</strong> Pola sudah mulai paham (<em>Lambat tapi Tepat</em>: ${qd.slowRight} soal). Saatnya latih <strong>Klinik Hitung Kilat 15 dtk</strong> &amp; mode <strong>Refleks Pace</strong>.`;
      } else {
        diag = `<strong>Performa Tajam!</strong> ${frPct}% soal Anda masuk kuadran <strong>Cepat &amp; Tepat</strong>. Pertahankan lewat review SRS berkala.`;
      }
    }
    document.getElementById('quadrant-diagnosis').innerHTML = diag;

    // 4. Global Stats Strip
    const stats = loadStats();
    const entries = Object.values(stats);
    const mastered = TOPICS.filter(t => stats[t.id] && stats[t.id].bestPct >= 80).length;
    const totalSolved = entries.reduce((a, b) => a + b.totalSolved, 0);
    const history = loadHistory();
    const avgBest = entries.length ? Math.round(entries.reduce((a, b) => a + b.bestPct, 0) / entries.length) : 0;

    document.getElementById('global-stats').innerHTML = `
      <div class="wb-card p-4">
        <div class="text-xs font-bold text-[var(--dry-erase-muted)]">Topik Terkunci (≥80%)</div>
        <div class="font-marker text-3xl text-[var(--marker-cobalt)] mt-1">${mastered} <span class="font-sans text-xs font-bold text-[var(--dry-erase-muted)]">/ ${TOPICS.length}</span></div>
      </div>
      <div class="wb-card p-4">
        <div class="text-xs font-bold text-[var(--dry-erase-muted)]">Total Soal Di-Drill</div>
        <div class="font-marker text-3xl mt-1">${totalSolved} <span class="font-sans text-xs font-bold text-[var(--dry-erase-muted)]">soal</span></div>
      </div>
      <div class="wb-card p-4">
        <div class="text-xs font-bold text-[var(--dry-erase-muted)]">Sesi Selesai</div>
        <div class="font-marker text-3xl mt-1">${history.length} <span class="font-sans text-xs font-bold text-[var(--dry-erase-muted)]">sesi</span></div>
      </div>
      <div class="wb-card p-4">
        <div class="text-xs font-bold text-[var(--dry-erase-muted)]">Rata-rata Penguasaan</div>
        <div class="font-marker text-3xl text-[var(--marker-cobalt)] mt-1">${avgBest}%</div>
      </div>
    `;
  }

  // ===========================================================================
  // VIEW 02: TOPIK HOTS
  // ===========================================================================
  function updateConfigUI() {
    document.getElementById('cfg-mode-learn').classList.toggle('is-active', state.drillMode === 'learn');
    document.getElementById('cfg-mode-pace').classList.toggle('is-active', state.drillMode === 'pace');
    document.getElementById('cfg-mode-hint').textContent = state.drillMode === 'learn'
      ? 'Mode Bedah Pola: tersedia Clue 2 Lapis, Coret Opsi, Scratchpad TIU, serta bedah trik cepat & jebakan langsung tiap 1 soal.'
      : 'Mode Refleks Pace: tanpa hint, fokus ritme cepat di bawah target detik per soal, lalu evaluasi Matriks 4 Kuadran di akhir.';
    [5, 10, 15].forEach(c => {
      document.getElementById('cfg-count-' + c).classList.toggle('is-active', state.drillCount === c);
    });
  }

  function renderTopicsView() {
    updateConfigUI();
    const stats = loadStats();
    const filtered = state.subFilter === 'ALL' ? TOPICS : TOPICS.filter(t => t.subtest === state.subFilter);
    const grid = document.getElementById('topics-grid');

    grid.innerHTML = filtered.map((t, idx) => {
      const numStr = String(idx + 1).padStart(2, '0');
      const st = stats[t.id];
      const pct = st ? st.bestPct : 0;
      const paceTxt = st && st.bestAvgSec !== null ? `${st.bestAvgSec} dtk/soal` : `Target ≤ ${t.targetSec} dtk`;
      const bankLen = (CURATED_BANKS[t.id] || []).length;
      const unseenLeft = t.infinite ? null : getUnseenCount(t.id);
      const freshTxt = t.infinite
        ? 'Generator soal baru tanpa batas'
        : (unseenLeft > 0 ? `Belum di-drill: ${unseenLeft} / ${bankLen}` : `Semua ${bankLen} soal selesai (reset otomatis)`);

      const statusBadge = pct >= 80 && st && st.bestAvgSec <= t.targetSec
        ? '<span class="px-2 py-0.5 rounded-md bg-[var(--correct-tint)] text-[var(--correct-emerald)] text-[11px] font-extrabold">Refleks Terkunci</span>'
        : (t.priority ? '<span class="px-2 py-0.5 rounded-md bg-[var(--marker-cobalt-tint)] text-[var(--marker-cobalt)] text-[11px] font-extrabold">Prioritas</span>' : '');

      return `
        <div class="wb-card wb-card-interactive p-5 flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="font-marker text-2xl text-[var(--marker-cobalt)] leading-none">${numStr}</span>
                <span class="px-2 py-0.5 rounded-md bg-[var(--desk-canvas)] text-[var(--dry-erase-ink)] text-[11px] font-extrabold">${t.subtest}</span>
                <span class="text-[11px] font-semibold text-[var(--dry-erase-muted)]">${t.badge}</span>
              </div>
              ${statusBadge}
            </div>
            <h3 class="font-heading font-extrabold text-[15.5px] leading-snug">${t.title}</h3>
            <p class="text-xs sm:text-[13px] text-[var(--dry-erase-muted)] leading-relaxed">${t.desc}</p>
          </div>

          <div class="space-y-3 pt-3 border-t border-[var(--sketch-line)]">
            <div class="space-y-1.5">
              <div class="flex items-center justify-between text-[11.5px] font-semibold">
                <span class="text-[var(--dry-erase-muted)]">Penguasaan: <strong class="text-[var(--dry-erase-ink)]">${pct}%</strong></span>
                <span class="font-math text-[var(--dry-erase-muted)]">${paceTxt}</span>
              </div>
              <div class="w-full h-1.5 bg-[var(--desk-canvas)] rounded-full overflow-hidden">
                <div class="h-full ${pct >= 80 ? 'bg-[var(--correct-emerald)]' : 'bg-[var(--marker-cobalt)]'} transition-all" style="width:${pct}%"></div>
              </div>
              <div class="text-[11px] text-[var(--dry-erase-muted)]">${freshTxt}</div>
            </div>
            <button data-start-topic="${t.id}" type="button" class="btn-topic-start btn-wb-primary w-full !py-2.5">
              Mulai Drilling →
            </button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.btn-topic-start').forEach(btn => {
      btn.addEventListener('click', () => startTopicDrill(btn.getAttribute('data-start-topic')));
    });
  }

  // ===========================================================================
  // VIEW 03: KLINIK SALAH, SRS & CATATAN PRIBADI
  // ===========================================================================
  function renderClinicView() {
    const isBank = state.clinicTab === 'bank';
    document.getElementById('clinic-panel-bank').classList.toggle('hidden', !isBank);
    document.getElementById('clinic-panel-history').classList.toggle('hidden', isBank);
    document.getElementById('clinic-bank-actions').classList.toggle('hidden', !isBank);
    document.getElementById('clinic-tab-bank').classList.toggle('is-active', isBank);
    document.getElementById('clinic-tab-history').classList.toggle('is-active', !isBank);

    // Error Taxonomy Summary
    const vault = loadVault();
    const allItems = Object.values(vault);
    const tagCounts = { SalahPola: 0, KenaJebakan: 0, SalahHitung: 0, Kelamaan: 0 };
    allItems.forEach(it => (it.errorTags || []).forEach(tg => { if (tagCounts[tg] !== undefined) tagCounts[tg]++; }));

    document.getElementById('clinic-error-summary').innerHTML = ERROR_TAGS.map(t => `
      <div class="wb-card p-3.5">
        <div class="text-[11px] font-extrabold text-[var(--trap-crimson)]">${t.label}</div>
        <div class="font-marker text-2xl mt-0.5">${tagCounts[t.id]} <span class="font-sans text-xs font-semibold text-[var(--dry-erase-muted)]">kasus</span></div>
      </div>
    `).join('');

    if (isBank) renderClinicBankList();
    else renderClinicHistoryList();
  }

  function getFilteredClinicEntries() {
    const entries = Object.entries(loadVault()).sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
    const f = state.clinicFilter;
    return entries.filter(([, it]) => {
      if (f === 'DUE') return isItemDue(it);
      if (f === 'BOOKMARK') return it.bookmarked;
      if (['TIU', 'TWK', 'TKP'].includes(f)) return it.question && it.question.subtest === f;
      return true;
    });
  }

  function formatDueLabel(item) {
    if (!item.nextReviewAt) return 'Tersimpan';
    const diffMs = item.nextReviewAt - Date.now();
    if (diffMs <= 0) return `Jatuh Tempo (Box ${item.box || 1})`;
    const days = Math.ceil(diffMs / 86400000);
    return `Review H+${days} (Box ${item.box || 1})`;
  }

  function renderClinicBankList() {
    document.querySelectorAll('.vfilter-btn').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-vfilter') === state.clinicFilter);
    });

    const entries = getFilteredClinicEntries();
    const dueEntries = getDueEntries();
    const totalAll = Object.keys(loadVault()).length;

    const btnDue = document.getElementById('btn-drill-due');
    const btnAll = document.getElementById('btn-drill-vault');
    const btnClr = document.getElementById('btn-clear-vault');

    btnDue.classList.toggle('hidden', dueEntries.length === 0);
    btnDue.textContent = `Review Jatuh Tempo (${Math.min(dueEntries.length, 10)})`;
    btnAll.classList.toggle('hidden', entries.length === 0);
    btnAll.textContent = `Drilling Filter Ini (${Math.min(entries.length, 15)})`;
    btnClr.classList.toggle('hidden', totalAll === 0);

    const listEl = document.getElementById('clinic-bank-list');
    if (entries.length === 0) {
      listEl.innerHTML = `
        <div class="wb-card p-8 text-center space-y-2 border-dashed">
          <div class="font-heading font-extrabold text-base">Belum ada soal di daftar ini</div>
          <p class="text-xs sm:text-sm text-[var(--dry-erase-muted)]">Soal yang meleset, lambat, atau Anda klik <strong>Simpan</strong> saat drilling akan otomatis masuk jadwal Spaced Repetition di sini.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = entries.map(([key, it]) => {
      const q = it.question;
      const bestIdx = q.subtest === 'TKP' ? q.scores.indexOf(5) : q.answer;
      const due = isItemDue(it);
      const tagsHtml = (it.errorTags || []).map(tg => `<span class="px-2 py-0.5 rounded-full bg-[var(--trap-tint)] text-[var(--trap-crimson)] text-[11px] font-bold">#${tg}</span>`).join('');
      return `
        <div class="wb-card p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-md bg-[var(--marker-cobalt-tint)] text-[var(--marker-cobalt)] text-[11px] font-extrabold">${q.subtest}</span>
              <span class="text-xs font-bold">${it.topicTitle || q.subtest}</span>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-bold ${due ? 'bg-[var(--ragu-tint)] text-[var(--ragu-amber)]' : 'bg-[var(--desk-canvas)] text-[var(--dry-erase-muted)]'}">${formatDueLabel(it)}</span>
              ${it.wrongCount > 0 ? `<span class="px-2 py-0.5 rounded-md bg-[var(--trap-tint)] text-[var(--trap-crimson)] text-[11px] font-bold">Meleset ${it.wrongCount}×</span>` : ''}
              ${tagsHtml}
            </div>
            <button data-del-key="${key}" type="button" class="btn-del-vault text-xs font-bold text-[var(--dry-erase-muted)] hover:text-[var(--correct-emerald)]">Tandai Dikuasai &amp; Hapus</button>
          </div>
          <div class="text-sm leading-relaxed overflow-x-auto">${q.stemHtml}</div>
          ${it.note ? `<div class="px-3 py-2 rounded-lg bg-[var(--ragu-tint)] border border-[var(--ragu-amber)] text-xs font-semibold text-[var(--dry-erase-ink)]">Catatan Pribadi: ${it.note}</div>` : ''}
          <div class="p-3 rounded-xl bg-[var(--surface-subtle)] border border-[var(--sketch-line)] text-xs space-y-1">
            <div class="text-[var(--correct-emerald)] font-semibold">Kunci / Skor 5: ${q.options[bestIdx]}</div>
            <div><strong class="text-[var(--marker-cobalt)]">Trik Cepat:</strong> ${q.trick}</div>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.btn-del-vault').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = loadVault();
        delete v[btn.getAttribute('data-del-key')];
        saveVault(v);
        renderClinicView();
        showToast('Soal ditandai dikuasai & dihapus dari Klinik');
      });
    });
  }

  function renderClinicHistoryList() {
    const history = loadHistory();
    const listEl = document.getElementById('clinic-history-list');
    if (history.length === 0) {
      listEl.innerHTML = `<div class="wb-card p-8 text-center text-sm text-[var(--dry-erase-muted)] border-dashed">Belum ada riwayat sesi selesai.</div>`;
      return;
    }
    listEl.innerHTML = history.map(h => `
      <div class="wb-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded-md bg-[var(--marker-cobalt-tint)] text-[var(--marker-cobalt)] text-[11px] font-extrabold">${h.subtest}</span>
            <span class="font-heading font-extrabold text-sm">${h.title}</span>
          </div>
          <div class="text-xs text-[var(--dry-erase-muted)]">${h.date} · ${h.mode} · Cepat &amp; Tepat: ${h.fastRight}/${h.total}</div>
        </div>
        <div class="flex items-center gap-5 text-right">
          <div>
            <div class="text-[11px] text-[var(--dry-erase-muted)] font-semibold">Penguasaan</div>
            <div class="font-math text-sm font-extrabold text-[var(--marker-cobalt)]">${h.pct}% (${h.score}/${h.maxScore})</div>
          </div>
          <div>
            <div class="text-[11px] text-[var(--dry-erase-muted)] font-semibold">Pace</div>
            <div class="font-math text-sm font-extrabold">${h.avgSec} dtk</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ===========================================================================
  // VIEW 04: KAMUS POLA 674/2026
  // ===========================================================================
  function renderKamusView() {
    document.querySelectorAll('.ktab-btn').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-ktab') === state.kamusTab);
    });
    const wrap = document.getElementById('kamus-content');
    const tab = state.kamusTab;

    if (tab === 'peta') {
      wrap.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${(KAMUS.regulasi.ringkasan || []).map(r => `
            <div class="wb-card p-5 space-y-3">
              <div class="flex items-center justify-between">
                <span class="marker-swipe-cobalt">${r.subtes}</span>
                <span class="font-math text-xs font-bold text-[var(--dry-erase-muted)]">${r.jumlah}</span>
              </div>
              <div class="flex items-baseline gap-3">
                <div><div class="text-[11px] text-[var(--dry-erase-muted)]">Ambang Batas</div><div class="font-marker text-2xl">${r.pg}</div></div>
                <div><div class="text-[11px] text-[var(--dry-erase-muted)]">Target Aman</div><div class="font-marker text-2xl text-[var(--marker-cobalt)]">${r.aman}</div></div>
              </div>
              <p class="text-xs sm:text-sm text-[var(--dry-erase-muted)] leading-relaxed pt-2 border-t border-[var(--sketch-line)]">${r.update}</p>
            </div>
          `).join('')}
        </div>
        <div class="sketch-frame p-5 text-sm leading-relaxed space-y-1.5">
          <div class="font-heading font-extrabold text-[var(--marker-cobalt)]">Acuan Verbatim ${KAMUS.regulasi.nomor} (${KAMUS.regulasi.tanggal})</div>
          <p class="text-[var(--dry-erase-muted)]">Dokumen resmi 24 halaman terverifikasi di lokal (<code>docs/sources/regulasi/2026kepmenpanrb674.pdf</code>). Kebutuhan Khusus: Cumlaude &amp; Diaspora (Kumulatif ≥ 311, TIU ≥ 85); Disabilitas &amp; Putra/Putri Papua (Kumulatif ≥ 286, TIU ≥ 60).</p>
        </div>
      `;
    } else if (tab === 'tiu') {
      wrap.innerHTML = `
        <div class="wb-card p-5 space-y-3">
          <h2 class="font-heading font-extrabold text-base">Tabel Pecahan Istimewa Wajib Hafal (Refleks ≤ 3 Detik)</h2>
          <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            ${(KAMUS.tiuPecahan || []).map(p => `
              <div class="p-2.5 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)] text-center">
                <div class="font-math text-sm font-extrabold text-[var(--marker-cobalt)]">${p.frac}</div>
                <div class="font-math text-xs font-bold mt-0.5">${p.pct}</div>
                <div class="font-math text-[11px] text-[var(--dry-erase-muted)]">${p.dec}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${(KAMUS.tiuRumus || []).map(r => `
            <div class="wb-card p-4 space-y-1.5">
              <div class="font-heading font-extrabold text-sm">${r.judul}</div>
              <div class="font-math text-xs sm:text-sm font-bold text-[var(--marker-cobalt)] bg-[var(--marker-cobalt-tint)] px-3 py-1.5 rounded-lg">${r.rumus}</div>
              <p class="text-xs text-[var(--dry-erase-muted)] leading-relaxed">${r.catatan}</p>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'twk') {
      const q = (state.kamusSearch || '').toLowerCase();
      const bakuFiltered = (KAMUS.twkEyd.kataBaku || []).filter(([b, tb]) => !q || b.toLowerCase().includes(q) || tb.toLowerCase().includes(q));
      wrap.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${(KAMUS.twkKonsepKembar || []).map(k => `
            <div class="wb-card p-4 space-y-1.5">
              <div class="font-heading font-extrabold text-sm text-[var(--marker-cobalt)]">${k.konsep}</div>
              <p class="text-xs text-[var(--dry-erase-muted)] leading-relaxed">${k.inti}</p>
              <div class="text-xs font-semibold pt-1.5 border-t border-[var(--sketch-line)]">Pembeda Kunci: ${k.pembeda}</div>
            </div>
          `).join('')}
        </div>

        <div class="wb-card p-5 space-y-3">
          <h2 class="font-heading font-extrabold text-base">Radar EYD V · 4 Penyakit Kalimat Efektif</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${(KAMUS.twkEyd.penyakitKalimat || []).map(p => `
              <div class="p-3.5 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)] space-y-1 text-xs">
                <div class="font-extrabold">${p.nama}</div>
                <div class="text-[var(--trap-crimson)]">Salah: ${p.salah}</div>
                <div class="text-[var(--correct-emerald)] font-semibold">Benar: ${p.benar}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="wb-card p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="font-heading font-extrabold text-base">Kamus Mini Kata Baku vs Tidak Baku (EYD V)</h2>
            <input id="kamus-baku-search" type="text" value="${state.kamusSearch}" placeholder="Cari kata (mis. risiko, antre)..." class="px-3 py-1.5 rounded-lg border border-[var(--sketch-line)] bg-[var(--surface-subtle)] text-xs w-56" />
          </div>
          <div id="kamus-baku-grid" class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
            ${bakuFiltered.map(([b, tb]) => `
              <div class="p-2 rounded-lg border border-[var(--sketch-line)] bg-[var(--surface-subtle)] text-xs">
                <div class="font-bold text-[var(--correct-emerald)]">${b}</div>
                <div class="text-[11px] text-[var(--trap-crimson)] line-through">${tb}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="wb-card p-5 space-y-2.5">
          <h2 class="font-heading font-extrabold text-base">Pasal Krusial UUD NRI 1945</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            ${(KAMUS.twkEyd.pasalUud || []).map(p => `
              <div class="p-3 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
                <span class="font-math font-extrabold text-[var(--marker-cobalt)]">${p.pasal}:</span> ${p.isi}
              </div>
            `).join('')}
          </div>
        </div>
      `;
      const sInp = document.getElementById('kamus-baku-search');
      if (sInp) {
        sInp.addEventListener('input', (e) => {
          state.kamusSearch = e.target.value;
          const q2 = state.kamusSearch.toLowerCase();
          const f2 = (KAMUS.twkEyd.kataBaku || []).filter(([b, tb]) => !q2 || b.toLowerCase().includes(q2) || tb.toLowerCase().includes(q2));
          const gEl = document.getElementById('kamus-baku-grid');
          if (gEl) {
            gEl.innerHTML = f2.map(([b, tb]) => `
              <div class="p-2 rounded-lg border border-[var(--sketch-line)] bg-[var(--surface-subtle)] text-xs">
                <div class="font-bold text-[var(--correct-emerald)]">${b}</div>
                <div class="text-[11px] text-[var(--trap-crimson)] line-through">${tb}</div>
              </div>
            `).join('');
          }
        });
      }
    } else if (tab === 'tkp') {
      wrap.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${(KAMUS.tkpFilter || []).map(f => `
            <div class="sketch-frame p-4 space-y-1.5">
              <div class="font-math text-xs font-extrabold text-[var(--marker-cobalt)]">${f.langkah}</div>
              <div class="font-heading font-extrabold text-sm">${f.judul}</div>
              <p class="text-xs text-[var(--dry-erase-muted)] leading-relaxed">${f.detail}</p>
            </div>
          `).join('')}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${(KAMUS.tkpAspek || []).map(a => `
            <div class="wb-card p-4 space-y-1.5 text-xs">
              <div class="font-heading font-extrabold text-sm">${a.aspek}</div>
              <div class="text-[var(--correct-emerald)] font-semibold">Ciri Skor 5: ${a.skor5}</div>
              <div class="text-[var(--ragu-amber)]">Jebakan Skor 4: ${a.jebakan4}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // ===========================================================================
  // DRILLING SESSION LAUNCHERS (TOPIC, ADAPTIVE 10, SRS, FLASH 15s)
  // ===========================================================================
  function startSession(topicObj, questions, opts = {}) {
    stopTimer();
    state.activeTopic = topicObj;
    state.isFlashMode = !!opts.flash;
    state.isSrsSession = !!opts.srs;
    state.questions = questions;
    state.currIdx = 0;
    state.answers = {};
    state.checked = {};
    state.flagged = {};
    state.eliminated = {};
    state.clueLevel = {};
    state.timeSpent = {};
    state.flashLeft = 15;
    questions.forEach(q => { state.timeSpent[q.id] = 0; });

    document.getElementById('d-topic-title').textContent = topicObj.title;
    document.getElementById('d-mode-pill').textContent = state.isFlashMode
      ? 'Hitung Kilat 15 dtk'
      : (state.drillMode === 'learn' ? 'Bedah Pola' : 'Refleks Pace');
    document.getElementById('flash-bar-wrap').classList.toggle('hidden', !state.isFlashMode);

    // Auto-open Scratchpad on TIU desktop, collapsed on TWK/TKP
    state.scratchOpen = topicObj.subtest === 'TIU' && window.innerWidth >= 1024;
    syncScratchpadVisibility();
    clearScratchpadCanvas();

    showView('drill');
    renderDrillQuestion();
    updatePaceDisplay();

    state.timerId = setInterval(() => {
      if (state.view !== 'drill') return;
      const currQ = state.questions[state.currIdx];
      if (!currQ) return;
      if (!state.checked[currQ.id]) {
        state.timeSpent[currQ.id] = (state.timeSpent[currQ.id] || 0) + 1;
        if (state.isFlashMode) {
          state.flashLeft = Math.max(0, 15 - state.timeSpent[currQ.id]);
          updateFlashBar();
        }
      }
      updatePaceDisplay();
    }, 1000);
  }

  function startTopicDrill(topicId, customQs, customTitle) {
    const topic = TOPICS.find(t => t.id === topicId) || {
      id: topicId || 'vault-drill',
      subtest: 'MIX',
      title: customTitle || 'Drilling Bank Klinik',
      targetSec: 45
    };
    const qs = customQs
      ? customQs.map(q => G.shuffleQuestionOptions({ ...q }))
      : topic.buildSet(state.drillCount);
    startSession({ ...topic, title: customTitle || topic.title }, qs, { flash: false, srs: false });
  }

  function startAdaptiveMicroDrill() {
    // 10 soal campuran: hingga 3 soal jatuh tempo SRS + 4 TIU terlemah + 2 TWK + 1 TKP
    const due = getDueEntries().slice(0, 3).map(([, it]) => ({ ...it.question, isSrs: true }));
    const need = 10 - due.length;
    const tiuN = Math.ceil(need * 0.5);
    const twkN = Math.max(1, Math.floor(need * 0.3));
    const tkpN = Math.max(1, need - tiuN - twkN);

    const tiuPool = G.shuffle([
      ...G.buildProceduralSet(G.generateAnalitisProseduralQuestion, 2, 4),
      ...G.buildProceduralSet(G.generateFiguralAnalogySerialQuestion, 2, 6),
      ...G.buildProceduralSet(G.generateWordProblemQuestion, 2, 5),
      ...G.buildProceduralSet(G.generateSeriesQuestion, 1, 8)
    ]).slice(0, tiuN);
    const twkPool = drawUnseenCurated(Math.random() < 0.55 ? 'twk-eyd' : 'twk-konsensus', twkN);
    const tkpPool = drawUnseenCurated(Math.random() < 0.5 ? 'tkp-pelayanan' : 'tkp-tik', tkpN);

    const mixed = G.shuffle([...due, ...tiuPool, ...twkPool, ...tkpPool]);
    startSession({ id: 'adaptive-10', subtest: 'MIX', title: 'Micro-Drill Adaptif (10 Soal)', targetSec: 45 }, mixed, { srs: due.length > 0 });
  }

  function startSrsDrill(entries) {
    const qs = G.shuffle(entries.slice(0, 12).map(([, it]) => ({ ...G.shuffleQuestionOptions({ ...it.question }), isSrs: true })));
    if (qs.length === 0) return;
    startSession({ id: 'srs-drill', subtest: 'MIX', title: 'Review Spaced Repetition', targetSec: 45 }, qs, { srs: true });
  }

  function startFlashDrill() {
    const qs = G.buildProceduralSet(G.generateFlashDrillQuestion, 10, 4);
    startSession({ id: 'flash-15s', subtest: 'TIU', title: 'Klinik Hitung Kilat (15 dtk/soal)', targetSec: 15 }, qs, { flash: true });
  }

  // ===========================================================================
  // ACTIVE DRILLING RENDER & INTERACTIONS
  // ===========================================================================
  function updateFlashBar() {
    const leftEl = document.getElementById('flash-sec-left');
    const fillEl = document.getElementById('flash-bar-fill');
    if (!leftEl || !fillEl) return;
    leftEl.textContent = `${state.flashLeft} dtk`;
    const pct = Math.max(0, Math.round((state.flashLeft / 15) * 100));
    fillEl.style.width = `${pct}%`;
    fillEl.style.backgroundColor = state.flashLeft <= 4 ? 'var(--trap-crimson)' : (state.flashLeft <= 7 ? 'var(--ragu-amber)' : 'var(--marker-cobalt)');
  }

  function updatePaceDisplay() {
    const q = state.questions[state.currIdx];
    const sec = q ? (state.timeSpent[q.id] || 0) : 0;
    const target = state.activeTopic ? state.activeTopic.targetSec : 45;
    document.getElementById('q-sec-display').textContent = `${sec} dtk`;
    document.getElementById('d-target-short').textContent = `/ ${target} dtk`;

    const pill = document.getElementById('q-pace-pill');
    if (sec > target) {
      pill.style.borderColor = 'var(--trap-crimson)';
      pill.style.backgroundColor = 'var(--trap-tint)';
      pill.style.color = 'var(--trap-crimson)';
    } else if (sec >= Math.floor(target * 0.75)) {
      pill.style.borderColor = 'var(--ragu-amber)';
      pill.style.backgroundColor = 'var(--ragu-tint)';
      pill.style.color = 'var(--ragu-amber)';
    } else {
      pill.style.borderColor = 'var(--sketch-line)';
      pill.style.backgroundColor = 'var(--desk-canvas)';
      pill.style.color = 'var(--dry-erase-ink)';
    }
  }

  function renderSessionNavigator() {
    const grid = document.getElementById('d-nav-grid');
    const ansCount = state.questions.filter(q => state.answers[q.id] !== undefined).length;
    document.getElementById('nav-answered-count').textContent = `${ansCount} / ${state.questions.length}`;
    const isLearn = state.drillMode === 'learn' || state.isFlashMode;

    grid.innerHTML = state.questions.map((q, i) => {
      const curr = i === state.currIdx;
      const u = state.answers[q.id];
      const flagged = !!state.flagged[q.id];
      const checked = isLearn && !!state.checked[q.id];

      let bg = 'background:var(--desk-canvas);color:var(--dry-erase-muted);border:1.5px solid var(--sketch-line);';
      if (checked) {
        const gained = q.subtest === 'TKP' ? (u !== undefined ? q.scores[u] : 0) : (u === q.answer ? 5 : 0);
        bg = gained === 5
          ? 'background:var(--correct-emerald);color:#fff;border:1.5px solid var(--correct-emerald);'
          : 'background:var(--trap-crimson);color:#fff;border:1.5px solid var(--trap-crimson);';
      } else if (flagged) {
        bg = 'background:var(--ragu-amber);color:#fff;border:1.5px solid var(--ragu-amber);';
      } else if (u !== undefined) {
        bg = 'background:var(--marker-cobalt);color:#fff;border:1.5px solid var(--marker-cobalt);';
      }
      const ring = curr ? 'box-shadow:0 0 0 2.5px var(--dry-erase-ink);' : '';
      return `<button data-jump="${i}" type="button" style="${bg}${ring}" class="h-9 rounded-lg font-math text-xs font-extrabold transition cursor-pointer">${i + 1}</button>`;
    }).join('');

    grid.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currIdx = Number(btn.getAttribute('data-jump'));
        if (state.isFlashMode) {
          const q = state.questions[state.currIdx];
          state.flashLeft = Math.max(0, 15 - (state.timeSpent[q.id] || 0));
          updateFlashBar();
        }
        renderDrillQuestion();
      });
    });
  }

  function renderDrillQuestion() {
    const q = state.questions[state.currIdx];
    if (!q) return;

    const isLearn = state.drillMode === 'learn' || state.isFlashMode;
    const isChecked = isLearn && !!state.checked[q.id];
    const selected = state.answers[q.id];
    const elimMap = state.eliminated[q.id] || {};
    const clueLvl = state.clueLevel[q.id] || 0;

    document.getElementById('d-sub-badge').textContent = q.subtest;
    document.getElementById('d-q-counter').textContent = `Soal ${state.currIdx + 1} / ${state.questions.length}`;
    document.getElementById('d-srs-tag').classList.toggle('hidden', !q.isSrs);
    document.getElementById('d-progress-bar').style.width = `${Math.round(((state.currIdx + 1) / state.questions.length) * 100)}%`;

    // Clue button & 2-stage Clue Cloud
    const clueBtn = document.getElementById('btn-clue');
    const clueBox = document.getElementById('d-clue-box');
    const clueLbl = document.getElementById('btn-clue-label');
    clueBtn.classList.toggle('hidden', !isLearn || state.isFlashMode);
    if (clueLvl === 0) {
      clueLbl.textContent = 'Clue 1';
      clueBox.classList.add('hidden');
    } else if (clueLvl === 1) {
      clueLbl.textContent = 'Clue 2';
      clueBox.classList.remove('hidden');
      clueBox.innerHTML = `
        <div class="font-heading font-extrabold text-[11px] uppercase tracking-wider text-[var(--marker-cobalt)]">Clue 1 · Cara Scan 5 Detik Pertama</div>
        <div>${q.clue1 || q.hint}</div>
      `;
    } else {
      clueLbl.textContent = 'Tutup Clue';
      clueBox.classList.remove('hidden');
      clueBox.innerHTML = `
        <div class="space-y-1">
          <div class="font-heading font-extrabold text-[11px] uppercase tracking-wider text-[var(--marker-cobalt)]">Clue 1 · Cara Scan 5 Detik Pertama</div>
          <div>${q.clue1 || q.hint}</div>
        </div>
        <div class="space-y-1 pt-2 border-t border-[var(--marker-cobalt)]/25">
          <div class="font-heading font-extrabold text-[11px] uppercase tracking-wider text-[var(--marker-cobalt)]">Clue 2 · Langkah Eksekusi Awal</div>
          <div>${q.clue2 || 'Eliminasi 2–3 opsi yang melanggar syarat mutlak terlebih dahulu.'}</div>
        </div>
      `;
    }

    // Flag & Bookmark button visual states
    const flagBtn = document.getElementById('btn-flag-q');
    flagBtn.style.borderColor = state.flagged[q.id] ? 'var(--ragu-amber)' : '';
    flagBtn.style.backgroundColor = state.flagged[q.id] ? 'var(--ragu-tint)' : '';
    flagBtn.style.color = state.flagged[q.id] ? 'var(--ragu-amber)' : '';

    const vaultItem = loadVault()[q.id];
    const isBm = !!(vaultItem && vaultItem.bookmarked);
    const bmBtn = document.getElementById('btn-bookmark-q');
    document.getElementById('btn-bm-label').textContent = isBm ? 'Tersimpan' : 'Simpan';
    bmBtn.style.borderColor = isBm ? 'var(--marker-cobalt)' : '';
    bmBtn.style.backgroundColor = isBm ? 'var(--marker-cobalt-tint)' : '';
    bmBtn.style.color = isBm ? 'var(--marker-cobalt)' : '';

    // Stem
    document.getElementById('d-stem').innerHTML = q.stemHtml;

    // Options with Coret Opsi & Inline Review Badges (Al Faiz style!)
    const optsWrap = document.getElementById('d-options');
    optsWrap.innerHTML = q.options.map((txt, idx) => {
      const isSel = selected === idx;
      const isCut = !!elimMap[idx] && !isChecked;
      let cardCls = 'opt-card';
      let rightBadge = '';

      if (isChecked) {
        const isBest = q.subtest === 'TKP' ? q.scores[idx] === 5 : q.answer === idx;
        if (isBest) {
          cardCls += ' is-correct';
          rightBadge = isSel
            ? `<span class="ml-auto shrink-0 px-2.5 py-0.5 rounded-md bg-[var(--correct-emerald)] text-white text-[11px] font-extrabold">${q.subtest === 'TKP' ? 'Pilihan Kamu · +5 Poin' : 'Pilihan Kamu · Kunci'}</span>`
            : `<span class="ml-auto shrink-0 px-2.5 py-0.5 rounded-md bg-[var(--correct-emerald)] text-white text-[11px] font-extrabold">${q.subtest === 'TKP' ? 'Kunci · +5 Poin' : 'Kunci Jawaban'}</span>`;
        } else if (isSel) {
          cardCls += ' is-wrong';
          rightBadge = `<span class="ml-auto shrink-0 px-2.5 py-0.5 rounded-md bg-[var(--trap-crimson)] text-white text-[11px] font-extrabold">${q.subtest === 'TKP' ? `Pilihan Kamu · +${q.scores[idx]} Poin` : 'Pilihan Kamu'}</span>`;
        } else if (q.subtest === 'TKP') {
          const sc = q.scores[idx];
          const pillStyle = sc === 4
            ? 'bg-[var(--ragu-tint)] text-[var(--ragu-amber)] border border-[var(--ragu-amber)]/40'
            : 'bg-[var(--desk-canvas)] text-[var(--dry-erase-muted)]';
          rightBadge = `<span class="ml-auto shrink-0 px-2.5 py-0.5 rounded-md ${pillStyle} text-[11px] font-bold">+${sc} Poin</span>`;
        }
      } else {
        if (isSel) cardCls += ' is-selected';
        else if (isCut) cardCls += ' is-eliminated';
      }

      const cutBtnHtml = !isChecked ? `
        <button data-cut="${idx}" type="button" class="opt-cut-btn ${isCut ? 'is-cut' : ''}" title="Coret / Eliminasi opsi ${LETTERS[idx]}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      ` : '';

      return `
        <div class="opt-row">
          <button data-opt="${idx}" type="button" class="${cardCls}" ${isChecked ? 'disabled' : ''}>
            <span class="opt-letter">${LETTERS[idx]}</span>
            <span class="opt-text text-sm leading-relaxed pt-0.5 flex-1">${txt}</span>
            ${rightBadge}
          </button>
          ${cutBtnHtml}
        </div>
      `;
    }).join('');

    optsWrap.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isChecked) return;
        const idx = Number(btn.getAttribute('data-opt'));
        state.answers[q.id] = idx;
        if (state.eliminated[q.id]) delete state.eliminated[q.id][idx];
        // In Flash Drill 15s mode, selecting immediately checks!
        if (state.isFlashMode) state.checked[q.id] = true;
        renderDrillQuestion();
      });
    });

    optsWrap.querySelectorAll('[data-cut]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-cut'));
        if (!state.eliminated[q.id]) state.eliminated[q.id] = {};
        state.eliminated[q.id][idx] = !state.eliminated[q.id][idx];
        if (state.eliminated[q.id][idx] && state.answers[q.id] === idx) delete state.answers[q.id];
        renderDrillQuestion();
      });
    });

    // Instant Tutor Box (Bedah Pola / Flash Drill) + Inline Error Tag & Note
    const checkBtn = document.getElementById('btn-d-check');
    const instBox = document.getElementById('d-instant-box');
    if (isLearn) {
      checkBtn.classList.toggle('hidden', isChecked || selected === undefined);
      if (isChecked) {
        const gained = q.subtest === 'TKP' ? q.scores[selected] : (selected === q.answer ? 5 : 0);
        const ok = gained === 5;
        const sec = state.timeSpent[q.id] || 0;
        const target = state.activeTopic ? state.activeTopic.targetSec : 45;
        const fast = sec <= target;
        const quadLabel = ok ? (fast ? 'Cepat & Tepat' : 'Lambat tapi Tepat') : (fast ? 'Cepat tapi Meleset' : 'Lambat & Meleset');

        const vItem = loadVault()[q.id];
        const activeTags = (vItem && vItem.errorTags) || [];
        const savedNote = (vItem && vItem.note) || '';

        instBox.style.borderColor = ok ? 'var(--correct-emerald)' : 'var(--trap-crimson)';
        instBox.style.backgroundColor = ok ? 'var(--correct-tint)' : 'var(--trap-tint)';
        instBox.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="font-heading font-extrabold text-xs sm:text-sm ${ok ? 'text-[var(--correct-emerald)]' : 'text-[var(--trap-crimson)]'}">
              ${ok ? 'Tepat (Skor 5)' : `Belum Maksimal (Skor ${gained}/5)`} · ${quadLabel}
            </div>
            <span class="font-math text-xs font-bold">${sec} dtk / target ${target} dtk</span>
          </div>
          <div class="text-sm leading-relaxed"><strong class="text-[var(--marker-cobalt)]">Trik Cepat:</strong> ${q.trick}</div>
          <div class="text-xs text-[var(--dry-erase-muted)] leading-relaxed"><strong>Jebakan Utama:</strong> ${q.trap}</div>
          ${!ok || !fast ? `
            <div class="pt-3 border-t border-[var(--sketch-line)] space-y-2">
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-[var(--dry-erase-muted)]">Tandai Penyebab &amp; Catatan Pribadi (Masuk Klinik Salah)</div>
              <div class="flex flex-wrap gap-1.5">
                ${ERROR_TAGS.map(tg => `<button data-etag="${tg.id}" type="button" class="err-tag-btn ${activeTags.includes(tg.id) ? 'is-active' : ''}">${tg.label}</button>`).join('')}
              </div>
              <div class="flex gap-2">
                <input id="inline-note-input" type="text" value="${savedNote.replace(/"/g, '&quot;')}" placeholder="Tulis 1 baris catatan agar tidak ulangi salah ini..." class="flex-1 px-3 py-1.5 rounded-lg border border-[var(--sketch-line)] bg-[var(--whiteboard-paper)] text-xs" />
                <button id="btn-save-inline-note" type="button" class="btn-wb-outline !py-1.5 !px-3 !text-xs">Simpan</button>
              </div>
            </div>
          ` : ''}
        `;
        instBox.classList.remove('hidden');

        instBox.querySelectorAll('[data-etag]').forEach(btn => {
          btn.addEventListener('click', () => {
            toggleErrorTag(q, state.activeTopic ? state.activeTopic.title : q.subtest, btn.getAttribute('data-etag'));
            renderDrillQuestion();
          });
        });
        const saveNoteBtn = document.getElementById('btn-save-inline-note');
        if (saveNoteBtn) {
          saveNoteBtn.addEventListener('click', () => {
            const val = document.getElementById('inline-note-input').value;
            savePersonalNote(q, state.activeTopic ? state.activeTopic.title : q.subtest, val);
          });
        }
      } else {
        instBox.classList.add('hidden');
      }
    } else {
      checkBtn.classList.add('hidden');
      instBox.classList.add('hidden');
    }

    document.getElementById('btn-d-prev').disabled = state.currIdx === 0;
    document.getElementById('btn-d-next').textContent = state.currIdx === state.questions.length - 1
      ? 'Selesai & Evaluasi →'
      : 'Lanjut →';

    if (state.isFlashMode) updateFlashBar();
    renderSessionNavigator();
    updatePaceDisplay();
  }

  // ===========================================================================
  // FINISH DRILL -> 4-QUADRANT EVALUATION & SRS UPDATE
  // ===========================================================================
  function requestFinishDrill() {
    const unanswered = state.questions.filter(q => state.answers[q.id] === undefined).length;
    if (unanswered > 0) {
      openModal(
        'Selesaikan Sesi Drilling?',
        `Masih ada ${unanswered} soal yang belum dijawab. Lanjut ke Evaluasi 4 Kuadran sekarang?`,
        'Ya, Evaluasi Sekarang',
        () => { closeModal(); finishDrill(); }
      );
    } else {
      finishDrill();
    }
  }

  function finishDrill() {
    stopTimer();
    const targetSec = state.activeTopic ? state.activeTopic.targetSec : 45;
    let score = 0;
    const maxScore = state.questions.length * 5;
    let perfect = 0;
    let totalSec = 0;
    const wrongQs = [];
    const quad = { fastRight: 0, slowRight: 0, fastWrong: 0, slowWrong: 0 };

    state.questions.forEach(q => {
      const u = state.answers[q.id];
      const gained = q.subtest === 'TKP' ? (u !== undefined ? q.scores[u] : 0) : (u === q.answer ? 5 : 0);
      const ok = gained === 5;
      const sec = state.timeSpent[q.id] || 0;
      const fast = sec <= targetSec;
      score += gained;
      totalSec += sec;

      if (ok && fast) {
        perfect++;
        quad.fastRight++;
        if (q.isSrs || loadVault()[q.id]) {
          upsertVaultItem(q, state.activeTopic.title, { passedFast: true });
        }
      } else if (ok && !fast) {
        perfect++;
        quad.slowRight++;
        // Lambat tapi tepat -> masuk SRS box 1 jika belum ada agar dilatih kecepatannya
        if (!loadVault()[q.id]) upsertVaultItem(q, state.activeTopic.title, { missed: true, errorTags: ['Kelamaan'] });
      } else if (!ok && fast) {
        quad.fastWrong++;
        wrongQs.push(q);
        upsertVaultItem(q, state.activeTopic.title, { missed: true });
      } else {
        quad.slowWrong++;
        wrongQs.push(q);
        upsertVaultItem(q, state.activeTopic.title, { missed: true });
      }
    });

    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    const avgSec = state.questions.length > 0 ? Math.round(totalSec / state.questions.length) : 0;

    addQuadDelta(quad);
    saveTopicStat(state.activeTopic.id, pct, avgSec, state.questions.length);
    recordDailyPractice(state.questions.length);
    pushHistory({
      id: 'sess-' + Date.now(),
      date: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
      title: state.activeTopic.title,
      subtest: state.activeTopic.subtest,
      mode: state.isFlashMode ? 'Hitung Kilat 15 dtk' : (state.drillMode === 'learn' ? 'Bedah Pola' : 'Refleks Pace'),
      score, maxScore, pct, avgSec,
      fastRight: quad.fastRight,
      total: state.questions.length
    });

    document.getElementById('sum-topic-label').textContent = `${state.activeTopic.subtest} · ${state.activeTopic.title}`;
    document.getElementById('sum-kpis').innerHTML = `
      <div class="p-4 rounded-xl border border-[var(--marker-cobalt)] bg-[var(--marker-cobalt-tint)]">
        <div class="text-xs font-bold text-[var(--marker-cobalt)]">Penguasaan</div>
        <div class="font-marker text-3xl text-[var(--marker-cobalt)] mt-0.5">${pct}%</div>
      </div>
      <div class="p-4 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
        <div class="text-xs font-bold text-[var(--dry-erase-muted)]">Skor Sesi</div>
        <div class="font-marker text-3xl mt-0.5">${score}<span class="font-sans text-xs font-bold text-[var(--dry-erase-muted)]"> / ${maxScore}</span></div>
      </div>
      <div class="p-4 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
        <div class="text-xs font-bold text-[var(--dry-erase-muted)]">Tepat Skor 5</div>
        <div class="font-marker text-3xl mt-0.5">${perfect}<span class="font-sans text-xs font-bold text-[var(--dry-erase-muted)]"> / ${state.questions.length}</span></div>
      </div>
      <div class="p-4 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)]">
        <div class="text-xs font-bold text-[var(--dry-erase-muted)]">Pace Rata-rata</div>
        <div class="font-marker text-3xl ${avgSec <= targetSec ? 'text-[var(--correct-emerald)]' : 'text-[var(--ragu-amber)]'} mt-0.5">${avgSec} <span class="font-sans text-xs font-bold text-[var(--dry-erase-muted)]">dtk</span></div>
      </div>
    `;

    document.getElementById('sum-quadrants').innerHTML = `
      <div class="p-3 rounded-xl border border-[var(--correct-emerald)] bg-[var(--correct-tint)] text-center">
        <div class="text-[11px] font-extrabold text-[var(--correct-emerald)]">CEPAT &amp; TEPAT</div>
        <div class="font-marker text-2xl text-[var(--correct-emerald)]">${quad.fastRight}</div>
      </div>
      <div class="p-3 rounded-xl border border-[var(--ragu-amber)] bg-[var(--ragu-tint)] text-center">
        <div class="text-[11px] font-extrabold text-[var(--ragu-amber)]">LAMBAT · TEPAT</div>
        <div class="font-marker text-2xl text-[var(--ragu-amber)]">${quad.slowRight}</div>
      </div>
      <div class="p-3 rounded-xl border border-[var(--trap-crimson)] bg-[var(--trap-tint)] text-center">
        <div class="text-[11px] font-extrabold text-[var(--trap-crimson)]">CEPAT · SALAH</div>
        <div class="font-marker text-2xl text-[var(--trap-crimson)]">${quad.fastWrong}</div>
      </div>
      <div class="p-3 rounded-xl border border-[var(--sketch-line)] bg-[var(--surface-subtle)] text-center">
        <div class="text-[11px] font-extrabold">LAMBAT · SALAH</div>
        <div class="font-marker text-2xl">${quad.slowWrong}</div>
      </div>
    `;

    const verdictEl = document.getElementById('sum-verdict');
    if (pct >= 80 && avgSec <= targetSec) {
      verdictEl.style.borderColor = 'var(--correct-emerald)';
      verdictEl.style.backgroundColor = 'var(--correct-tint)';
      verdictEl.innerHTML = `<strong>Refleks Terkunci!</strong> Penguasaan ${pct}% dengan pace ${avgSec} dtk/soal (target ≤ ${targetSec} dtk). Anda siap naik ke topik prioritas berikutnya atau uji di Mode Refleks Pace.`;
    } else if (pct >= 80) {
      verdictEl.style.borderColor = 'var(--ragu-amber)';
      verdictEl.style.backgroundColor = 'var(--ragu-tint)';
      verdictEl.innerHTML = `<strong>Pola Sudah Paham, Tinggal Pangkas Waktu!</strong> Akurasi sudah ${pct}%, namun rata-rata ${avgSec} dtk masih di atas target ${targetSec} dtk. Latih ulang dengan <em>Klinik Hitung Kilat 15 dtk</em> atau Mode <em>Refleks Pace</em>.`;
    } else {
      verdictEl.style.borderColor = 'var(--trap-crimson)';
      verdictEl.style.backgroundColor = 'var(--trap-tint)';
      verdictEl.innerHTML = `<strong>Kunci Dulu ${wrongQs.length} Soal yang Meleset (Otomatis Masuk Jadwal Review H+1).</strong> Beri tag penyebab salah di bawah, pahami <em>Trik Cepat</em> &amp; <em>Jebakan</em>, lalu klik <strong>Ulangi Soal Meleset</strong>.`;
    }

    const btnWrong = document.getElementById('btn-retry-wrong');
    if (wrongQs.length > 0) {
      btnWrong.classList.remove('hidden');
      btnWrong.onclick = () => startTopicDrill(state.activeTopic.id, wrongQs, `Remedial Meleset · ${state.activeTopic.title}`);
    } else {
      btnWrong.classList.add('hidden');
    }

    state.reviewFilter = 'ALL';
    renderSummaryReviewList();
    showView('summary');
  }

  function renderSummaryReviewList() {
    document.querySelectorAll('.rfilter-btn').forEach(b => {
      b.classList.toggle('is-active', b.getAttribute('data-rfilter') === state.reviewFilter);
    });
    const targetSec = state.activeTopic ? state.activeTopic.targetSec : 45;
    const rows = state.questions.map((q, i) => {
      const u = state.answers[q.id];
      const gained = q.subtest === 'TKP' ? (u !== undefined ? q.scores[u] : 0) : (u === q.answer ? 5 : 0);
      const ok = gained === 5;
      const sec = state.timeSpent[q.id] || 0;
      const slow = sec > targetSec;
      const flagged = !!state.flagged[q.id];
      return { q, i, u, gained, ok, sec, slow, flagged };
    });

    const filtered = rows.filter(r => {
      if (state.reviewFilter === 'WRONG') return !r.ok;
      if (state.reviewFilter === 'SLOW') return r.slow;
      if (state.reviewFilter === 'FLAGGED') return r.flagged;
      return true;
    });

    document.getElementById('sum-review-count').textContent = `${filtered.length} / ${rows.length} soal`;
    const listEl = document.getElementById('sum-review-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="wb-card p-6 text-center text-sm text-[var(--dry-erase-muted)]">Tidak ada soal pada filter ini.</div>`;
      return;
    }

    const vault = loadVault();
    listEl.innerHTML = filtered.map(({ q, i, u, gained, ok, sec, slow, flagged }) => {
      const bestIdx = q.subtest === 'TKP' ? q.scores.indexOf(5) : q.answer;
      const vIt = vault[q.id];
      const activeTags = (vIt && vIt.errorTags) || [];
      const savedNote = (vIt && vIt.note) || '';
      return `
        <div class="wb-card p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-marker text-lg text-[var(--marker-cobalt)]">No. ${i + 1}</span>
              <span class="px-2 py-0.5 rounded-md bg-[var(--desk-canvas)] text-[11px] font-extrabold">${q.subtest}</span>
              <span class="px-2.5 py-0.5 rounded-md text-xs font-extrabold ${ok ? 'bg-[var(--correct-tint)] text-[var(--correct-emerald)]' : 'bg-[var(--trap-tint)] text-[var(--trap-crimson)]'}">${ok ? 'Skor 5' : `Skor ${gained}/5`}</span>
              ${flagged ? '<span class="px-2 py-0.5 rounded-md bg-[var(--ragu-tint)] text-[var(--ragu-amber)] text-[11px] font-bold">Ragu</span>' : ''}
            </div>
            <span class="font-math text-xs font-bold ${slow ? 'text-[var(--trap-crimson)]' : 'text-[var(--dry-erase-muted)]'}">${sec} dtk ${slow ? `(> ${targetSec})` : ''}</span>
          </div>

          <div class="text-sm leading-relaxed overflow-x-auto">${q.stemHtml}</div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div class="p-3 rounded-xl border ${ok ? 'border-[var(--correct-emerald)] bg-[var(--correct-tint)]' : 'border-[var(--trap-crimson)] bg-[var(--trap-tint)]'}">
              <div class="font-extrabold mb-1">Pilihan Kamu (${u !== undefined ? LETTERS[u] : 'Kosong'})</div>
              <div>${u !== undefined ? q.options[u] : '<em>Tidak dijawab</em>'}</div>
            </div>
            <div class="p-3 rounded-xl border border-[var(--correct-emerald)] bg-[var(--correct-tint)]">
              <div class="font-extrabold text-[var(--correct-emerald)] mb-1">Kunci / Skor 5 (${LETTERS[bestIdx]})</div>
              <div>${q.options[bestIdx]}</div>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--sketch-line)] text-xs sm:text-sm space-y-1">
            <div><strong class="text-[var(--marker-cobalt)]">Trik Cepat:</strong> ${q.trick}</div>
            <div class="text-xs text-[var(--dry-erase-muted)]"><strong>Jebakan Utama:</strong> ${q.trap}</div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5 pt-1">
            ${ERROR_TAGS.map(tg => `<button data-rev-idx="${i}" data-rev-tag="${tg.id}" type="button" class="err-tag-btn ${activeTags.includes(tg.id) ? 'is-active' : ''}">${tg.label}</button>`).join('')}
          </div>
          <div class="flex gap-2">
            <input data-rev-note-inp="${i}" type="text" value="${savedNote.replace(/"/g, '&quot;')}" placeholder="Catatan pribadi untuk soal ini..." class="flex-1 px-3 py-1.5 rounded-lg border border-[var(--sketch-line)] bg-[var(--surface-subtle)] text-xs" />
            <button data-rev-note-save="${i}" type="button" class="btn-wb-outline !py-1.5 !px-3 !text-xs">Simpan Catatan</button>
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('[data-rev-tag]').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = state.questions[Number(btn.getAttribute('data-rev-idx'))];
        if (!q) return;
        toggleErrorTag(q, state.activeTopic.title, btn.getAttribute('data-rev-tag'));
        renderSummaryReviewList();
      });
    });
    listEl.querySelectorAll('[data-rev-note-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-rev-note-save'));
        const q = state.questions[idx];
        const inp = listEl.querySelector(`[data-rev-note-inp="${idx}"]`);
        if (q && inp) savePersonalNote(q, state.activeTopic.title, inp.value);
      });
    });
  }

  // ===========================================================================
  // WHITEBOARD SCRATCHPAD CANVAS (MOUSE + TOUCH)
  // ===========================================================================
  let spColor = '#1D56E8';
  let spDrawing = false;
  let spCtx = null;

  function syncScratchpadVisibility() {
    const card = document.getElementById('scratchpad-card');
    if (card) card.classList.toggle('hidden', !state.scratchOpen);
    const btn = document.getElementById('btn-toggle-scratch');
    if (btn) {
      btn.style.borderColor = state.scratchOpen ? 'var(--marker-cobalt)' : '';
      btn.style.backgroundColor = state.scratchOpen ? 'var(--marker-cobalt-tint)' : '';
      btn.style.color = state.scratchOpen ? 'var(--marker-cobalt)' : '';
    }
  }
  function clearScratchpadCanvas() {
    const canvas = document.getElementById('scratchpad-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  function initScratchpad() {
    const canvas = document.getElementById('scratchpad-canvas');
    if (!canvas) return;
    spCtx = canvas.getContext('2d');

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return {
        x: (pt.clientX - rect.left) * (canvas.width / rect.width),
        y: (pt.clientY - rect.top) * (canvas.height / rect.height)
      };
    };
    const startDraw = (e) => {
      e.preventDefault();
      spDrawing = true;
      const p = getPos(e);
      spCtx.beginPath();
      spCtx.moveTo(p.x, p.y);
    };
    const moveDraw = (e) => {
      if (!spDrawing) return;
      e.preventDefault();
      const p = getPos(e);
      spCtx.lineTo(p.x, p.y);
      spCtx.strokeStyle = spColor;
      spCtx.lineWidth = 2.2;
      spCtx.lineCap = 'round';
      spCtx.lineJoin = 'round';
      spCtx.stroke();
    };
    const endDraw = () => { spDrawing = false; };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', moveDraw, { passive: false });
    window.addEventListener('touchend', endDraw);

    const setInk = (col, activeId) => {
      spColor = col;
      ['sp-ink-blue', 'sp-ink-black', 'sp-ink-red'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.outline = id === activeId ? '2px solid var(--marker-cobalt)' : 'none';
      });
    };
    document.getElementById('sp-ink-blue').addEventListener('click', () => setInk('#1D56E8', 'sp-ink-blue'));
    document.getElementById('sp-ink-black').addEventListener('click', () => setInk('#181C24', 'sp-ink-black'));
    document.getElementById('sp-ink-red').addEventListener('click', () => setInk('#DC2626', 'sp-ink-red'));
    document.getElementById('sp-clear').addEventListener('click', clearScratchpadCanvas);
  }

  // ===========================================================================
  // EVENT BINDINGS
  // ===========================================================================
  function tryNavigate(dest) {
    if (state.view === 'drill') {
      openModal(
        'Keluar dari Sesi Drilling?',
        'Progres sesi yang belum selesai tidak akan disimpan ke Matriks 4 Kuadran.',
        'Ya, Keluar',
        () => { stopTimer(); closeModal(); showView(dest); }
      );
    } else {
      showView(dest);
    }
  }

  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => tryNavigate(btn.getAttribute('data-nav')));
  });
  document.getElementById('btn-brand-home').addEventListener('click', () => tryNavigate('daily'));
  document.getElementById('btn-mobile-home').addEventListener('click', () => tryNavigate('daily'));

  const flipTheme = () => applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  document.getElementById('btn-theme-toggle').addEventListener('click', flipTheme);
  document.getElementById('btn-theme-toggle-mob').addEventListener('click', flipTheme);

  // Daily hero actions
  document.getElementById('btn-start-adaptive').addEventListener('click', startAdaptiveMicroDrill);
  document.getElementById('btn-start-flash15').addEventListener('click', startFlashDrill);
  document.getElementById('btn-goto-topics').addEventListener('click', () => showView('topics'));

  // Topics config
  document.getElementById('cfg-mode-learn').addEventListener('click', () => { state.drillMode = 'learn'; updateConfigUI(); });
  document.getElementById('cfg-mode-pace').addEventListener('click', () => { state.drillMode = 'pace'; updateConfigUI(); });
  [5, 10, 15].forEach(c => {
    document.getElementById('cfg-count-' + c).addEventListener('click', () => { state.drillCount = c; updateConfigUI(); });
  });
  document.querySelectorAll('.sub-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.subFilter = btn.getAttribute('data-sub');
      document.querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('is-active', b.getAttribute('data-sub') === state.subFilter));
      renderTopicsView();
    });
  });

  document.getElementById('btn-reset-stats').addEventListener('click', () => {
    openModal(
      'Reset Progres Statistik Lokal?',
      'Statistik penguasaan topik, Matriks 4 Kuadran, dan riwayat sesi akan dihapus. Bank Klinik Salah & Catatan Pribadi tetap aman.',
      'Ya, Reset',
      () => {
        [KEYS.STATS, KEYS.SEEN, KEYS.QUAD, KEYS.HISTORY].forEach(k => localStorage.removeItem(k));
        seenMemory = {};
        closeModal();
        renderTopicsView();
        showToast('Statistik lokal berhasil direset');
      }
    );
  });

  // Clinic controls
  document.getElementById('clinic-tab-bank').addEventListener('click', () => { state.clinicTab = 'bank'; renderClinicView(); });
  document.getElementById('clinic-tab-history').addEventListener('click', () => { state.clinicTab = 'history'; renderClinicView(); });
  document.querySelectorAll('.vfilter-btn').forEach(btn => {
    btn.addEventListener('click', () => { state.clinicFilter = btn.getAttribute('data-vfilter'); renderClinicBankList(); });
  });
  document.getElementById('btn-drill-due').addEventListener('click', () => startSrsDrill(getDueEntries()));
  document.getElementById('btn-drill-vault').addEventListener('click', () => {
    const entries = getFilteredClinicEntries();
    if (entries.length === 0) return;
    startTopicDrill('vault-drill', G.shuffle(entries.map(([, it]) => it.question)).slice(0, 15), 'Drilling Klinik Salah');
  });
  document.getElementById('btn-clear-vault').addEventListener('click', () => {
    openModal('Kosongkan Klinik Salah?', 'Seluruh soal tersimpan, jadwal SRS, dan catatan pribadi akan dihapus.', 'Ya, Kosongkan', () => {
      saveVault({});
      closeModal();
      renderClinicView();
      showToast('Klinik Salah dikosongkan');
    });
  });

  // Export / Import JSON
  document.getElementById('btn-export-data').addEventListener('click', () => {
    const payload = {
      version: 3,
      exportedAt: new Date().toISOString(),
      stats: loadStats(),
      seen: loadSeenMap(),
      vault: loadVault(),
      history: loadHistory(),
      quad: loadQuad(),
      streak: loadStreak()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `drilling-cpns2027-backup-${todayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh');
  });
  document.getElementById('input-import-data').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(String(rd.result || '{}'));
        if (d.stats) writeJson(KEYS.STATS, d.stats);
        if (d.seen) saveSeenMap(d.seen);
        if (d.vault) saveVault(d.vault);
        if (Array.isArray(d.history)) writeJson(KEYS.HISTORY, d.history.slice(0, 25));
        if (d.quad) writeJson(KEYS.QUAD, d.quad);
        if (d.streak) writeJson(KEYS.STREAK, d.streak);
        renderClinicView();
        updateNavBadges();
        showToast('Progres berhasil dipulihkan');
      } catch (err) {
        showToast('File JSON tidak valid');
      }
      e.target.value = '';
    };
    rd.readAsText(f);
  });

  // Kamus controls
  document.querySelectorAll('.ktab-btn').forEach(btn => {
    btn.addEventListener('click', () => { state.kamusTab = btn.getAttribute('data-ktab'); renderKamusView(); });
  });
  document.getElementById('btn-kamus-flash').addEventListener('click', startFlashDrill);

  // Drill active controls
  document.getElementById('btn-clue').addEventListener('click', () => {
    const q = state.questions[state.currIdx];
    if (!q) return;
    const cur = state.clueLevel[q.id] || 0;
    state.clueLevel[q.id] = cur >= 2 ? 0 : cur + 1;
    renderDrillQuestion();
  });
  document.getElementById('btn-flag-q').addEventListener('click', () => {
    const q = state.questions[state.currIdx];
    if (!q) return;
    state.flagged[q.id] = !state.flagged[q.id];
    renderDrillQuestion();
  });
  document.getElementById('btn-bookmark-q').addEventListener('click', () => {
    const q = state.questions[state.currIdx];
    if (!q) return;
    toggleBookmark(q, state.activeTopic ? state.activeTopic.title : q.subtest);
    renderDrillQuestion();
  });
  document.getElementById('btn-toggle-scratch').addEventListener('click', () => {
    state.scratchOpen = !state.scratchOpen;
    syncScratchpadVisibility();
  });
  document.getElementById('btn-d-check').addEventListener('click', () => {
    const q = state.questions[state.currIdx];
    if (!q) return;
    state.checked[q.id] = true;
    renderDrillQuestion();
  });
  document.getElementById('btn-d-prev').addEventListener('click', () => {
    if (state.currIdx > 0) { state.currIdx -= 1; renderDrillQuestion(); }
  });
  document.getElementById('btn-d-next').addEventListener('click', () => {
    if (state.currIdx < state.questions.length - 1) {
      state.currIdx += 1;
      if (state.isFlashMode) {
        const q = state.questions[state.currIdx];
        state.flashLeft = Math.max(0, 15 - (state.timeSpent[q.id] || 0));
      }
      renderDrillQuestion();
    } else {
      requestFinishDrill();
    }
  });
  document.getElementById('btn-finish-now').addEventListener('click', requestFinishDrill);
  document.getElementById('btn-exit-drill').addEventListener('click', () => tryNavigate(state.lastIdleView));

  // Modal & Summary controls
  document.getElementById('btn-modal-cancel').addEventListener('click', closeModal);
  document.getElementById('btn-modal-ok').addEventListener('click', () => {
    if (typeof state.modalAction === 'function') state.modalAction();
    else closeModal();
  });
  document.querySelectorAll('.rfilter-btn').forEach(btn => {
    btn.addEventListener('click', () => { state.reviewFilter = btn.getAttribute('data-rfilter'); renderSummaryReviewList(); });
  });
  document.getElementById('btn-drill-again').addEventListener('click', () => {
    if (!state.activeTopic) return showView('topics');
    if (state.activeTopic.id === 'adaptive-10') startAdaptiveMicroDrill();
    else if (state.activeTopic.id === 'flash-15s') startFlashDrill();
    else if (['srs-drill', 'vault-drill'].includes(state.activeTopic.id)) showView('clinic');
    else startTopicDrill(state.activeTopic.id);
  });
  document.getElementById('btn-sum-home').addEventListener('click', () => showView(state.lastIdleView));

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (state.view !== 'drill') return;
    if (!document.getElementById('modal-confirm').classList.contains('hidden')) {
      if (e.key === 'Escape') closeModal();
      return;
    }
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    const q = state.questions[state.currIdx];
    if (!q) return;
    const isLearn = state.drillMode === 'learn' || state.isFlashMode;
    const k = e.key.toUpperCase();
    const idx = LETTERS.indexOf(k);
    if (idx !== -1 && idx < q.options.length && !(isLearn && state.checked[q.id])) {
      state.answers[q.id] = idx;
      if (state.isFlashMode) state.checked[q.id] = true;
      renderDrillQuestion();
    } else if (k === 'H' && isLearn && !state.isFlashMode) {
      const cur = state.clueLevel[q.id] || 0;
      state.clueLevel[q.id] = cur >= 2 ? 0 : cur + 1;
      renderDrillQuestion();
    } else if (k === 'R') {
      state.flagged[q.id] = !state.flagged[q.id];
      renderDrillQuestion();
    } else if (k === 'B') {
      toggleBookmark(q, state.activeTopic ? state.activeTopic.title : q.subtest);
      renderDrillQuestion();
    } else if (k === 'S') {
      state.scratchOpen = !state.scratchOpen;
      syncScratchpadVisibility();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (isLearn && state.answers[q.id] !== undefined && !state.checked[q.id]) {
        state.checked[q.id] = true;
        renderDrillQuestion();
      } else if (state.currIdx < state.questions.length - 1) {
        state.currIdx += 1;
        renderDrillQuestion();
      } else {
        requestFinishDrill();
      }
    } else if (e.key === 'ArrowRight') {
      if (state.currIdx < state.questions.length - 1) { state.currIdx += 1; renderDrillQuestion(); }
    } else if (e.key === 'ArrowLeft') {
      if (state.currIdx > 0) { state.currIdx -= 1; renderDrillQuestion(); }
    }
  });

  // Boot
  initTheme();
  initScratchpad();
  updateConfigUI();
  showView('daily');
})();
