/* Qatra · النسخة التجريبية: نفس صفحات Qatra الحقيقية، بس السيرفر بيشتغل جوّا المتصفح (بيانات وهمية محفوظة على الجهاز).
 * بنحمّل كود السيرفر نفسه (tools/kart-backend.gs) وبنشغّله مع بدائل بسيطة لخدمات Google. هيك أي ميزة جديدة بتطلع بالتجربة لحالها. */
(function () {
  const DB_KEY = 'qdemo-db-v2', S0 = 'qdemo', K0 = 'kdemo', D0 = 'ddemo';
  let db; try { db = JSON.parse(localStorage.getItem(DB_KEY) || 'null'); } catch (_) {}
  const fresh = !db; db = db || { sheets: {}, props: {}, cache: {}, files: {} };
  const save = () => { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (_) {} };
  const rev = v => (typeof v === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d+Z$/.test(v)) ? new Date(v) : v;
  const Sheet = name => { db.sheets[name] = db.sheets[name] || []; const rows = db.sheets[name];
    const get = (r, c, nr, nc) => rows.slice(r - 1, r - 1 + nr).map(x => { const y = x.slice(c - 1, c - 1 + nc).map(rev); while (y.length < nc) y.push(''); return y; });
    return {
      appendRow: r => rows.push(r.slice()), setFrozenRows() {}, getLastRow: () => rows.length, getLastColumn: () => rows[0] ? rows[0].length : 0,
      getDataRange: () => ({ getValues: () => get(1, 1, rows.length, Math.max(0, ...rows.map(x => x.length))) }),
      deleteRow: i => rows.splice(i - 1, 1), deleteRows: (i, n) => rows.splice(i - 1, n),
      getRange: (r, c, nr = 1, nc = 1) => ({ getValues: () => get(r, c, nr, nc),
        setValues: v => v.forEach((vr, i) => { rows[r - 1 + i] = rows[r - 1 + i] || []; vr.forEach((x, j) => { rows[r - 1 + i][c - 1 + j] = x; }); }),
        setValue: x => { rows[r - 1] = rows[r - 1] || []; rows[r - 1][c - 1] = x; } }),
      createTextFinder: t => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex(x => x[0] === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) }; };
  const hash = s => { const out = []; for (let k = 0; k < 32; k++) { let h = 2166136261 ^ k; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } out.push(((h >>> 0) & 255) - 128); } return out; };
  const pad = n => String(n).padStart(2, '0');
  const fmt = (d, tz, f) => { d = new Date(d); return f.replace('yyyy', d.getFullYear()).replace('MM', pad(d.getMonth() + 1)).replace('dd', pad(d.getDate())).replace('HH', pad(d.getHours())).replace('mm', pad(d.getMinutes())); };
  const file = (data) => { const id = 'demo' + Math.random().toString(36).slice(2, 10); if (data) db.files[id] = data; return { setSharing() {}, setDescription() {}, getId: () => id, setTrashed() {}, makeCopy() {}, getDateCreated: () => new Date() }; };
  const folder = { getId: () => 'demofolder', createFile: b => file(b && b.dataUrl), getFiles: () => ({ hasNext: () => false }), createFolder: () => folder };
  const ctx = {
    SpreadsheetApp: { getActive: () => ({ getId: () => 'demo', getSheetByName: n => db.sheets[n] ? Sheet(n) : null, insertSheet: n => (db.sheets[n] = [], Sheet(n)) }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: k => db.cache[k] || null, put: (k, v) => { db.cache[k] = v; }, remove: k => { delete db.cache[k]; } }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: k => db.props[k] || null, setProperty: (k, v) => { db.props[k] = v; } }) },
    Utilities: { formatDate: fmt, DigestAlgorithm: { SHA_256: 1, MD5: 2 }, Charset: { UTF_8: 1 }, computeDigest: (a, v) => hash(String(v)),
      base64EncodeWebSafe: b => btoa(String.fromCharCode(...b.map(x => x & 255))).replace(/\+/g, '-').replace(/\//g, '_'),
      base64Decode: d => [...atob(d)].map(c => c.charCodeAt(0)), newBlob: (b, m) => ({ dataUrl: 'data:' + (m || 'image/jpeg') + ';base64,' + btoa(String.fromCharCode(...b.slice(0, 1500000))) }) },
    DriveApp: { Access: {}, Permission: {}, getFolderById: () => folder, createFolder: () => folder, getFileById: () => file(), getFoldersByName: () => ({ hasNext: () => false }) },
    ScriptApp: { getProjectTriggers: () => [], newTrigger: () => ({ timeBased: () => ({ onWeekDay: () => ({ atHour: () => ({ create() {} }) }) }) }), WeekDay: {}, deleteTrigger() {} },
    ContentService: {}, MailApp: {}, UrlFetchApp: {}, Session: {}
  };
  let H;
  const ready = fetch('/tools/kart-backend.gs?v=' + Date.now()).then(r => r.text()).then(src => {
    src = src.replace(/const PASS = '[^']*'/, "const PASS = 'demo'");
    H = new Function(...Object.keys(ctx), src + ';return handle_;')(...Object.values(ctx));
    if (fresh) seed(); save();
  });
  // بيانات تجريبية: محل "مياه النبع الصافي" مع زباين وموزّع وحركات
  function seed() {
    const now = Date.now();
    Sheet('قطرة المحلات').appendRow(['الرمز', 'اسم المحل', 'مفتاح المحل', 'واتساب', 'حجم الدفتر', 'السعر', 'الموزّعين', 'ينتهي', 'بلّش', 'إعدادات']);
    Sheet('قطرة المحلات').appendRow([S0, 'مياه النبع الصافي', K0, '0790000000', 20, 5, JSON.stringify([{ n: 'سامر', k: D0 }]), new Date(now + 25 * 864e5), new Date(now - 5 * 864e5),
      JSON.stringify({ bt: true, dsell: true, join: true, cliq: { on: true, a: 'NABE3', n: 'محمد أحمد' }, days: { 'طبربور': '0,2,4', 'ماركا': '1,3,5', 'خلدا': '0,3' } })]);
    const C = [['محمد العلي', '0791234567', 'طبربور', 'عمارة 5، الطابق الثاني', 20, 0], ['أم خالد', '0795556677', 'طبربور', 'شارع الأردن', 20, 0], ['أبو سامي', '0781112233', 'ماركا', 'قرب المسجد الكبير', 20, 5],
      ['محمد العلي', '0779988776', 'خلدا', 'فيلا 12', 30, 0], ['رنا يوسف', '0796655443', 'ماركا', 'عمارة الأمل', 20, 0], ['أبو خليل', '0786543210', 'خلدا', 'دخلة الصيدلية', 20, 10]];
    const ids = C.map(([n, p, ar, ad, q, debt]) => { const r = H({ a: 'qcust', s: S0, k: K0, n, p, ar, ad, q, amt: debt ? debt : 5, paid: !debt }); return r.c; });
    const T = (d, h) => now - d * 864e5 - h * 36e5;
    [[0, 3, 0], [1, 2, 1], [2, 4, 2], [3, 2, 3], [4, 3, 1], [5, 2, 2], [0, 2, 6], [1, 3, 8], [3, 4, 9], [4, 2, 10], [5, 1, 12], [2, 3, 13]].forEach(([i, q, d]) =>
      H({ a: 'qd', s: S0, k: D0, c: ids[i], q, u: 'seed' + i + '_' + d }));
    (db.sheets['قطرة الحركات'] || []).forEach(r => { const m = /^seed\d+_(\d+)$/.exec(r[9] || ''); if (m) r[0] = new Date(T(+m[1], 3)); });
    H({ a: 'qqual', s: S0, k: K0, t: 'w', m: 'TDS 40 · pH 7.2' });
    H({ a: 'qjoin', s: S0, n: 'سلمى حسن', p: '0790001122', ar: 'طبربور', ad: 'عمارة النور' });
  }
  window.kartCall = async o => { await ready; await new Promise(r => setTimeout(r, 220)); const r = H(JSON.parse(JSON.stringify(o))); save(); if (!r || !r.ok) throw new Error((r && r.err) || 'خطأ'); return JSON.parse(JSON.stringify(r)); };
  window.KART_API = window.KART_API || 'demo';
  window.QDEMO = { S: S0, K: K0, D: D0, reset() { localStorage.removeItem(DB_KEY); Object.keys(localStorage).filter(k => /qdemo|qst-qdemo|qme-qdemo|qq-qdemo|qpin-qdemo/.test(k)).forEach(k => localStorage.removeItem(k)); }, ids: () => (db.sheets['قطرة الزباين'] || []).slice(1).filter(r => r[0] === S0 && !r[11]).map(r => ({ id: r[1], n: r[2] })) };
  // صور الوصولات بالتجربة بتنحفظ على الجهاز بدل الدرايف
  addEventListener('DOMContentLoaded', () => new MutationObserver(() => document.querySelectorAll('img[src*="drive.google.com/thumbnail"]').forEach(im => { const id = (im.src.match(/id=([^&]+)/) || [])[1]; if (id && db.files[decodeURIComponent(id)]) im.src = db.files[decodeURIComponent(id)]; })).observe(document.body, { childList: true, subtree: true }));
})();
