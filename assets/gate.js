// قفل صفحات صاحب كرت (make, story, reveal/make).
// بيفتح بكلمة سر خادم كرت (الخادم بيتأكد منها) مرة وحدة على كل جهاز، وبتنحفظ كمان لصفحة جهّز دعوة.
// الرابط الخاص القديم (#o=المفتاح) لسا بيفتح. المفتاح مش بالملفات، بس بصمته (SHA-256 لـ "kart:"+المفتاح).
(()=>{const H='019f0fe834acfbf9c51738bad0cfaa23e58855c2230e5567d0ae73116a1f3301',
OLD='cc8a50ec50a1fb907bdbcd4b5506eace2b27a9e53e2d48aa20a18f1b3af43fa0',K='kart-owner',PW='pw';
const ME=document.currentScript&&document.currentScript.src;
{const q=new URLSearchParams(location.search);if(q.has('embed')||(q.has('view')&&/\/story\//.test(location.pathname)))return}
const saved=localStorage.getItem(K);
if(saved===H||saved===OLD||(saved===PW&&localStorage.getItem('kart-pass')))return;
const st=document.createElement('style');st.textContent='html.locked body>*:not(#gate){display:none!important}#gate{position:fixed;inset:0;z-index:99999;background:#0b0a09;color:#eee;display:flex;align-items:center;justify-content:center;font-family:inherit;padding:24px;text-align:center}#gate>div{max-width:320px;width:100%}#gate h2{color:#d8b56a;margin:0 0 8px}#gate p{opacity:.8;margin:0 0 18px;line-height:1.8}#gate .wa{display:block;padding:13px;border-radius:12px;background:#d8b56a;color:#1a140a;font-weight:700;text-decoration:none}#gate details{margin-top:28px;opacity:.75}#gate summary{cursor:pointer;font-size:14px}#gate input{width:100%;box-sizing:border-box;margin-top:12px;padding:13px;border-radius:12px;border:1px solid #5a4a2a;background:#17140f;color:#fff;font-size:17px;text-align:center}#gate button{margin-top:10px;width:100%;padding:12px;border:1px solid #d8b56a;border-radius:12px;background:none;color:#d8b56a;font-weight:700;font-size:15px;font-family:inherit}#gate .er{color:#e88;min-height:1.4em;margin-top:8px;font-size:14px}';
document.head.appendChild(st);document.documentElement.classList.add('locked');
const open=()=>{document.documentElement.classList.remove('locked');document.getElementById('gate')?.remove()};
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
// api.js بينحمّل بعد gate.js بالصفحة (أو مش موجود أصلاً)، فبنجيبه وقت الحاجة
const api=()=>window.kartCall?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=new URL('api.js?v='+Date.now(),ME||location.href).href;s.onload=ok;s.onerror=()=>no(new Error('ما قدرنا نوصل للخادم'));document.head.appendChild(s)});
// أيقونة على الشاشة الرئيسية: إلها ذاكرة لحالها، فبنفرجي خانة كلمة السر ديريكت (الزباين ما بيحفظوا صفحة التجهيز على الشاشة)
const SA=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const show=()=>{if(document.getElementById('gate'))return;const g=document.createElement('div');g.id='gate';
 g.innerHTML='<div><h2>صفحة خاصة بـ كرت</h2><p>هاي الأداة لفريق كرت بس.<br>بدك دعوة أو فيديو؟ احكيلنا وبنجهزلك ياها.</p><a class="wa" href="https://wa.me/962793300700?text='+encodeURIComponent('مرحبا، بدي أطلب من كرت')+'">راسلنا على واتساب</a><details'+(SA?' open':'')+'><summary>فريق كرت</summary>'+(SA?'<p style="margin:10px 0 0;opacity:1">أول مرة على هاي الأيقونة: اكتب كلمة سر كرت، وبعدها بتفتح لحالها.</p>':'')+'<form><input type="password" autocomplete="current-password" placeholder="كلمة سر كرت"><button>دخول</button><div class="er"></div></form></details></div>';
 document.body.appendChild(g);const i=g.querySelector('input'),er=g.querySelector('.er'),b=g.querySelector('button');
 g.querySelector('form').onsubmit=async e=>{e.preventDefault();const pass=i.value.trim();if(!pass)return;b.disabled=true;er.textContent='لحظة…';
  try{await api();await window.kartCall({a:'auth',pass});localStorage.setItem('kart-pass',pass);localStorage.setItem(K,PW);open();dispatchEvent(new Event('kart-unlock'))}
  catch(x){const m=String(x.message||x);er.textContent=m==='unknown'?'لازم تحدّث سكربت الخادم أول (الخطوات بـ PROGRESS.md)':m;i.select()}finally{b.disabled=false}}};
const chk=async()=>{const o=new URLSearchParams(location.hash.slice(1)).get('o');
 if(o&&await sha('kart:'+o)===H){localStorage.setItem(K,H);history.replaceState(null,'',location.pathname+location.search);open();return}
 document.body?show():document.addEventListener('DOMContentLoaded',show)};
chk();addEventListener('hashchange',chk)})();
