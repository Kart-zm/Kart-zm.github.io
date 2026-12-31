/* كرت · الدفع بكليك: زر "💳 ادفع بكليك" بأي صفحة.
 * <button data-kpay data-w="دعوة Rose Gates" data-amt="22" data-sec="دعوات">💳 ادفع بكليك</button>
 * أو KPay.open({w, amt, sec}). الوصل بيوصل لصفحة /pay/admin/ وبتنفتح رسالة واتساب لكرت. */
(function () {
  const ALIAS = 'KARTZM', BANK = 'زين كاش', WA = '962793300700';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const need = () => window.kartCall ? Promise.resolve() : new Promise(r => { const s = document.createElement('script'); s.src = '/assets/api.js?v=3'; s.onload = r; document.head.append(s); });
  const css = `.kpy-bg{position:fixed;inset:0;z-index:9999;background:#0b0a14a6;display:flex;align-items:flex-end;justify-content:center;font-family:Tajawal,"IBM Plex Sans Arabic",system-ui,sans-serif;direction:rtl}
.kpy{background:#fff;color:#231d2b;width:100%;max-width:460px;max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px #0005}
@media(min-width:620px){.kpy-bg{align-items:center}.kpy{border-radius:24px}}
.kpy h3{margin:0 0 4px;font-size:21px;display:flex;justify-content:space-between;align-items:center}.kpy h3 button{border:0;background:#f3f1ee;border-radius:12px;width:36px;height:36px;font-size:18px;cursor:pointer}
.kpy .ac{background:linear-gradient(135deg,#1d4ed8,#0b6bcb);color:#fff;border-radius:18px;padding:14px 16px;margin:10px 0 12px}.kpy .ac small{opacity:.85;font-size:13px}
.kpy .ac b{display:block;font-size:30px;letter-spacing:2px;direction:ltr;text-align:right;margin:2px 0}.kpy .ac button{border:0;background:#fff;color:#0b4fa8;border-radius:10px;padding:6px 14px;font:700 14px inherit;font-family:inherit;cursor:pointer;margin-top:4px}
.kpy ol{margin:0 0 10px;padding-inline-start:18px;color:#5b5466;font-size:14px;line-height:1.8}
.kpy label{display:block;font-weight:700;font-size:14px;margin:10px 0 4px}.kpy input,.kpy textarea{width:100%;box-sizing:border-box;border:1px solid #e3ddd2;border-radius:12px;padding:10px 12px;font:500 16px inherit;font-family:inherit;background:#fffdf9;color:#231d2b}
.kpy .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.kpy .up{display:block;text-align:center;border:2px dashed #c9b88f;border-radius:14px;padding:14px;cursor:pointer;font-weight:700;color:#8c6420;margin-top:10px}
.kpy .up img{display:block;max-width:100%;max-height:200px;margin:8px auto 0;border-radius:10px}.kpy input[type=file]{display:none!important}
.kpy .go{width:100%;border:0;border-radius:14px;padding:14px;margin-top:14px;font:800 17px inherit;font-family:inherit;background:linear-gradient(135deg,#d9b170,#9a6a32 55%,#d9b170);color:#fff;cursor:pointer}.kpy .go:disabled{opacity:.6}
.kpy .wa{display:block;text-align:center;text-decoration:none;background:#25d366;color:#fff;border-radius:14px;padding:13px;font:800 16px inherit;font-family:inherit;margin-top:12px}
.kpy .er{color:#c0392b;font-weight:700;font-size:14px;margin-top:8px;min-height:1em}.kpy .note{font-size:12.5px;color:#8a8194;text-align:center;margin-top:10px}`;
  let st; const shrink = f => new Promise(ok => { const im = new Image(), u = URL.createObjectURL(f); im.onload = () => { const k = Math.min(1, 1500 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .85)); }; im.onerror = () => ok(''); im.src = u; });
  function open(o) {
    o = o || {}; if (!st) { st = document.createElement('style'); st.textContent = css; document.head.append(st); }
    const bg = document.createElement('div'); bg.className = 'kpy-bg'; let data = '';
    let saved = {}; try { saved = JSON.parse(localStorage.getItem('kpay-me') || '{}'); } catch (_) {}
    bg.innerHTML = `<div class="kpy"><h3>💳 ادفع بكليك <button type="button" data-x>✕</button></h3>
     <div class="ac"><small>حوّل المبلغ على كليك</small><b>${ALIAS}</b><small>${BANK} · كرت Kart</small><br><button type="button" data-cp>📋 انسخ الاسم</button></div>
     <ol><li>افتح تطبيق البنك أو المحفظة ← CliQ ← حوّل على <b dir="ltr">${ALIAS}</b></li><li>صوّر الوصل وارفعه هون، وابعته</li></ol>
     <div class="g2"><div><label>اسمك</label><input data-n value="${esc(saved.n || '')}" placeholder="الاسم"></div><div><label>رقم جوالك</label><input data-p dir="ltr" inputmode="tel" value="${esc(saved.p || '')}" placeholder="079xxxxxxx" style="text-align:right"></div></div>
     <div class="g2"><div><label>المبلغ (د.أ)</label><input data-a type="number" inputmode="decimal" value="${esc(o.amt || '')}" placeholder="0"></div><div><label>عن شو الدفعة؟</label><input data-w value="${esc(o.w || '')}" placeholder="مثلاً: دعوة عرس"></div></div>
     <label class="up">📷 <span data-ut>ارفع صورة الوصل</span><input type="file" accept="image/*" data-f hidden><div data-pv></div></label>
     <div class="er" data-er></div><button type="button" class="go" data-go>أرسل الوصل</button>
     <div class="note">بنتأكد من وصول المبلغ وبنرد عليك عالواتساب 🤍</div></div>`;
    document.body.append(bg); const q = s => bg.querySelector(s), close = () => bg.remove();
    bg.addEventListener('click', e => { if (e.target === bg || e.target.closest('[data-x]')) close(); });
    q('[data-cp]').onclick = async () => { try { await navigator.clipboard.writeText(ALIAS); q('[data-cp]').textContent = '✓ انسخ'; } catch (_) { prompt('انسخ:', ALIAS); } };
    q('[data-f]').onchange = async e => { const f = e.target.files[0]; if (!f) return; data = await shrink(f); q('[data-pv]').innerHTML = data ? `<img src="${data}" alt="">` : ''; q('[data-ut]').textContent = data ? 'غيّر الصورة' : 'الصورة ما زبطت، جرّب ثانية'; };
    q('[data-go]').onclick = async () => {
      const n = q('[data-n]').value.trim(), p = q('[data-p]').value.trim(), amt = +q('[data-a]').value, w = q('[data-w]').value.trim(), E = q('[data-er]');
      if (!n || p.replace(/\D/g, '').length < 9) return E.textContent = 'اكتب اسمك ورقم جوالك'; if (!(amt > 0)) return E.textContent = 'اكتب المبلغ اللي حوّلته'; if (!data) return E.textContent = 'ارفع صورة الوصل';
      E.textContent = ''; const b = q('[data-go]'); b.disabled = true; b.textContent = 'لحظة…';
      try { await need(); localStorage.setItem('kpay-me', JSON.stringify({ n, p }));
        const r = await kartCall({ a: 'kpay', n, p, amt, w, sec: o.sec || document.title.split('·').pop().trim().slice(0, 30), data: data.split(',')[1], mime: 'image/jpeg' });
        const msg = `مرحبا كرت 👋\nحوّلت ${amt} د.أ بكليك على ${ALIAS}${w ? '\nعن: ' + w : ''}\nالاسم: ${n}\nرقم الدفعة: ${r.id}\nورفعت الوصل على الموقع ✅`;
        q('.kpy').innerHTML = `<h3>✅ وصلنا الوصل <button type="button" data-x>✕</button></h3><p style="color:#5b5466;margin:6px 0">رقم دفعتك: <b dir="ltr" style="font-size:20px;color:#231d2b">${r.id}</b></p>
         <p style="color:#5b5466;margin:0">بنتأكد من وصول ${amt} د.أ وبنرد عليك. خبّرنا عالواتساب عشان نشوفها أسرع:</p><a class="wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(msg)}">📲 خبّر كرت عالواتساب</a>`;
      } catch (err) { b.disabled = false; b.textContent = 'أرسل الوصل'; E.textContent = err.message === 'unknown' ? 'الخدمة لسا بتتجهّز، ابعت الوصل عالواتساب 0793300700' : err.message; }
    };
  }
  window.KPay = { open, ALIAS, BANK };
  document.addEventListener('click', e => { const b = e.target.closest('[data-kpay]'); if (!b) return; e.preventDefault(); open({ w: b.dataset.w || '', amt: b.dataset.amt || '', sec: b.dataset.sec || '' }); });
})();
