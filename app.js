/* ================= Utils ================= */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Date.now() + Math.floor(Math.random() * 1000);
const fmtTime = (ts) => new Date(ts).toLocaleString('ar-EG');

/* ================= Default State (25 Students) ================= */
const DEFAULT_STATE = {
  theme: 'dark',
  soundOn: true,
  rewards: { first: 500, second: 300, third: 100 },
  activeShopStudent: 1,
  activeWheelStudent: 1,
  activeProfileId: 1,
  students: [
    // المجموعة 1 (6 طلاب)
    { id: 1,  name: "محمود وجيه",       group: 1, points: 185, hwDone: 9, hwTotal: 10, sumDone: 8, sumTotal: 10, streak: 5, archived: false, purchases: [] },
    { id: 2,  name: "أدم حسن",       group: 1, points: 172, hwDone: 8, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3, archived: false, purchases: [] },
    { id: 3,  name: "محمد علي",        group: 1, points: 160, hwDone: 7, hwTotal: 10, sumDone: 8, sumTotal: 10, streak: 2, archived: false, purchases: [] },
    { id: 4,  name: "عبدالله محمود",   group: 1, points: 155, hwDone: 8, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 4, archived: false, purchases: [] },
    { id: 5,  name: "مروان طارق",      group: 1, points: 140, hwDone: 6, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2, archived: false, purchases: [] },
    { id: 6,  name: "حمزة أشرف",       group: 1, points: 118, hwDone: 5, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 1, archived: false, purchases: [] },

    // المجموعة 2 (6 طلاب)
    { id: 7,  name: "عمر أشرف",        group: 2, points: 178, hwDone: 9, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 4, archived: false, purchases: [] },
    { id: 8,  name: "زياد مصطفى",      group: 2, points: 165, hwDone: 7, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3, archived: false, purchases: [] },
    { id: 9,  name: "كريم حاتم",       group: 2, points: 152, hwDone: 8, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 2, archived: false, purchases: [] },
    { id: 10, name: "طه إبراهيم",      group: 2, points: 134, hwDone: 6, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2, archived: false, purchases: [] },
    { id: 11, name: "أنس سامي",        group: 2, points: 110, hwDone: 5, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1, archived: false, purchases: [] },
    { id: 12, name: "يحيى شريف",       group: 2, points: 95,  hwDone: 4, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1, archived: false, purchases: [] },

    // المجموعة 3 (6 طلاب)
    { id: 13, name: "محمود عبدالرحمن", group: 3, points: 190, hwDone: 10, hwTotal: 10, sumDone: 9, sumTotal: 10, streak: 6, archived: false, purchases: [] },
    { id: 14, name: "مصطفى حسين",      group: 3, points: 168, hwDone: 8, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3, archived: false, purchases: [] },
    { id: 15, name: "آدم وليد",        group: 3, points: 148, hwDone: 7, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2, archived: false, purchases: [] },
    { id: 16, name: "سيف أحمد",        group: 3, points: 130, hwDone: 6, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 1, archived: false, purchases: [] },
    { id: 17, name: "رامي ياسر",       group: 3, points: 105, hwDone: 5, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 1, archived: false, purchases: [] },
    { id: 18, name: "معاذ صلاح",       group: 3, points: 88,  hwDone: 4, hwTotal: 10, sumDone: 3, sumTotal: 10, streak: 0, archived: false, purchases: [] },

    // المجموعة 4 (7 طلاب)
    { id: 19, name: "خالد منصور",      group: 4, points: 175, hwDone: 9, hwTotal: 10, sumDone: 8, sumTotal: 10, streak: 4, archived: false, purchases: [] },
    { id: 20, name: "إسلام عادل",      group: 4, points: 162, hwDone: 8, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3, archived: false, purchases: [] },
    { id: 21, name: "فارس عمرو",       group: 4, points: 144, hwDone: 7, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2, archived: false, purchases: [] },
    { id: 22, name: "بلال نبيل",       group: 4, points: 125, hwDone: 6, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 2, archived: false, purchases: [] },
    { id: 23, name: "سليم رضا",        group: 4, points: 102, hwDone: 5, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1, archived: false, purchases: [] },
    { id: 24, name: "نوح هاني",        group: 4, points: 84,  hwDone: 4, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1, archived: false, purchases: [] },
    { id: 25, name: "زين مجدي",        group: 4, points: 70,  hwDone: 3, hwTotal: 10, sumDone: 3, sumTotal: 10, streak: 0, archived: false, purchases: [] }
  ],
  rules: [
    { reason: "حل الواجب", points: 5 },
    { reason: "عمل التلخيص", points: 10 },
    { reason: "مشاركة / إجابة مميزة", points: 5 },
    { reason: "سلوك جيد / موقف إيجابي", points: 5 },
    { reason: "عدم حل الواجب", points: -5 },
    { reason: "عدم عمل التلخيص", points: -10 },
    { reason: "غياب", points: -10 }
  ],
  shop: [
    { id: 'disc50', name: 'خصم 50% على المصاريف', cost: 500, icon: '🏷️', desc: 'كود خصم خاص' },
    { id: 'freebook', name: 'مذكرة مجانية', cost: 300, icon: '📘', desc: 'أي مذكرة من المركز' },
    { id: 'nowh', name: 'صفر واجب ليوم', cost: 200, icon: '🎫', desc: 'إعفاء من واجب واحد' },
    { id: 'ask', name: 'حق الاستعانة بالمدرس', cost: 150, icon: '❓', desc: 'سؤال مباشر إضافي' },
    { id: 'snack', name: 'حلاوة الحصة', cost: 100, icon: '🍬', desc: 'هدية صغيرة' },
    { id: 'sticker', name: 'ستيكر تحفيزي', cost: 50, icon: '⭐', desc: 'ملصق نجاح' }
  ],
  logs: []
};

const STORAGE_KEY = 'centerplus_v7';
const WHEEL_SEGMENTS = [
  { label: '+5', pts: 5, color: '#22c55e' },
  { label: '+10', pts: 10, color: '#3b82f6' },
  { label: '+15', pts: 15, color: '#8b5cf6' },
  { label: '🎁 +25', pts: 25, color: '#ec4899' },
  { label: '+5', pts: 5, color: '#06b6d4' },
  { label: 'لا شيء', pts: 0, color: '#64748b' },
  { label: '+20', pts: 20, color: '#f59e0b' },
  { label: '+10', pts: 10, color: '#14b8a6' }
];
const SEG = 360 / WHEEL_SEGMENTS.length;

/* ================= State Persistence ================= */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return {
      ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
      ...parsed,
      rewards: { ...DEFAULT_STATE.rewards, ...(parsed.rewards || {}) },
      logs: Array.isArray(parsed.logs) ? parsed.logs : []
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}
let state = loadState();

/* ================= Globals ================= */
let undoSnapshot = null;
let toastTimer = null;
let audioCtx = null;
let radarChart = null;
let groupsChart = null;
let currentGroupFilter = 'all';
let liveGroup = 'all';
let wheelRotation = 0;
let spinning = false;
const animTokens = new WeakMap();

/* ================= Theme & Sound ================= */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const icon = $('#theme-btn i');
  if (icon) icon.className = state.theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  if (window.Chart) {
    Chart.defaults.color = state.theme === 'dark' ? '#8ea0c5' : '#475569';
    Chart.defaults.borderColor = state.theme === 'dark' ? 'rgba(255,255,255,.08)' : 'rgba(15,23,42,.08)';
  }
}
function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState(); applyTheme(); renderAll();
}
function updateSoundIcon() {
  const icon = $('#sound-btn i');
  if (icon) icon.className = state.soundOn ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
}
function toggleSound() {
  state.soundOn = !state.soundOn;
  saveState(); updateSoundIcon();
  if (state.soundOn) playPositive();
}
function playTone(freq, dur = 0.12, type = 'sine', vol = 0.05) {
  if (!state.soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.value = vol;
    o.connect(g); g.connect(audioCtx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}
function playPositive() {
  playTone(660, 0.1);
  setTimeout(() => playTone(880, 0.12), 90);
}
function playNegative() {
  playTone(200, 0.2, 'sawtooth', 0.04);
}

/* ================= Confetti ================= */
function confettiBurst(opts = {}) {
  if (typeof confetti !== 'function') return;
  confetti({
    particleCount: 90,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6'],
    ...opts
  });
}

/* ================= Number Animation ================= */
function animateNum(el, to, dur = 500) {
  if (!el) return;
  const token = (animTokens.get(el) || 0) + 1;
  animTokens.set(el, token);
  const from = Number(el.dataset.val ?? to);
  el.dataset.val = to;
  const dashActive = $('#view-dashboard')?.classList.contains('active');
  if (from === to || !dashActive) { el.innerText = to; return; }
  const start = performance.now();
  function frame(t) {
    if (animTokens.get(el) !== token) return;
    const p = Math.min(1, (t - start) / dur);
    el.innerText = Math.round(from + (to - from) * p);
    if (p < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ================= Toast & Undo ================= */
function showToast(msg, withUndo = false) {
  const t = $('#toast');
  $('#toast-msg').innerText = msg;
  $('#toast-undo').style.display = withUndo ? 'inline-block' : 'none';
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), withUndo ? 4500 : 2600);
}
function hideToast() { $('#toast').classList.remove('show'); }
function snapshot() { undoSnapshot = JSON.parse(JSON.stringify(state.students)); }
function undoLast() {
  if (!undoSnapshot) return;
  state.students = undoSnapshot;
  undoSnapshot = null;
  saveState();
  showToast('↩ تم التراجع عن آخر عملية');
  renderAll();
}

/* ================= Navigation ================= */
const NAV_META = {
  dashboard: ['لوحة التحكم', 'ملخص سريع عن أداء طلابك اليوم'],
  students: ['الطلاب', 'إدارة الطلاب والمجموعات والأرشفة'],
  leaderboard: ['لوحة الشرف', 'ترتيب الطلاب والمتصدرين'],
  'quick-points': ['النقاط السريعة', 'إضافة نقاط جماعية أو فردية بسرعة'],
  rewards: ['المكافآت والمتجر', 'المكافآت الشهرية واستبدال النقاط'],
  wheel: ['عجلة الحظ', 'بونص عشوائي للطلاب'],
  logs: ['سجل العمليات', 'كل التعديلات والنقاط بالتاريخ والسبب'],
  reports: ['التقارير', 'إحصائيات ونسب الإنجاز'],
  rules: ['نظام النقاط', 'تعديل قواعد النقاط'],
  profile: ['ملفي الشخصي', 'بطاقة الطالب وإحصائياته']
};
function goView(view) {
  $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  $$('.view').forEach(v => v.classList.remove('active'));
  const el = $('#view-' + view);
  if (el) el.classList.add('active');
  const meta = NAV_META[view] || ['', ''];
  $('#page-title').innerText = meta[0];
  $('#page-sub').innerText = meta[1];
  toggleSidebar(false);
  renderAll();
}
function toggleSidebar(force) {
  const sb = $('#sidebar'), bd = $('#sidebar-backdrop');
  const open = force !== undefined ? force : !sb.classList.contains('open');
  sb.classList.toggle('open', open);
  bd.classList.toggle('show', open);
}

/* ================= Helpers ================= */
function activeStudents() {
  return state.students.filter(s => !s.archived);
}
function archivedStudents() {
  return state.students.filter(s => s.archived);
}
function sortedStudents() {
  return [...activeStudents()].sort((a, b) => b.points - a.points);
}
function getTopId() {
  const s = sortedStudents();
  return s[0]?.id || null;
}
function getBadges(s, rank) {
  const b = [];
  if (s.streak >= 3) b.push({ icon: '🔥', label: '3 أيام متتالية' });
  if (s.hwDone >= Math.max(1, s.hwTotal - 2)) b.push({ icon: '👑', label: 'ملك الواجبات' });
  if (s.sumDone >= 8) b.push({ icon: '🎯', label: 'دقة التلخيص' });
  if (s.points >= 150) b.push({ icon: '⚡', label: 'طاقة عالية' });
  if (rank <= 3) b.push({ icon: '🏆', label: 'منصة التتويج' });
  if ((s.purchases || []).length > 0) b.push({ icon: '🛍️', label: 'مشتري ذكي' });
  if (s.archived) b.push({ icon: '📦', label: 'مؤرشف' });
  return b;
}

/* ================= Point Mutation + Log + Clamp at 0 ================= */
function addPoints(id, delta, reason = '') {
  const s = state.students.find(x => x.id === id);
  if (!s) return;

  const oldTop = getTopId();
  snapshot();

  let actualDelta = delta;
  let extraMsg = '';

  if (delta < 0) {
    const before = s.points;
    const absReq = Math.abs(delta);
    if (before <= 0) {
      undoSnapshot = null;
      showToast(`رصيد ${s.name} صفر بالفعل، لم يتم خصم شيء`);
      playNegative();
      return;
    }
    if (absReq > before) {
      actualDelta = -before;
      const unapplied = absReq - before;
      extraMsg = ` (معاه ${before} بس، اتخصم ${before} من ${absReq} — فيه ${unapplied} مش محسوبين)`;
      s.points = 0;
    } else {
      s.points = before + delta;
    }
  } else {
    s.points += delta;
  }

  state.logs.unshift({
    id: uid(),
    studentId: s.id,
    studentName: s.name,
    requested: delta,
    actual: actualDelta,
    reason: reason || (delta >= 0 ? 'إضافة نقاط' : 'خصم نقاط'),
    time: Date.now()
  });
  state.logs = state.logs.slice(0, 300);

  saveState();

  const newTop = getTopId();
  if (delta > 0) playPositive();
  else if (delta < 0) playNegative();

  if (oldTop && newTop && oldTop !== newTop) {
    const ns = state.students.find(x => x.id === newTop);
    confettiBurst({ particleCount: 130, spread: 100 });
    showToast(`👑 المتصدر الجديد: ${ns?.name || ''}${extraMsg}`, true);
  } else {
    showToast(`${actualDelta > 0 ? '+' : ''}${actualDelta} لـ ${s.name}${reason ? ' • ' + reason : ''}${extraMsg}`, true);
  }
  renderAll();
}

/* ================= Archive / Restore ================= */
function archiveStudent(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  s.archived = true;
  saveState();
  showToast(`📦 تم أرشفة ${s.name} (بياناته محفوظة)`);
  renderAll();
}
function restoreStudent(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  s.archived = false;
  saveState();
  showToast(`♻️ تم استرجاع ${s.name} بنقاطه السابقة`);
  renderAll();
}

/* ================= Homework: Add New (+Total) & Submit (+Done) ================= */
function openAddHwModal() { $('#hw-modal').classList.remove('hidden'); }
function closeAddHwModal() { $('#hw-modal').classList.add('hidden'); }

// 1) إضافة واجب جديد لمجموعة كاملة (يزيد الإجمالي: 9/10 -> 9/11)
function addGroupHomework() {
  const group = Number($('#hw-group').value);
  const targets = state.students.filter(s => s.group === group && !s.archived);
  if (!targets.length) {
    closeAddHwModal();
    return showToast('لا يوجد طلاب نشطون في هذه المجموعة');
  }
  snapshot();
  targets.forEach(s => { s.hwTotal += 1; });
  saveState();
  closeAddHwModal();
  const sample = targets[0];
  showToast(`📚 تم إضافة واجب جديد للمجموعة ${group} (مثال: ${sample.name} بقى ${sample.hwDone}/${sample.hwTotal})`, true);
  renderAll();
}

// 2) إضافة واجب جديد لطالب واحد (يزيد الإجمالي: 9/10 -> 9/11)
function addHomeworkToStudent(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  snapshot();
  s.hwTotal += 1;
  saveState();
  showToast(`📚 تمت إضافة واجب جديد لـ ${s.name} (${s.hwDone}/${s.hwTotal})`, true);
  renderAll();
}

// 3) تسليم واجب من الطالب (يزيد المنجز: 9/11 -> 10/11)
function markHomeworkDone(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  if (s.hwDone >= s.hwTotal) {
    return showToast('الطالب مخلص كل الواجبات الحالية، لو فيه واجب جديد اضغط ➕ واجب الأول');
  }
  snapshot();
  s.hwDone += 1;
  state.logs.unshift({
    id: uid(),
    studentId: s.id,
    studentName: s.name,
    requested: 0,
    actual: 0,
    reason: `تسليم واجب (${s.hwDone}/${s.hwTotal})`,
    time: Date.now()
  });
  saveState();
  playPositive();
  showToast(`✅ ${s.name} سلّم الواجب (${s.hwDone}/${s.hwTotal})`, true);
  renderAll();
}

/* ================= Render: Dashboard ================= */
function renderDashboard() {
  const active = activeStudents();
  const sorted = sortedStudents();
  const total = active.length;
  const avg = total ? Math.round(active.reduce((a, b) => a + b.points, 0) / total) : 0;
  const hwAvg = total
    ? Math.round(active.reduce((a, b) => a + (b.hwTotal ? b.hwDone / b.hwTotal : 0), 0) / total * 100)
    : 0;

  animateNum($('#stat-total'), total);
  animateNum($('#stat-avg'), avg);
  animateNum($('#stat-completion'), hwAvg);
  $('#stat-completion').innerText = hwAvg + '%';
  $('#stat-top').innerText = sorted[0]?.name || '-';

  renderInsight(sorted, avg);

  $('#dashboard-top-list').innerHTML = sorted.slice(0, 5).map((s, i) => `
    <div class="top-list-item">
      <div class="rank-medal ${i === 0 ? 'g1' : i === 1 ? 'g2' : i === 2 ? 'g3' : ''}">${i + 1}</div>
      <div class="name">${s.name}</div>
      <span class="points-badge">${s.points} نقطة</span>
    </div>
  `).join('') || `<div class="muted">لا يوجد طلاب نشطون</div>`;

  const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6'];
  const avgs = [1, 2, 3, 4].map(g => {
    const gs = active.filter(s => s.group === g);
    return gs.length ? Math.round(gs.reduce((a, b) => a + b.points, 0) / gs.length) : 0;
  });
  const maxAvg = Math.max(...avgs, 1);
  $('#group-battle').innerHTML = avgs.map((v, i) => `
    <div class="battle-row">
      <div class="battle-label"><span>المجموعة ${i + 1}</span><strong>${v} نقطة</strong></div>
      <div class="battle-track">
        <div class="battle-fill" style="width:${Math.round(v / maxAvg * 100)}%; background:${colors[i]}"></div>
      </div>
    </div>
  `).join('');
}

/* ================= Render: Insight ================= */
function renderInsight(sorted, avg) {
  const box = $('#insight-card');
  if (!box) return;
  const active = activeStudents();
  if (!active.length) { box.innerHTML = ''; return; }

  let msg = '', icon = '🧠', actionBtn = '';
  const top = sorted[0];
  const low = [...active].sort((a, b) => a.points - b.points)[0];

  if (top && top.points > avg * 1.5) {
    msg = `الطالب <b>${top.name}</b> متصدر بفارق كبير (${top.points} نقطة). ممكن تمنحه تحفيز إضافي؟`;
    actionBtn = `<button class="btn btn-primary" onclick="addPoints(${top.id},5,'تحفيز المتصدر')">+5 تحفيز</button>`;
  } else if (low && low.points < avg * 0.6) {
    msg = `الطالب <b>${low.name}</b> نقاطه أقل من المتوسط. تقترح نبعتله تحفيز سريع؟`;
    actionBtn = `<button class="btn btn-primary" onclick="addPoints(${low.id},5,'تحفيز المتراجع')">+5 تحفيز</button>`;
  } else {
    msg = `متوسط نقاط الفصل <b>${avg}</b> نقطة. استمر في المتابعة!`;
  }
  box.innerHTML = `<div class="insight-icon">${icon}</div><div>${msg}</div>${actionBtn}`;
}

/* ================= Render: Students + Summary + Archive ================= */
function filterGroup(g, btn) {
  currentGroupFilter = g;
  $$('#group-filters button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderStudents();
}
function renderStudents() {
  const summary = $('#students-summary');
  if (summary) {
    const activeCount = activeStudents().length;
    const archivedCount = archivedStudents().length;
    const groupsCount = new Set(activeStudents().map(s => s.group)).size;
    summary.innerHTML = `
      <span>👥 ${activeCount} طالب نشط</span>
      <span class="dot">•</span>
      <span>📚 ${groupsCount} مجموعات</span>
      <span class="dot">•</span>
      <span>📦 ${archivedCount} مؤرشفين</span>
    `;
  }

  const q = ($('#student-search')?.value || '').trim();
  const tbody = $('#students-tbody');
  if (!tbody) return;

  let filtered = state.students.filter(s => {
    if (currentGroupFilter === 'archived') {
      return s.archived && s.name.includes(q);
    }
    const groupOk = currentGroupFilter === 'all' || s.group === currentGroupFilter;
    return !s.archived && groupOk && s.name.includes(q);
  });

  if (currentGroupFilter === 'archived') {
    filtered.sort((a, b) => b.points - a.points);
    tbody.innerHTML = filtered.map((s) => `
      <tr>
        <td>-</td>
        <td><strong>${s.name}</strong></td>
        <td>المجموعة ${s.group}</td>
        <td><span class="points-badge">${s.points}</span></td>
        <td>${s.hwDone}/${s.hwTotal}</td>
        <td>
          <button class="mini-btn restore" onclick="restoreStudent(${s.id})"><i class="fa-solid fa-rotate-right"></i> استرجاع</button>
          <button class="mini-btn" onclick="viewStudentProfile(${s.id})">تفاصيل</button>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="6">لا يوجد طلاب مؤرشفين</td></tr>`;
    return;
  }

  filtered.sort((a, b) => b.points - a.points);
  tbody.innerHTML = filtered.map((s, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td><strong>${s.name}</strong></td>
      <td>المجموعة ${s.group}</td>
      <td><span class="points-badge">${s.points}</span></td>
      <td>${s.hwDone}/${s.hwTotal}</td>
      <td>
        <button class="mini-btn plus" onclick="addPoints(${s.id},5,'سريع')">+5</button>
        <button class="mini-btn minus" onclick="addPoints(${s.id},-5,'سريع')">-5</button>
        <button class="mini-btn" title="إضافة واجب جديد (يزيد الإجمالي)" onclick="addHomeworkToStudent(${s.id})">➕ واجب</button>
        <button class="mini-btn plus" title="تسليم واجب (يزيد المنجز)" onclick="markHomeworkDone(${s.id})">✅ تسليم</button>
        <button class="mini-btn" onclick="viewStudentProfile(${s.id})">تفاصيل</button>
        <button class="mini-btn archive" title="أرشفة" onclick="archiveStudent(${s.id})"><i class="fa-solid fa-box-archive"></i></button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="6">لا يوجد طلاب مطابقون</td></tr>`;
}

/* ================= Render: Leaderboard ================= */
function renderLeaderboard() {
  const sorted = sortedStudents();
  const podium = $('#podium-container');
  if (podium) {
    podium.innerHTML = `
      <div class="podium-card second">
        <i class="fa-solid fa-medal" style="color:#94a3b8"></i>
        <h4>${sorted[1]?.name || '-'}</h4>
        <span class="points-badge">${sorted[1]?.points || 0} نقطة</span>
      </div>
      <div class="podium-card first">
        <i class="fa-solid fa-crown" style="color:#f59e0b"></i>
        <h4>${sorted[0]?.name || '-'}</h4>
        <span class="points-badge">${sorted[0]?.points || 0} نقطة</span>
      </div>
      <div class="podium-card third">
        <i class="fa-solid fa-award" style="color:#b45309"></i>
        <h4>${sorted[2]?.name || '-'}</h4>
        <span class="points-badge">${sorted[2]?.points || 0} نقطة</span>
      </div>
    `;
  }
  const tbody = $('#leaderboard-tbody');
  if (tbody) {
    tbody.innerHTML = sorted.map((s, i) => {
      const badges = getBadges(s, i + 1).map(b => `<span class="badge">${b.icon} ${b.label}</span>`).join('');
      return `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${s.name}</strong></td>
          <td>المجموعة ${s.group}</td>
          <td><span class="points-badge">${s.points}</span></td>
          <td><div class="badges-row">${badges || '-'}</div></td>
        </tr>
      `;
    }).join('');
  }
}

/* ================= Render: Quick Points ================= */
function renderQuickPoints() {
  const tbody = $('#quick-points-tbody');
  if (!tbody) return;
  const active = activeStudents();
  tbody.innerHTML = active.map(s => `
    <tr>
      <td><input type="checkbox" class="student-check" value="${s.id}"></td>
      <td>${s.name}</td>
      <td>المجموعة ${s.group}</td>
      <td><span class="points-badge">${s.points}</span></td>
      <td><input type="number" id="direct-${s.id}" placeholder="+/-" style="width:80px;padding:6px;"></td>
      <td>
        <button class="mini-btn plus" onclick="addPoints(${s.id},5,'سريع')">+5</button>
        <button class="mini-btn minus" onclick="addPoints(${s.id},-5,'سريع')">-5</button>
      </td>
    </tr>
  `).join('') || `<tr><td colspan="6">لا يوجد طلاب نشطون</td></tr>`;
}
function toggleAllChecks(cb) {
  $$('.student-check').forEach(c => c.checked = cb.checked);
}
function bulkPoints(val, reason) {
  const checked = $$('.student-check:checked');
  if (checked.length) {
    checked.forEach(chk => {
      const id = Number(chk.value);
      addPoints(id, val, reason);
    });
  } else {
    activeStudents().forEach(s => addPoints(s.id, val, reason));
  }
}
function applySelectedPoints() {
  const checked = $$('.student-check:checked');
  if (!checked.length) return showToast('اختر طالباً واحداً على الأقل');
  checked.forEach(chk => {
    const id = Number(chk.value);
    const val = Number($(`#direct-${id}`)?.value || 0);
    if (val) addPoints(id, val, 'تعديل مخصص');
  });
}

/* ================= Render: Rewards & Shop ================= */
function renderRewards() {
  const sorted = sortedStudents();
  const cards = $('#rewards-cards');
  if (cards) {
    cards.innerHTML = `
      <div class="reward-box"><h4>🥇 الأول</h4><h2>${sorted[0]?.name || '-'}</h2><span class="points-badge">${state.rewards.first} نقطة</span></div>
      <div class="reward-box"><h4>🥈 الثاني</h4><h2>${sorted[1]?.name || '-'}</h2><span class="points-badge">${state.rewards.second} نقطة</span></div>
      <div class="reward-box"><h4>🥉 الثالث</h4><h2>${sorted[2]?.name || '-'}</h2><span class="points-badge">${state.rewards.third} نقطة</span></div>
    `;
  }
  const active = activeStudents();
  const sel = $('#shop-student');
  if (sel) {
    sel.innerHTML = active.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    if (!active.some(s => s.id === state.activeShopStudent) && active[0]) {
      state.activeShopStudent = active[0].id;
    }
    sel.value = state.activeShopStudent;
  }
  const badge = $('#shop-balance-badge');
  const activeStudent = state.students.find(s => s.id === state.activeShopStudent);
  if (badge) badge.innerText = `${activeStudent?.points || 0} نقطة`;

  const grid = $('#shop-grid');
  if (grid) {
    grid.innerHTML = state.shop.map(item => {
      const can = activeStudent && activeStudent.points >= item.cost;
      return `
        <div class="shop-item">
          <div class="icon">${item.icon}</div>
          <h4>${item.name}</h4>
          <div class="desc">${item.desc}</div>
          <div class="cost">${item.cost} نقطة</div>
          <button class="btn btn-primary" ${can ? '' : 'disabled'} onclick="buyItem('${item.id}')">شراء</button>
        </div>
      `;
    }).join('');
  }
  renderPurchases();
}
function onShopStudentChange(id) {
  state.activeShopStudent = Number(id);
  saveState();
  renderRewards();
}
function buyItem(itemId) {
  const item = state.shop.find(i => i.id === itemId);
  const s = state.students.find(x => x.id === state.activeShopStudent);
  if (!item || !s) return;
  if (s.points < item.cost) return showToast('نقاط غير كافية');
  s.points -= item.cost;
  const code = 'CP-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  s.purchases = s.purchases || [];
  s.purchases.push({ name: item.name, cost: item.cost, code, date: new Date().toLocaleDateString('ar-EG') });
  state.logs.unshift({
    id: uid(),
    studentId: s.id,
    studentName: s.name,
    requested: -item.cost,
    actual: -item.cost,
    reason: `شراء من المتجر: ${item.name} (${code})`,
    time: Date.now()
  });
  saveState();
  confettiBurst({ particleCount: 80 });
  showToast(`🎉 تم الشراء! كودك: ${code}`);
  renderAll();
}
function renderPurchases() {
  const box = $('#purchased-list');
  if (!box) return;
  const s = state.students.find(x => x.id === state.activeShopStudent);
  const list = s?.purchases || [];
  box.innerHTML = list.length
    ? list.map(p => `
        <div class="purchase-row">
          <span>${p.name}</span>
          <span class="code-badge">${p.code}</span>
          <span>${p.cost} نقطة</span>
          <span class="muted">${p.date}</span>
        </div>
      `).join('')
    : `<div class="muted">لا توجد مشتريات لهذا الطالب بعد.</div>`;
}

/* ================= Render: Wheel ================= */
function buildWheel() {
  const wheel = $('#wheel');
  if (!wheel) return;
  const step = 360 / WHEEL_SEGMENTS.length;
  const stops = WHEEL_SEGMENTS.map((seg, i) => `${seg.color} ${i * step}deg ${(i + 1) * step}deg`).join(', ');
  wheel.style.background = `conic-gradient(${stops})`;
  wheel.innerHTML = WHEEL_SEGMENTS.map((seg, i) => {
    const angle = i * step + step / 2;
    const rad = (angle - 90) * Math.PI / 180;
    const r = 38;
    const x = 50 + r * Math.cos(rad);
    const y = 50 + r * Math.sin(rad);
    return `<span class="wheel-label" style="left:${x}%; top:${y}%; transform:translate(-50%,-50%)">${seg.label}</span>`;
  }).join('');
}
function setWheelStudent(id) {
  state.activeWheelStudent = Number(id);
  saveState();
}
function spinWheel() {
  if (spinning) return;
  const s = state.students.find(x => x.id === state.activeWheelStudent);
  if (!s || s.archived) return showToast('اختر طالباً نشطاً أولاً');
  spinning = true;
  $('#spin-btn').disabled = true;

  const idx = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
  const seg = WHEEL_SEGMENTS[idx];
  const center = idx * SEG + SEG / 2;
  const target = 360 * 5 + (360 - center);
  wheelRotation += target;
  const wheel = $('#wheel');
  if (wheel) wheel.style.transform = `rotate(${wheelRotation}deg)`;

  setTimeout(() => {
    spinning = false;
    $('#spin-btn').disabled = false;
    const result = $('#wheel-result');
    if (seg.pts > 0) {
      addPoints(s.id, seg.pts, 'عجلة الحظ');
      if (result) result.innerText = `🎉 ${s.name} حصل على +${seg.pts} نقطة!`;
      confettiBurst({ particleCount: 100 });
    } else {
      if (result) result.innerText = `😅 حظ أوفر لـ ${s.name}، لا نقاط هذه المرة.`;
    }
  }, 4200);
}

/* ================= Render: Logs ================= */
function renderLogs() {
  const sel = $('#log-filter-student');
  if (sel) {
    const cur = sel.value || 'all';
    sel.innerHTML = `<option value="all">كل الطلاب</option>` +
      state.students.map(s => `<option value="${s.id}">${s.name}${s.archived ? ' (مؤرشف)' : ''}</option>`).join('');
    sel.value = cur;
  }
  const tbody = $('#logs-tbody');
  if (!tbody) return;
  const filterId = sel?.value || 'all';
  const list = state.logs.filter(l => filterId === 'all' || l.studentId === Number(filterId));

  tbody.innerHTML = list.slice(0, 100).map(l => {
    const isPos = l.actual >= 0;
    const badge = l.requested === 0
      ? `<span class="points-badge">واجب</span>`
      : `<span class="points-badge ${isPos ? '' : 'neg'}">${isPos ? '+' : ''}${l.actual}${l.actual !== l.requested ? ` (طُلب ${l.requested})` : ''}</span>`;
    return `
      <tr>
        <td style="font-size:12px;color:var(--muted)">${fmtTime(l.time)}</td>
        <td><strong>${l.studentName}</strong></td>
        <td>${badge}</td>
        <td>${l.reason}</td>
      </tr>
    `;
  }).join('') || `<tr><td colspan="4">لا توجد عمليات مسجلة بعد</td></tr>`;
}

/* ================= Render: Reports ================= */
function renderReports() {
  const active = activeStudents();
  const total = active.length || 1;
  const hw = Math.round(active.reduce((a, b) => a + (b.hwTotal ? b.hwDone / b.hwTotal : 0), 0) / total * 100);
  const sum = Math.round(active.reduce((a, b) => a + (b.sumTotal ? b.sumDone / b.sumTotal : 0), 0) / total * 100);

  const hwEl = $('#circle-hw');
  if (hwEl) { hwEl.style.setProperty('--p', hw); hwEl.querySelector('span').innerText = hw + '%'; }
  const sumEl = $('#circle-sum');
  if (sumEl) { sumEl.style.setProperty('--p', sum); sumEl.querySelector('span').innerText = sum + '%'; }

  const canvas = $('#groupsChart');
  if (canvas && window.Chart) {
    const avgs = [1, 2, 3, 4].map(g => {
      const gs = active.filter(s => s.group === g);
      return gs.length ? Math.round(gs.reduce((a, b) => a + b.points, 0) / gs.length) : 0;
    });
    if (groupsChart) groupsChart.destroy();
    groupsChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['المجموعة 1', 'المجموعة 2', 'المجموعة 3', 'المجموعة 4'],
        datasets: [{
          label: 'متوسط النقاط',
          data: avgs,
          backgroundColor: ['#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6'],
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }
}

/* ================= Render: Rules ================= */
function renderRules() {
  const tbody = $('#rules-tbody');
  if (!tbody) return;
  tbody.innerHTML = state.rules.map((r, idx) => `
    <tr>
      <td>${r.reason}</td>
      <td><span class="points-badge ${r.points < 0 ? 'neg' : ''}">${r.points > 0 ? '+' : ''}${r.points}</span></td>
      <td><button class="mini-btn minus" onclick="deleteRule(${idx})">حذف</button></td>
    </tr>
  `).join('');
}
function addRule() {
  const reason = $('#new-rule-reason').value.trim();
  const points = Number($('#new-rule-points').value);
  if (!reason || !points) return showToast('أدخل السبب والنقاط بشكل صحيح');
  state.rules.push({ reason, points });
  $('#new-rule-reason').value = '';
  $('#new-rule-points').value = '';
  saveState();
  showToast('تمت إضافة القاعدة');
  renderRules();
}
function deleteRule(idx) {
  state.rules.splice(idx, 1);
  saveState();
  showToast('تم حذف القاعدة');
  renderRules();
}

/* ================= Render: Profile ================= */
function viewStudentProfile(id) {
  state.activeProfileId = id;
  saveState();
  goView('profile');
}
function renderProfile() {
  const s = state.students.find(x => x.id === state.activeProfileId) || activeStudents()[0] || state.students[0];
  if (!s) return;
  const sorted = sortedStudents();
  const rank = sorted.findIndex(x => x.id === s.id) + 1;
  const badges = getBadges(s, rank || 99);
  const studentLogs = state.logs.filter(l => l.studentId === s.id).slice(0, 8);

  const el = $('#student-profile-view');
  if (!el) return;
  el.innerHTML = `
    <div class="profile-head">
      <div class="profile-avatar">${s.name[0]}</div>
      <div>
        <h2>${s.name} ${s.archived ? '<span class="badge">📦 مؤرشف</span>' : ''}</h2>
        <p class="muted">المجموعة ${s.group} ${s.archived ? '' : '• الترتيب #' + rank}</p>
        <div class="badges-row">${badges.map(b => `<span class="badge">${b.icon} ${b.label}</span>`).join('')}</div>
      </div>
    </div>
    <div class="stats-grid">
      <div class="stat-card blue"><div><span>إجمالي النقاط</span><h3>${s.points}</h3></div></div>
      <div class="stat-card green"><div><span>الواجبات</span><h3>${s.hwDone}/${s.hwTotal}</h3></div></div>
      <div class="stat-card purple"><div><span>التلخيص</span><h3>${s.sumDone}/${s.sumTotal}</h3></div></div>
      <div class="stat-card orange"><div><span>أيام متتالية</span><h3>${s.streak} 🔥</h3></div></div>
    </div>
    <div class="profile-actions">
      ${s.archived
        ? `<button class="btn btn-primary" onclick="restoreStudent(${s.id});renderProfile()">♻️ استرجاع الطالب</button>`
        : `
          <button class="btn btn-primary" onclick="addPoints(${s.id},5,'تحفيز من الملف')">+5 نقطة</button>
          <button class="btn btn-secondary" onclick="addHomeworkToStudent(${s.id});renderProfile()">➕ واجب جديد</button>
          <button class="btn btn-secondary" onclick="markHomeworkDone(${s.id});renderProfile()">✅ تسليم واجب</button>
          <button class="btn btn-secondary" onclick="archiveStudent(${s.id});renderProfile()">📦 أرشفة</button>
        `}
      <button class="btn btn-secondary" onclick="openCert(${s.id})"><i class="fa-solid fa-certificate"></i> شهادة تكريم</button>
      <button class="btn btn-secondary" onclick="openWhatsApp(${s.id})"><i class="fa-brands fa-whatsapp"></i> تقرير واتساب</button>
    </div>
    <div class="radar-box"><canvas id="radarChart"></canvas></div>
    <h4 class="sub-title">📜 آخر عمليات الطالب</h4>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>الوقت</th><th>التغيير</th><th>السبب</th></tr></thead>
        <tbody>
          ${studentLogs.length ? studentLogs.map(l => `
            <tr>
              <td style="font-size:12px;color:var(--muted)">${fmtTime(l.time)}</td>
              <td><span class="points-badge ${l.actual >= 0 ? '' : 'neg'}">${l.requested === 0 ? 'واجب' : (l.actual > 0 ? '+' : '') + l.actual}</span></td>
              <td>${l.reason}</td>
            </tr>
          `).join('') : `<tr><td colspan="3">لا توجد عمليات بعد</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
  const canvas = $('#radarChart');
  if (canvas && window.Chart) {
    if (radarChart) radarChart.destroy();
    radarChart = new Chart(canvas, {
      type: 'radar',
      data: {
        labels: ['الواجبات', 'التلخيص', 'السلوك', 'الحضور', 'التفاعل'],
        datasets: [{
          label: s.name,
          data: [
            Math.round(s.hwDone / (s.hwTotal || 1) * 100),
            Math.round(s.sumDone / (s.sumTotal || 1) * 100),
            85,
            90,
            Math.min(100, s.points / 2)
          ],
          backgroundColor: 'rgba(59,130,246,.25)',
          borderColor: '#3b82f6',
          pointBackgroundColor: '#3b82f6'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20, backdropColor: 'transparent' } } }
      }
    });
  }
}

/* ================= Add Student ================= */
function openAddStudentModal() { $('#student-modal').classList.remove('hidden'); }
function closeAddStudentModal() { $('#student-modal').classList.add('hidden'); }
function addStudent() {
  const name = $('#new-student-name').value.trim();
  const group = Number($('#new-student-group').value);
  if (!name) return showToast('اكتب اسم الطالب');
  state.students.push({
    id: uid(), name, group, points: 0,
    hwDone: 0, hwTotal: 10, sumDone: 0, sumTotal: 10,
    streak: 0, archived: false, purchases: []
  });
  $('#new-student-name').value = '';
  closeAddStudentModal();
  saveState();
  showToast(`تم إضافة الطالب ${name}`);
  renderAll();
}

/* ================= QR ================= */
function openQR() {
  const sel = $('#qr-student');
  if (sel) {
    sel.innerHTML = activeStudents().map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  }
  $('#qr-modal').classList.remove('hidden');
  setQRTarget(sel ? sel.value : '');
}
function closeQR() { $('#qr-modal').classList.add('hidden'); }
function setQRTarget(id) {
  const s = state.students.find(x => x.id === Number(id)) || activeStudents()[0];
  if (!s) return;
  const box = $('#qr-box');
  box.innerHTML = '';
  const info = `CenterPlus|${s.id}|${s.name}|${s.points}`;
  if (window.QRCode) {
    new QRCode(box, { text: info, width: 180, height: 180 });
  } else {
    box.innerText = info;
  }
  const infoEl = $('#qr-info');
  if (infoEl) infoEl.innerText = `${s.name} — ${s.points} نقطة`;
}

/* ================= Certificate ================= */
function openCert(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  const sorted = sortedStudents();
  const rank = sorted.findIndex(x => x.id === id) + 1;
  const box = $('#cert-print');
  box.innerHTML = `
    <div class="cert">
      <div class="cert-border">
        <div class="cert-seal">🏆</div>
        <h2>شهادة تكريم</h2>
        <p>تشهد إدارة CenterPlus بأن الطالب</p>
        <h1>${s.name}</h1>
        <p>قد حصل على المركز <b>#${rank || '-'}</b> برصيد <b>${s.points}</b> نقطة</p>
        <p>نظراً لتميزه والتزامه، نتمنى له مزيداً من التوفيق.</p>
        <div class="cert-date">${new Date().toLocaleDateString('ar-EG')}</div>
        <div class="cert-sign">إدارة المركز</div>
      </div>
    </div>
  `;
  $('#cert-modal').classList.remove('hidden');
  confettiBurst({ particleCount: 70 });
}
function closeCert() { $('#cert-modal').classList.add('hidden'); }
function printCert() { window.print(); }

/* ================= WhatsApp Report ================= */
function openWhatsApp(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  const sorted = sortedStudents();
  const rank = sorted.findIndex(x => x.id === id) + 1;
  const msg = encodeURIComponent(
    `📊 تقرير الطالب: ${s.name}\n` +
    `🏆 الترتيب: #${rank || '-'}\n` +
    `⭐ النقاط: ${s.points}\n` +
    `📚 الواجبات: ${s.hwDone}/${s.hwTotal}\n` +
    `📝 التلخيص: ${s.sumDone}/${s.sumTotal}\n` +
    `🔥 أيام متتالية: ${s.streak}\n` +
    `— CenterPlus`
  );
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}

/* ================= Export / Import ================= */
function exportData() {
  const data = JSON.stringify(state, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `centerplus-backup-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📥 تم تصدير النسخة الاحتياطية');
}
function importData(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (parsed && Array.isArray(parsed.students)) {
        state = { ...DEFAULT_STATE, ...parsed };
        saveState();
        applyTheme();
        renderAll();
        showToast('✅ تم استيراد البيانات بنجاح');
      } else {
        showToast('❌ الملف غير صالح');
      }
    } catch (err) {
      showToast('❌ فشل قراءة الملف');
    }
    e.target.value = '';
  };
  reader.readAsText(file);
}

/* ================= Live Session ================= */
function openLive() {
  liveGroup = 'all';
  const sel = $('#live-group');
  if (sel) sel.value = 'all';
  $('#live-overlay').classList.remove('hidden');
  renderLive();
}
function closeLive() { $('#live-overlay').classList.add('hidden'); }
function setLiveGroup(v) { liveGroup = v; renderLive(); }
function renderLive() {
  const grid = $('#live-grid');
  if (!grid) return;
  const list = activeStudents().filter(s => liveGroup === 'all' || s.group === Number(liveGroup));
  grid.innerHTML = list.map(s => `
    <div class="live-card" id="live-card-${s.id}">
      <div class="live-avatar">${s.name[0]}</div>
      <div class="live-name">${s.name}</div>
      <div class="live-points">${s.points}</div>
      <div class="live-btns">
        <button onclick="liveAdd(${s.id},5)">+5</button>
        <button onclick="liveAdd(${s.id},10)">+10</button>
        <button onclick="liveAdd(${s.id},-5)">-5</button>
      </div>
    </div>
  `).join('') || `<div class="muted">لا يوجد طلاب نشطون في هذه المجموعة</div>`;
}
function liveAdd(id, delta) {
  addPoints(id, delta, 'حصة مباشرة');
  const card = $(`#live-card-${id}`);
  if (card) {
    card.classList.remove('flash-pos', 'flash-neg');
    void card.offsetWidth;
    card.classList.add(delta >= 0 ? 'flash-pos' : 'flash-neg');
  }
  renderLive();
}

/* ================= Rewards Save ================= */
function saveRewards() {
  state.rewards.first = Number($('#reward-1').value) || 500;
  state.rewards.second = Number($('#reward-2').value) || 300;
  state.rewards.third = Number($('#reward-3').value) || 100;
  saveState();
  showToast('تم حفظ إعدادات المكافآت');
  renderRewards();
}

/* ================= Navigation Binding ================= */
$$('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => goView(btn.dataset.view));
});

/* ================= Render All ================= */
function renderAll() {
  renderDashboard();
  renderStudents();
  renderLeaderboard();
  renderQuickPoints();
  renderRewards();
  buildWheel();
  const ws = $('#wheel-student');
  if (ws) {
    const active = activeStudents();
    ws.innerHTML = active.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    if (!active.some(s => s.id === state.activeWheelStudent) && active[0]) {
      state.activeWheelStudent = active[0].id;
    }
    ws.value = state.activeWheelStudent;
  }
  renderLogs();
  renderReports();
  renderRules();
  renderProfile();
  updateSoundIcon();
}

/* ================= Init ================= */
applyTheme();
updateSoundIcon();
renderAll();