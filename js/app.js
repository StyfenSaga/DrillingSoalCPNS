// =============================================================================
// Drilling Studio HOTS · CPNS 2027 — Swiss Editorial Engine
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
  // 13 HOTS TOPICS
  // ===========================================================================
  const TOPICS = [
    {
      id: 'tiu-analitis-pro', subtest: 'TIU',
      title: 'Analitis Kotak Angka, Urutan & Tabel 2 Syarat',
      desc: 'Kotak angka 1–8/1–9 kata kunci "hanya", tabel seleksi 2 tahap, urutan 5 orang, & silogisme ganda.',
      targetSec: 50, infinite: true, badge: '∞ 4 Pola', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateAnalitisProseduralQuestion, n, 4)
    },
    {
      id: 'tiu-fig-anaser', subtest: 'TIU',
      title: 'Figural Analogi 4 Kotak & Serial Rotasi SVG',
      desc: 'Analogi (1)(2)=(3)(4), rotasi ganda + balik warna, +1 sisi poligon, dan serial progresif.',
      targetSec: 40, infinite: true, badge: '∞ 6 SVG', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateFiguralAnalogySerialQuestion, n, 6)
    },
    {
      id: 'tiu-matrix', subtest: 'TIU',
      title: 'Penalaran Matriks 3×3 Figural (674/2026)',
      desc: '3 simbol berderet geser+flip, titik cermin horizontal, grid 3×3 AND, XOR garis, & Latin Square.',
      targetSec: 45, infinite: true, badge: '∞ 6 SVG', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateMatrixFiguralQuestion, n, 6)
    },
    {
      id: 'tiu-ds', subtest: 'TIU',
      title: 'Kecukupan Data & Perbandingan 2–3 Data',
      desc: 'Generator DS acak (jebakan 0/negatif/pecahan) + 40 soal terkurasi perbandingan kuantitatif.',
      targetSec: 55, infinite: true, badge: 'DS + 40', priority: true,
      buildSet: (n) => buildHybridDSSet(n)
    },
    {
      id: 'tiu-word', subtest: 'TIU',
      title: 'Soal Cerita HOTS (Papas/Susul, Proyek, Diskon)',
      desc: 'Kecepatan berpapasan & menyusul, proyek terhenti (tambahan pekerja), diskon ganda, & rata-rata gabungan.',
      targetSec: 50, infinite: true, badge: '∞ 5 Pola', priority: true,
      buildSet: (n) => G.buildProceduralSet(G.generateWordProblemQuestion, n, 5)
    },
    {
      id: 'tiu-induktif', subtest: 'TIU',
      title: 'Penalaran Induktif, Silogisme & Wacana Analitis',
      desc: 'Evaluasi 2 argumen, generalisasi tren data, fakta pelemah, kursi 8 orang, & silogisme.',
      targetSec: 55, infinite: false, badge: '80 Soal', priority: true,
      buildSet: (n) => drawUnseenCurated('tiu-induktif', n)
    },
    {
      id: 'tiu-box', subtest: 'TIU',
      title: 'Pola Kotak 2×2, Kotak I/II & Tabel 4×4',
      desc: 'Kotak I/II 2×2, Tabel 4×4, diagonal 2 tahap, x di baris 1, dan operasi non-linear.',
      targetSec: 45, infinite: true, badge: '∞ 8 Pola', priority: false,
      buildSet: (n) => G.buildProceduralSet(G.generateBoxOrTableQuestion, n, 8)
    },
    {
      id: 'tiu-equiv', subtest: 'TIU',
      title: 'Operasi Setara 4-Digit & Estimasi Desimal',
      desc: 'Perkalian & pembagian 4-digit setara, estimasi pendekatan desimal, pecahan campuran, & persen istimewa.',
      targetSec: 40, infinite: true, badge: '∞ 6 Pola', priority: false,
      buildSet: (n) => G.buildProceduralSet(G.generateEquivOpQuestion, n, 6)
    },
    {
      id: 'tiu-series', subtest: 'TIU',
      title: 'Deret Tabel Negatif, 2–3 Larik & Pecahan',
      desc: 'Tabel urutan menurun hingga negatif, suku ke-12, 3 larik, 2 larik, pecahan, & Fibonacci modifikasi.',
      targetSec: 45, infinite: true, badge: '∞ 8 Pola', priority: false,
      buildSet: (n) => G.buildProceduralSet(G.generateSeriesQuestion, n, 8)
    },
    {
      id: 'twk-eyd', subtest: 'TWK',
      title: 'Bahasa Indonesia, Gagasan Utama & EYD V',
      desc: 'Paragraf bernomor (1)–(5), gagasan utama vs kalimat penjelas, SPOK, kata baku, & luluh K-P-T-S.',
      targetSec: 45, infinite: false, badge: '80 Soal', priority: true,
      buildSet: (n) => drawUnseenCurated('twk-eyd', n)
    },
    {
      id: 'twk-konsensus', subtest: 'TWK',
      title: 'Empat Konsensus, Integritas & Bela Negara',
      desc: 'Studi kasus HOTS: pembeda Sila 2+3 vs 4, Integritas anti-kompromi, Bela Negara digital, & Pasal UUD 1945.',
      targetSec: 45, infinite: false, badge: '100 Soal', priority: false,
      buildSet: (n) => drawUnseenCurated('twk-konsensus', n)
    },
    {
      id: 'tkp-pelayanan', subtest: 'TKP',
      title: 'Pelayanan Publik & Jejaring Kerja (Skor 5 vs 4)',
      desc: 'Kasus tanpa label aspek: loket darurat, keluhan viral, pemohon rentan, & kolaborasi lintas unit.',
      targetSec: 35, infinite: false, badge: '90 Soal', priority: false,
      buildSet: (n) => drawUnseenCurated('tkp-pelayanan', n)
    },
    {
      id: 'tkp-tik', subtest: 'TKP',
      title: 'Adaptasi TIK, Sosbud, Prof & Anti-Radikalisme',
      desc: 'Kasus tanpa label aspek: keamanan aplikasi/AI kantor, pendampingan senior, konten intoleran, & kemajemukan.',
      targetSec: 35, infinite: false, badge: '90 Soal', priority: true,
      buildSet: (n) => drawUnseenCurated('tkp-tik', n)
    }
  ];

  // ===========================================================================
  // STATE & PERSISTENCE
  // ===========================================================================
  const state = {
    view: 'daily',
    lastIdleView: 'daily',
    subFilter: 'ALL',
    drillMode: 'learn',
    drillCount: 10,
    isFlashMode: false,
    isSrsSession: false,
    activeTopic: null,
    questions: [],
    currIdx: 0,
    answers: {},
    checked: {},
    flagged: {},
    eliminated: {},
    clueLevel: {},
    timeSpent: {},
    flashLeft: 15,
    timerId: null,
    reviewFilter: 'ALL',
    clinicTab: 'bank',
    clinicFilter: 'ALL',
    kamusTab: 'peta',
    kamusSearch: '',
    modalAction: null
  };

  function readJson(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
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
      question: q, topicTitle: topicTitle || q.subtest,
      wrongCount: 0, bookmarked: false, box: 1, nextReviewAt: null,
      errorTags: [], note: '', updatedAt: Date.now()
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
    showToast('Disimpan ke Klinik Salah');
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
  // THEME & NAVIGATION
  // ===========================================================================
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const moon = document.getElementById('theme-icon-moon');
    const sun = document.getElementById('theme-icon-sun');
    if (moon) moon.classList.toggle('hidden', isDark);
    if (sun) sun.classList.toggle('hidden', !isDark);
    try { localStorage.setItem(KEYS.THEME, theme); } catch (e) {}
  }
  function initTheme() {
    applyTheme(localStorage.getItem(KEYS.THEME) === 'dark' ? 'dark' : 'light');
  }

  function updateNavBadges() {
    const vault = loadVault();
    const totalVault = Object.keys(vault).length;
    const dueCount = Object.values(vault).filter(isItemDue).length;
    const st = loadStreak();

    const dueBdg = document.getElementById('nav-due-badge');
    if (dueBdg) { dueBdg.textContent = dueCount; dueBdg.classList.toggle('hidden', dueCount === 0); }
    const vBdg = document.getElementById('nav-vault-badge');
    if (vBdg) { vBdg.textContent = totalVault; vBdg.classList.toggle('hidden', totalVault === 0); }
    const sVal = document.getElementById('hdr-streak-val');
    if (sVal) sVal.textContent = `${st.count || 0}d`;
  }

  function showView(v) {
    state.view = v;
    if (['daily', 'topics', 'clinic', 'kamus'].includes(v)) state.lastIdleView = v;
    ['daily', 'topics', 'clinic', 'kamus', 'drill', 'summary'].forEach(id => {
      const el = document.getElementById('view-' + id);
      if (el) el.classList.toggle('hidden', id !== v);
    });

    const inDrill = v === 'drill';
    document.getElementById('hdr-main').classList.toggle('hidden', inDrill);
    document.getElementById('hdr-drill').classList.toggle('hidden', !inDrill);
    document.getElementById('mob-bottom-nav').classList.toggle('hidden', inDrill);

    document.querySelectorAll('[data-nav]').forEach(btn => {
      const target = btn.getAttribute('data-nav');
      btn.classList.toggle('is-active', target === v || (v === 'summary' && target === state.lastIdleView));
    });

    updateNavBadges();
    if (v === 'daily') renderDailyView();
    else if (v === 'topics') renderTopicsView();
    else if (v === 'clinic') renderClinicView();
    else if (v === 'kamus') renderKamusView();
    window.scrollTo(0, 0);
  }

  // ===========================================================================
  // VIEW 01: DRILLING HARIAN
  // ===========================================================================
  function getWeakestTopic() {
    const stats = loadStats();
    return TOPICS.map(t => {
      const st = stats[t.id];
      return { topic: t, rank: (st ? st.bestPct : -1) + (t.priority ? -10 : 0) + (t.subtest === 'TIU' ? -5 : 0) };
    }).sort((a, b) => a.rank - b.rank)[0].topic;
  }

  function renderDailyView() {
    const d = new Date();
    document.getElementById('daily-date-label').textContent = d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

    const stats = loadStats();
    const entries = Object.values(stats);
    const mastered = TOPICS.filter(t => stats[t.id] && stats[t.id].bestPct >= 80).length;
    const totalSolved = entries.reduce((a, b) => a + b.totalSolved, 0);
    const history = loadHistory();
    const avgBest = entries.length ? Math.round(entries.reduce((a, b) => a + b.bestPct, 0) / entries.length) : 0;

    // Compact Inline Metric Strip (No floating boxes!)
    document.getElementById('global-stats').innerHTML = `
      <div class="pl-4 border-l border-[var(--line)]">
        <div class="font-mono-data text-2xl font-semibold text-[var(--ink)]">${mastered}<span class="text-sm text-[var(--ink-3)]">/${TOPICS.length}</span></div>
        <div class="text-xs text-[var(--ink-3)] mt-0.5">Topik ≥80%</div>
      </div>
      <div class="pl-4 border-l border-[var(--line)]">
        <div class="font-mono-data text-2xl font-semibold text-[var(--ink)]">${totalSolved}</div>
        <div class="text-xs text-[var(--ink-3)] mt-0.5">Soal Di-Drill</div>
      </div>
      <div class="pl-4 border-l border-[var(--line)]">
        <div class="font-mono-data text-2xl font-semibold text-[var(--ink)]">${history.length}</div>
        <div class="text-xs text-[var(--ink-3)] mt-0.5">Sesi Selesai</div>
      </div>
      <div class="pl-4 border-l border-[var(--line)]">
        <div class="font-mono-data text-2xl font-semibold text-[var(--cobalt)]">${avgBest}%</div>
        <div class="text-xs text-[var(--ink-3)] mt-0.5">Rata-rata</div>
      </div>
    `;

    const dueEntries = getDueEntries();
    const weakTopic = getWeakestTopic();
    const streak = loadStreak();
    const solvedToday = streak.lastDate === todayIso() ? (streak.todaySolved || 0) : 0;

    document.getElementById('daily-mission-list').innerHTML = `
      <div class="list-row">
        <div class="flex items-start gap-3.5 min-w-0">
          <span class="font-mono-data text-xs text-[var(--ink-3)] pt-0.5">01</span>
          <div class="min-w-0">
            <div class="text-sm font-semibold">Review Spaced Repetition Jatuh Tempo</div>
            <div class="text-xs text-[var(--ink-3)] mt-0.5">${dueEntries.length > 0 ? `${dueEntries.length} soal siap diulang hari ini agar pola terkunci.` : 'Belum ada soal jatuh tempo hari ini.'}</div>
          </div>
        </div>
        <button id="btn-mission-srs" type="button" class="${dueEntries.length > 0 ? 'btn-cobalt' : 'btn-line'} !py-1.5 !px-3 !text-xs shrink-0" ${dueEntries.length === 0 ? 'disabled' : ''}>
          ${dueEntries.length > 0 ? `Review (${Math.min(dueEntries.length, 10)})` : 'Tuntas'}
        </button>
      </div>

      <div class="list-row">
        <div class="flex items-start gap-3.5 min-w-0">
          <span class="font-mono-data text-xs text-[var(--cobalt)] font-bold pt-0.5">02</span>
          <div class="min-w-0">
            <div class="text-sm font-semibold">${weakTopic.title}</div>
            <div class="text-xs text-[var(--ink-3)] mt-0.5">${weakTopic.subtest} · Rekomendasi prioritas · Target ≤ ${weakTopic.targetSec} dtk/soal</div>
          </div>
        </div>
        <button id="btn-mission-weak" type="button" class="btn-ink !py-1.5 !px-3 !text-xs shrink-0">Latihan →</button>
      </div>

      <div class="list-row">
        <div class="flex items-start gap-3.5 min-w-0">
          <span class="font-mono-data text-xs text-[var(--ink-3)] pt-0.5">03</span>
          <div class="min-w-0">
            <div class="text-sm font-semibold">Pemanasan Hitung Kilat (15 dtk/soal)</div>
            <div class="text-xs text-[var(--ink-3)] mt-0.5">Pecahan istimewa, ×125/×25, &amp; kuadrat cepat · Selesai hari ini: <strong class="text-[var(--ink)]">${solvedToday} soal</strong></div>
          </div>
        </div>
        <button id="btn-mission-flash" type="button" class="btn-line !py-1.5 !px-3 !text-xs shrink-0">Mulai →</button>
      </div>
    `;

    const bSrs = document.getElementById('btn-mission-srs');
    if (bSrs && dueEntries.length > 0) bSrs.addEventListener('click', () => startSrsDrill(dueEntries));
    document.getElementById('btn-mission-weak').addEventListener('click', () => startTopicDrill(weakTopic.id));
    document.getElementById('btn-mission-flash').addEventListener('click', startFlashDrill);

    const schedules = [
      '<strong>Minggu:</strong> Review ringan catatan pribadi 10 menit, lalu istirahatkan otak untuk konsolidasi memori.',
      '<strong>Senin:</strong> TIU Analitis Kotak Angka / Tabel 2 Syarat + Kecukupan Data, tutup dengan Hitung Kilat 15 dtk.',
      '<strong>Selasa:</strong> TIU Figural Analogi 4 Kotak &amp; Matriks 3×3 (eliminasi 1 elemen), lalu review SRS.',
      '<strong>Rabu:</strong> TWK Paragraf EYD V &amp; adu konsep Sila / Integritas / Bela Negara.',
      '<strong>Kamis:</strong> TIU Soal Cerita (berpapasan/menyusul, proyek stop, diskon ganda, rata-rata gabungan).',
      '<strong>Jumat:</strong> Pindahkan topik berakurasi ≥ 80% ke Mode <em>Refleks Pace</em> untuk memangkas detik.',
      '<strong>Sabtu:</strong> TKP Skor 5 vs 4 (Pelayanan Publik &amp; Adaptasi TIK) + Micro-Drill Adaptif 10 soal.'
    ];
    document.getElementById('daily-tutor-tip').innerHTML = schedules[d.getDay()];

    // Crisp 2x2 Architectural Hairline Matrix (NO pastel boxes!)
    const qd = loadQuad();
    const totalQ = qd.fastRight + qd.slowRight + qd.fastWrong + qd.slowWrong;
    document.getElementById('quadrant-grid').innerHTML = `
      <div class="quad-cell">
        <div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)] font-medium"><span class="w-2 h-2 rounded-full bg-[var(--ok)]"></span>Cepat &amp; Tepat</div>
        <div class="font-mono-data text-3xl font-semibold mt-2">${qd.fastRight}</div>
        <div class="text-[11px] text-[var(--ink-3)] mt-1">Refleks terbentuk</div>
      </div>
      <div class="quad-cell">
        <div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)] font-medium"><span class="w-2 h-2 rounded-full bg-[var(--warn)]"></span>Lambat · Tepat</div>
        <div class="font-mono-data text-3xl font-semibold mt-2">${qd.slowRight}</div>
        <div class="text-[11px] text-[var(--ink-3)] mt-1">Perlu trik pintas</div>
      </div>
      <div class="quad-cell">
        <div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)] font-medium"><span class="w-2 h-2 rounded-full bg-[var(--err)]"></span>Cepat · Salah</div>
        <div class="font-mono-data text-3xl font-semibold mt-2">${qd.fastWrong}</div>
        <div class="text-[11px] text-[var(--ink-3)] mt-1">Kena jebakan</div>
      </div>
      <div class="quad-cell">
        <div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)] font-medium"><span class="w-2 h-2 rounded-full bg-[var(--ink-3)]"></span>Lambat · Salah</div>
        <div class="font-mono-data text-3xl font-semibold mt-2">${qd.slowWrong}</div>
        <div class="text-[11px] text-[var(--ink-3)] mt-1">Belum kunci pola</div>
      </div>
    `;

    let diag = 'Selesaikan 1 sesi drilling untuk memetakan profil kecepatan dan akurasi Anda.';
    if (totalQ > 0) {
      const frPct = Math.round((qd.fastRight / totalQ) * 100);
      if (qd.slowWrong >= qd.fastWrong && qd.slowWrong >= qd.slowRight && qd.slowWrong > 0) {
        diag = `Dominasi di <strong>Lambat · Salah</strong> (${qd.slowWrong} soal). Tetap pakai Mode <em>Bedah Pola</em> dan <em>Clue 2 Lapis</em> sebelum mengejar detik.`;
      } else if (qd.fastWrong > qd.slowRight && qd.fastWrong > 0) {
        diag = `Banyak tergelincir di <strong>Cepat · Salah</strong> (${qd.fastWrong} soal). Biasakan <em>Coret Opsi</em> sebelum mengunci jawaban.`;
      } else if (qd.slowRight > 0 && frPct < 65) {
        diag = `Pola mulai dikuasai (<strong>Lambat · Tepat</strong>: ${qd.slowRight} soal). Latih <em>Hitung Kilat 15 dtk</em> dan Mode <em>Refleks Pace</em>.`;
      } else {
        diag = `<strong>${frPct}%</strong> jawaban masuk kuadran <strong>Cepat &amp; Tepat</strong>. Pertahankan konsistensi lewat review SRS.`;
      }
    }
    document.getElementById('quadrant-diagnosis').innerHTML = diag;
  }

  // ===========================================================================
  // VIEW 02: TOPIK HOTS (STRUCTURED MASTER INDEX)
  // ===========================================================================
  function updateConfigUI() {
    document.getElementById('cfg-mode-learn').classList.toggle('is-active', state.drillMode === 'learn');
    document.getElementById('cfg-mode-pace').classList.toggle('is-active', state.drillMode === 'pace');
    document.getElementById('cfg-mode-hint').textContent = state.drillMode === 'learn'
      ? 'Mode Bedah Pola — Clue 2 Lapis, Coret Opsi, dan bedah trik cepat langsung tiap selesai 1 soal.'
      : 'Mode Refleks Pace — tanpa clue, fokus ritme di bawah target detik per soal, evaluasi 4 Kuadran di akhir.';
    [5, 10, 15].forEach(c => {
      document.getElementById('cfg-count-' + c).classList.toggle('is-active', state.drillCount === c);
    });
  }

  function renderTopicsView() {
    updateConfigUI();
    const stats = loadStats();
    const filtered = state.subFilter === 'ALL' ? TOPICS : TOPICS.filter(t => t.subtest === state.subFilter);
    const list = document.getElementById('topics-grid');

    list.innerHTML = filtered.map((t, idx) => {
      const numStr = String(idx + 1).padStart(2, '0');
      const st = stats[t.id];
      const pct = st ? st.bestPct : 0;
      const paceTxt = st && st.bestAvgSec !== null ? `${st.bestAvgSec} dtk` : `≤ ${t.targetSec} dtk`;
      const bankLen = (CURATED_BANKS[t.id] || []).length;
      const unseenLeft = t.infinite ? null : getUnseenCount(t.id);
      const countTxt = t.infinite ? t.badge : `${unseenLeft}/${bankLen} baru`;

      return `
        <div class="list-row flex-col sm:flex-row !items-start sm:!items-center">
          <div class="flex items-start gap-4 min-w-0 flex-1">
            <span class="font-mono-data text-xs text-[var(--ink-3)] pt-1 w-5 shrink-0">${numStr}</span>
            <div class="min-w-0 space-y-0.5">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono-data text-[11px] font-bold text-[var(--cobalt)]">${t.subtest}</span>
                <span class="text-[14.5px] font-semibold text-[var(--ink)]">${t.title}</span>
                ${t.priority ? '<span class="w-1.5 h-1.5 rounded-full bg-[var(--cobalt)]" title="Prioritas"></span>' : ''}
              </div>
              <p class="text-xs text-[var(--ink-3)] leading-relaxed">${t.desc}</p>
            </div>
          </div>

          <div class="flex items-center gap-5 shrink-0 pl-9 sm:pl-0 w-full sm:w-auto justify-between sm:justify-end">
            <div class="flex items-center gap-4 text-xs font-mono-data text-[var(--ink-3)]">
              <span title="Ketersediaan soal">${countTxt}</span>
              <span title="Pace">${paceTxt}</span>
              <div class="flex items-center gap-2 w-24">
                <div class="flex-1 h-1 bg-[var(--line)] rounded-full overflow-hidden">
                  <div class="h-full ${pct >= 80 ? 'bg-[var(--ok)]' : 'bg-[var(--cobalt)]'}" style="width:${pct}%"></div>
                </div>
                <span class="w-8 text-right font-semibold text-[var(--ink)]">${pct}%</span>
              </div>
            </div>
            <button data-start-topic="${t.id}" type="button" class="btn-topic-start btn-line !py-1.5 !px-3.5 !text-xs font-semibold">
              Mulai →
            </button>
          </div>
        </div>
      `;
    }).join('');

    list.querySelectorAll('.btn-topic-start').forEach(btn => {
      btn.addEventListener('click', () => startTopicDrill(btn.getAttribute('data-start-topic')));
    });
  }

  // ===========================================================================
  // VIEW 03: KLINIK SALAH, SRS & CATATAN
  // ===========================================================================
  function renderClinicView() {
    const isBank = state.clinicTab === 'bank';
    document.getElementById('clinic-panel-bank').classList.toggle('hidden', !isBank);
    document.getElementById('clinic-panel-history').classList.toggle('hidden', isBank);
    document.getElementById('clinic-bank-actions').classList.toggle('hidden', !isBank);
    document.getElementById('clinic-tab-bank').classList.toggle('is-active', isBank);
    document.getElementById('clinic-tab-history').classList.toggle('is-active', !isBank);

    const vault = loadVault();
    const tagCounts = { SalahPola: 0, KenaJebakan: 0, SalahHitung: 0, Kelamaan: 0 };
    Object.values(vault).forEach(it => (it.errorTags || []).forEach(tg => { if (tagCounts[tg] !== undefined) tagCounts[tg]++; }));

    document.getElementById('clinic-error-summary').innerHTML = ERROR_TAGS.map(t => `
      <div class="p-4">
        <div class="font-mono-data text-xs text-[var(--ink-3)]">${t.label}</div>
        <div class="font-mono-data text-xl font-semibold mt-1">${tagCounts[t.id]}</div>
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
    if (diffMs <= 0) return `Jatuh Tempo · Box ${item.box || 1}`;
    return `H+${Math.ceil(diffMs / 86400000)} · Box ${item.box || 1}`;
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
    btnAll.textContent = `Drilling Filter (${Math.min(entries.length, 15)})`;
    btnClr.classList.toggle('hidden', totalAll === 0);

    const listEl = document.getElementById('clinic-bank-list');
    if (entries.length === 0) {
      listEl.innerHTML = `<div class="py-12 text-center text-sm text-[var(--ink-3)]">Belum ada soal di daftar ini. Soal yang meleset, lambat, atau disimpan saat drilling akan otomatis masuk ke sini.</div>`;
      return;
    }

    listEl.innerHTML = entries.map(([key, it]) => {
      const q = it.question;
      const bestIdx = q.subtest === 'TKP' ? q.scores.indexOf(5) : q.answer;
      const tagsHtml = (it.errorTags || []).map(tg => `<span class="font-mono-data text-[11px] text-[var(--err)]">#${tg}</span>`).join(' ');
      return `
        <div class="py-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2.5 text-xs">
              <span class="font-mono-data font-bold text-[var(--cobalt)]">${q.subtest}</span>
              <span class="font-semibold">${it.topicTitle || q.subtest}</span>
              <span class="font-mono-data text-[var(--ink-3)]">· ${formatDueLabel(it)}</span>
              ${it.wrongCount > 0 ? `<span class="font-mono-data text-[var(--err)]">· ${it.wrongCount}× meleset</span>` : ''}
              ${tagsHtml}
            </div>
            <button data-del-key="${key}" type="button" class="btn-del-vault text-xs text-[var(--ink-3)] hover:text-[var(--ok)] transition">Tandai dikuasai</button>
          </div>
          <div class="text-sm leading-relaxed max-w-[68ch] overflow-x-auto">${q.stemHtml}</div>
          ${it.note ? `<div class="text-xs px-3 py-2 border-l-2 border-[var(--warn)] bg-[var(--warn-tint)]">Catatan: <strong>${it.note}</strong></div>` : ''}
          <div class="text-xs text-[var(--ink-2)] space-y-1 bg-[var(--bg-subtle)] p-3.5 rounded-md">
            <div class="text-[var(--ok)] font-medium">Kunci / Skor 5: ${q.options[bestIdx]}</div>
            <div><strong class="text-[var(--ink)]">Trik:</strong> ${q.trick}</div>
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
        showToast('Soal ditandai dikuasai');
      });
    });
  }

  function renderClinicHistoryList() {
    const history = loadHistory();
    const listEl = document.getElementById('clinic-history-list');
    if (history.length === 0) {
      listEl.innerHTML = `<div class="py-12 text-center text-sm text-[var(--ink-3)]">Belum ada riwayat sesi selesai.</div>`;
      return;
    }
    listEl.innerHTML = history.map(h => `
      <div class="list-row">
        <div class="space-y-0.5 min-w-0">
          <div class="flex items-center gap-2 text-sm">
            <span class="font-mono-data text-xs font-bold text-[var(--cobalt)]">${h.subtest}</span>
            <span class="font-semibold truncate">${h.title}</span>
          </div>
          <div class="text-xs text-[var(--ink-3)]">${h.date} · ${h.mode} · Cepat &amp; Tepat ${h.fastRight}/${h.total}</div>
        </div>
        <div class="flex items-center gap-6 font-mono-data text-xs shrink-0">
          <span class="font-semibold text-[var(--ink)]">${h.pct}% <span class="text-[var(--ink-3)]">(${h.score}/${h.maxScore})</span></span>
          <span class="text-[var(--ink-2)]">${h.avgSec} dtk</span>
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
        <div class="grid grid-cols-1 md:grid-cols-3 border border-[var(--line)] rounded-lg divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          ${(KAMUS.regulasi.ringkasan || []).map(r => `
            <div class="p-5 space-y-3">
              <div class="flex items-center justify-between">
                <span class="font-mono-data text-xs font-bold text-[var(--cobalt)]">${r.subtes}</span>
                <span class="font-mono-data text-xs text-[var(--ink-3)]">${r.jumlah}</span>
              </div>
              <div class="flex items-baseline gap-6">
                <div><div class="text-[11px] text-[var(--ink-3)]">Ambang Batas</div><div class="font-mono-data text-xl font-semibold">${r.pg}</div></div>
                <div><div class="text-[11px] text-[var(--ink-3)]">Target Aman</div><div class="font-mono-data text-xl font-semibold text-[var(--cobalt)]">${r.aman}</div></div>
              </div>
              <p class="text-xs text-[var(--ink-2)] leading-relaxed pt-2 border-t border-[var(--line)]">${r.update}</p>
            </div>
          `).join('')}
        </div>
        <div class="text-xs sm:text-sm text-[var(--ink-2)] leading-relaxed bg-[var(--bg-subtle)] p-4 rounded-md border border-[var(--line)]">
          <strong class="text-[var(--ink)]">${KAMUS.regulasi.nomor} (${KAMUS.regulasi.tanggal}):</strong> Kebutuhan Khusus Cumlaude &amp; Diaspora (Kumulatif ≥ 311, TIU ≥ 85); Disabilitas &amp; Putra/Putri Papua (Kumulatif ≥ 286, TIU ≥ 60).
        </div>
      `;
    } else if (tab === 'tiu') {
      wrap.innerHTML = `
        <div class="space-y-3">
          <h2 class="text-sm font-semibold">Tabel Pecahan Istimewa (Refleks ≤ 3 Detik)</h2>
          <div class="grid grid-cols-2 sm:grid-cols-7 border border-[var(--line)] rounded-lg overflow-hidden">
            ${(KAMUS.tiuPecahan || []).map(p => `
              <div class="p-3 border-b border-r border-[var(--line)] text-center">
                <div class="font-mono-data text-sm font-bold text-[var(--cobalt)]">${p.frac}</div>
                <div class="font-mono-data text-xs font-semibold mt-0.5">${p.pct}</div>
                <div class="font-mono-data text-[11px] text-[var(--ink-3)]">${p.dec}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="space-y-3">
          <h2 class="text-sm font-semibold">Rumus Pintas TIU</h2>
          <div class="rule-list">
            ${(KAMUS.tiuRumus || []).map(r => `
              <div class="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 items-baseline">
                <div class="md:col-span-3 text-sm font-semibold">${r.judul}</div>
                <div class="md:col-span-4 font-mono-data text-xs font-semibold text-[var(--cobalt)]">${r.rumus}</div>
                <div class="md:col-span-5 text-xs text-[var(--ink-2)]">${r.catatan}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (tab === 'twk') {
      const q = (state.kamusSearch || '').toLowerCase();
      const bakuFiltered = (KAMUS.twkEyd.kataBaku || []).filter(([b, tb]) => !q || b.toLowerCase().includes(q) || tb.toLowerCase().includes(q));
      wrap.innerHTML = `
        <div class="space-y-3">
          <h2 class="text-sm font-semibold">Pembeda 4 Konsep Kembar TWK</h2>
          <div class="rule-list">
            ${(KAMUS.twkKonsepKembar || []).map(k => `
              <div class="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2">
                <div class="md:col-span-3 text-sm font-semibold text-[var(--cobalt)]">${k.konsep}</div>
                <div class="md:col-span-4 text-xs text-[var(--ink-2)] leading-relaxed">${k.inti}</div>
                <div class="md:col-span-5 text-xs font-medium leading-relaxed">${k.pembeda}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="space-y-3">
          <h2 class="text-sm font-semibold">Radar EYD V · 4 Penyakit Kalimat Efektif</h2>
          <div class="rule-list">
            ${(KAMUS.twkEyd.penyakitKalimat || []).map(p => `
              <div class="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 text-xs">
                <div class="md:col-span-3 font-semibold">${p.nama}</div>
                <div class="md:col-span-4 text-[var(--err)]">Salah: ${p.salah}</div>
                <div class="md:col-span-5 text-[var(--ok)] font-medium">Benar: ${p.benar}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-sm font-semibold">Kata Baku vs Tidak Baku (EYD V)</h2>
            <input id="kamus-baku-search" type="text" value="${state.kamusSearch}" placeholder="Cari kata (mis. risiko, antre)..." class="px-3 py-1.5 rounded-md border border-[var(--line-strong)] bg-[var(--bg)] text-xs w-56" />
          </div>
          <div id="kamus-baku-grid" class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2">
            ${bakuFiltered.map(([b, tb]) => `
              <div class="px-3 py-2 rounded-md border border-[var(--line)] text-xs">
                <div class="font-semibold text-[var(--ok)]">${b}</div>
                <div class="text-[11px] text-[var(--ink-3)] line-through">${tb}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="space-y-3">
          <h2 class="text-sm font-semibold">Pasal Krusial UUD NRI 1945</h2>
          <div class="rule-list text-xs">
            ${(KAMUS.twkEyd.pasalUud || []).map(p => `
              <div class="py-2.5 flex flex-col sm:flex-row gap-1 sm:gap-4">
                <span class="font-mono-data font-bold text-[var(--cobalt)] sm:w-32 shrink-0">${p.pasal}</span>
                <span class="text-[var(--ink-2)]">${p.isi}</span>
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
              <div class="px-3 py-2 rounded-md border border-[var(--line)] text-xs">
                <div class="font-semibold text-[var(--ok)]">${b}</div>
                <div class="text-[11px] text-[var(--ink-3)] line-through">${tb}</div>
              </div>
            `).join('');
          }
        });
      }
    } else if (tab === 'tkp') {
      wrap.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 border border-[var(--line)] rounded-lg divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          ${(KAMUS.tkpFilter || []).map(f => `
            <div class="p-5 space-y-1.5">
              <div class="font-mono-data text-xs font-bold text-[var(--cobalt)]">${f.langkah}</div>
              <div class="text-sm font-semibold">${f.judul}</div>
              <p class="text-xs text-[var(--ink-2)] leading-relaxed">${f.detail}</p>
            </div>
          `).join('')}
        </div>
        <div class="rule-list">
          ${(KAMUS.tkpAspek || []).map(a => `
            <div class="py-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 text-xs">
              <div class="md:col-span-3 text-sm font-semibold">${a.aspek}</div>
              <div class="md:col-span-5 text-[var(--ok)] font-medium">Skor 5: ${a.skor5}</div>
              <div class="md:col-span-4 text-[var(--ink-2)]">Skor 4: ${a.jebakan4}</div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // ===========================================================================
  // DRILLING ENGINE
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
      ? '· Hitung Kilat 15 dtk'
      : (state.drillMode === 'learn' ? '· Bedah Pola' : '· Refleks Pace');
    document.getElementById('flash-bar-wrap').classList.toggle('hidden', !state.isFlashMode);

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
      id: topicId || 'vault-drill', subtest: 'MIX', title: customTitle || 'Drilling Bank Klinik', targetSec: 45
    };
    const qs = customQs ? customQs.map(q => G.shuffleQuestionOptions({ ...q })) : topic.buildSet(state.drillCount);
    startSession({ ...topic, title: customTitle || topic.title }, qs, { flash: false, srs: false });
  }

  function startAdaptiveMicroDrill() {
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
    startSession({ id: 'adaptive-10', subtest: 'MIX', title: 'Micro-Drill Adaptif (10 Soal)', targetSec: 45 }, G.shuffle([...due, ...tiuPool, ...twkPool, ...tkpPool]), { srs: due.length > 0 });
  }

  function startSrsDrill(entries) {
    const qs = G.shuffle(entries.slice(0, 12).map(([, it]) => ({ ...G.shuffleQuestionOptions({ ...it.question }), isSrs: true })));
    if (qs.length === 0) return;
    startSession({ id: 'srs-drill', subtest: 'MIX', title: 'Review Spaced Repetition', targetSec: 45 }, qs, { srs: true });
  }

  function startFlashDrill() {
    startSession({ id: 'flash-15s', subtest: 'TIU', title: 'Hitung Kilat (15 dtk/soal)', targetSec: 15 }, G.buildProceduralSet(G.generateFlashDrillQuestion, 10, 4), { flash: true });
  }

  function updateFlashBar() {
    const leftEl = document.getElementById('flash-sec-left');
    const fillEl = document.getElementById('flash-bar-fill');
    if (!leftEl || !fillEl) return;
    leftEl.textContent = `${state.flashLeft} dtk`;
    fillEl.style.width = `${Math.max(0, Math.round((state.flashLeft / 15) * 100))}%`;
    fillEl.style.backgroundColor = state.flashLeft <= 4 ? 'var(--err)' : (state.flashLeft <= 7 ? 'var(--warn)' : 'var(--cobalt)');
  }

  function updatePaceDisplay() {
    const q = state.questions[state.currIdx];
    const sec = q ? (state.timeSpent[q.id] || 0) : 0;
    const target = state.activeTopic ? state.activeTopic.targetSec : 45;
    document.getElementById('q-sec-display').textContent = `${sec} dtk`;
    document.getElementById('d-target-short').textContent = `/ ${target} dtk`;
    const pill = document.getElementById('q-pace-pill');
    if (sec > target) {
      pill.style.borderColor = 'var(--err-line)'; pill.style.backgroundColor = 'var(--err-tint)'; pill.style.color = 'var(--err)';
    } else if (sec >= Math.floor(target * 0.75)) {
      pill.style.borderColor = 'var(--warn-line)'; pill.style.backgroundColor = 'var(--warn-tint)'; pill.style.color = 'var(--warn)';
    } else {
      pill.style.borderColor = 'var(--line)'; pill.style.backgroundColor = 'var(--bg-subtle)'; pill.style.color = 'var(--ink)';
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

      let style = 'background:var(--bg);color:var(--ink-2);border:1px solid var(--line);';
      if (checked) {
        const gained = q.subtest === 'TKP' ? (u !== undefined ? q.scores[u] : 0) : (u === q.answer ? 5 : 0);
        style = gained === 5
          ? 'background:var(--ok-tint);color:var(--ok);border:1px solid var(--ok-line);'
          : 'background:var(--err-tint);color:var(--err);border:1px solid var(--err-line);';
      } else if (flagged) {
        style = 'background:var(--warn-tint);color:var(--warn);border:1px solid var(--warn-line);';
      } else if (u !== undefined) {
        style = 'background:var(--cobalt-tint);color:var(--cobalt);border:1px solid var(--cobalt);';
      }
      const ring = curr ? 'outline:2px solid var(--ink);outline-offset:-1px;font-weight:700;' : '';
      return `<button data-jump="${i}" type="button" style="${style}${ring}" class="h-8 rounded font-mono-data text-xs transition cursor-pointer">${i + 1}</button>`;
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
        <div class="font-mono-data text-[11px] font-bold text-[var(--cobalt)]">CLUE 1 · SCAN 5 DETIK</div>
        <div class="text-[var(--ink)]">${q.clue1 || q.hint}</div>
      `;
    } else {
      clueLbl.textContent = 'Tutup Clue';
      clueBox.classList.remove('hidden');
      clueBox.innerHTML = `
        <div class="space-y-1">
          <div class="font-mono-data text-[11px] font-bold text-[var(--cobalt)]">CLUE 1 · SCAN 5 DETIK</div>
          <div class="text-[var(--ink)]">${q.clue1 || q.hint}</div>
        </div>
        <div class="space-y-1 pt-2 border-t border-[var(--line)]">
          <div class="font-mono-data text-[11px] font-bold text-[var(--cobalt)]">CLUE 2 · LANGKAH AWAL</div>
          <div class="text-[var(--ink)]">${q.clue2 || 'Eliminasi 2–3 opsi yang melanggar syarat mutlak terlebih dahulu.'}</div>
        </div>
      `;
    }

    const flagBtn = document.getElementById('btn-flag-q');
    flagBtn.style.borderColor = state.flagged[q.id] ? 'var(--warn-line)' : '';
    flagBtn.style.backgroundColor = state.flagged[q.id] ? 'var(--warn-tint)' : '';
    flagBtn.style.color = state.flagged[q.id] ? 'var(--warn)' : '';

    const vaultItem = loadVault()[q.id];
    const isBm = !!(vaultItem && vaultItem.bookmarked);
    const bmBtn = document.getElementById('btn-bookmark-q');
    document.getElementById('btn-bm-label').textContent = isBm ? 'Tersimpan' : 'Simpan';
    bmBtn.style.borderColor = isBm ? 'var(--cobalt)' : '';
    bmBtn.style.color = isBm ? 'var(--cobalt)' : '';

    document.getElementById('d-stem').innerHTML = q.stemHtml;

    const optsWrap = document.getElementById('d-options');
    optsWrap.innerHTML = q.options.map((txt, idx) => {
      const isSel = selected === idx;
      const isCut = !!elimMap[idx] && !isChecked;
      let cls = 'opt-btn';
      let rightBadge = '';

      if (isChecked) {
        const isBest = q.subtest === 'TKP' ? q.scores[idx] === 5 : q.answer === idx;
        if (isBest) {
          cls += ' is-correct';
          rightBadge = `<span class="ml-auto shrink-0 font-mono-data text-[11px] font-bold text-[var(--ok)]">${isSel ? (q.subtest === 'TKP' ? 'Pilihanmu · +5' : 'Pilihanmu · Kunci') : (q.subtest === 'TKP' ? 'Kunci · +5' : 'Kunci')}</span>`;
        } else if (isSel) {
          cls += ' is-wrong';
          rightBadge = `<span class="ml-auto shrink-0 font-mono-data text-[11px] font-bold text-[var(--err)]">${q.subtest === 'TKP' ? `Pilihanmu · +${q.scores[idx]}` : 'Pilihanmu'}</span>`;
        } else if (q.subtest === 'TKP') {
          const sc = q.scores[idx];
          rightBadge = `<span class="ml-auto shrink-0 font-mono-data text-[11px] ${sc === 4 ? 'font-bold text-[var(--warn)]' : 'text-[var(--ink-3)]'}">+${sc}</span>`;
        }
      } else {
        if (isSel) cls += ' is-selected';
        else if (isCut) cls += ' is-eliminated';
      }

      const cutBtnHtml = !isChecked ? `
        <button data-cut="${idx}" type="button" class="opt-cut ${isCut ? 'is-cut' : ''}" title="Coret opsi ${LETTERS[idx]}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      ` : '';

      return `
        <div class="opt-row">
          <button data-opt="${idx}" type="button" class="${cls}" ${isChecked ? 'disabled' : ''}>
            <span class="opt-key">${LETTERS[idx]}</span>
            <span class="opt-txt text-[14.5px] leading-relaxed pt-0.5 flex-1">${txt}</span>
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
        const quadLabel = ok ? (fast ? 'Cepat & Tepat' : 'Lambat · Tepat') : (fast ? 'Cepat · Meleset' : 'Lambat · Meleset');

        const vItem = loadVault()[q.id];
        const activeTags = (vItem && vItem.errorTags) || [];
        const savedNote = (vItem && vItem.note) || '';

        instBox.style.borderTopColor = ok ? 'var(--ok)' : 'var(--err)';
        instBox.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-sm font-semibold ${ok ? 'text-[var(--ok)]' : 'text-[var(--err)]'}">
              <span class="w-2 h-2 rounded-full ${ok ? 'bg-[var(--ok)]' : 'bg-[var(--err)]'}"></span>
              <span>${ok ? 'Tepat (Skor 5)' : `Skor ${gained}/5`} · ${quadLabel}</span>
            </div>
            <span class="font-mono-data text-xs text-[var(--ink-3)]">${sec} dtk / ${target} dtk</span>
          </div>
          <div class="text-sm leading-relaxed"><strong class="text-[var(--ink)]">Trik Cepat:</strong> ${q.trick}</div>
          <div class="text-xs text-[var(--ink-2)] leading-relaxed"><strong>Jebakan Utama:</strong> ${q.trap}</div>
          ${!ok || !fast ? `
            <div class="pt-3 border-t border-[var(--line)] space-y-2">
              <div class="flex flex-wrap gap-1.5">
                ${ERROR_TAGS.map(tg => `<button data-etag="${tg.id}" type="button" class="err-chip ${activeTags.includes(tg.id) ? 'is-active' : ''}">${tg.label}</button>`).join('')}
              </div>
              <div class="flex gap-2">
                <input id="inline-note-input" type="text" value="${savedNote.replace(/"/g, '&quot;')}" placeholder="Tulis 1 baris catatan pribadi..." class="flex-1 px-3 py-1.5 rounded-md border border-[var(--line-strong)] bg-[var(--bg)] text-xs" />
                <button id="btn-save-inline-note" type="button" class="btn-line !py-1.5 !px-3 !text-xs">Simpan</button>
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
            savePersonalNote(q, state.activeTopic ? state.activeTopic.title : q.subtest, document.getElementById('inline-note-input').value);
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
    document.getElementById('btn-d-next').textContent = state.currIdx === state.questions.length - 1 ? 'Selesai & Evaluasi →' : 'Lanjut →';

    if (state.isFlashMode) updateFlashBar();
    renderSessionNavigator();
    updatePaceDisplay();
  }

  // ===========================================================================
  // FINISH DRILL & SUMMARY
  // ===========================================================================
  function requestFinishDrill() {
    const unanswered = state.questions.filter(q => state.answers[q.id] === undefined).length;
    if (unanswered > 0) {
      openModal('Selesaikan Sesi?', `Masih ada ${unanswered} soal belum dijawab. Lanjut ke Evaluasi 4 Kuadran?`, 'Ya, Evaluasi', () => {
        closeModal();
        finishDrill();
      });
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
        perfect++; quad.fastRight++;
        if (q.isSrs || loadVault()[q.id]) upsertVaultItem(q, state.activeTopic.title, { passedFast: true });
      } else if (ok && !fast) {
        perfect++; quad.slowRight++;
        if (!loadVault()[q.id]) upsertVaultItem(q, state.activeTopic.title, { missed: true, errorTags: ['Kelamaan'] });
      } else if (!ok && fast) {
        quad.fastWrong++; wrongQs.push(q);
        upsertVaultItem(q, state.activeTopic.title, { missed: true });
      } else {
        quad.slowWrong++; wrongQs.push(q);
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
      title: state.activeTopic.title, subtest: state.activeTopic.subtest,
      mode: state.isFlashMode ? 'Hitung Kilat 15 dtk' : (state.drillMode === 'learn' ? 'Bedah Pola' : 'Refleks Pace'),
      score, maxScore, pct, avgSec, fastRight: quad.fastRight, total: state.questions.length
    });

    document.getElementById('sum-topic-label').textContent = `${state.activeTopic.subtest} · ${state.activeTopic.title}`;
    document.getElementById('sum-kpis').innerHTML = `
      <div class="p-4"><div class="text-xs text-[var(--ink-3)]">Penguasaan</div><div class="font-mono-data text-2xl font-semibold text-[var(--cobalt)] mt-1">${pct}%</div></div>
      <div class="p-4"><div class="text-xs text-[var(--ink-3)]">Skor Sesi</div><div class="font-mono-data text-2xl font-semibold mt-1">${score}<span class="text-sm text-[var(--ink-3)]">/${maxScore}</span></div></div>
      <div class="p-4"><div class="text-xs text-[var(--ink-3)]">Tepat Skor 5</div><div class="font-mono-data text-2xl font-semibold mt-1">${perfect}<span class="text-sm text-[var(--ink-3)]">/${state.questions.length}</span></div></div>
      <div class="p-4"><div class="text-xs text-[var(--ink-3)]">Pace Rata-rata</div><div class="font-mono-data text-2xl font-semibold ${avgSec <= targetSec ? 'text-[var(--ok)]' : 'text-[var(--warn)]'} mt-1">${avgSec} <span class="text-sm font-normal text-[var(--ink-3)]">dtk</span></div></div>
    `;

    document.getElementById('sum-quadrants').innerHTML = `
      <div class="p-4"><div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)]"><span class="w-2 h-2 rounded-full bg-[var(--ok)]"></span>Cepat &amp; Tepat</div><div class="font-mono-data text-xl font-semibold mt-1">${quad.fastRight}</div></div>
      <div class="p-4"><div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)]"><span class="w-2 h-2 rounded-full bg-[var(--warn)]"></span>Lambat · Tepat</div><div class="font-mono-data text-xl font-semibold mt-1">${quad.slowRight}</div></div>
      <div class="p-4"><div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)]"><span class="w-2 h-2 rounded-full bg-[var(--err)]"></span>Cepat · Salah</div><div class="font-mono-data text-xl font-semibold mt-1">${quad.fastWrong}</div></div>
      <div class="p-4"><div class="flex items-center gap-1.5 text-xs text-[var(--ink-2)]"><span class="w-2 h-2 rounded-full bg-[var(--ink-3)]"></span>Lambat · Salah</div><div class="font-mono-data text-xl font-semibold mt-1">${quad.slowWrong}</div></div>
    `;

    const verdictEl = document.getElementById('sum-verdict');
    if (pct >= 80 && avgSec <= targetSec) {
      verdictEl.style.borderColor = 'var(--ok-line)'; verdictEl.style.backgroundColor = 'var(--ok-tint)';
      verdictEl.innerHTML = `<strong>Refleks Terkunci.</strong> Penguasaan ${pct}% dengan pace ${avgSec} dtk/soal (target ≤ ${targetSec} dtk). Siap lanjut ke topik prioritas berikutnya.`;
    } else if (pct >= 80) {
      verdictEl.style.borderColor = 'var(--warn-line)'; verdictEl.style.backgroundColor = 'var(--warn-tint)';
      verdictEl.innerHTML = `<strong>Pola Sudah Paham, Tinggal Pangkas Waktu.</strong> Akurasi ${pct}%, namun pace ${avgSec} dtk masih di atas target ${targetSec} dtk. Latih ulang dengan Mode <em>Refleks Pace</em>.`;
    } else {
      verdictEl.style.borderColor = 'var(--err-line)'; verdictEl.style.backgroundColor = 'var(--err-tint)';
      verdictEl.innerHTML = `<strong>${wrongQs.length} soal meleset otomatis masuk antrean review H+1.</strong> Tandai penyebab salah di bawah, pahami trik cepatnya, lalu klik <strong>Ulangi Meleset</strong>.`;
    }

    const btnWrong = document.getElementById('btn-retry-wrong');
    if (wrongQs.length > 0) {
      btnWrong.classList.remove('hidden');
      btnWrong.onclick = () => startTopicDrill(state.activeTopic.id, wrongQs, `Remedial · ${state.activeTopic.title}`);
    } else {
      btnWrong.classList.add('hidden');
    }

    state.reviewFilter = 'ALL';
    renderSummaryReviewList();
    showView('summary');
  }

  function renderSummaryReviewList() {
    document.querySelectorAll('.rfilter-btn').forEach(b => b.classList.toggle('is-active', b.getAttribute('data-rfilter') === state.reviewFilter));
    const targetSec = state.activeTopic ? state.activeTopic.targetSec : 45;
    const rows = state.questions.map((q, i) => {
      const u = state.answers[q.id];
      const gained = q.subtest === 'TKP' ? (u !== undefined ? q.scores[u] : 0) : (u === q.answer ? 5 : 0);
      const ok = gained === 5;
      const sec = state.timeSpent[q.id] || 0;
      return { q, i, u, gained, ok, sec, slow: sec > targetSec, flagged: !!state.flagged[q.id] };
    });

    const filtered = rows.filter(r => {
      if (state.reviewFilter === 'WRONG') return !r.ok;
      if (state.reviewFilter === 'SLOW') return r.slow;
      if (state.reviewFilter === 'FLAGGED') return r.flagged;
      return true;
    });

    document.getElementById('sum-review-count').textContent = `${filtered.length}/${rows.length}`;
    const listEl = document.getElementById('sum-review-list');
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="py-10 text-center text-sm text-[var(--ink-3)]">Tidak ada soal pada filter ini.</div>`;
      return;
    }

    const vault = loadVault();
    listEl.innerHTML = filtered.map(({ q, i, u, gained, ok, sec, slow, flagged }) => {
      const bestIdx = q.subtest === 'TKP' ? q.scores.indexOf(5) : q.answer;
      const vIt = vault[q.id];
      const activeTags = (vIt && vIt.errorTags) || [];
      const savedNote = (vIt && vIt.note) || '';
      return `
        <div class="py-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div class="flex items-center gap-2.5">
              <span class="font-mono-data font-bold">No. ${i + 1}</span>
              <span class="font-mono-data text-[var(--cobalt)] font-bold">${q.subtest}</span>
              <span class="font-semibold ${ok ? 'text-[var(--ok)]' : 'text-[var(--err)]'}">${ok ? 'Skor 5' : `Skor ${gained}/5`}</span>
              ${flagged ? '<span class="text-[var(--warn)] font-semibold">· Ragu</span>' : ''}
            </div>
            <span class="font-mono-data ${slow ? 'text-[var(--err)] font-semibold' : 'text-[var(--ink-3)]'}">${sec} dtk</span>
          </div>

          <div class="text-sm leading-relaxed max-w-[68ch] overflow-x-auto">${q.stemHtml}</div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-md border ${ok ? 'border-[var(--ok-line)] bg-[var(--ok-tint)]' : 'border-[var(--err-line)] bg-[var(--err-tint)]'}">
              <div class="font-semibold mb-1">Pilihanmu (${u !== undefined ? LETTERS[u] : 'Kosong'})</div>
              <div>${u !== undefined ? q.options[u] : '<em>Tidak dijawab</em>'}</div>
            </div>
            <div class="p-3 rounded-md border border-[var(--ok-line)] bg-[var(--ok-tint)]">
              <div class="font-semibold text-[var(--ok)] mb-1">Kunci / Skor 5 (${LETTERS[bestIdx]})</div>
              <div>${q.options[bestIdx]}</div>
            </div>
          </div>

          <div class="bg-[var(--bg-subtle)] p-3.5 rounded-md text-xs sm:text-sm space-y-1">
            <div><strong>Trik Cepat:</strong> ${q.trick}</div>
            <div class="text-xs text-[var(--ink-2)]"><strong>Jebakan:</strong> ${q.trap}</div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            ${ERROR_TAGS.map(tg => `<button data-rev-idx="${i}" data-rev-tag="${tg.id}" type="button" class="err-chip ${activeTags.includes(tg.id) ? 'is-active' : ''}">${tg.label}</button>`).join('')}
          </div>
          <div class="flex gap-2 max-w-xl">
            <input data-rev-note-inp="${i}" type="text" value="${savedNote.replace(/"/g, '&quot;')}" placeholder="Catatan pribadi untuk soal ini..." class="flex-1 px-3 py-1.5 rounded-md border border-[var(--line-strong)] bg-[var(--bg)] text-xs" />
            <button data-rev-note-save="${i}" type="button" class="btn-line !py-1.5 !px-3 !text-xs">Simpan</button>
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
  // EVENT BINDINGS
  // ===========================================================================
  function tryNavigate(dest) {
    if (state.view === 'drill') {
      openModal('Keluar dari Sesi?', 'Progres sesi yang belum selesai tidak akan disimpan.', 'Ya, Keluar', () => {
        stopTimer(); closeModal(); showView(dest);
      });
    } else {
      showView(dest);
    }
  }

  document.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => tryNavigate(btn.getAttribute('data-nav'))));
  document.getElementById('btn-brand-home').addEventListener('click', () => tryNavigate('daily'));

  const flipTheme = () => applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  document.getElementById('btn-theme-toggle').addEventListener('click', flipTheme);
  document.getElementById('btn-theme-toggle-drill').addEventListener('click', flipTheme);

  document.getElementById('btn-start-adaptive').addEventListener('click', startAdaptiveMicroDrill);
  document.getElementById('btn-start-flash15').addEventListener('click', startFlashDrill);
  document.getElementById('btn-goto-topics').addEventListener('click', () => showView('topics'));

  document.getElementById('cfg-mode-learn').addEventListener('click', () => { state.drillMode = 'learn'; updateConfigUI(); });
  document.getElementById('cfg-mode-pace').addEventListener('click', () => { state.drillMode = 'pace'; updateConfigUI(); });
  [5, 10, 15].forEach(c => document.getElementById('cfg-count-' + c).addEventListener('click', () => { state.drillCount = c; updateConfigUI(); }));
  document.querySelectorAll('.sub-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      state.subFilter = btn.getAttribute('data-sub');
      document.querySelectorAll('.sub-tab').forEach(b => b.classList.toggle('is-active', b.getAttribute('data-sub') === state.subFilter));
      renderTopicsView();
    });
  });

  document.getElementById('btn-reset-stats').addEventListener('click', () => {
    openModal('Reset Statistik Lokal?', 'Statistik topik, 4 Kuadran, dan riwayat sesi akan dihapus. Bank Klinik Salah & Catatan tetap aman.', 'Ya, Reset', () => {
      [KEYS.STATS, KEYS.SEEN, KEYS.QUAD, KEYS.HISTORY].forEach(k => localStorage.removeItem(k));
      seenMemory = {};
      closeModal();
      renderTopicsView();
      showToast('Statistik lokal direset');
    });
  });

  document.getElementById('clinic-tab-bank').addEventListener('click', () => { state.clinicTab = 'bank'; renderClinicView(); });
  document.getElementById('clinic-tab-history').addEventListener('click', () => { state.clinicTab = 'history'; renderClinicView(); });
  document.querySelectorAll('.vfilter-btn').forEach(btn => btn.addEventListener('click', () => { state.clinicFilter = btn.getAttribute('data-vfilter'); renderClinicBankList(); }));
  document.getElementById('btn-drill-due').addEventListener('click', () => startSrsDrill(getDueEntries()));
  document.getElementById('btn-drill-vault').addEventListener('click', () => {
    const entries = getFilteredClinicEntries();
    if (entries.length === 0) return;
    startTopicDrill('vault-drill', G.shuffle(entries.map(([, it]) => it.question)).slice(0, 15), 'Drilling Klinik Salah');
  });
  document.getElementById('btn-clear-vault').addEventListener('click', () => {
    openModal('Kosongkan Klinik Salah?', 'Seluruh soal tersimpan, jadwal SRS, dan catatan pribadi akan dihapus.', 'Ya, Kosongkan', () => {
      saveVault({}); closeModal(); renderClinicView(); showToast('Klinik Salah dikosongkan');
    });
  });

  document.getElementById('btn-export-data').addEventListener('click', () => {
    const payload = { version: 3, exportedAt: new Date().toISOString(), stats: loadStats(), seen: loadSeenMap(), vault: loadVault(), history: loadHistory(), quad: loadQuad(), streak: loadStreak() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `drilling-cpns2027-backup-${todayIso()}.json`; a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON diunduh');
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
        renderClinicView(); updateNavBadges(); showToast('Progres dipulihkan');
      } catch (err) { showToast('File JSON tidak valid'); }
      e.target.value = '';
    };
    rd.readAsText(f);
  });

  document.querySelectorAll('.ktab-btn').forEach(btn => btn.addEventListener('click', () => { state.kamusTab = btn.getAttribute('data-ktab'); renderKamusView(); }));
  document.getElementById('btn-kamus-flash').addEventListener('click', startFlashDrill);

  document.getElementById('btn-clue').addEventListener('click', () => {
    const q = state.questions[state.currIdx]; if (!q) return;
    const cur = state.clueLevel[q.id] || 0;
    state.clueLevel[q.id] = cur >= 2 ? 0 : cur + 1;
    renderDrillQuestion();
  });
  document.getElementById('btn-flag-q').addEventListener('click', () => {
    const q = state.questions[state.currIdx]; if (!q) return;
    state.flagged[q.id] = !state.flagged[q.id];
    renderDrillQuestion();
  });
  document.getElementById('btn-bookmark-q').addEventListener('click', () => {
    const q = state.questions[state.currIdx]; if (!q) return;
    toggleBookmark(q, state.activeTopic ? state.activeTopic.title : q.subtest);
    renderDrillQuestion();
  });
  document.getElementById('btn-d-check').addEventListener('click', () => {
    const q = state.questions[state.currIdx]; if (!q) return;
    state.checked[q.id] = true; renderDrillQuestion();
  });
  document.getElementById('btn-d-prev').addEventListener('click', () => { if (state.currIdx > 0) { state.currIdx -= 1; renderDrillQuestion(); } });
  document.getElementById('btn-d-next').addEventListener('click', () => {
    if (state.currIdx < state.questions.length - 1) {
      state.currIdx += 1;
      if (state.isFlashMode) state.flashLeft = Math.max(0, 15 - (state.timeSpent[state.questions[state.currIdx].id] || 0));
      renderDrillQuestion();
    } else requestFinishDrill();
  });
  document.getElementById('btn-finish-now').addEventListener('click', requestFinishDrill);
  document.getElementById('btn-exit-drill').addEventListener('click', () => tryNavigate(state.lastIdleView));

  document.getElementById('btn-modal-cancel').addEventListener('click', closeModal);
  document.getElementById('btn-modal-ok').addEventListener('click', () => { if (typeof state.modalAction === 'function') state.modalAction(); else closeModal(); });
  document.querySelectorAll('.rfilter-btn').forEach(btn => btn.addEventListener('click', () => { state.reviewFilter = btn.getAttribute('data-rfilter'); renderSummaryReviewList(); }));
  document.getElementById('btn-drill-again').addEventListener('click', () => {
    if (!state.activeTopic) return showView('topics');
    if (state.activeTopic.id === 'adaptive-10') startAdaptiveMicroDrill();
    else if (state.activeTopic.id === 'flash-15s') startFlashDrill();
    else if (['srs-drill', 'vault-drill'].includes(state.activeTopic.id)) showView('clinic');
    else startTopicDrill(state.activeTopic.id);
  });
  document.getElementById('btn-sum-home').addEventListener('click', () => showView(state.lastIdleView));

  document.addEventListener('keydown', (e) => {
    if (state.view !== 'drill') return;
    if (!document.getElementById('modal-confirm').classList.contains('hidden')) { if (e.key === 'Escape') closeModal(); return; }
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    const q = state.questions[state.currIdx]; if (!q) return;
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
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (isLearn && state.answers[q.id] !== undefined && !state.checked[q.id]) { state.checked[q.id] = true; renderDrillQuestion(); }
      else if (state.currIdx < state.questions.length - 1) { state.currIdx += 1; renderDrillQuestion(); }
      else requestFinishDrill();
    } else if (e.key === 'ArrowRight') {
      if (state.currIdx < state.questions.length - 1) { state.currIdx += 1; renderDrillQuestion(); }
    } else if (e.key === 'ArrowLeft') {
      if (state.currIdx > 0) { state.currIdx -= 1; renderDrillQuestion(); }
    }
  });

  initTheme();
  updateConfigUI();
  showView('daily');
})();
