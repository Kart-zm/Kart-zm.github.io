// قفل صفحات صاحب كرت: الزبون ما بيقدر يستعمل أدوات التجهيز بدون الرمز
(()=>{const H='cc8a50ec50a1fb907bdbcd4b5506eace2b27a9e53e2d48aa20a18f1b3af43fa0',K='kart-owner';
if(new URLSearchParams(location.search).has('embed'))return;
if(localStorage.getItem(K)===H)return;
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const st=document.createElement('style');st.textContent='html.locked body>*:not(#gate){display:none!important}#gate{position:fixed;inset:0;z-index:99999;background:#0b0a09;color:#eee;display:flex;align-items:center;justify-content:center;font-family:inherit;padding:24px;text-align:center}#gate form{max-width:320px;width:100%}#gate h2{color:#d8b56a;margin:0 0 8px}#gate p{opacity:.75;margin:0 0 18px;line-height:1.7}#gate input{width:100%;box-sizing:border-box;padding:14px;border-radius:12px;border:1px solid #5a4a2a;background:#17140f;color:#fff;font-size:20px;text-align:center;letter-spacing:4px}#gate button{margin-top:12px;width:100%;padding:13px;border:0;border-radius:12px;background:#d8b56a;color:#1a140a;font-weight:700;font-size:16px;font-family:inherit}#gate .er{color:#e88;min-height:1.4em;margin-top:8px}#gate a{color:#d8b56a}';
document.head.appendChild(st);document.documentElement.classList.add('locked');
const show=()=>{const g=document.createElement('div');g.id='gate';g.innerHTML='<form><h2>صفحة خاصة بـ كرت</h2><p>هاي الأداة لفريق كرت بس. بدك دعوة أو فيديو؟ <a href="https://wa.me/962793300700?text='+encodeURIComponent('مرحبا، بدي أطلب من كرت')+'">راسلنا على واتساب</a></p><input inputmode="numeric" autocomplete="off" placeholder="الرمز"><button>دخول</button><div class="er"></div></form>';
document.body.appendChild(g);const i=g.querySelector('input');
g.querySelector('form').onsubmit=async e=>{e.preventDefault();if(await sha('kart:'+i.value.trim())===H){localStorage.setItem(K,H);g.remove();document.documentElement.classList.remove('locked')}else{g.querySelector('.er').textContent='الرمز غلط';i.select()}}};
document.body?show():document.addEventListener('DOMContentLoaded',show)})();
