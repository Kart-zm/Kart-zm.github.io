// قفل صفحات صاحب كرت: بتفتح بس على الأجهزة اللي انفتح عليها رابط صاحب كرت الخاص (…/make/#o=المفتاح) مرة وحدة.
// المفتاح نفسه مش بالملفات، بس بصمته (SHA-256 لـ "kart:"+المفتاح). أي حدا تاني بتطلعله رسالة واتساب، بدون خانة رمز.
// بعد الفتح المفتاح بيضل بآخر الرابط (#o=…)، عشان لما تحفظ الصفحة على الشاشة الرئيسية بالجوال الأيقونة تفتح لحالها
// (أيقونة الشاشة الرئيسية بالآيفون إلها ذاكرة لحالها، منفصلة عن سفاري).
(()=>{const H='019f0fe834acfbf9c51738bad0cfaa23e58855c2230e5567d0ae73116a1f3301',
OLD='cc8a50ec50a1fb907bdbcd4b5506eace2b27a9e53e2d48aa20a18f1b3af43fa0',K='kart-owner',KO='kart-owner-key';
if(new URLSearchParams(location.search).has('embed'))return;
const keep=o=>{if(!o)return;const h=new URLSearchParams(location.hash.slice(1));if(h.get('o')===o)return;h.set('o',o);history.replaceState(null,'',location.pathname+location.search+'#'+h)};
const saved=localStorage.getItem(K);
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
if(saved===H||saved===OLD){const o=new URLSearchParams(location.hash.slice(1)).get('o');
 if(o)sha('kart:'+o).then(x=>{if(x===H){localStorage.setItem(K,H);localStorage.setItem(KO,o)}});else keep(localStorage.getItem(KO));return}
const st=document.createElement('style');st.textContent='html.locked body>*:not(#gate){display:none!important}#gate{position:fixed;inset:0;z-index:99999;background:#0b0a09;color:#eee;display:flex;align-items:center;justify-content:center;font-family:inherit;padding:24px;text-align:center}#gate div{max-width:320px}#gate h2{color:#d8b56a;margin:0 0 8px}#gate p{opacity:.8;margin:0 0 18px;line-height:1.8}#gate a{display:block;padding:13px;border-radius:12px;background:#d8b56a;color:#1a140a;font-weight:700;text-decoration:none}';
document.head.appendChild(st);document.documentElement.classList.add('locked');
const open=()=>{document.documentElement.classList.remove('locked');document.getElementById('gate')?.remove()};
const show=()=>{if(document.getElementById('gate'))return;const g=document.createElement('div');g.id='gate';g.innerHTML='<div><h2>صفحة خاصة بـ كرت</h2><p>هاي الأداة لفريق كرت بس.<br>بدك دعوة أو فيديو؟ احكيلنا وبنجهزلك ياها.</p><a href="https://wa.me/962793300700?text='+encodeURIComponent('مرحبا، بدي أطلب من كرت')+'">راسلنا على واتساب</a></div>';document.body.appendChild(g)};
const chk=async()=>{const o=new URLSearchParams(location.hash.slice(1)).get('o');
 if(o&&await sha('kart:'+o)===H){localStorage.setItem(K,H);localStorage.setItem(KO,o);open();return}
 document.body?show():document.addEventListener('DOMContentLoaded',show)};
chk();addEventListener('hashchange',chk)})();
