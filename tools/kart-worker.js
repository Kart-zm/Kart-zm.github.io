/**
 * كرت — خادم صغير على Cloudflare Workers (مجاني) عشان معاينة الواتساب تطلع بأسماء الزبون.
 *
 * شو بيعمل:
 *  - كل الطلبات بتمر عليه لموقع كرت (kart-zm.com) وبترجع زي ما هي.
 *  - صفحة دعوة فيها ?i=… : بيفك معلومات الزبون من الرابط، وبيحط بالـ og:title الأسماء
 *    (وإذا في ?to= اسم الضيف)، وبالـ og:image صورة الدعوة اللي عملتها صفحة "جهّز دعوة" (o.og = رقم ملف بـ Google Drive).
 *  - /bc/?i=… (Business Card): العنوان اسم صاحب الكرت، والوصف مسمّاه، والصورة صورة الكرت نفسه.
 *  - /og/<التصميم>/<رقم الملف>.jpg : بيجيب الصورة من Drive (وإذا ما زبط، صورة التصميم العادية).
 *
 * التركيب (مرة وحدة، الخطوات بالتفصيل بـ PROGRESS.md):
 *  dash.cloudflare.com ← Workers & Pages ← Create ← Hello World ← سمّيه kart ← Deploy ← Edit code
 *  امسح اللي فيه والصق هاد الملف كله ← Deploy. وابعث الرابط (…workers.dev) لـ Claude.
 */
const ORIGIN = 'https://kart-zm.com';
const GAS = 'https://script.google.com/macros/s/AKfycbzrRzqBkYVlzG5VuhTdCD1019H7z1tkOYnTe3VVK-y-ZuraCFyC8dmQH8nzeQKhzD_0dA/exec'; // سيرفر كرت (Apps Script): للروابط القصيرة

const unpack = async s => {
  const b = Uint8Array.from(atob(s.slice(1).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const u = s[0] === 'z' ? new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) : b;
  return JSON.parse(new TextDecoder().decode(u));
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const setMeta = (html, attr, key, val) => {
  const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*/?>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${esc(val)}">`;
  return re.test(html) ? html.replace(re, tag) : html.replace(/<\/head>/i, tag + '\n</head>');
};

export default {
  async fetch(req, env) {
    const origin = (env && env.ORIGIN) || ORIGIN;
    const u = new URL(req.url);

    // صورة المعاينة من Drive
    const m = u.pathname.match(/^\/og\/([a-z0-9/-]+)\/([\w-]{10,})\.jpg$/i);
    if (m) {
      const hdr = { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=604800', 'access-control-allow-origin': '*' };
      try {
        const r = await fetch(`https://drive.google.com/thumbnail?id=${m[2]}&sz=w1200`, { cf: { cacheTtl: 604800, cacheEverything: true } });
        if (r.ok && (r.headers.get('content-type') || '').startsWith('image/')) return new Response(r.body, { headers: hdr });
      } catch (_) {}
      const f = await fetch(`${origin}/${m[1]}/og.jpg`);
      return new Response(f.body, { status: f.status, headers: hdr });
    }

    // رابط قصير /s/<رمز>: بنجيب الرابط الكامل من السيرفر وبنحوّل عليه (الواتساب بيلحق التحويل وبيقرأ المعاينة)
    const sm = u.pathname.match(/^\/s\/([A-Za-z0-9]{4,12})\/?$/);
    if (sm) {
      try {
        const r = await fetch(GAS, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ a: 'sget', c: sm[1] }), redirect: 'follow', cf: { cacheTtl: 3600, cacheEverything: false } });
        const j = await r.json();
        if (j && j.ok && j.u && !/^https?:/i.test(j.u)) {
          const to = u.searchParams.get('to');
          return Response.redirect(`${u.origin}/${j.u}${to ? '&to=' + encodeURIComponent(to) : ''}`, 302);
        }
      } catch (_) {}
      return Response.redirect(`${u.origin}/`, 302);
    }

    // Qatra: معاينة الواتساب باسم المحل (لوحة المحل /qatra/app/ ودفتر الزبون /qatra/c/)
    const qm = u.pathname.match(/^\/qatra\/(app|c)\/?$/), qs = u.searchParams.get('s');
    // للناس: الصفحة ديريكت بدون ما نسأل السيرفر (أسرع). اسم المحل بس لبرامج المعاينة (واتساب، فيسبوك…)
    const bot = /whatsapp|facebookexternalhit|facebot|twitterbot|telegrambot|slackbot|discordbot|linkedinbot|skypeuripreview|googlebot|bingbot|embedly|pinterest|vkshare|viber|snapchat|applebot/i.test(req.headers.get('user-agent') || '');
    if (qm && qs && /^[a-z0-9]{4,20}$/i.test(qs) && bot) {
      const r = await fetch(origin + u.pathname + u.search, { headers: { 'user-agent': req.headers.get('user-agent') || '' } });
      let html = await r.text();
      try {
        const j = await (await fetch(GAS, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ a: 'qname', s: qs }), redirect: 'follow' })).json();
        if (j && j.ok && j.n) {
          const title = qm[1] === 'c' ? `دفتر كوبونات المي · ${j.n}` : `${j.n} · Qatra`;
          html = setMeta(html, 'property', 'og:title', title);
          html = setMeta(html, 'property', 'og:description', qm[1] === 'c' ? 'شوف رصيدك واطلب المي من جوالك 💧' : 'لوحة المحل: الزباين والتوصيل والتقارير');
          html = html.replace(/<title>[^<]*<\/title>/i, `<title>${esc(title)}</title>`);
        }
      } catch (_) {}
      const h = new Headers(r.headers); h.delete('content-length'); h.delete('content-encoding'); h.delete('etag'); h.set('content-type', 'text/html; charset=utf-8'); h.set('cache-control', 'public, max-age=300');
      return new Response(html, { status: r.status, headers: h });
    }

    // كل الباقي: من موقع كرت
    const r = await fetch(origin + u.pathname + u.search, { redirect: 'manual', headers: { 'user-agent': req.headers.get('user-agent') || '' } });
    const loc = r.headers.get('location');
    if (loc) { const h = new Headers(r.headers); h.set('location', loc.replace(origin, u.origin)); return new Response(null, { status: r.status, headers: h }); }
    const i = u.searchParams.get('i');
    if (!i || !(r.headers.get('content-type') || '').includes('text/html')) return new Response(r.body, r);

    let html = await r.text(), o;
    try { o = await unpack(i); } catch (_) { return new Response(html, r); }
    const who = o.n || [o.g, o.b].filter(Boolean).join(' و ');
    const to = u.searchParams.get('to');
    const bc = u.pathname.startsWith('/bc/');
    if (!u.pathname.startsWith('/send/') && !u.pathname.startsWith('/guests/') && who) {
      // Business Card: الاسم والمسمّى الوظيفي، والصورة صورة الكرت اللي اختاره الزبون
      const title = bc ? who : (to ? `إلى ${to} · ` : '') + `${o.k || 'دعوة'} · ${who}`;
      html = setMeta(html, 'property', 'og:title', title);
      html = setMeta(html, 'property', 'og:description', bc ? (o.t || o.c ? `${[o.t, o.c].filter(Boolean).join(' · ')} · Tap to save the contact` : 'Tap to view the card and save the contact') : o.md === 'birth' ? 'اضغط وشوفوا الخبر الحلو 🤍' : 'اضغط لفتح الدعوة وتأكيد الحضور 💌');
      html = html.replace(/<title>[^<]*<\/title>/i, `<title>${esc(title)}</title>`);
      if (o.og && /^[\w-]{10,}$/.test(o.og)) {
        const design = u.pathname.replace(/^\/|\/$/g, '').replace(/[^a-z0-9/-]/gi, '');
        html = setMeta(html, 'property', 'og:image', `${u.origin}/og/${design}/${o.og}.jpg`);
        html = setMeta(html, 'property', 'og:image:width', '1200');
        html = setMeta(html, 'property', 'og:image:height', '630');
      }
    }
    const h = new Headers(r.headers); h.delete('content-length'); h.delete('content-encoding'); h.delete('etag'); h.set('content-type', 'text/html; charset=utf-8'); h.set('cache-control', 'public, max-age=300');
    return new Response(html, { status: r.status, headers: h });
  },
};
