/**
 * كرت — الخادم المجاني على Google Apps Script
 * بيخزّن: ردود الضيوف (بجدول Google Sheets) + صور العرسان والموسيقى وألبوم الحفلة (بـ Google Drive)
 *
 * التركيب مرة وحدة بس (الخطوات بالتفصيل بملف PROGRESS.md):
 * 1) افتح https://sheets.new واعمل جدول جديد باسم "كرت"
 * 2) Extensions ← Apps Script، امسح اللي فيه والصق هاد الملف كله
 * 3) غيّر كلمة السر تحت (PASS) لكلمة سر إلك إنت
 * 4) Deploy ← New deployment ← Web app
 *    Execute as: Me      Who has access: Anyone
 * 5) وافق على الصلاحيات، وانسخ رابط الـ Web app (بيخلص بـ /exec) وابعثه لـ Claude
 */
const PASS = 'غيّرني';            // كلمة سر كرت: بتكتبها مرة وحدة بصفحة "جهّز دعوة"
const MAX_ALBUM = 300;            // أقصى عدد صور بألبوم الحفلة الواحدة
const MAX_BYTES = 12 * 1024 * 1024;

function doGet(e) { return out_(handle_(e.parameter || {})); }
function doPost(e) {
  let p = {};
  try { p = JSON.parse(e.postData.contents); } catch (_) { p = e.parameter || {}; }
  return out_(handle_(p));
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function handle_(p) {
  try {
    switch (p.a) {
      case 'ping': return { ok: true };
      case 'auth': admin_(p); return { ok: true };
      case 'save': admin_(p); return saveInvite_(p);
      case 'invites': admin_(p); return invites_();
      case 'del': admin_(p); return delInvite_(p);
      case 'new': admin_(p); return newEvent_();
      case 'upload': admin_(p); event_(p.e); return upload_(p);
      case 'menu': return menuGet_(p);
      case 'rsvp': return rsvp_(p);
      case 'list': return list_(p);
      case 'album_add': return albumAdd_(p);
      case 'album': return { ok: true, ids: albumIds_(event_(p.e)) };
      case 'in': return checkin_(p);
      case 'ins': return checkins_(p);
      case 'wish': return wish_(p);
      case 'wishes': return wishes_(p);
      default: return { ok: false, err: 'unknown' };
    }
  } catch (err) { return { ok: false, err: String(err.message || err) }; }
}

function admin_(p) { if (!p.pass || p.pass !== PASS) throw new Error('كلمة السر غلط'); }
const rnd_ = n => { const c = 'abcdefghjkmnpqrstuvwxyz23456789'; let s = ''; for (let i = 0; i < n; i++) s += c[Math.floor(Math.random() * c.length)]; return s; };

function sheet_(name, head) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
function root_() {
  const it = DriveApp.getFoldersByName('كرت');
  return it.hasNext() ? it.next() : DriveApp.createFolder('كرت');
}
function newEvent_() {
  const e = rnd_(10), k = rnd_(14);
  const f = root_().createFolder(e);
  sheet_('المناسبات', ['الرمز', 'مفتاح الزبون', 'المجلد', 'التاريخ']).appendRow([e, k, f.getId(), new Date()]);
  return { ok: true, e: e, k: k };
}
// بيرجّع {key, folder} للمناسبة أو بيرمي خطأ
function event_(e) {
  if (!e) throw new Error('no event');
  const rows = sheet_('المناسبات', ['الرمز', 'مفتاح الزبون', 'المجلد', 'التاريخ']).getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) if (rows[i][0] === e) return { key: rows[i][1], folder: DriveApp.getFolderById(rows[i][2]) };
  throw new Error('no event');
}
function save_(e, kind, p) {
  const bytes = Utilities.base64Decode(p.data);
  if (bytes.length > MAX_BYTES) throw new Error('الملف كبير');
  const ev = event_(e);
  const f = ev.folder.createFile(Utilities.newBlob(bytes, p.mime || 'application/octet-stream', kind + '-' + Date.now() + '-' + (p.name || '')));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  f.setDescription(kind);
  return f.getId();
}
function rsvp_(p) {
  event_(p.e);
  const clip = (s, n) => String(s || '').slice(0, n);
  sheet_('الردود', ['الوقت', 'المناسبة', 'الاسم', 'الحضور', 'العدد', 'ملاحظة'])
    .appendRow([new Date(), p.e, clip(p.n, 80), p.s === 'no' ? 'لا' : 'نعم', Math.max(0, Math.min(50, Number(p.c) || 0)), clip(p.m, 300)]);
  return { ok: true };
}
function list_(p) {
  const ev = event_(p.e);
  if (!p.k || p.k !== ev.key) throw new Error('المفتاح غلط');
  const rows = sheet_('الردود', ['الوقت', 'المناسبة', 'الاسم', 'الحضور', 'العدد', 'ملاحظة']).getDataRange().getValues();
  const out = [];
  for (let i = 1; i < rows.length; i++) if (rows[i][1] === p.e) out.push({ t: new Date(rows[i][0]).getTime(), n: rows[i][2], s: rows[i][3] === 'لا' ? 'no' : 'yes', c: rows[i][4], m: rows[i][5] });
  return { ok: true, rows: out };
}
function albumIds_(ev) {
  const ids = [], it = ev.folder.getFiles();
  while (it.hasNext()) { const f = it.next(); if (f.getDescription() === 'album') ids.push([f.getDateCreated().getTime(), f.getId()]); }
  return ids.sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
function albumAdd_(p) {
  const ev = event_(p.e);
  if (!/^image\//.test(p.mime || '')) throw new Error('صور بس');
  if (albumIds_(ev).length >= MAX_ALBUM) throw new Error('الألبوم امتلى');
  return { ok: true, id: save_(p.e, 'album', p) };
}

// دعوات صاحب كرت: بتنحفظ بالجدول عشان تبيّن على كل أجهزته
const INV_HEAD = ['الرقم', 'آخر تعديل', 'التصميم', 'الاسم', 'التاريخ', 'رابط الدعوة', 'صفحة الإرسال', 'الردود والألبوم', 'البيانات'];
function saveInvite_(p) {
  const id = String(p.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 20);
  if (!id) throw new Error('no id');
  const clip = (x, n) => String(x || '').slice(0, n);
  const row = [id, new Date(), clip(p.s, 40), clip(p.n, 120), clip(p.d, 40), clip(p.L, 4000), clip(p.S, 4000), clip(p.G, 4000), clip(JSON.stringify(p.o || {}), 20000)];
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
  const sh = sheet_('الدعوات', INV_HEAD), ids = sh.getRange(1, 1, Math.max(1, sh.getLastRow()), 1).getValues();
  for (let i = 1; i < ids.length; i++) if (String(ids[i][0]) === id) { sh.getRange(i + 1, 1, 1, row.length).setValues([row]); return { ok: true }; }
  sh.appendRow(row);
  return { ok: true };
  } finally { lock.releaseLock(); }
}
// حذف دعوة من "دعواتي" بس (الرابط اللي انبعت والردود والألبوم بضلّوا زي ما هم)
function delInvite_(p) {
  const id = String(p.id || ''); if (!id) throw new Error('no id');
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = sheet_('الدعوات', INV_HEAD), ids = sh.getRange(1, 1, Math.max(1, sh.getLastRow()), 1).getValues();
    for (let i = ids.length - 1; i >= 1; i--) if (String(ids[i][0]) === id) sh.deleteRow(i + 1);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function invites_() {
  const rows = sheet_('الدعوات', INV_HEAD).getDataRange().getValues(), out = [];
  for (let i = rows.length - 1; i >= 1 && out.length < 500; i--) {
    let o = {}; try { o = JSON.parse(rows[i][8]); } catch (_) {}
    out.push({ id: String(rows[i][0]), t: new Date(rows[i][1]).getTime(), s: rows[i][2], n: rows[i][3], d: rows[i][4], o: o });
  }
  out.sort((a, b) => b.t - a.t);
  const ev = sheet_('المناسبات', ['الرمز', 'مفتاح الزبون', 'المجلد', 'التاريخ']).getDataRange().getValues(), keys = {};
  for (let i = 1; i < ev.length; i++) keys[ev[i][0]] = ev[i][1];
  return { ok: true, rows: out, keys: keys };
}

// صفحة الباب: تسجيل دخول الضيوف، مشترك بين كل التلفونات اللي عالباب
const IN_HEAD = ['الوقت', 'المناسبة', 'الاسم', 'العدد', 'الجهاز'];
function doorAuth_(p) { const ev = event_(p.e); if (!p.k || p.k !== ev.key) throw new Error('المفتاح غلط'); }
function checkin_(p) {
  doorAuth_(p);
  const n = String(p.n || '').trim().replace(/\s+/g, ' ').slice(0, 80); if (!n) throw new Error('no name');
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = sheet_('الدخول', IN_HEAD), rows = sh.getDataRange().getValues();
    for (let i = 1; i < rows.length; i++) if (rows[i][1] === p.e && String(rows[i][2]) === n) return { ok: true, dup: true, t: new Date(rows[i][0]).getTime(), dev: String(rows[i][4] || '') };
    const t = new Date();
    sh.appendRow([t, p.e, n, Math.max(0, Math.min(50, Number(p.c) || 0)), String(p.dev || '').slice(0, 20)]);
    return { ok: true, dup: false, t: t.getTime() };
  } finally { lock.releaseLock(); }
}
function checkins_(p) {
  doorAuth_(p);
  const rows = sheet_('الدخول', IN_HEAD).getDataRange().getValues(), out = [];
  for (let i = 1; i < rows.length; i++) if (rows[i][1] === p.e) out.push({ t: new Date(rows[i][0]).getTime(), n: String(rows[i][2]), c: Number(rows[i][3]) || 0, dev: String(rows[i][4] || '') });
  return { ok: true, rows: out };
}

// سجل التهاني: أي ضيف بيكتب تهنئة، وبتبيّن للكل على الدعوة (آخر 100). لحذف تهنئة: احذف سطرها من ورقة "التهاني"
const WISH_HEAD = ['الوقت', 'المناسبة', 'الاسم', 'التهنئة'];
function wish_(p) {
  event_(p.e);
  const n = String(p.n || '').trim().slice(0, 60), m = String(p.m || '').trim().slice(0, 400);
  if (!n || !m) throw new Error('فاضي');
  sheet_('التهاني', WISH_HEAD).appendRow([new Date(), p.e, n, m]);
  return { ok: true };
}
function wishes_(p) {
  if (!p.e) throw new Error('no event');
  const rows = sheet_('التهاني', WISH_HEAD).getDataRange().getValues(), out = [];
  for (let i = rows.length - 1; i >= 1 && out.length < 100; i--) if (rows[i][1] === p.e) out.push({ n: String(rows[i][2]), m: String(rows[i][3]) });
  return { ok: true, rows: out };
}

// منيو المطاعم: المنيو بينحفظ كملف JSON بمجلد المناسبة، وأي حدا معه الرابط بيقرأه (المنيوهات بس)
function upload_(p) {
  const id = save_(p.e, p.kind || 'file', p);
  if (p.kind === 'menu') {
    const it = event_(p.e).folder.getFiles();
    while (it.hasNext()) { const f = it.next(); if (f.getDescription() === 'menu' && f.getId() !== id) f.setTrashed(true); }
    CacheService.getScriptCache().remove('menu:' + p.e);
  }
  return { ok: true, id: id };
}
function menuGet_(p) {
  const c = CacheService.getScriptCache(), k = 'menu:' + p.e;
  let m = c.get(k);
  if (!m) {
    const it = event_(p.e).folder.getFiles();
    let best = null;
    while (it.hasNext()) { const f = it.next(); if (f.getDescription() === 'menu' && (!best || f.getDateCreated() > best.getDateCreated())) best = f; }
    if (!best) throw new Error('no menu');
    m = best.getBlob().getDataAsString('UTF-8');
    if (m.length < 90000) c.put(k, m, 21600);
  }
  return { ok: true, m: m };
}
