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
      case 'mv': return mview_(p);
      case 'hit': return hit_(p);
      case 'sput': return sput_(p);
      case 'sget': return sget_(p);
      case 'hits': return hits_();
      case 'mstats': return mstats_(p);
      case 'mkey': admin_(p); return { ok: true, k: event_(p.e).key };
      case 'mall': admin_(p); return mall_();
      case 'mord': return mord_(p);
      case 'mords': return mords_(p);
      case 'mdone': return mdone_(p);
      case 'msave': return msave_(p);
      case 'mimg': return mimg_(p);
      case 'qnew': admin_(p); return qnew_(p);
      case 'qshops': admin_(p); return qshops_();
      case 'qdelshop': admin_(p); return qdelshop_(p);
      case 'qexp': admin_(p); return qexp_(p);
      case 'kpay': return kpay_(p);
      case 'kpays': admin_(p); return kpays_(p);
      case 'kpayDo': admin_(p); return kpayDo_(p);
      case 'kpayDel': admin_(p); return kpayDel_(p);
      case 'kpayst': return kpayst_(p);
      case 'qplan': admin_(p); return qplan_(p);
      case 'qget': return qget_(p);
      case 'qset': return qset_(p);
      case 'qcust': return qcust_(p);
      case 'qdel': return qdel_(p);
      case 'qbook': return qbook_(p);
      case 'qimport': return qimport_(p);
      case 'qsettle': return qsettle_(p);
      case 'qjoin': return qjoin_(p);
      case 'qjoinDo': return qjoinDo_(p);
      case 'qjinfo': return qjinfo_(p);
      case 'qpay': return qpay_(p);
      case 'qd': return qdeliver_(p);
      case 'qundo': return qundo_(p);
      case 'qme': return qme_(p);
      case 'qpin': return qpin_(p);
      case 'qreq': return qreq_(p);
      case 'qreqok': return qreqDo_(p, true);
      case 'qreqno': return qreqDo_(p, false);
      case 'qname': return { ok: true, n: qshopRow_(String(p.s || '')).n };
      case 'qqual': return qqual_(p);
      case 'rsvp': return rsvp_(p);
      case 'list': return list_(p);
      case 'album_add': return albumAdd_(p);
      case 'album': return { ok: true, ids: albumIds_(event_(p.e)) };
      case 'in': return checkin_(p);
      case 'ins': return checkins_(p);
      case 'wish': return wish_(p);
      case 'wishes': return wishes_(p);
      case 'vwish': return vwish_(p);
      case 'vwishes': return vwishes_(p);
      case 'vget': return vget_(p);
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

// عدّاد زيارات المنيو: كل فتحة منيو (v)، كل صنف انفتح (i)، وكل طلب انبعت عالواتساب (o)
const MV_HEAD = ['الوقت', 'المنيو', 'النوع', 'الصنف', 'الطاولة', 'الزائر', 'العدد', 'المجموع'];
function mview_(p) {
  const e = String(p.e || '').replace(/[^a-z0-9]/gi, '').slice(0, 20); if (!e) throw new Error('no event');
  const c = CacheService.getScriptCache();
  if (!c.get('ev:' + e)) { event_(e); c.put('ev:' + e, '1', 21600); }
  const t = { v: 'v', i: 'i', o: 'o' }[p.t]; if (!t) throw new Error('bad type');
  const clip = (x, n) => String(x == null ? '' : x).slice(0, n);
  sheet_('زيارات المنيو', MV_HEAD).appendRow([new Date(), e, t, clip(p.i, 80), clip(p.tb, 8), clip(p.u, 16), Math.max(0, Math.min(999, Number(p.n) || 0)), Math.max(0, Math.min(99999, Number(p.s) || 0))]);
  return { ok: true };
}
const day_ = d => Utilities.formatDate(new Date(d), 'Asia/Amman', 'yyyy-MM-dd');
function mrows_() { return sheet_('زيارات المنيو', MV_HEAD).getDataRange().getValues(); }
// الإحصائيات لمطعم واحد: المطعم بمفتاحه (k) أو صاحب كرت بكلمة السر
function mstats_(p) {
  const ev = event_(p.e);
  if (!(p.pass && p.pass === PASS) && !(p.k && p.k === ev.key)) throw new Error('المفتاح غلط');
  const rows = mrows_(), days = {}, items = {}, tables = {}, hours = new Array(24).fill(0), all = {};
  let views = 0, orders = 0, osum = 0, first = 0;
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i]; if (r[1] !== p.e) continue;
    const d = day_(r[0]), u = String(r[5] || '');
    if (!first) first = new Date(r[0]).getTime();
    if (r[2] === 'v') {
      views++; const D = days[d] || (days[d] = { v: 0, u: {} }); D.v++; if (u) { D.u[u] = 1; all[u] = 1; }
      hours[Number(Utilities.formatDate(new Date(r[0]), 'Asia/Amman', 'H'))]++;
      if (r[4]) tables[r[4]] = (tables[r[4]] || 0) + 1;
    } else if (r[2] === 'i') { const n = String(r[3]); if (n) items[n] = (items[n] || 0) + 1; }
    else if (r[2] === 'o') { orders++; osum += Number(r[7]) || 0; const D = days[d] || (days[d] = { v: 0, u: {} }); D.o = (D.o || 0) + 1; }
  }
  const out = {}; Object.keys(days).forEach(d => out[d] = { v: days[d].v, u: Object.keys(days[d].u).length, o: days[d].o || 0 });
  const top = Object.keys(items).map(n => [n, items[n]]).sort((a, b) => b[1] - a[1]).slice(0, 15);
  const tb = Object.keys(tables).map(n => [n, tables[n]]).sort((a, b) => b[1] - a[1]).slice(0, 30);
  return { ok: true, views: views, people: Object.keys(all).length, orders: orders, osum: Math.round(osum * 100) / 100, first: first, today: day_(new Date()), days: out, top: top, tables: tb, hours: hours };
}
// لصاحب كرت: ملخص كل المنيوهات (الكل، آخر 7 أيام، اليوم)
function mall_() {
  const rows = mrows_(), out = {}, now = Date.now(), today = day_(now);
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i]; if (r[2] !== 'v') continue;
    const o = out[r[1]] || (out[r[1]] = { all: 0, week: 0, today: 0 });
    o.all++; const t = new Date(r[0]).getTime();
    if (now - t < 7 * 864e5) o.week++;
    if (day_(t) === today) o.today++;
  }
  return { ok: true, m: out };
}


// طلبات المنيو لشاشة المطبخ: كل طلب بينحفظ برقم، والمطعم (بمفتاحه k) بيشوف الطلبات الجديدة وبيطبعها
const MO_HEAD = ['الوقت', 'المنيو', 'الرقم', 'النوع', 'الطاولة', 'الزبون', 'الجوال', 'الأصناف', 'المجموع', 'ملاحظات', 'الحالة', 'الفرع'];
function mord_(p) {
  const e = String(p.e || '').replace(/[^a-z0-9]/gi, '').slice(0, 20); if (!e) throw new Error('no event');
  const c = CacheService.getScriptCache();
  if (!c.get('ev:' + e)) { event_(e); c.put('ev:' + e, '1', 21600); }
  const clip = (x, n) => String(x == null ? '' : x).slice(0, n);
  let items = []; try { items = JSON.parse(p.it || '[]'); } catch (_) {}
  items = (Array.isArray(items) ? items : []).slice(0, 60).map(x => ({ n: clip(x.n, 120), q: Math.max(1, Math.min(99, Number(x.q) || 1)), o: clip(x.o, 200), s: Math.max(0, Math.min(9999, Number(x.s) || 0)) }));
  if (!items.length) throw new Error('empty');
  return qlock_(() => {
    const sh = sheet_('طلبات المنيو', MO_HEAD), rows = sh.getDataRange().getValues(), today = day_(new Date());
    let no = 0; for (let i = rows.length - 1; i >= 1; i--) { if (rows[i][1] !== e) continue; if (day_(rows[i][0]) !== today) break; no = Math.max(no, Number(rows[i][2]) || 0); }
    no++;
    sh.appendRow([new Date(), e, no, clip(p.ty, 12), clip(p.tb, 8), clip(p.n, 80), clip(p.ph, 20), JSON.stringify(items), Math.max(0, Math.min(99999, Number(p.s) || 0)), clip(p.nt, 300), 'new', clip(p.br, 40)]);
    return { ok: true, no: no };
  });
}
function mkeyOk_(p) { const ev = event_(p.e); if (!(p.pass && p.pass === PASS) && !(p.k && p.k === ev.key)) throw new Error('المفتاح غلط'); return ev; }
function mords_(p) {
  mkeyOk_(p);
  const rows = sheet_('طلبات المنيو', MO_HEAD).getDataRange().getValues(), out = [], since = Date.now() - 36 * 3600e3;
  for (let i = rows.length - 1; i >= 1 && out.length < 150; i--) {
    const r = rows[i]; if (r[1] !== p.e) continue; const t = new Date(r[0]).getTime(); if (t < since) break;
    let it = []; try { it = JSON.parse(r[7]); } catch (_) {}
    out.push({ r: i + 1, t: t, no: r[2], ty: r[3], tb: String(r[4]), n: String(r[5]), ph: String(r[6]), it: it, s: r[8], nt: String(r[9]), st: String(r[10]), br: String(r[11] || '') });
  }
  return { ok: true, rows: out };
}
function mdone_(p) {
  mkeyOk_(p);
  const sh = sheet_('طلبات المنيو', MO_HEAD), r = Number(p.r) || 0;
  if (r < 2 || r > sh.getLastRow() || sh.getRange(r, 2).getValues()[0][0] !== p.e) throw new Error('no order');
  sh.getRange(r, 11).setValue(p.st === 'new' ? 'new' : 'done');
  return { ok: true };
}
// المطعم بيعدّل منيوه بنفسه (أسعار، خلصان، أصناف) برابطه الخاص (k)
function msave_(p) {
  mkeyOk_(p);
  let js = String(p.m || ''); if (js.length < 10 || js.length > 400000) throw new Error('bad menu');
  const m = JSON.parse(js);
  // مدة الاشتراك بتضل زي ما حطها كرت (المطعم ما بيقدر يغيّرها)
  let old = {}; try { old = JSON.parse(menuGet_({ e: p.e }).m); } catch (_) {}
  if (old.exp) m.exp = old.exp; else delete m.exp;
  js = JSON.stringify(m);
  return upload_({ e: p.e, kind: 'menu', name: 'menu.json', mime: 'application/json', data: Utilities.base64Encode(js, Utilities.Charset.UTF_8) });
}
function mimg_(p) {
  mkeyOk_(p);
  if (String(p.data || '').length > 2.5 * 1024 * 1024) throw new Error('الصورة كبيرة');
  return { ok: true, id: save_(p.e, 'img', { data: p.data, mime: 'image/jpeg', name: 'img.jpg' }) };
}


/* ═══════════ Qatra: كوبونات المي الإلكترونية لمحلات المي ═══════════
 * المحل: رابطه فيه مفتاح المحل (k). كل موزّع إله مفتاح لحاله. الزبون رابطه فيه رمزه (c) وبيشوف رصيده بس.
 * الرصيد محفوظ بسطر الزبون، وكل حركة (تسليم، دفتر، دفعة) بتنسجل بورقة "قطرة الحركات".
 */
const QS_HEAD = ['الرمز', 'اسم المحل', 'مفتاح المحل', 'واتساب', 'حجم الدفتر', 'سعر الدفتر', 'الموزعين', 'الاشتراك لحد', 'التاريخ', 'الإعدادات'];
const QC_HEAD = ['المحل', 'الرمز', 'الاسم', 'الجوال', 'المنطقة', 'العنوان', 'الرصيد', 'آخر دفتر', 'الدين', 'آخر كمية', 'التاريخ', 'محذوف', 'القوارير عنده', 'أيام التوزيع'];
// أيام التوزيع: أرقام أيام الأسبوع مفصولة بفاصلة (0 الأحد … 6 السبت)
// بالشيت بتنكتب بأسماء الأيام عشان تنقرا (وما يحوّلها الشيت لرقم عشري)
const QDN = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const qdays_ = v => [...new Set(String(v == null ? '' : v).split(/[,،\s]+/).map(x => QDN.indexOf(x) >= 0 ? QDN.indexOf(x) : (/^[0-6]$/.test(x) ? +x : -1)).filter(x => x >= 0))].sort().join(',');
const qdaysTxt_ = v => qdays_(v).split(',').filter(String).map(i => QDN[i]).join('، ');
const QL_HEAD = ['الوقت', 'المحل', 'الزبون', 'النوع', 'الكمية', 'المبلغ', 'مدفوع', 'الموزّع', 'رجّع قوارير', 'المعرّف'];
const QA_HEAD = ['الوقت', 'المحل', 'مين', 'العملية', 'التفاصيل'];
const QQ_HEAD = ['الوقت', 'المحل', 'النوع', 'ملاحظة'];
// أوراق Qatra: لو الورقة قديمة وناقصها أعمدة جديدة، بنكمّل العناوين
function qsh_(name, head) { const sh = sheet_(name, head); if (sh.getLastColumn() < head.length) sh.getRange(1, 1, 1, head.length).setValues([head]); return sh; }
// النص اللي بيبلّش بـ = + - @ بيصير معادلة بالشيت (ممكن حدا يستغلها)، فبنحطله ' قدّامه عشان ينحفظ كنص
const qclip_ = (x, n) => { const v = String(x == null ? '' : x).trim().slice(0, n); return /^[=+\-@]/.test(v) ? "'" + v : v; };
const qnum_ = (x, lo, hi) => Math.max(lo, Math.min(hi, Math.round((Number(x) || 0) * 100) / 100));
const qlock_ = f => { const l = LockService.getScriptLock(); l.waitLock(15000); try { return f(); } finally { l.releaseLock(); } };
function qshopRow_(s) {
  const sh = qsh_('قطرة المحلات', QS_HEAD), rows = sh.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) if (rows[i][0] === s) {
    const r = rows[i]; let d = []; try { d = JSON.parse(r[6] || '[]'); } catch (_) {}
    let o = {}; try { o = JSON.parse(r[9] || '{}'); } catch (_) {}
    return { row: i + 1, sh: sh, s: s, n: String(r[1]), key: String(r[2]), wa: String(r[3]), book: Number(r[4]) || 20, price: Number(r[5]) || 0, drivers: d, exp: r[7] ? new Date(r[7]).getTime() : 0, opt: o };
  }
  throw new Error('المحل مش موجود');
}
// مين صاحب الطلب: المحل (o) أو موزّع (d)
function qauth_(p, ownerOnly) {
  const sh = qshopRow_(String(p.s || ''));
  if (p.k && p.k === sh.key) {
    // رقم سري للوحة المحل (إذا صاحب المحل حطه): بدونه الرابط لحاله ما بيفتح
    const pin = (sh.opt || {}).pin;
    if (pin) {
      const C = CacheService.getScriptCache(), lk = 'qpl:' + sh.s, fk = 'qpf:' + sh.s;
      if (C.get(lk)) throw new Error('PINLOCK');
      if (qpinH_(sh.s, p.pin) !== pin) { if (p.pin) { const n = (Number(C.get(fk)) || 0) + 1; C.put(fk, String(n), 900); if (n >= 5) { C.put(lk, '1', 900); C.remove(fk); qaudit_(sh.s, 'النظام', 'قفل 15 دقيقة', '5 محاولات رقم سري غلط'); throw new Error('PINLOCK'); } } throw new Error('PIN'); }
      C.remove(fk);
    }
    qseen_(sh.s, 'o'); return { shop: sh, role: 'o', me: 'صاحب المحل' };
  }
  if (!ownerOnly && p.k) { const d = sh.drivers.find(x => x.k === p.k); if (d) { qseen_(sh.s, d.k); return { shop: sh, role: 'd', me: d.n }; } }
  if (p.pass && p.pass === PASS) return { shop: sh, role: 'o', me: 'كرت' };
  if (ownerOnly && p.k && sh.drivers.some(x => x.k === p.k)) throw new Error('هاي لصاحب المحل بس');
  throw new Error('الرابط مش صحيح');
}
function qlive_(sh) { if (sh.exp && Date.now() > sh.exp + 3 * 864e5) throw new Error('الاشتراك خلص. احكي مع كرت عشان تجدده'); }
function qsaveShop_(sh) { sh.sh.getRange(sh.row, 2, 1, 7).setValues([[sh.n, sh.key, sh.wa, sh.book, sh.price, JSON.stringify(sh.drivers), sh.exp ? new Date(sh.exp) : '']]); }
function qsaveOpt_(sh) { sh.sh.getRange(sh.row, 10).setValue(JSON.stringify(sh.opt || {})); }
const qbt_ = sh => (sh.opt || {}).bt !== false; // تتبّع القوارير الفاضية (شغّال إلا إذا المحل طفّاه)
function qcustRows_() { const sh = qsh_('قطرة الزباين', QC_HEAD); return { sh: sh, rows: sh.getDataRange().getValues() }; }
const qcObj_ = r => ({ id: String(r[1]), n: String(r[2]), p: String(r[3]), a: String(r[4]), ad: String(r[5]), bal: Number(r[6]) || 0, tot: Number(r[7]) || 0, debt: Number(r[8]) || 0, lastQ: Number(r[9]) || 0, t: r[10] ? new Date(r[10]).getTime() : 0, bot: Number(r[12]) || 0, dy: qdays_(r[13]) });
function qfind_(s, c) {
  const X = qcustRows_();
  for (let i = 1; i < X.rows.length; i++) if (X.rows[i][0] === s && X.rows[i][1] === c && !X.rows[i][11]) return { sh: X.sh, row: i + 1, r: X.rows[i] };
  throw new Error('الزبون مش موجود');
}
function qlog_(s, c, k, q, amt, paid, drv, ret, uid, at) { const t = at ? new Date(at) : new Date(); qsh_('قطرة الحركات', QL_HEAD).appendRow([t, s, c, k, q || 0, amt || 0, paid === false ? 'لا' : 'نعم', drv || '', ret == null ? '' : ret, uid || '']); return t.getTime(); }
// آخر n صف من ورقة (أسرع من قراءة الورقة كلها). off = رقم الصف الأول بالورقة
function qtail_(name, head, n) {
  const sh = qsh_(name, head), last = sh.getLastRow(); if (last < 2) return { sh: sh, rows: [], off: 2 };
  const from = Math.max(2, last - n + 1); return { sh: sh, rows: sh.getRange(from, 1, last - from + 1, head.length).getValues(), off: from };
}
// سجل العمليات: مين عمل شو ومتى
function qaudit_(s, who, act, det) { try { qsh_('قطرة السجل', QA_HEAD).appendRow([new Date(), s, who || '', act, det || '']); } catch (_) {} }
// كل بيانات المحل للوحة التحكم أو للموزّع (حركات آخر 62 يوم)
function qstate_(A) {
  const sh = A.shop, X = qcustRows_(), C = [];
  for (let i = 1; i < X.rows.length; i++) if (X.rows[i][0] === sh.s && !X.rows[i][11]) C.push(qcObj_(X.rows[i]));
  qarchiveMaybe_();
  const lr = qtail_('قطرة الحركات', QL_HEAD, 8000).rows, L = [], from = Date.now() - 62 * 864e5;
  for (let i = 0; i < lr.length; i++) { const r = lr[i]; if (r[1] !== sh.s) continue; const t = new Date(r[0]).getTime(); if (t < from) continue;
    L.push({ t: t, c: String(r[2]), k: String(r[3]), q: Number(r[4]) || 0, amt: Number(r[5]) || 0, paid: r[6] !== 'لا', drv: String(r[7] || ''), r: r[8] === '' || r[8] == null ? null : Number(r[8]), u: String(r[9] || '') }); }
  const J = A.role === 'o' ? qjoins_(sh.s).filter(x => x.st === 'p') : [];
  const shop = { plan: (sh.opt || {}).plan || null, lim: qlim_(sh), dsell: !!(sh.opt || {}).dsell, join: !!(sh.opt || {}).join, n: sh.n, wa: sh.wa, book: sh.book, price: sh.price, exp: sh.exp, trial: (sh.opt || {}).trial || 0, bt: qbt_(sh), days: (sh.opt || {}).days || {}, pin: !!(sh.opt || {}).pin, cliq: (sh.opt || {}).cliq || { on: false, a: '', n: '' } };
  const P = A.role === 'o' ? qreqs_(sh.s).filter(x => x.st === 'p') : [];
  const qr = qsh_('قطرة الجودة', QQ_HEAD).getDataRange().getValues(), Qa = [];
  for (let i = qr.length - 1; i >= 1 && Qa.length < 30; i--) if (qr[i][1] === sh.s) Qa.push({ t: new Date(qr[i][0]).getTime(), k: String(qr[i][2]), m: String(qr[i][3] || '') });
  let G = [];
  if (A.role === 'o') { const ar = qtail_('قطرة السجل', QA_HEAD, 1500).rows; for (let i = ar.length - 1; i >= 0 && G.length < 60; i--) if (ar[i][1] === sh.s) G.push({ t: new Date(ar[i][0]).getTime(), w: String(ar[i][2]), a: String(ar[i][3]), d: String(ar[i][4]) }); }
  return { ok: true, role: A.role, me: A.me, shop: shop, drivers: A.role === 'o' ? sh.drivers : sh.drivers.map(d => ({ n: d.n })), C: C, L: L, Qa: Qa, P: P, G: G, J: J };
}
function qnew_(p) {
  const n = qclip_(p.n, 60); if (!n) throw new Error('اكتب اسم المحل');
  const s = 'q' + rnd_(7), k = 'k' + rnd_(15), days = qnum_(p.days || 30, 1, 400);
  const later = p.first !== false; // افتراضياً: بتبلّش مع أول زبون
  qsh_('قطرة المحلات', QS_HEAD).appendRow([s, n, k, qclip_(p.wa, 20), 20, 0, JSON.stringify([]), later ? '' : new Date(Date.now() + days * 864e5), new Date(), JSON.stringify(Object.assign(later ? { trial: days } : {}, qplanObj_(p)))]);
  return { ok: true, s: s, k: k };
}
function qshops_() {
  const rows = qsh_('قطرة المحلات', QS_HEAD).getDataRange().getValues(), X = qcustRows_(), cnt = {}, out = [];
  for (let i = 1; i < X.rows.length; i++) if (!X.rows[i][11]) cnt[X.rows[i][0]] = (cnt[X.rows[i][0]] || 0) + 1;
  const lr = qsh_('قطرة الحركات', QL_HEAD).getDataRange().getValues(), dm = {}, m0 = Date.now() - 30 * 864e5;
  for (let i = 1; i < lr.length; i++) if (lr[i][3] === 'd' && new Date(lr[i][0]).getTime() > m0) dm[lr[i][1]] = (dm[lr[i][1]] || 0) + (Number(lr[i][4]) || 0);
  for (let i = 1; i < rows.length; i++) { const r = rows[i]; let d = []; try { d = JSON.parse(r[6] || '[]'); } catch (_) {}
    out.push({ s: r[0], n: String(r[1]), k: String(r[2]), wa: String(r[3]), drivers: d, seen: qseenGet_(r[0]), plan: (() => { try { return JSON.parse(r[9] || '{}').plan || null; } catch (_) { return null; } })(), trial: (() => { try { return JSON.parse(r[9] || '{}').trial || 0; } catch (_) { return 0; } })(), exp: r[7] ? new Date(r[7]).getTime() : 0, t: r[8] ? new Date(r[8]).getTime() : 0, cust: cnt[r[0]] || 0, month: dm[r[0]] || 0 }); }
  return { ok: true, shops: out.reverse() };
}
function qexp_(p) { return qlock_(() => { const sh = qshopRow_(p.s); if (sh.opt && sh.opt.trial) { sh.exp = Date.now() + sh.opt.trial * 864e5; delete sh.opt.trial; qsaveOpt_(sh); } const base = Math.max(Date.now(), sh.exp || 0); sh.exp = base + qnum_(p.days, -400, 800) * 864e5; qsaveShop_(sh); return { ok: true, exp: sh.exp }; }); }
function qget_(p) { return qstate_(qauth_(p)); }
// إعدادات المحل (صاحب المحل بس): الاسم، الواتساب، حجم وسعر الدفتر، الموزّعين
function qset_(p) {
  return qlock_(() => {
    const A = qauth_(p, true), sh = A.shop;
    if (p.n != null) sh.n = qclip_(p.n, 60) || sh.n;
    if (p.wa != null) sh.wa = qclip_(p.wa, 20);
    if (p.book != null) sh.book = qnum_(p.book, 1, 500);
    if (p.price != null) sh.price = qnum_(p.price, 0, 1000);
    if (p.addDriver) qaudit_(sh.s, A.me, 'إضافة موزّع', qclip_(p.addDriver, 40));
    if (p.delDriver) { const dd = sh.drivers.find(d => d.k === p.delDriver); if (dd) qaudit_(sh.s, A.me, 'حذف موزّع', dd.n); }
    if (p.addDriver) { const n = qclip_(p.addDriver, 40); if (sh.drivers.some(d => d.n === n)) throw new Error('الاسم موجود'); if (sh.drivers.length >= 20) throw new Error('كثير موزّعين'); sh.drivers.push({ n: n, k: 'd' + rnd_(11) }); }
    if (p.delDriver) sh.drivers = sh.drivers.filter(d => d.k !== p.delDriver);
    if (p.bt != null) { sh.opt = sh.opt || {}; sh.opt.bt = !!p.bt; qsaveOpt_(sh); }
    if (p.dsell != null) { sh.opt = sh.opt || {}; sh.opt.dsell = !!p.dsell; qsaveOpt_(sh); qaudit_(sh.s, A.me, p.dsell ? 'الموزّعين بيبيعوا وبيقبضوا' : 'وقف بيع الموزّعين', ''); }
    if (p.join != null) { sh.opt = sh.opt || {}; sh.opt.join = !!p.join; qsaveOpt_(sh); }
    if (p.cliq != null) { // الدفع بكليك: {on, a: الاسم المستعار أو الرقم, n: اسم صاحب الحساب}
      let c = {}; try { c = typeof p.cliq === 'string' ? JSON.parse(p.cliq) : p.cliq; } catch (_) {}
      sh.opt = sh.opt || {}; sh.opt.cliq = { on: !!c.on, a: qclip_(c.a, 40), n: qclip_(c.n, 60) };
      if (sh.opt.cliq.on && !sh.opt.cliq.a) throw new Error('اكتب الاسم المستعار أو رقم كليك'); qsaveOpt_(sh);
    }
    if (p.days != null) { // {المنطقة: "0,3"}
      let d = {}; try { d = typeof p.days === 'string' ? JSON.parse(p.days) : p.days; } catch (_) {}
      const out = {}; Object.keys(d || {}).slice(0, 80).forEach(k => { const a = qclip_(k, 40), v = qdays_(d[k]); if (a && v) out[a] = v; });
      sh.opt = sh.opt || {}; sh.opt.days = out; qsaveOpt_(sh);
    }
    qsaveShop_(sh); return qstate_(A);
  });
}
function qcust_(p) {
  return qlock_(() => {
    const A = qauth_(p, true); qlive_(A.shop);
    const n = qclip_(p.n, 60); if (!n) throw new Error('اكتب اسم الزبون');
    const X = qcustRows_();
    for (let i = 1; i < X.rows.length; i++) if (X.rows[i][0] === A.shop.s && !X.rows[i][11] && String(X.rows[i][2]) === n && X.rows[i][1] !== p.c) throw new Error('في زبون بنفس الاسم');
    const d = [n, qclip_(p.p, 20), qclip_(p.ar, 40), qclip_(p.ad, 120)]; // المنطقة بـ ar عشان a هي نوع الطلب
    if (p.c) { const f = qfind_(A.shop.s, p.c); f.sh.getRange(f.row, 3, 1, 4).setValues([d]); if (p.bot != null && qnum_(p.bot, 0, 999) !== (Number(f.r[12]) || 0)) qaudit_(A.shop.s, A.me, 'تعديل قوارير', n + ': ' + (Number(f.r[12]) || 0) + ' ← ' + qnum_(p.bot, 0, 999)); if (p.bot != null) f.sh.getRange(f.row, 13).setValue(qnum_(p.bot, 0, 999)); if (p.dy != null) f.sh.getRange(f.row, 14).setValue(qdaysTxt_(p.dy)); return qstate_(A); }
    if (A.shop.opt && A.shop.opt.trial) { A.shop.exp = Date.now() + A.shop.opt.trial * 864e5; delete A.shop.opt.trial; qsaveShop_(A.shop); qsaveOpt_(A.shop); qaudit_(A.shop.s, A.me, 'بلّشت الفترة المجانية', 'لحد ' + Utilities.formatDate(new Date(A.shop.exp), 'Asia/Amman', 'dd/MM/yyyy')); }
    qroom_(A.shop, 1, X);
    const c = 'c' + rnd_(9), q = qnum_(p.q, 0, 500), amt = qnum_(p.amt, 0, 1000), paid = p.paid !== false;
    X.sh.appendRow([A.shop.s, c].concat(d, [q, q, paid ? 0 : amt, 0, new Date(), '', qnum_(p.bot, 0, 999), qdaysTxt_(p.dy)]));
    if (q) qlog_(A.shop.s, c, 'b', q, amt, paid, A.me);
    const st = qstate_(A); st.c = c; return st;
  });
}
function qdel_(p) { return qlock_(() => { const A = qauth_(p, true); const f = qfind_(A.shop.s, p.c); f.sh.getRange(f.row, 12).setValue(new Date()); qaudit_(A.shop.s, A.me, 'حذف زبون', String(f.r[2]) + ' · رصيده ' + (Number(f.r[6]) || 0)); return qstate_(A); }); }
function qbook_(p) {
  return qlock_(() => {
    const A = qauth_(p); qlive_(A.shop); if (A.role !== 'o' && !(A.shop.opt || {}).dsell) throw new Error('هاي لصاحب المحل بس');
    const f = qfind_(A.shop.s, p.c), q = qnum_(p.q, 1, 500), amt = qnum_(p.amt, 0, 1000), paid = p.paid !== false;
    const bal = (Number(f.r[6]) || 0) + q, debt = (Number(f.r[8]) || 0) + (paid ? 0 : amt);
    f.sh.getRange(f.row, 7, 1, 3).setValues([[bal, Math.max(bal, 1), debt]]);
    qlog_(A.shop.s, p.c, 'b', q, amt, paid, A.me); return qstate_(A);
  });
}
function qpay_(p) {
  return qlock_(() => {
    const A = qauth_(p); if (A.role !== 'o' && !(A.shop.opt || {}).dsell) throw new Error('هاي لصاحب المحل بس'); const f = qfind_(A.shop.s, p.c), amt = qnum_(p.amt, 0.01, 10000);
    f.sh.getRange(f.row, 9).setValue(Math.max(0, (Number(f.r[8]) || 0) - amt));
    qlog_(A.shop.s, p.c, 'p', 0, amt, true, A.me); return qstate_(A);
  });
}
// تسليم مي: الموزّع أو صاحب المحل بيخصم من رصيد الزبون
function qdeliver_(p) {
  return qlock_(() => {
    const A = qauth_(p); qlive_(A.shop);
    const uid = qclip_(p.u, 24);
    if (uid) { const tl = qtail_('قطرة الحركات', QL_HEAD, 2000).rows; for (let i = tl.length - 1; i >= 0; i--) if (tl[i][9] === uid && tl[i][1] === A.shop.s) { const st = qstate_(A); st.done = { t: new Date(tl[i][0]).getTime(), c: String(tl[i][2]), q: Number(tl[i][4]) || 0, dup: true }; return st; } }
    let at = Number(p.at) || 0; if (!(at > Date.now() - 3 * 864e5 && at <= Date.now() + 60000)) at = 0;
    const f = qfind_(A.shop.s, p.c), q = qnum_(p.q, 1, 50), bal = (Number(f.r[6]) || 0) - q;
    f.sh.getRange(f.row, 7).setValue(bal); f.sh.getRange(f.row, 10).setValue(q);
    let ret = null, bot = Number(f.r[12]) || 0;
    if (qbt_(A.shop)) { ret = p.r == null ? q : qnum_(p.r, 0, 99); bot = Math.max(0, bot + q - ret); f.sh.getRange(f.row, 13).setValue(bot); }
    const t = qlog_(A.shop.s, p.c, 'd', q, 0, true, A.me, ret, uid, at);
    const st = qstate_(A); st.done = { t: t, c: p.c, q: q, bal: bal, r: ret, bot: bot }; return st;
  });
}
// تراجع عن تسليم خلال 15 دقيقة، من نفس الشخص اللي سجّله (أو صاحب المحل)
function qundo_(p) {
  return qlock_(() => {
    const A = qauth_(p), T = qtail_('قطرة الحركات', QL_HEAD, 6000), sh = T.sh, rows = T.rows, t = Number(p.t);
    // الموزّع: خلال 15 دقيقة. صاحب المحل: أي تسليم من آخر 7 أيام
    if (Date.now() - t > (A.role === 'o' ? 7 * 864e5 : 15 * 60000)) throw new Error(A.role === 'o' ? 'بنقدر نلغي تسليمات آخر 7 أيام بس' : 'فات وقت التراجع');
    for (let i = rows.length - 1; i >= 0; i--) { const r = rows[i];
      if (r[1] === A.shop.s && r[2] === p.c && r[3] === 'd' && Math.abs(new Date(r[0]).getTime() - t) < 1000) {
        if (A.role !== 'o' && String(r[7]) !== A.me) throw new Error('ما بتقدر تلغي تسليم غيرك');
        const f = qfind_(A.shop.s, p.c); f.sh.getRange(f.row, 7).setValue((Number(f.r[6]) || 0) + (Number(r[4]) || 0));
        if (r[8] !== '' && r[8] != null) f.sh.getRange(f.row, 13).setValue(Math.max(0, (Number(f.r[12]) || 0) - (Number(r[4]) || 0) + (Number(r[8]) || 0)));
        sh.deleteRow(T.off + i); qaudit_(A.shop.s, A.me, 'إلغاء تسليم', String(f.r[2]) + ' · ' + (Number(r[4]) || 0) + ' غالون · ' + Utilities.formatDate(new Date(r[0]), 'Asia/Amman', 'dd/MM HH:mm')); return qstate_(A); } }
    throw new Error('ما لقينا التسليم');
  });
}
// صفحة الزبون: رصيده وآخر تسليماته بس
function qme_(p) {
  const sh = qshopRow_(String(p.s || '')); let f; try { f = qfind_(sh.s, String(p.c || '')); } catch (_) { return { ok: false, err: 'NOCUST', shop: { n: sh.n, wa: sh.wa } }; }
  const c = qcObj_(f.r);
  const lr = qtail_('قطرة الحركات', QL_HEAD, 6000).rows, L = [];
  for (let i = lr.length - 1; i >= 0 && L.length < 8; i--) if (lr[i][1] === sh.s && lr[i][2] === c.id && lr[i][3] === 'd') L.push({ t: new Date(lr[i][0]).getTime(), q: Number(lr[i][4]) || 0 });
  const qr = qsh_('قطرة الجودة', QQ_HEAD).getDataRange().getValues(), qa = {};
  for (let i = qr.length - 1; i >= 1; i--) if (qr[i][1] === sh.s && !qa[qr[i][2]]) qa[qr[i][2]] = { t: new Date(qr[i][0]).getTime(), m: String(qr[i][3] || '') };
  const cq = (sh.opt || {}).cliq, mine = qreqs_(sh.s).filter(x => x.c === c.id).pop() || null;
  return { ok: true, shop: { n: sh.n, wa: sh.wa, bt: qbt_(sh), book: sh.book, price: sh.price, cliq: cq && cq.on ? { a: cq.a, n: cq.n } : null }, req: mine && { st: mine.st, q: mine.q, amt: mine.amt, t: mine.t }, c: { n: c.n, a: c.a, ad: c.ad, bal: c.bal, tot: c.tot, lastQ: c.lastQ, bot: c.bot, dy: c.dy || ((sh.opt || {}).days || {})[c.a] || '' }, L: L, qa: qa };
}
// جودة المي: المحل بيسجّل فحص المي (w) أو تغيير فلتر (f) أو تعقيم (s)، وآخر وحدة من كل نوع بتطلع للزبون
function qqual_(p) {
  const A = qauth_(p, true), k = { w: 'w', f: 'f', s: 's' }[p.t]; if (!k) throw new Error('bad type');
  if (p.del) { const sh = qsh_('قطرة الجودة', QQ_HEAD), rows = sh.getDataRange().getValues();
    for (let i = rows.length - 1; i >= 1; i--) if (rows[i][1] === A.shop.s && Math.abs(new Date(rows[i][0]).getTime() - Number(p.del)) < 1000) { sh.deleteRow(i + 1); break; }
    return qstate_(A); }
  qsh_('قطرة الجودة', QQ_HEAD).appendRow([new Date(), A.shop.s, k, qclip_(p.m, 120)]);
  return qstate_(A);
}

// عدّاد عام للصفحة الرئيسية: زيارات الموقع (k=s) ومرات فتح الدعوات الحقيقية (k=i)
function hits_() { const P = PropertiesService.getScriptProperties(); return { ok: true, site: Number(P.getProperty('hit_site') || 0), inv: Number(P.getProperty('hit_inv') || 0) }; }
function hit_(p) {
  const k = { s: 'site', i: 'inv' }[p.k]; if (!k) throw new Error('bad key');
  const L = LockService.getScriptLock(); L.waitLock(5000);
  try { const P = PropertiesService.getScriptProperties(); P.setProperty('hit_' + k, String(Number(P.getProperty('hit_' + k) || 0) + 1)); } finally { L.releaseLock(); }
  return hits_();
}

// روابط قصيرة للدعوات: الرابط الطويل (التصميم + ?i=…) بينحفظ بورقة، وبياخذ رمز قصير. نفس الرابط دايماً نفس الرمز
const SL_HEAD = ['الرمز', 'الرابط', 'الوقت'];
function sput_(p) {
  const u = String(p.u || '');
  if (u.length < 8 || u.length > 9000 || !/^[a-z0-9][\w\-\/]*\/\?[\w\-=&%.~]+$/i.test(u)) throw new Error('bad link');
  const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, u, Utilities.Charset.UTF_8);
  const c = Utilities.base64EncodeWebSafe(d).replace(/[-_=]/g, '').slice(0, 7);
  const C = CacheService.getScriptCache();
  if (C.get('sl:' + c) === u) return { ok: true, c: c };
  const L = LockService.getScriptLock(); L.waitLock(8000);
  try {
    const sh = sheet_('روابط قصيرة', SL_HEAD);
    const f = sh.getRange('A:A').createTextFinder(c).matchEntireCell(true).findNext();
    if (!f) sh.appendRow([c, u, new Date()]);
  } finally { L.releaseLock(); }
  if (u.length < 90000) C.put('sl:' + c, u, 21600);
  return { ok: true, c: c };
}
function sget_(p) {
  const c = String(p.c || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 12); if (!c) throw new Error('no code');
  const C = CacheService.getScriptCache(); let u = C.get('sl:' + c);
  if (!u) {
    const sh = sheet_('روابط قصيرة', SL_HEAD), f = sh.getRange('A:A').createTextFinder(c).matchEntireCell(true).findNext();
    if (!f) throw new Error('not found');
    u = String(sh.getRange(f.getRow(), 2).getValue()); C.put('sl:' + c, u, 21600);
  }
  return { ok: true, u: u };
}

// الرقم السري للوحة المحل: بصمة (SHA-256 لـ "المحل:الرقم")، مش الرقم نفسه
function qpinH_(s, pin) {
  pin = String(pin || '').replace(/\D/g, ''); if (!pin) return '';
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s + ':' + pin, Utilities.Charset.UTF_8).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}
// حط / غيّر / شيل الرقم السري: صاحب المحل (بالرقم القديم إذا في) أو كرت بكلمة السر
function qpin_(p) {
  return qlock_(() => {
    const A = qauth_(p, true), sh = A.shop, np = String(p.np || '').replace(/\D/g, '');
    if (np && (np.length < 4 || np.length > 8)) throw new Error('الرقم السري لازم يكون من 4 لـ 8 أرقام');
    sh.opt = sh.opt || {};
    if (np) sh.opt.pin = qpinH_(sh.s, np); else delete sh.opt.pin; qaudit_(sh.s, A.me, np ? 'تغيير الرقم السري' : 'شيل الرقم السري', '');
    qsaveOpt_(sh);
    return { ok: true, pin: !!sh.opt.pin };
  });
}

// ── الدفع بكليك: الزبون بيدفع وبيرفع صورة الوصل، وصاحب المحل بيوافق فبتنزل الكوبونات ──
const QP_HEAD = ['الوقت', 'المحل', 'الزبون', 'الكوبونات', 'المبلغ', 'الوصل', 'الحالة', 'الرقم'];
function qreqs_(s) {
  const r = qsh_('قطرة طلبات الدفع', QP_HEAD).getDataRange().getValues(), out = [];
  for (let i = 1; i < r.length; i++) if (r[i][1] === s) out.push({ id: String(r[i][7]), t: new Date(r[i][0]).getTime(), c: String(r[i][2]), q: Number(r[i][3]) || 0, amt: Number(r[i][4]) || 0, f: String(r[i][5] || ''), st: String(r[i][6] || 'p') });
  return out;
}
function qfolder_() {
  const P = PropertiesService.getScriptProperties(), id = P.getProperty('qatra_folder');
  if (id) { try { return DriveApp.getFolderById(id); } catch (_) {} }
  const f = DriveApp.createFolder('قطرة - وصولات كليك'); P.setProperty('qatra_folder', f.getId()); return f;
}
function qreq_(p) {
  const sh = qshopRow_(String(p.s || '')), cq = (sh.opt || {}).cliq; qlive_(sh);
  if (!cq || !cq.on) throw new Error('الدفع بكليك مش مفعّل بهالمحل');
  const f = qfind_(sh.s, String(p.c || '')), c = qcObj_(f.r), n = qnum_(p.b, 1, 5);
  if (qreqs_(sh.s).some(x => x.c === c.id && x.st === 'p')) throw new Error('عندك طلب لسا بيستنى موافقة المحل');
  if (!p.data) throw new Error('ارفع صورة وصل الدفع');
  const bytes = Utilities.base64Decode(p.data); if (bytes.length > 6 * 1024 * 1024) throw new Error('الصورة كبيرة');
  const file = qfolder_().createFile(Utilities.newBlob(bytes, p.mime || 'image/jpeg', sh.s + '-' + c.id + '-' + Date.now()));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  qsh_('قطرة طلبات الدفع', QP_HEAD).appendRow([new Date(), sh.s, c.id, n * sh.book, n * sh.price, file.getId(), 'p', 'r' + rnd_(10)]);
  return qme_(p);
}
function qreqDo_(p, ok) {
  return qlock_(() => {
    const A = qauth_(p, true), sh = qsh_('قطرة طلبات الدفع', QP_HEAD), r = sh.getDataRange().getValues();
    for (let i = 1; i < r.length; i++) if (r[i][1] === A.shop.s && String(r[i][7]) === String(p.id)) {
      if (r[i][6] !== 'p') throw new Error('الطلب انعالج قبل');
      sh.getRange(i + 1, 7).setValue(ok ? 'ok' : 'no'); qaudit_(A.shop.s, A.me, ok ? 'موافقة دفعة كليك' : 'رفض دفعة كليك', (Number(r[3]) || 0) + ' كوبون · ' + (Number(r[4]) || 0) + ' د.أ');
      if (ok) {
        const f = qfind_(A.shop.s, String(r[i][2])), q = Number(r[i][3]) || 0, amt = Number(r[i][4]) || 0, bal = (Number(f.r[6]) || 0) + q;
        f.sh.getRange(f.row, 7, 1, 2).setValues([[bal, Math.max(bal, 1)]]);
        qlog_(A.shop.s, String(r[i][2]), 'b', q, amt, true, 'كليك');
      }
      return qstate_(A);
    }
    throw new Error('الطلب مش موجود');
  });
}

// آخر دخول لصاحب المحل (o) ولكل موزّع (مفتاحه): بينكتب مرة كل 10 دقايق بالكثير
function qseenGet_(s) { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('qseen_' + s) || '{}'); } catch (_) { return {}; } }
function qseen_(s, who) {
  try {
    const C = CacheService.getScriptCache(), ck = 'qs:' + s + ':' + who; if (C.get(ck)) return; C.put(ck, '1', 600);
    const m = qseenGet_(s); m[who] = Date.now(); PropertiesService.getScriptProperties().setProperty('qseen_' + s, JSON.stringify(m));
  } catch (_) {}
}

// ── الأرشيف: الحركات الأقدم من 120 يوم بتنتقل لورقة "قطرة الحركات - أرشيف" (مرة باليوم) ──
function qarchiveMaybe_() {
  try { const P = PropertiesService.getScriptProperties(), d = Utilities.formatDate(new Date(), 'Asia/Amman', 'yyyy-MM-dd'); if (P.getProperty('qarch') === d) return; P.setProperty('qarch', d); qarchive_(); } catch (_) {}
}
function qarchive_() {
  const sh = qsh_('قطرة الحركات', QL_HEAD), last = sh.getLastRow(); if (last < 3) return 0;
  const lim = Date.now() - 120 * 864e5, n = Math.min(last - 1, 5000), rows = sh.getRange(2, 1, n, QL_HEAD.length).getValues();
  let k = 0; while (k < rows.length && new Date(rows[k][0]).getTime() < lim) k++;
  if (!k) return 0;
  const ar = qsh_('قطرة الحركات - أرشيف', QL_HEAD); ar.getRange(ar.getLastRow() + 1, 1, k, QL_HEAD.length).setValues(rows.slice(0, k));
  sh.deleteRows(2, k); return k;
}
// ── نسخة احتياطية أسبوعية للشيت كامل (بتضل آخر 8 نسخ) ──
function qbackup() {
  const P = PropertiesService.getScriptProperties(); let fid = P.getProperty('backup_folder'), fo;
  try { fo = fid && DriveApp.getFolderById(fid); } catch (_) {}
  if (!fo) { fo = DriveApp.createFolder('كرت - نسخ احتياطية'); P.setProperty('backup_folder', fo.getId()); }
  const ss = SpreadsheetApp.getActive(); DriveApp.getFileById(ss.getId()).makeCopy('نسخة كرت ' + Utilities.formatDate(new Date(), 'Asia/Amman', 'yyyy-MM-dd'), fo);
  const it = fo.getFiles(), L = []; while (it.hasNext()) L.push(it.next()); L.sort((a, b) => b.getDateCreated() - a.getDateCreated()); L.slice(8).forEach(f => f.setTrashed(true));
}
// شغّلها مرة وحدة من محرر Apps Script (اختارها من القائمة فوق ← Run): بتركّب النسخة الاحتياطية الأسبوعية
function setupQatra() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'qbackup').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('qbackup').timeBased().onWeekDay(ScriptApp.WeekDay.FRIDAY).atHour(3).create();
  qbackup(); qarchive_(); return 'تمام ✓';
}

// ── 2) إدخال زباين دفعة وحدة (من Excel): [{n,p,ar,ad,q}] ──
function qimport_(p) {
  return qlock_(() => {
    const A = qauth_(p, true); qlive_(A.shop);
    let L = []; try { L = typeof p.rows === 'string' ? JSON.parse(p.rows) : p.rows; } catch (_) {}
    if (!Array.isArray(L) || !L.length) throw new Error('ما في زباين');
    if (L.length > 800) throw new Error('بالكثير 800 زبون بالمرة');
    const X = qcustRows_(), have = new Set(); for (let i = 1; i < X.rows.length; i++) if (X.rows[i][0] === A.shop.s && !X.rows[i][11]) have.add(String(X.rows[i][2]));
    if (A.shop.opt && A.shop.opt.trial) { A.shop.exp = Date.now() + A.shop.opt.trial * 864e5; delete A.shop.opt.trial; qsaveShop_(A.shop); qsaveOpt_(A.shop); }
    const now = new Date(), C = [], M = []; let skip = 0;
    { const nn = new Set(); L.forEach(r => { const n = qclip_(r.n, 60); if (n && !have.has(n)) nn.add(n); }); qroom_(A.shop, nn.size, X); }
    L.forEach(r => { const n = qclip_(r.n, 60); if (!n || have.has(n)) { skip++; return; } have.add(n);
      const c = 'c' + rnd_(9), q = qnum_(r.q, -500, 500);
      C.push([A.shop.s, c, n, qclip_(r.p, 20), qclip_(r.ar, 40), qclip_(r.ad, 120), q, Math.max(q, 1), 0, 0, now, '', 0, '']);
      if (q > 0) M.push([now, A.shop.s, c, 'b', q, 0, 'نعم', 'رصيد افتتاحي', '', '']); });
    if (C.length) X.sh.getRange(X.sh.getLastRow() + 1, 1, C.length, C[0].length).setValues(C);
    if (M.length) { const ms = qsh_('قطرة الحركات', QL_HEAD); ms.getRange(ms.getLastRow() + 1, 1, M.length, QL_HEAD.length).setValues(M); }
    qaudit_(A.shop.s, A.me, 'إدخال زباين من Excel', C.length + ' زبون' + (skip ? ' · ' + skip + ' تكرر أو فاضي' : ''));
    const st = qstate_(A); st.imp = { added: C.length, skip: skip }; return st;
  });
}
// ── 4) صاحب المحل استلم المصاري من الموزّع ──
function qsettle_(p) {
  return qlock_(() => {
    const A = qauth_(p, true), d = A.shop.drivers.find(x => x.n === String(p.d || '')); if (!d) throw new Error('الموزّع مش موجود');
    const amt = qnum_(p.amt, 0.01, 100000); qlog_(A.shop.s, '', 's', 0, amt, true, d.n);
    qaudit_(A.shop.s, A.me, 'استلم مصاري من موزّع', d.n + ' · ' + amt + ' د.أ'); return qstate_(A);
  });
}
// ── 6) الزبون بيسجّل حاله (من QR المحل) وصاحب المحل بيوافق ──
const QJ_HEAD = ['الوقت', 'المحل', 'الاسم', 'الجوال', 'المنطقة', 'العنوان', 'الحالة', 'الرقم'];
function qjoins_(s) { const r = qsh_('قطرة طلبات التسجيل', QJ_HEAD).getDataRange().getValues(), o = [];
  for (let i = 1; i < r.length; i++) if (r[i][1] === s) o.push({ id: String(r[i][7]), t: new Date(r[i][0]).getTime(), n: String(r[i][2]), p: String(r[i][3]), a: String(r[i][4]), ad: String(r[i][5]), st: String(r[i][6]) }); return o; }
function qjinfo_(p) { const sh = qshopRow_(String(p.s || '')); if (!(sh.opt || {}).join) throw new Error('التسجيل مسكّر بهالمحل'); return { ok: true, n: sh.n, wa: sh.wa }; }
function qjoin_(p) {
  return qlock_(() => {
    const sh = qshopRow_(String(p.s || '')); qlive_(sh); if (!(sh.opt || {}).join) throw new Error('التسجيل مسكّر بهالمحل');
    const n = qclip_(p.n, 60), ph = qclip_(p.p, 20).replace(/[^0-9+]/g, ''); if (!n || ph.length < 9) throw new Error('اكتب اسمك ورقم جوالك');
    const J = qjoins_(sh.s); if (J.filter(x => x.st === 'p').length >= 40) throw new Error('في طلبات كثير، جرّب بعدين');
    if (J.some(x => x.st === 'p' && x.p === ph)) throw new Error('طلبك وصل قبل، المحل رح يتواصل معك');
    qsh_('قطرة طلبات التسجيل', QJ_HEAD).appendRow([new Date(), sh.s, n, ph, qclip_(p.ar, 40), qclip_(p.ad, 120), 'p', 'j' + rnd_(10)]);
    return { ok: true, n: sh.n, wa: sh.wa };
  });
}
function qjoinDo_(p) {
  return qlock_(() => {
    const A = qauth_(p, true), sh = qsh_('قطرة طلبات التسجيل', QJ_HEAD), r = sh.getDataRange().getValues();
    for (let i = 1; i < r.length; i++) if (r[i][1] === A.shop.s && String(r[i][7]) === String(p.id)) {
      if (r[i][6] !== 'p') throw new Error('الطلب انعالج قبل');
      sh.getRange(i + 1, 7).setValue(p.ok ? 'ok' : 'no');
      let c = '';
      if (p.ok) { const X = qcustRows_(); qroom_(A.shop, 1, X); let n = String(r[i][2]); const names = new Set(); for (let j = 1; j < X.rows.length; j++) if (X.rows[j][0] === A.shop.s && !X.rows[j][11]) names.add(String(X.rows[j][2]));
        if (names.has(n)) n = n + ' (' + String(r[i][3]).slice(-4) + ')';
        c = 'c' + rnd_(9); X.sh.appendRow([A.shop.s, c, n, String(r[i][3]), String(r[i][4]), String(r[i][5]), 0, 1, 0, 0, new Date(), '', 0, '']);
        qaudit_(A.shop.s, A.me, 'وافق على تسجيل زبون', n); }
      const st = qstate_(A); st.c = c; return st;
    }
    throw new Error('الطلب مش موجود');
  });
}

// باقة المحل (أساسي 150 زبون، محل 500، مفتوح) ودفع شهري أو سنوي: لإلك بالإدارة بس
const QPLANS = { 'أساسي': 150, 'محل': 500, 'مفتوح': 0 };
function qplanObj_(p) { return p.plan && QPLANS.hasOwnProperty(p.plan) ? { plan: { n: p.plan, b: p.bill === 'y' ? 'y' : 'm' } } : {}; }
function qplan_(p) { return qlock_(() => { const sh = qshopRow_(p.s), o = qplanObj_(p); if (!o.plan) throw new Error('اختار الباقة'); sh.opt = sh.opt || {}; sh.opt.plan = o.plan; qsaveOpt_(sh); return { ok: true, plan: o.plan }; }); }

// ── الدفع بكليك لخدمات كرت: الزبون بيرفع الوصل، وصاحب كرت بيشوفه بصفحة "المدفوعات" وبيأكد ──
const KP_HEAD = ['الوقت', 'الرقم', 'الاسم', 'الجوال', 'المبلغ', 'عن شو', 'القسم', 'الوصل', 'الحالة', 'ملاحظة'];
function kfolder_() {
  const P = PropertiesService.getScriptProperties(), id = P.getProperty('kpay_folder');
  if (id) { try { return DriveApp.getFolderById(id); } catch (_) {} }
  const f = DriveApp.createFolder('كرت - وصولات كليك'); P.setProperty('kpay_folder', f.getId()); return f;
}
function kpay_(p) {
  return qlock_(() => {
    const n = qclip_(p.n, 60), ph = qclip_(p.p, 20).replace(/[^0-9+]/g, ''), amt = qnum_(p.amt, 0, 100000), w = qclip_(p.w, 120);
    if (!n || ph.length < 9) throw new Error('اكتب اسمك ورقم جوالك'); if (!(amt > 0)) throw new Error('اكتب المبلغ'); if (!p.data) throw new Error('ارفع صورة الوصل');
    const C = CacheService.getScriptCache(), rk = 'kp:' + ph; if (Number(C.get(rk) || 0) >= 6) throw new Error('بعتت كثير، جرّب بعد ساعة'); C.put(rk, String(Number(C.get(rk) || 0) + 1), 3600);
    const gk = 'kp:all:' + Utilities.formatDate(new Date(), 'Asia/Amman', 'yyyyMMddHH'); if (Number(C.get(gk) || 0) >= 80) throw new Error('في ضغط هلأ، ابعت الوصل عالواتساب 0793300700'); C.put(gk, String(Number(C.get(gk) || 0) + 1), 3700);
    const bytes = Utilities.base64Decode(p.data); if (bytes.length > 6 * 1024 * 1024) throw new Error('الصورة كبيرة');
    const id = 'P' + rnd_(6).toUpperCase(), f = kfolder_().createFile(Utilities.newBlob(bytes, p.mime || 'image/jpeg', id + '-' + n));
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    qsh_('كرت المدفوعات', KP_HEAD).appendRow([new Date(), id, n, ph, amt, w, qclip_(p.sec, 30), f.getId(), 'p', '']);
    return { ok: true, id: id };
  });
}
function kpays_(p) {
  const r = qsh_('كرت المدفوعات', KP_HEAD).getDataRange().getValues(), L = [];
  for (let i = r.length - 1; i >= 1 && L.length < 300; i--) L.push({ t: new Date(r[i][0]).getTime(), id: String(r[i][1]), n: String(r[i][2]), p: String(r[i][3]), amt: Number(r[i][4]) || 0, w: String(r[i][5]), sec: String(r[i][6]), f: String(r[i][7]), st: String(r[i][8] || 'p'), note: String(r[i][9] || '') });
  return { ok: true, L: L };
}
function kpayDo_(p) {
  return qlock_(() => {
    const sh = qsh_('كرت المدفوعات', KP_HEAD), r = sh.getDataRange().getValues();
    for (let i = 1; i < r.length; i++) if (String(r[i][1]) === String(p.id)) { sh.getRange(i + 1, 9, 1, 2).setValues([[p.ok ? 'ok' : 'no', qclip_(p.note, 200)]]); return kpays_(p); }
    throw new Error('الدفعة مش موجودة');
  });
}
function kpayst_(p) {
  const r = qtail_('كرت المدفوعات', KP_HEAD, 3000).rows;
  for (let i = r.length - 1; i >= 0; i--) if (String(r[i][1]) === String(p.id || '').toUpperCase()) return { ok: true, st: String(r[i][8] || 'p'), amt: Number(r[i][4]) || 0, w: String(r[i][5]) };
  throw new Error('الرقم مش موجود');
}

// حد الباقة (أساسي 150، محل 500، مفتوح بدون حد). محل بدون باقة = بدون حد
function qlim_(sh) { const p = (sh.opt || {}).plan; return p && QPLANS[p.n] ? QPLANS[p.n] : 0; }
function qcount_(s, X) { X = X || qcustRows_(); let n = 0; for (let i = 1; i < X.rows.length; i++) if (X.rows[i][0] === s && !X.rows[i][11]) n++; return n; }
function qroom_(sh, add, X) { const L = qlim_(sh); if (!L) return; const n = qcount_(sh.s, X);
  if (n + add > L) throw new Error(n >= L ? 'وصلت حد باقة ' + sh.opt.plan.n + ' (' + L + ' زبون). احكي مع كرت عشان ترقّي الباقة' : 'باقة ' + sh.opt.plan.n + ' بتساع ' + L + ' زبون، وعندك ' + n + '. بتقدر تضيف ' + (L - n) + ' بس. احكي مع كرت عشان ترقّي الباقة'); }

// شطب دفعة نهائياً (مثلاً تجربة): بتنحذف من الشيت، وصورة الوصل بتروح عالسلة
function kpayDel_(p) {
  return qlock_(() => {
    const sh = qsh_('كرت المدفوعات', KP_HEAD), r = sh.getDataRange().getValues();
    for (let i = r.length - 1; i >= 1; i--) if (String(r[i][1]) === String(p.id)) { try { DriveApp.getFileById(String(r[i][7])).setTrashed(true); } catch (_) {} sh.deleteRow(i + 1); return kpays_(p); }
    throw new Error('الدفعة مش موجودة');
  });
}

// شطب محل نهائياً من الإدارة: المحل وزباينه وحركاته وكل إشي إله (بعد ما تكتب اسمه للتأكيد)
function qdelrows_(name, head, col, s) {
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(name); if (!sh) return 0;
  const r = sh.getDataRange().getValues(); let n = 0, i = r.length - 1;
  while (i >= 1) { if (r[i][col] !== s) { i--; continue; } let j = i; while (j - 1 >= 1 && r[j - 1][col] === s) j--; sh.deleteRows(j + 1, i - j + 1); n += i - j + 1; i = j - 1; }
  return n;
}
function qdelshop_(p) {
  return qlock_(() => {
    const sh = qshopRow_(p.s); if (String(p.name || '').trim() !== sh.n.trim()) throw new Error('اكتب اسم المحل بالزبط للتأكيد');
    qdelrows_('قطرة الزباين', QC_HEAD, 0, sh.s);
    ['قطرة الحركات', 'قطرة الحركات - أرشيف', 'قطرة السجل', 'قطرة الجودة', 'قطرة طلبات الدفع', 'قطرة طلبات التسجيل'].forEach(n => qdelrows_(n, null, 1, sh.s));
    sh.sh.deleteRow(sh.row);
    return qshops_();
  });
}

// التهاني الصوتية: الضيف بيسجّل رسالة صوت (لحد دقيقة) من الدعوة، وبتوصل للعرسان بس بصفحة الردود (بمفتاحهم)
const VW_HEAD = ['الوقت', 'المناسبة', 'الاسم', 'الملف'];
function vwish_(p) {
  const ev = event_(p.e), n = String(p.n || '').trim().replace(/\s+/g, ' ').slice(0, 60); if (!n) throw new Error('اكتب اسمك');
  if (!p.data) throw new Error('ما في تسجيل');
  const C = CacheService.getScriptCache(), k = 'vw:' + p.e; if (Number(C.get(k) || 0) >= 60) throw new Error('جرّب بعد شوي'); C.put(k, String(Number(C.get(k) || 0) + 1), 3600);
  const bytes = Utilities.base64Decode(p.data); if (bytes.length > 3 * 1024 * 1024) throw new Error('التسجيل طويل');
  const mime = /^audio\/(mp4|webm|ogg|mpeg|aac|x-m4a)/.test(String(p.mime || '')) ? String(p.mime).split(';')[0] : 'audio/webm';
  const f = ev.folder.createFile(Utilities.newBlob(bytes, mime, 'voice-' + Date.now() + '-' + n)); f.setDescription('voice');
  sheet_('التهاني الصوتية', VW_HEAD).appendRow([new Date(), p.e, n.replace(/^[=+\-@]/, "'$&"), f.getId()]);
  return { ok: true };
}
function vauth_(p) { const ev = event_(p.e); if (!p.k || p.k !== ev.key) throw new Error('المفتاح غلط'); return ev; }
function vwishes_(p) {
  vauth_(p);
  const r = sheet_('التهاني الصوتية', VW_HEAD).getDataRange().getValues(), out = [];
  for (let i = r.length - 1; i >= 1; i--) if (r[i][1] === p.e) out.push({ t: new Date(r[i][0]).getTime(), n: String(r[i][2]).replace(/^'/, ''), id: String(r[i][3]) });
  return { ok: true, rows: out };
}
function vget_(p) {
  vauth_(p);
  const r = sheet_('التهاني الصوتية', VW_HEAD).getDataRange().getValues();
  for (let i = 1; i < r.length; i++) if (r[i][1] === p.e && String(r[i][3]) === String(p.id)) { const b = DriveApp.getFileById(String(p.id)).getBlob(); return { ok: true, mime: b.getContentType(), data: Utilities.base64Encode(b.getBytes()) }; }
  throw new Error('مش موجود');
}
