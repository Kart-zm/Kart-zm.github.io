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
      case 'new': admin_(p); return newEvent_();
      case 'upload': admin_(p); event_(p.e); return { ok: true, id: save_(p.e, p.kind || 'file', p) };
      case 'rsvp': return rsvp_(p);
      case 'list': return list_(p);
      case 'album_add': return albumAdd_(p);
      case 'album': return { ok: true, ids: albumIds_(event_(p.e)) };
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
