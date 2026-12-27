/* ================= Utils ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const uid = () => Date.now() + Math.floor(Math.random() * 1000);
const fmtTime = (ts) => new Date(ts).toLocaleString('ar-EG');

/* ================= Default Data (25 Students) ================= */
const BASE_STUDENTS = [
  { id: 1, name: "محمود وجيه", group: 1, points: 185, hwDone: 9, hwTotal: 10, sumDone: 8, sumTotal: 10, streak: 5 },
  { id: 2, name: "أدم حسن", group: 1, points: 172, hwDone: 8, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3 },
  { id: 3, name: "محمد علي", group: 1, points: 160, hwDone: 7, hwTotal: 10, sumDone: 8, sumTotal: 10, streak: 2 },
  { id: 4, name: "عبدالله محمود", group: 1, points: 155, hwDone: 8, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 4 },
  { id: 5, name: "مروان طارق", group: 1, points: 140, hwDone: 6, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2 },
  { id: 6, name: "حمزة أشرف", group: 1, points: 118, hwDone: 5, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 1 },
  { id: 7, name: "عمر أشرف", group: 2, points: 178, hwDone: 9, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 4 },
  { id: 8, name: "زياد مصطفى", group: 2, points: 165, hwDone: 7, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3 },
  { id: 9, name: "كريم حاتم", group: 2, points: 152, hwDone: 8, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 2 },
  { id: 10, name: "طه إبراهيم", group: 2, points: 134, hwDone: 6, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2 },
  { id: 11, name: "أنس سامي", group: 2, points: 110, hwDone: 5, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1 },
  { id: 12, name: "يحيى شريف", group: 2, points: 95, hwDone: 4, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1 },
  { id: 13, name: "محمود عبدالرحمن", group: 3, points: 190, hwDone: 10, hwTotal: 10, sumDone: 9, sumTotal: 10, streak: 6 },
  { id: 14, name: "مصطفى حسين", group: 3, points: 168, hwDone: 8, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3 },
  { id: 15, name: "آدم وليد", group: 3, points: 148, hwDone: 7, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2 },
  { id: 16, name: "سيف أحمد", group: 3, points: 130, hwDone: 6, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 1 },
  { id: 17, name: "رامي ياسر", group: 3, points: 105, hwDone: 5, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 1 },
  { id: 18, name: "معاذ صلاح", group: 3, points: 88, hwDone: 4, hwTotal: 10, sumDone: 3, sumTotal: 10, streak: 0 },
  { id: 19, name: "خالد منصور", group: 4, points: 175, hwDone: 9, hwTotal: 10, sumDone: 8, sumTotal: 10, streak: 4 },
  { id: 20, name: "إسلام عادل", group: 4, points: 162, hwDone: 8, hwTotal: 10, sumDone: 7, sumTotal: 10, streak: 3 },
  { id: 21, name: "فارس عمرو", group: 4, points: 144, hwDone: 7, hwTotal: 10, sumDone: 6, sumTotal: 10, streak: 2 },
  { id: 22, name: "بلال نبيل", group: 4, points: 125, hwDone: 6, hwTotal: 10, sumDone: 5, sumTotal: 10, streak: 2 },
  { id: 23, name: "سليم رضا", group: 4, points: 102, hwDone: 5, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1 },
  { id: 24, name: "نوح هاني", group: 4, points: 84, hwDone: 4, hwTotal: 10, sumDone: 4, sumTotal: 10, streak: 1 },
  { id: 25, name: "زين مجدي", group: 4, points: 70, hwDone: 3, hwTotal: 10, sumDone: 3, sumTotal: 10, streak: 0 }
];

function makeStudent(base) {
  return {
    ...base,
    archived: false,
    purchases: [],
    attendance: {},
    subscription: { due: 300, paid: 0, status: 'unpaid', method: '', paidDate: '', note: '' },
    monthlyFullBonusGiven: false
  };
}

const DEFAULT_STATE = {
  theme: 'dark',
  soundOn: true,
  rewards: { first: 500, second: 300, third: 100 },
  activeShopStudent: 1,
  activeWheelStudent: 1,
  activeProfileId: 1,
  totalSessions: 8,
  defaultSubscription: 300,
  currentMonth: { id: '2026-12', label: 'ديسمبر 2026', totalSessions: 8 },
  monthlyArchives: [],
  students: BASE_STUDENTS.map(makeStudent),
  rules: [
    { reason: "حل الواجب", points: 5 },
    { reason: "عمل التلخيص", points: 10 },
    { reason: "مشاركة / إجابة مميزة", points: 5 },
    { reason: "سلوك جيد / موقف إيجابي", points: 5 },
    { reason: "عدم حل الواجب", points: -5 },
    { reason: "عدم عمل التلخيص", points: -10 },
    { reason: "غياب", points: -10 },
    { reason: "تأخير عن الحصة", points: -3 }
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

const STORAGE_KEY = 'centerplus_v8';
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

/* ================= Persistence ================= */
function normalizeStudent(s) {
  return {
    archived: false,
    purchases: [],
    attendance: {},
    monthlyFullBonusGiven: false,
    ...s,
    subscription: {
      due: DEFAULT_STATE.defaultSubscription,
      paid: 0,
      status: 'unpaid',
      method: '',
      paidDate: '',
      note: '',
      ...(s.subscription || {})
    }
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return {
      ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
      ...parsed,
      rewards: { ...DEFAULT_STATE.rewards, ...(parsed.rewards || {}) },
      currentMonth: { ...DEFAULT_STATE.currentMonth, ...(parsed.currentMonth || {}) },
      monthlyArchives: Array.isArray(parsed.monthlyArchives) ? parsed.monthlyArchives : [],
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      students: Array.isArray(parsed.students) ? parsed.students.map(normalizeStudent) : DEFAULT_STATE.students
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
let currentPaymentFilter = 'all';
let liveGroup = 'all';
let wheelRotation = 0;
let spinning = false;
let activePaymentStudentId = null;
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
    o.type = type; o.frequency.value = freq; g.gain.value = vol;
    o.connect(g); g.connect(audioCtx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}
function playPositive() { playTone(660, 0.1); setTimeout(() => playTone(880, 0.12), 90); }
function playNegative() { playTone(200, 0.2, 'sawtooth', 0.04); }

/* ================= Confetti & Animation ================= */
function confettiBurst(opts = {}) {
  if (typeof confetti !== 'function') return;
  confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 }, colors: ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6'], ...opts });
}
function animateNum(el, to, dur = 500) {
  if (!el) return;
  const token = (animTokens.get(el) || 0) + 1;
  animTokens.set(el, token);
  const from = Number(el.dataset.val ?? to);
  el.dataset.val = to;
  if (from === to || !$('#view-dashboard')?.classList.contains('active')) { el.innerText = to; return; }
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
  state.students = undoSnapshot; undoSnapshot = null;
  saveState();
  showToast('↩ تم التراجع عن آخر عملية');
  renderAll();
}

/* ================= Navigation ================= */
const NAV_META = {
  dashboard: ['لوحة التحكم', 'ملخص سريع عن أداء طلابك اليوم'],
  students: ['الطلاب', 'إدارة الطلاب والمجموعات والأرشفة'],
  attendance: ['الحضور والغياب', 'تحضير 8 حصص شهرياً ومتابعة الانتظام'],
  payments: ['المدفوعات والاشتراكات', 'مين دفع ومين لا + أرشفة الشهور'],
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
function activeStudents() { return state.students.filter(s => !s.archived); }
function archivedStudents() { return state.students.filter(s => s.archived); }
function sortedStudents() { return [...activeStudents()].sort((a, b) => b.points - a.points); }
function getTopId() { return sortedStudents()[0]?.id || null; }
function logAction(student, requested, actual, reason) {
  state.logs.unshift({ id: uid(), studentId: student.id, studentName: student.name, requested, actual, reason, time: Date.now() });
  state.logs = state.logs.slice(0, 300);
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
function getAttendanceStats(s) {
  const total = state.totalSessions || 8;
  let present = 0, absent = 0, late = 0, excused = 0;
  for (let i = 1; i <= total; i++) {
    const st = s.attendance?.[i];
    if (st === 'present') present++;
    else if (st === 'absent') absent++;
    else if (st === 'late') late++;
    else if (st === 'excused') excused++;
  }
  const pct = Math.round((present + late * 0.5) / total * 100);
  return { present, absent, late, excused, total, pct };
}
function hasConsecutiveAbsences(s) {
  const total = state.totalSessions || 8;
  for (let i = 1; i < total; i++) {
    if (s.attendance?.[i] === 'absent' && s.attendance?.[i + 1] === 'absent') return true;
  }
  return false;
}
function recalcSubscriptionStatus(s) {
  const sub = s.subscription || { due: 0, paid: 0 };
  if (!sub.due) sub.status = 'paid';
  else if (sub.paid >= sub.due) sub.status = 'paid';
  else if (sub.paid > 0) sub.status = 'partial';
  else sub.status = 'unpaid';
  s.subscription = sub;
}

/* ================= Points & Attendance Actions ================= */
function addPoints(id, delta, reason = '') {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  const oldTop = getTopId();
  snapshot();
  let actualDelta = delta, extraMsg = '';
  if (delta < 0) {
    const before = s.points, absReq = Math.abs(delta);
    if (before <= 0) {
      undoSnapshot = null;
      showToast(`رصيد ${s.name} صفر بالفعل، لم يتم خصم شيء`);
      playNegative(); return;
    }
    if (absReq > before) {
      actualDelta = -before;
      extraMsg = ` (معاه ${before} بس، اتخصم ${before} من ${absReq})`;
      s.points = 0;
    } else s.points = before + delta;
  } else s.points += delta;

  logAction(s, delta, actualDelta, reason || (delta >= 0 ? 'إضافة نقاط' : 'خصم نقاط'));
  saveState();
  const newTop = getTopId();
  if (delta > 0) playPositive(); else if (delta < 0) playNegative();
  if (oldTop && newTop && oldTop !== newTop) {
    const ns = state.students.find(x => x.id === newTop);
    confettiBurst({ particleCount: 130, spread: 100 });
    showToast(`👑 المتصدر الجديد: ${ns?.name || ''}${extraMsg}`, true);
  } else {
    showToast(`${actualDelta > 0 ? '+' : ''}${actualDelta} لـ ${s.name}${reason ? ' • ' + reason : ''}${extraMsg}`, true);
  }
  renderAll();
}

function attLabel(st) {
  return st === 'present' ? 'حاضر ✅' : st === 'absent' ? 'غايب ❌' : st === 'late' ? 'متأخر ⏰' : st === 'excused' ? 'إذن 📝' : 'غير محدد';
}
function attIcon(st) {
  return st === 'present' ? '✅' : st === 'absent' ? '❌' : st === 'late' ? '⏰' : st === 'excused' ? '📝' : '-';
}
function setAttendance(studentId, session, status) {
  const s = state.students.find(x => x.id === studentId);
  if (!s) return;
  snapshot();
  s.attendance = s.attendance || {};
  const prev = s.attendance[session];
  s.attendance[session] = status;
  let delta = 0, reason = '';
  if (status === 'absent' && prev !== 'absent') { delta = -10; reason = `غياب حصة ${session}`; }
  else if (status === 'late' && prev !== 'late') { delta = -3; reason = `تأخير حصة ${session}`; }
  else if (prev === 'absent' && status !== 'absent') { delta = 10; reason = `تعديل غياب حصة ${session}`; }
  else if (prev === 'late' && status !== 'late') { delta = 3; reason = `إلغاء تأخير حصة ${session}`; }
  if (delta !== 0) {
    s.points = Math.max(0, s.points + delta);
    logAction(s, delta, delta, reason);
    if (delta > 0) playPositive(); else playNegative();
  }
  const stats = getAttendanceStats(s);
  if (stats.present === stats.total && !s.monthlyFullBonusGiven) {
    s.points += 20; s.monthlyFullBonusGiven = true;
    logAction(s, 20, 20, 'بونص حضور مثالي 8/8 حصص');
    confettiBurst({ particleCount: 70 });
    showToast(`🏅 ${s.name} حضر كل الحصص (8/8) وحصل على +20 بونص!`);
  } else showToast(`تم تسجيل ${s.name}: ${attLabel(status)} في حصة ${session}`);
  saveState(); renderAll();
}
function markAllPresent() {
  const session = Number($('#att-session-select').value);
  const groupVal = $('#att-group-select').value;
  const targets = activeStudents().filter(s => groupVal === 'all' || s.group === Number(groupVal));
  if (!targets.length) return showToast('لا يوجد طلاب في هذه المجموعة');
  snapshot();
  targets.forEach(s => { s.attendance = s.attendance || {}; s.attendance[session] = 'present'; });
  saveState();
  showToast(`✅ تم تحضير ${targets.length} طالب كـ «حاضر» في الحصة ${session}`);
  renderAll();
}
function cycleAttendance(studentId, session) {
  const s = state.students.find(x => x.id === studentId);
  if (!s) return;
  const order = [null, 'present', 'absent', 'late', 'excused'];
  const cur = s.attendance?.[session] || null;
  const next = order[(order.indexOf(cur) + 1) % order.length];
  if (next === null) {
    snapshot();
    const prev = s.attendance?.[session];
    delete s.attendance[session];
    if (prev === 'absent') { s.points = Math.min(9999, s.points + 10); logAction(s, 10, 10, `مسح غياب حصة ${session}`); }
    else if (prev === 'late') { s.points = Math.min(9999, s.points + 3); logAction(s, 3, 3, `مسح تأخير حصة ${session}`); }
    saveState(); renderAll();
  } else setAttendance(studentId, session, next);
}

/* ================= Payments & Rollover ================= */
function openPaymentModal(studentId) {
  const s = state.students.find(x => x.id === studentId);
  if (!s) return;
  activePaymentStudentId = studentId;
  $('#payment-student-label').innerText = `الطالب: ${s.name} — المجموعة ${s.group}`;
  $('#pay-due-input').value = s.subscription?.due ?? state.defaultSubscription;
  $('#pay-amount-input').value = s.subscription?.paid || 0;
  $('#pay-method-input').value = s.subscription?.method || 'كاش';
  $('#pay-note-input').value = s.subscription?.note || '';
  $('#payment-modal').classList.remove('hidden');
}
function closePaymentModal() { $('#payment-modal').classList.add('hidden'); }
function savePayment() {
  const s = state.students.find(x => x.id === activePaymentStudentId);
  if (!s) return;
  const due = Math.max(0, Number($('#pay-due-input').value) || 0);
  const paid = Math.max(0, Number($('#pay-amount-input').value) || 0);
  const method = $('#pay-method-input').value;
  const note = $('#pay-note-input').value.trim();
  snapshot();
  s.subscription = { due, paid, method, note, paidDate: new Date().toLocaleDateString('ar-EG'), status: 'unpaid' };
  recalcSubscriptionStatus(s);
  logAction(s, 0, 0, `تحديث الاشتراك: مدفوع ${paid} من ${due} ج (${method})`);
  saveState(); closePaymentModal();
  showToast(`💳 تم حفظ الدفع لـ ${s.name}`);
  renderAll();
}
function saveDefaultSubscription() {
  const val = Number($('#default-sub-input').value) || 300;
  state.defaultSubscription = val;
  saveState(); showToast(`تم حفظ قيمة الاشتراك الافتراضية: ${val} ج`);
}
function filterPayment(status, btn) {
  currentPaymentFilter = status;
  $$('#payment-filters button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderPayments();
}
function sendPaymentReminder(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  const sub = s.subscription || { due: 0, paid: 0 };
  const remaining = Math.max(0, (sub.due || 0) - (sub.paid || 0));
  const msg = encodeURIComponent(`أهلاً ولي أمر الطالب ${s.name} 👋\nتذكير بسداد اشتراك شهر ${state.currentMonth.label}.\nالمطلوب: ${sub.due} ج\nالمدفوع: ${sub.paid} ج\nالمتبقي: ${remaining} ج\n— CenterPlus`);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}
function openReceipt(id) {
  const s = state.students.find(x => x.id === id);
  if (!s) return;
  const sub = s.subscription || { due: 0, paid: 0, method: '-', paidDate: '-' };
  const remaining = Math.max(0, (sub.due || 0) - (sub.paid || 0));
  $('#receipt-print').innerHTML = `
    <div class="cert"><div class="cert-border">
      <div class="cert-seal">🧾</div>
      <h2>إيصال دفع اشتراك</h2>
      <p>شهر: <b>${state.currentMonth.label}</b></p>
      <h1>${s.name}</h1>
      <p>المجموعة: <b>${s.group}</b></p>
      <p>المطلوب: <b>${sub.due} ج</b> • المدفوع: <b>${sub.paid} ج</b> • المتبقي: <b>${remaining} ج</b></p>
      <p>طريقة الدفع: <b>${sub.method || '-'}</b> • التاريخ: <b>${sub.paidDate || new Date().toLocaleDateString('ar-EG')}</b></p>
      ${sub.note ? `<p>ملاحظة: ${sub.note}</p>` : ''}
      <div class="cert-sign">إدارة المركز</div>
    </div></div>`;
  $('#receipt-modal').classList.remove('hidden');
}
function closeReceipt() { $('#receipt-modal').classList.add('hidden'); }
function printReceipt() { window.print(); }

function openRolloverModal() {
  $('#rollover-current-label').innerText = state.currentMonth.label;
  $('#rollover-new-label').value = '';
  $('#rollover-modal').classList.remove('hidden');
}
function closeRolloverModal() { $('#rollover-modal').classList.add('hidden'); }
function confirmRollover() {
  const newLabel = $('#rollover-new-label').value.trim() || 'شهر جديد';
  const archive = {
    id: uid(),
    monthLabel: state.currentMonth.label,
    archivedAt: fmtTime(Date.now()),
    totalSessions: state.totalSessions,
    students: state.students.map(s => ({
      id: s.id, name: s.name, group: s.group,
      attendance: { ...(s.attendance || {}) },
      subscription: { ...(s.subscription || {}) },
      pointsAtArchive: s.points
    }))
  };
  state.monthlyArchives.unshift(archive);
  state.totalSessions = 8;
  state.currentMonth = { id: 'month-' + uid(), label: newLabel, totalSessions: 8 };
  state.students.forEach(s => {
    s.attendance = {};
    s.subscription = { due: state.defaultSubscription || 300, paid: 0, status: 'unpaid', method: '', paidDate: '', note: '' };
    s.monthlyFullBonusGiven = false;
  });
  saveState(); closeRolloverModal();
  showToast(`📦 تم أرشفة «${archive.monthLabel}» وبدء شهر «${newLabel}» بنجاح`);
  renderAll();
}

/* ================= Archive, Homework, Shop, Wheel ================= */
function archiveStudent(id) {
  const s = state.students.find(x => x.id === id); if (!s) return;
  s.archived = true; saveState();
  showToast(`📦 تم أرشفة ${s.name} (بياناته محفوظة)`);
  renderAll();
}
function restoreStudent(id) {
  const s = state.students.find(x => x.id === id); if (!s) return;
  s.archived = false; saveState();
  showToast(`♻️ تم استرجاع ${s.name} بنقاطه السابقة`);
  renderAll();
}
function openAddHwModal() { $('#hw-modal').classList.remove('hidden'); }
function closeAddHwModal() { $('#hw-modal').classList.add('hidden'); }
function addGroupHomework() {
  const group = Number($('#hw-group').value);
  const targets = state.students.filter(s => s.group === group && !s.archived);
  if (!targets.length) { closeAddHwModal(); return showToast('لا يوجد طلاب نشطون في هذه المجموعة'); }
  snapshot();
  targets.forEach(s => s.hwTotal += 1);
  saveState(); closeAddHwModal();
  const sample = targets[0];
  showToast(`📚 تم إضافة واجب جديد للمجموعة ${group} (مثال: ${sample.name} بقى ${sample.hwDone}/${sample.hwTotal})`, true);
  renderAll();
}
function addHomeworkToStudent(id) {
  const s = state.students.find(x => x.id === id); if (!s) return;
  snapshot(); s.hwTotal += 1; saveState();
  showToast(`📚 تمت إضافة واجب جديد لـ ${s.name} (${s.hwDone}/${s.hwTotal})`, true);
  renderAll();
}
function markHomeworkDone(id) {
  const s = state.students.find(x => x.id === id); if (!s) return;
  if (s.hwDone >= s.hwTotal) return showToast('الطالب مخلص كل الواجبات الحالية');
  snapshot(); s.hwDone += 1;
  logAction(s, 0, 0, `تسليم واجب (${s.hwDone}/${s.hwTotal})`);
  saveState(); playPositive();
  showToast(`✅ ${s.name} سلّم الواجب (${s.hwDone}/${s.hwTotal})`, true);
  renderAll();
}
function onShopStudentChange(id) { state.activeShopStudent = Number(id); saveState(); renderRewards(); }
function buyItem(itemId) {
  const item = state.shop.find(i => i.id === itemId);
  const s = state.students.find(x => x.id === state.activeShopStudent);
  if (!item || !s) return;
  if (s.points < item.cost) return showToast('نقاط غير كافية');
  s.points -= item.cost;
  const code = 'CP-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  s.purchases = s.purchases || [];
  s.purchases.push({ name: item.name, cost: item.cost, code, date: new Date().toLocaleDateString('ar-EG') });
  logAction(s, -item.cost, -item.cost, `شراء من المتجر: ${item.name} (${code})`);
  saveState(); confettiBurst({ particleCount: 80 });
  showToast(`🎉 تم الشراء! كودك: ${code}`);
  renderAll();
}
function buildWheel() {
  const wheel = $('#wheel'); if (!wheel) return;
  const step = 360 / WHEEL_SEGMENTS.length;
  wheel.style.background = `conic-gradient(${WHEEL_SEGMENTS.map((seg, i) => `${seg.color} ${i * step}deg ${(i + 1) * step}deg`).join(', ')})`;
  wheel.innerHTML = WHEEL_SEGMENTS.map((seg, i) => {
    const rad = (i * step + step / 2 - 90) * Math.PI / 180;
    const x = 50 + 38 * Math.cos(rad), y = 50 + 38 * Math.sin(rad);
    return `<span class="wheel-label" style="left:${x}%; top:${y}%; transform:translate(-50%,-50%)">${seg.label}</span>`;
  }).join('');
}
function setWheelStudent(id) { state.activeWheelStudent = Number(id); saveState(); }
function spinWheel() {
  if (spinning) return;
  const s = state.students.find(x => x.id === state.activeWheelStudent);
  if (!s || s.archived) return showToast('اختر طالباً نشطاً أولاً');
  spinning = true; $('#spin-btn').disabled = true;
  const idx = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
  const seg = WHEEL_SEGMENTS[idx];
  wheelRotation += 360 * 5 + (360 - (idx * SEG + SEG / 2));
  const wheel = $('#wheel');
  if (wheel) wheel.style.transform = `rotate(${wheelRotation}deg)`;
  setTimeout(() => {
    spinning = false; $('#spin-btn').disabled = false;
    const result = $('#wheel-result');
    if (seg.pts > 0) {
      addPoints(s.id, seg.pts, 'عجلة الحظ');
      if (result) result.innerText = `🎉 ${s.name} حصل على +${seg.pts} نقطة!`;
      confettiBurst({ particleCount: 100 });
    } else if (result) result.innerText = `😅 حظ أوفر لـ ${s.name}، لا نقاط هذه المرة.`;
  }, 4200);
}

/* ================= Render Functions ================= */
function renderDashboard() {
  const active = activeStudents(), sorted = sortedStudents(), total = active.length;
  const avg = total ? Math.round(active.reduce((a, b) => a + b.points, 0) / total) : 0;
  const hwAvg = total ? Math.round(active.reduce((a, b) => a + (b.hwTotal ? b.hwDone / b.hwTotal : 0), 0) / total * 100) : 0;
  animateNum($('#stat-total'), total);
  animateNum($('#stat-avg'), avg);
  animateNum($('#stat-completion'), hwAvg);
  $('#stat-completion').innerText = hwAvg + '%';
  $('#stat-top').innerText = sorted[0]?.name || '-';

  renderSmartAbsenceAlert(active);

  const box = $('#insight-card');
  if (box) {
    if (!active.length) box.innerHTML = '';
    else {
      const top = sorted[0], low = [...active].sort((a, b) => a.points - b.points)[0];
      let msg = `متوسط نقاط الفصل <b>${avg}</b> نقطة. استمر في المتابعة!`, actionBtn = '';
      if (top && top.points > avg * 1.5) {
        msg = `الطالب <b>${top.name}</b> متصدر بفارق كبير (${top.points} نقطة). ممكن تمنحه تحفيز إضافي؟`;
        actionBtn = `<button class="btn btn-primary" onclick="addPoints(${top.id},5,'تحفيز المتصدر')">+5 تحفيز</button>`;
      } else if (low && low.points < avg * 0.6) {
        msg = `الطالب <b>${low.name}</b> نقاطه أقل من المتوسط. تقترح نبعتله تحفيز سريع؟`;
        actionBtn = `<button class="btn btn-primary" onclick="addPoints(${low.id},5,'تحفيز المتراجع')">+5 تحفيز</button>`;
      }
      box.innerHTML = `<div class="insight-icon">🧠</div><div>${msg}</div>${actionBtn}`;
    }
  }

  $('#dashboard-top-list').innerHTML = sorted.slice(0, 5).map((s, i) => `
    <div class="top-list-item">
      <div class="rank-medal ${i === 0 ? 'g1' : i === 1 ? 'g2' : i === 2 ? 'g3' : ''}">${i + 1}</div>
      <div class="name">${s.name}</div>
      <span class="points-badge">${s.points} نقطة</span>
    </div>`).join('') || `<div class="muted">لا يوجد طلاب نشطون</div>`;

  const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6'];
  const avgs = [1, 2, 3, 4].map(g => {
    const gs = active.filter(s => s.group === g);
    return gs.length ? Math.round(gs.reduce((a, b) => a + b.points, 0) / gs.length) : 0;
  });
  const maxAvg = Math.max(...avgs, 1);
  $('#group-battle').innerHTML = avgs.map((v, i) => `
    <div class="battle-row">
      <div class="battle-label"><span>المجموعة ${i + 1}</span><strong>${v} نقطة</strong></div>
      <div class="battle-track"><div class="battle-fill" style="width:${Math.round(v / maxAvg * 100)}%; background:${colors[i]}"></div></div>
    </div>`).join('');
}

function renderSmartAbsenceAlert(activeList) {
  const box = $('#absence-alert-card'); if (!box) return;
  const flagged = activeList.filter(s => (s.subscription?.status || 'unpaid') !== 'paid' && hasConsecutiveAbsences(s));
  if (!flagged.length) { box.classList.add('hidden'); box.innerHTML = ''; return; }
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="alert-head"><i class="fa-solid fa-triangle-exclamation"></i><span>تنبيه متابعة (${flagged.length} طالب): غاب حصتين متتاليتين ولم يسدد الاشتراك</span></div>
    ${flagged.map(s => {
      const sub = s.subscription || { due: 0, paid: 0 };
      const rem = Math.max(0, (sub.due || 0) - (sub.paid || 0));
      return `<div class="alert-row">
        <div><strong>${s.name}</strong> — المجموعة ${s.group} • متبقي: <b>${rem} ج</b></div>
        <div>
          <button class="mini-btn warn" onclick="sendAbsencePaymentWhatsApp(${s.id})"><i class="fa-brands fa-whatsapp"></i> واتساب</button>
          <button class="mini-btn" onclick="openPaymentModal(${s.id})">تسجيل دفع</button>
        </div>
      </div>`;
    }).join('')}`;
}
function sendAbsencePaymentWhatsApp(id) {
  const s = state.students.find(x => x.id === id); if (!s) return;
  const sub = s.subscription || { due: 0, paid: 0 };
  const rem = Math.max(0, (sub.due || 0) - (sub.paid || 0));
  const msg = encodeURIComponent(`أهلاً ولي أمر الطالب ${s.name} 👋\nلاحظنا غياب الطالب حصتين متتاليتين في شهر ${state.currentMonth.label}، وكذلك لم يتم سداد الاشتراك (المتبقي ${rem} ج).\nبرجاء التواصل معنا.\n— CenterPlus`);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}

function filterGroup(g, btn) {
  currentGroupFilter = g;
  $$('#group-filters button').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderStudents();
}
function renderStudents() {
  const summary = $('#students-summary');
  if (summary) {
    summary.innerHTML = `<span>👥 ${activeStudents().length} طالب نشط</span><span class="dot">•</span><span>📚 ${new Set(activeStudents().map(s => s.group)).size} مجموعات</span><span class="dot">•</span><span>📦 ${archivedStudents().length} مؤرشفين</span>`;
  }
  const q = ($('#student-search')?.value || '').trim();
  const tbody = $('#students-tbody'); if (!tbody) return;
  let filtered = state.students.filter(s => currentGroupFilter === 'archived'
    ? (s.archived && s.name.includes(q))
    : (!s.archived && (currentGroupFilter === 'all' || s.group === currentGroupFilter) && s.name.includes(q)));

  filtered.sort((a, b) => b.points - a.points);

  if (currentGroupFilter === 'archived') {
    tbody.innerHTML = filtered.map(s => `
      <tr>
        <td>-</td><td><strong>${s.name}</strong></td><td>المجموعة ${s.group}</td>
        <td><span class="points-badge">${s.points}</span></td><td>${s.hwDone}/${s.hwTotal}</td>
        <td>
          <button class="mini-btn restore" onclick="restoreStudent(${s.id})">استرجاع</button>
          <button class="mini-btn" onclick="viewStudentProfile(${s.id})">تفاصيل</button>
        </td>
      </tr>`).join('') || `<tr><td colspan="6">لا يوجد طلاب مؤرشفين</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((s, idx) => `
    <tr>
      <td>${idx + 1}</td><td><strong>${s.name}</strong></td><td>المجموعة ${s.group}</td>
      <td><span class="points-badge">${s.points}</span></td><td>${s.hwDone}/${s.hwTotal}</td>
      <td>
        <button class="mini-btn plus" onclick="addPoints(${s.id},5,'سريع')">+5</button>
        <button class="mini-btn minus" onclick="addPoints(${s.id},-5,'سريع')">-5</button>
        <button class="mini-btn" onclick="addHomeworkToStudent(${s.id})">➕ واجب</button>
        <button class="mini-btn plus" onclick="markHomeworkDone(${s.id})">✅ تسليم</button>
        <button class="mini-btn" onclick="viewStudentProfile(${s.id})">تفاصيل</button>
        <button class="mini-btn archive" onclick="archiveStudent(${s.id})"><i class="fa-solid fa-box-archive"></i></button>
      </td>
    </tr>`).join('') || `<tr><td colspan="6">لا يوجد طلاب مطابقون</td></tr>`;
}

function renderAttendance() {
  const label = $('#att-month-label');
  if (label) label.innerText = `شهر ${state.currentMonth.label} • ${state.totalSessions} حصص`;
  const session = Number($('#att-session-select')?.value || 1);
  const groupVal = $('#att-group-select')?.value || 'all';
  const list = activeStudents().filter(s => groupVal === 'all' || s.group === Number(groupVal));

  const tbody = $('#attendance-tbody');
  if (tbody) {
    tbody.innerHTML = list.map(s => {
      const cur = s.attendance?.[session] || null;
      const stats = getAttendanceStats(s);
      return `<tr>
        <td><strong>${s.name}</strong></td><td>المجموعة ${s.group}</td>
        <td>
          <button class="att-btn present ${cur === 'present' ? 'active' : ''}" onclick="setAttendance(${s.id},${session},'present')">حاضر</button>
          <button class="att-btn absent ${cur === 'absent' ? 'active' : ''}" onclick="setAttendance(${s.id},${session},'absent')">غايب</button>
          <button class="att-btn late ${cur === 'late' ? 'active' : ''}" onclick="setAttendance(${s.id},${session},'late')">متأخر</button>
          <button class="att-btn excused ${cur === 'excused' ? 'active' : ''}" onclick="setAttendance(${s.id},${session},'excused')">إذن</button>
        </td>
        <td><span class="points-badge ${stats.pct < 50 ? 'neg' : ''}">${stats.present}/${stats.total} (${stats.pct}%)</span></td>
        <td>${hasConsecutiveAbsences(s) ? '<span class="points-badge neg">غياب متتالي ⚠️</span>' : '<span class="points-badge">منتظم</span>'}</td>
      </tr>`;
    }).join('') || `<tr><td colspan="5">لا يوجد طلاب</td></tr>`;
  }

  const matrix = $('#attendance-matrix-tbody');
  if (matrix) {
    matrix.innerHTML = list.map(s => {
      const stats = getAttendanceStats(s);
      let cells = '';
      for (let i = 1; i <= (state.totalSessions || 8); i++) {
        const st = s.attendance?.[i];
        cells += `<td><span class="att-cell ${st || 'none'}" onclick="cycleAttendance(${s.id},${i})">${attIcon(st)}</span></td>`;
      }
      return `<tr><td><strong>${s.name}</strong></td>${cells}<td><span class="points-badge ${stats.pct < 50 ? 'neg' : ''}">${stats.pct}%</span></td></tr>`;
    }).join('') || `<tr><td colspan="10">لا يوجد طلاب</td></tr>`;
  }
}

function renderPayments() {
  const input = $('#default-sub-input');
  if (input) input.value = state.defaultSubscription;
  const active = activeStudents();
  let totalDue = 0, totalPaid = 0, paidCount = 0, unpaidCount = 0, partialCount = 0;
  active.forEach(s => {
    const sub = s.subscription || { due: state.defaultSubscription, paid: 0, status: 'unpaid' };
    totalDue += Number(sub.due) || 0; totalPaid += Number(sub.paid) || 0;
    if (sub.status === 'paid') paidCount++;
    else if (sub.status === 'partial') partialCount++;
    else unpaidCount++;
  });

  const cards = $('#payments-summary-cards');
  if (cards) {
    cards.innerHTML = `
      <div class="stat-card green"><div class="stat-icon"><i class="fa-solid fa-sack-dollar"></i></div><div><span>المحصّل الشهر ده</span><h3>${totalPaid} ج</h3></div></div>
      <div class="stat-card red"><div class="stat-icon"><i class="fa-solid fa-hand-holding-dollar"></i></div><div><span>المتبقي / المتأخرات</span><h3>${Math.max(0, totalDue - totalPaid)} ج</h3></div></div>
      <div class="stat-card blue"><div class="stat-icon"><i class="fa-solid fa-circle-check"></i></div><div><span>دفعوا بالكامل</span><h3>${paidCount}</h3></div></div>
      <div class="stat-card orange"><div class="stat-icon"><i class="fa-solid fa-circle-xmark"></i></div><div><span>لم يدفعوا / جزئي</span><h3>${unpaidCount + partialCount}</h3></div></div>`;
  }

  const tbody = $('#payments-tbody');
  if (tbody) {
    let list = active.filter(s => currentPaymentFilter === 'all' || (s.subscription?.status || 'unpaid') === currentPaymentFilter);
    const order = { unpaid: 0, partial: 1, paid: 2 };
    list.sort((a, b) => (order[a.subscription?.status || 'unpaid'] ?? 0) - (order[b.subscription?.status || 'unpaid'] ?? 0));
    tbody.innerHTML = list.map(s => {
      const sub = s.subscription || { due: 0, paid: 0, status: 'unpaid', method: '', paidDate: '' };
      const rem = Math.max(0, (sub.due || 0) - (sub.paid || 0));
      const statusBadge = sub.status === 'paid' ? `<span class="points-badge">مدفوع ✅</span>` : sub.status === 'partial' ? `<span class="points-badge warn">جزئي 🟠</span>` : `<span class="points-badge neg">لم يدفع ❌</span>`;
      return `<tr>
        <td><strong>${s.name}</strong></td><td>المجموعة ${s.group}</td>
        <td>${sub.due} ج</td><td>${sub.paid} ج</td><td>${rem} ج</td><td>${statusBadge}</td>
        <td style="font-size:12px;color:var(--muted)">${sub.paidDate || '-'} ${sub.method ? '• ' + sub.method : ''}</td>
        <td>
          <button class="mini-btn plus" onclick="openPaymentModal(${s.id})">💳 تسجيل دفع</button>
          <button class="mini-btn" onclick="openReceipt(${s.id})">🧾 إيصال</button>
          ${sub.status !== 'paid' ? `<button class="mini-btn warn" onclick="sendPaymentReminder(${s.id})"><i class="fa-brands fa-whatsapp"></i> تذكير</button>` : ''}
        </td>
      </tr>`;
    }).join('') || `<tr><td colspan="8">لا يوجد طلاب في هذا الفلتر</td></tr>`;
  }

  const archBox = $('#monthly-archives-list');
  if (archBox) {
    if (!state.monthlyArchives.length) archBox.innerHTML = `<div class="muted">لا يوجد شهور مؤرشفة بعد.</div>`;
    else {
      archBox.innerHTML = state.monthlyArchives.map(a => {
        const paidTotal = a.students.reduce((sum, st) => sum + (Number(st.subscription?.paid) || 0), 0);
        const dueTotal = a.students.reduce((sum, st) => sum + (Number(st.subscription?.due) || 0), 0);
        const attTotal = a.students.reduce((sum, st) => sum + Object.values(st.attendance || {}).filter(v => v === 'present').length, 0);
        return `<div class="purchase-row">
          <span><strong>${a.monthLabel}</strong></span><span class="muted">أُرشف: ${a.archivedAt}</span>
          <span>طلاب: ${a.students.length}</span>
          <span class="points-badge">محصّل: ${paidTotal} / ${dueTotal} ج</span>
          <span class="points-badge">حضور: ${attTotal}</span>
        </div>`;
      }).join('');
    }
  }
}

function renderLeaderboard() {
  const sorted = sortedStudents();
  const podium = $('#podium-container');
  if (podium) {
    podium.innerHTML = `
      <div class="podium-card second"><i class="fa-solid fa-medal" style="color:#94a3b8"></i><h4>${sorted[1]?.name || '-'}</h4><span class="points-badge">${sorted[1]?.points || 0} نقطة</span></div>
      <div class="podium-card first"><i class="fa-solid fa-crown" style="color:#f59e0b"></i><h4>${sorted[0]?.name || '-'}</h4><span class="points-badge">${sorted[0]?.points || 0} نقطة</span></div>
      <div class="podium-card third"><i class="fa-solid fa-award" style="color:#b45309"></i><h4>${sorted[2]?.name || '-'}</h4><span class="points-badge">${sorted[2]?.points || 0} نقطة</span></div>`;
  }
  const tbody = $('#leaderboard-tbody');
  if (tbody) {
    tbody.innerHTML = sorted.map((s, i) => {
      const badges = getBadges(s, i + 1).map(b => `<span class="badge">${b.icon} ${b.label}</span>`).join('');
      return `<tr><td>${i + 1}</td><td><strong>${s.name}</strong></td><td>المجموعة ${s.group}</td><td><span class="points-badge">${s.points}</span></td><td><div class="badges-row">${badges || '-'}</div></td></tr>`;
    }).join('');
  }
}

function renderQuickPoints() {
  const tbody = $('#quick-points-tbody'); if (!tbody) return;
  tbody.innerHTML = activeStudents().map(s => `
    <tr>
      <td><input type="checkbox" class="student-check" value="${s.id}"></td>
      <td>${s.name}</td><td>المجموعة ${s.group}</td>
      <td><span class="points-badge">${s.points}</span></td>
      <td><input type="number" id="direct-${s.id}" placeholder="+/-" style="width:80px;padding:6px;"></td>
      <td>
        <button class="mini-btn plus" onclick="addPoints(${s.id},5,'سريع')">+5</button>
        <button class="mini-btn minus" onclick="addPoints(${s.id},-5,'سريع')">-5</button>
      </td>
    </tr>`).join('') || `<tr><td colspan="6">لا يوجد طلاب نشطون</td></tr>`;
}
function toggleAllChecks(cb) { $$('.student-check').forEach(c => c.checked = cb.checked); }
function bulkPoints(val, reason) {
  const checked = $$('.student-check:checked');
  if (checked.length) checked.forEach(chk => addPoints(Number(chk.value), val, reason));
  else activeStudents().forEach(s => addPoints(s.id, val, reason));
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

function renderRewards() {
  const sorted = sortedStudents(), cards = $('#rewards-cards');
  if (cards) {
    cards.innerHTML = `
      <div class="reward-box"><h4>🥇 الأول</h4><h2>${sorted[0]?.name || '-'}</h2><span class="points-badge">${state.rewards.first} نقطة</span></div>
      <div class="reward-box"><h4>🥈 الثاني</h4><h2>${sorted[1]?.name || '-'}</h2><span class="points-badge">${state.rewards.second} نقطة</span></div>
      <div class="reward-box"><h4>🥉 الثالث</h4><h2>${sorted[2]?.name || '-'}</h2><span class="points-badge">${state.rewards.third} نقطة</span></div>`;
  }
  const active = activeStudents(), sel = $('#shop-student');
  if (sel) {
    sel.innerHTML = active.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    if (!active.some(s => s.id === state.activeShopStudent) && active[0]) state.activeShopStudent = active[0].id;
    sel.value = state.activeShopStudent;
  }
  const activeStudent = state.students.find(s => s.id === state.activeShopStudent);
  const badge = $('#shop-balance-badge');
  if (badge) badge.innerText = `${activeStudent?.points || 0} نقطة`;
  const grid = $('#shop-grid');
  if (grid) {
    grid.innerHTML = state.shop.map(item => {
      const can = activeStudent && activeStudent.points >= item.cost;
      return `<div class="shop-item">
        <div class="icon">${item.icon}</div><h4>${item.name}</h4>
        <div class="desc">${item.desc}</div><div class="cost">${item.cost} نقطة</div>
        <button class="btn btn-primary" ${can ? '' : 'disabled'} onclick="buyItem('${item.id}')">شراء</button>
      </div>`;
    }).join('');
  }
  const box = $('#purchased-list');
  if (box) {
    const list = activeStudent?.purchases || [];
    box.innerHTML = list.length
      ? list.map(p => `<div class="purchase-row"><span>${p.name}</span><span class="code-badge">${p.code}</span><span>${p.cost} نقطة</span><span class="muted">${p.date}</span></div>`).join('')
      : `<div class="muted">لا توجد مشتريات لهذا الطالب بعد.</div>`;
  }
}

function renderLogs() {
  const sel = $('#log-filter-student');
  if (sel) {
    const cur = sel.value || 'all';
    sel.innerHTML = `<option value="all">كل الطلاب</option>` + state.students.map(s => `<option value="${s.id}">${s.name}${s.archived ? ' (مؤرشف)' : ''}</option>`).join('');
    sel.value = cur;
  }
  const tbody = $('#logs-tbody'); if (!tbody) return;
  const filterId = sel?.value || 'all';
  const list = state.logs.filter(l => filterId === 'all' || l.studentId === Number(filterId));
  tbody.innerHTML = list.slice(0, 100).map(l => {
    const isPos = l.actual >= 0;
    const badge = l.requested === 0
      ? `<span class="points-badge">عملية</span>`
      : `<span class="points-badge ${isPos ? '' : 'neg'}">${isPos ? '+' : ''}${l.actual}${l.actual !== l.requested ? ` (طُلب ${l.requested})` : ''}</span>`;
    return `<tr>
      <td style="font-size:12px;color:var(--muted)">${fmtTime(l.time)}</td>
      <td><strong>${l.studentName}</strong></td>
      <td>${badge}</td>
      <td>${l.reason}</td>
    </tr>`;
  }).join('') || `<tr><td colspan="4">لا توجد عمليات مسجلة بعد</td></tr>`;
}

function renderReports() {
  const active = activeStudents(), total = active.length || 1;
  const hw = Math.round(active.reduce((a, b) => a + (b.hwTotal ? b.hwDone / b.hwTotal : 0), 0) / total * 100);
  const sum = Math.round(active.reduce((a, b) => a + (b.sumTotal ? b.sumDone / b.sumTotal : 0), 0) / total * 100);
  const hwEl = $('#circle-hw'); if (hwEl) { hwEl.style.setProperty('--p', hw); hwEl.querySelector('span').innerText = hw + '%'; }
  const sumEl = $('#circle-sum'); if (sumEl) { sumEl.style.setProperty('--p', sum); sumEl.querySelector('span').innerText = sum + '%'; }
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
        datasets: [{ label: 'متوسط النقاط', data: avgs, backgroundColor: ['#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6'], borderRadius: 8 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });
  }
}

function renderRules() {
  const tbody = $('#rules-tbody'); if (!tbody) return;
  tbody.innerHTML = state.rules.map((r, idx) => `
    <tr>
      <td>${r.reason}</td>
      <td><span class="points-badge ${r.points < 0 ? 'neg' : ''}">${r.points > 0 ? '+' : ''}${r.points}</span></td>
      <td><button class="mini-btn minus" onclick="deleteRule(${idx})">حذف</button></td>
    </tr>`).join('');
}
function addRule() {
  const reason = $('#new-rule-reason').value.trim();
  const points = Number($('#new-rule-points').value);
  if (!reason || !points) return showToast('أدخل السبب والنقاط بشكل صحيح');
  state.rules.push({ reason, points });
  $('#new-rule-reason').value = ''; $('#new-rule-points').value = '';
  saveState(); showToast('تمت إضافة القاعدة'); renderRules();
}
function deleteRule(idx) { state.rules.splice(idx, 1); saveState(); showToast('تم حذف القاعدة'); renderRules(); }

function viewStudentProfile(id) { state.activeProfileId = id; saveState(); goView('profile'); }
function renderProfile() {
  const s = state.students.find(x => x.id === state.activeProfileId) || activeStudents()[0] || state.students[0];
  if (!s) return;
  const sorted = sortedStudents();
  const rank = sorted.findIndex(x => x.id === s.id) + 1;
  const badges = getBadges(s, rank || 99);
  const studentLogs = state.logs.filter(l => l.studentId === s.id).slice(0, 8);
  const att = getAttendanceStats(s);
  const sub = s.subscription || { due: 0, paid: 0, status: 'unpaid' };
  const el = $('#student-profile-view'); if (!el) return;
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
      <div class="stat-card purple"><div><span>الحضور</span><h3>${att.present}/${att.total}</h3></div></div>
      <div class="stat-card orange"><div><span>الاشتراك</span><h3>${sub.status === 'paid' ? 'مدفوع ✅' : sub.status === 'partial' ? 'جزئي 🟠' : 'غير مدفوع ❌'}</h3></div></div>
    </div>
    <div class="profile-actions">
      ${s.archived
        ? `<button class="btn btn-primary" onclick="restoreStudent(${s.id});renderProfile()">♻️ استرجاع الطالب</button>`
        : `<button class="btn btn-primary" onclick="addPoints(${s.id},5,'تحفيز من الملف')">+5 نقطة</button>
           <button class="btn btn-secondary" onclick="addHomeworkToStudent(${s.id});renderProfile()">➕ واجب جديد</button>
           <button class="btn btn-secondary" onclick="markHomeworkDone(${s.id});renderProfile()">✅ تسليم واجب</button>
           <button class="btn btn-secondary" onclick="archiveStudent(${s.id});renderProfile()">📦 أرشفة</button>`}
      <button class="btn btn-secondary" onclick="openCert(${s.id})">شهادة تكريم</button>
      <button class="btn btn-secondary" onclick="openWhatsApp(${s.id})">تقرير واتساب</button>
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
              <td><span class="points-badge ${l.actual >= 0 ? '' : 'neg'}">${l.requested === 0 ? 'عملية' : (l.actual > 0 ? '+' : '') + l.actual}</span></td>
              <td>${l.reason}</td>
            </tr>`).join('') : `<tr><td colspan="3">لا توجد عمليات بعد</td></tr>`}
        </tbody>
      </table>
    </div>`;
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
            85, att.pct, Math.min(100, s.points / 2)
          ],
          backgroundColor: 'rgba(59,130,246,.25)',
          borderColor: '#3b82f6',
          pointBackgroundColor: '#3b82f6'
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20, backdropColor: 'transparent' } } } }
    });
  }
}

/* ================= Modals, QR, Cert, Export, Live ================= */
function openAddStudentModal() { $('#student-modal').classList.remove('hidden'); }
function closeAddStudentModal() { $('#student-modal').classList.add('hidden'); }
function addStudent() {
  const name = $('#new-student-name').value.trim();
  const group = Number($('#new-student-group').value);
  if (!name) return showToast('اكتب اسم الطالب');
  state.students.push({
    id: uid(), name, group, points: 0,
    hwDone: 0, hwTotal: 10, sumDone: 0, sumTotal: 10, streak: 0, archived: false, purchases: [],
    attendance: {}, subscription: { due: state.defaultSubscription || 300, paid: 0, status: 'unpaid', method: '', paidDate: '', note: '' },
    monthlyFullBonusGiven: false
  });
  $('#new-student-name').value = ''; closeAddStudentModal(); saveState();
  showToast(`تم إضافة الطالب ${name}`); renderAll();
}

function openQR() {
  const sel = $('#qr-student');
  if (sel) sel.innerHTML = activeStudents().map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  $('#qr-modal').classList.remove('hidden');
  setQRTarget(sel ? sel.value : '');
}
function closeQR() { $('#qr-modal').classList.add('hidden'); }
function setQRTarget(id) {
  const s = state.students.find(x => x.id === Number(id)) || activeStudents()[0];
  if (!s) return;
  const box = $('#qr-box'); box.innerHTML = '';
  const info = `CenterPlus|${s.id}|${s.name}|${s.points}`;
  if (window.QRCode) new QRCode(box, { text: info, width: 180, height: 180 });
  else box.innerText = info;
  const infoEl = $('#qr-info'); if (infoEl) infoEl.innerText = `${s.name} — ${s.points} نقطة`;
}

function openCert(id) {
  const s = state.students.find(x => x.id === id); if (!s) return;
  const rank = sortedStudents().findIndex(x => x.id === id) + 1;
  $('#cert-print').innerHTML = `
    <div class="cert"><div class="cert-border">
      <div class="cert-seal">🏆</div><h2>شهادة تكريم</h2>
      <p>تشهد إدارة CenterPlus بأن الطالب</p><h1>${s.name}</h1>
      <p>قد حصل على المركز <b>#${rank || '-'}</b> برصيد <b>${s.points}</b> نقطة</p>
      <p>نظراً لتميزه والتزامه، نتمنى له مزيداً من التوفيق.</p>
      <div class="cert-date">${new Date().toLocaleDateString('ar-EG')}</div>
      <div class="cert-sign">إدارة المركز</div>
    </div></div>`;
  $('#cert-modal').classList.remove('hidden');
  confettiBurst({ particleCount: 70 });
}
function closeCert() { $('#cert-modal').classList.add('hidden'); }
function printCert() { window.print(); }

function openWhatsApp(id) {
  const s = state.students.find(x => x.id === id); if (!s) return;
  const rank = sortedStudents().findIndex(x => x.id === id) + 1;
  const msg = encodeURIComponent(`📊 تقرير الطالب: ${s.name}\n🏆 الترتيب: #${rank || '-'}\n⭐ النقاط: ${s.points}\n📚 الواجبات: ${s.hwDone}/${s.hwTotal}\n📝 التلخيص: ${s.sumDone}/${s.sumTotal}\n🔥 أيام متتالية: ${s.streak}\n— CenterPlus`);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `centerplus-backup-${Date.now()}.json`; a.click();
  URL.revokeObjectURL(url);
  showToast('📥 تم تصدير النسخة الاحتياطية');
}
function importData(e) {
  const file = e.target.files?.[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (parsed && Array.isArray(parsed.students)) {
        state = { ...DEFAULT_STATE, ...parsed };
        saveState(); applyTheme(); renderAll();
        showToast('✅ تم استيراد البيانات بنجاح');
      } else showToast('❌ الملف غير صالح');
    } catch { showToast('❌ فشل قراءة الملف'); }
    e.target.value = '';
  };
  reader.readAsText(file);
}

function openLive() {
  liveGroup = 'all';
  const sel = $('#live-group'); if (sel) sel.value = 'all';
  $('#live-overlay').classList.remove('hidden');
  renderLive();
}
function closeLive() { $('#live-overlay').classList.add('hidden'); }
function setLiveGroup(v) { liveGroup = v; renderLive(); }
function renderLive() {
  const grid = $('#live-grid'); if (!grid) return;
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
    </div>`).join('') || `<div class="muted">لا يوجد طلاب نشطون في هذه المجموعة</div>`;
}
function liveAdd(id, delta) {
  addPoints(id, delta, 'حصة مباشرة');
  const card = $(`#live-card-${id}`);
  if (card) { card.classList.remove('flash-pos', 'flash-neg'); void card.offsetWidth; card.classList.add(delta >= 0 ? 'flash-pos' : 'flash-neg'); }
  renderLive();
}

function saveRewards() {
  state.rewards.first = Number($('#reward-1').value) || 500;
  state.rewards.second = Number($('#reward-2').value) || 300;
  state.rewards.third = Number($('#reward-3').value) || 100;
  saveState(); showToast('تم حفظ إعدادات المكافآت'); renderRewards();
}

/* ================= Init & Render All ================= */
function renderAll() {
  renderDashboard();
  renderStudents();
  renderAttendance();
  renderPayments();
  renderLeaderboard();
  renderQuickPoints();
  renderRewards();
  buildWheel();
  const ws = $('#wheel-student');
  if (ws) {
    const active = activeStudents();
    ws.innerHTML = active.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    if (!active.some(s => s.id === state.activeWheelStudent) && active[0]) state.activeWheelStudent = active[0].id;
    ws.value = state.activeWheelStudent;
  }
  renderLogs();
  renderReports();
  renderRules();
  renderProfile();
  updateSoundIcon();
}

$$('.nav-item').forEach(btn => btn.addEventListener('click', () => goView(btn.dataset.view)));
applyTheme();
updateSoundIcon();
renderAll();