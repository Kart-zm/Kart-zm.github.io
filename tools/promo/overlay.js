// طبقة فوق الصفحة وقت التسجيل: جملة تعريف فوق، ودائرة "كبسة إصبع" وين بنكبس
(()=>{const add=()=>{if(document.getElementById('__ov'))return;const s=document.createElement('style');s.textContent=`
#__cap{position:fixed;left:50%;top:5%;transform:translate(-50%,-14px);z-index:2147483646;max-width:92vw;width:max-content;white-space:nowrap;padding:12px 22px;border-radius:22px;background:rgba(14,11,8,.82);color:#f6e3a6;font:700 19px/1.45 Tajawal,"Readex Pro",sans-serif;text-align:center;direction:rtl;box-shadow:0 10px 30px #0006;border:1px solid #d8ac4f88;opacity:0;transition:opacity .45s,transform .45s;pointer-events:none}
#__cap.on{opacity:1;transform:translate(-50%,0)}
#__cap small{display:block;font-weight:500;font-size:16px;color:#fff;opacity:.9}
.__tap{position:fixed;z-index:2147483647;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(255,255,255,.55);border:3px solid #fff;box-shadow:0 0 0 2px #0003,0 6px 20px #0004;pointer-events:none;animation:__tp .7s ease-out forwards}
@keyframes __tp{0%{transform:scale(1.5);opacity:0}25%{transform:scale(.8);opacity:1}100%{transform:scale(1.6);opacity:0}}`;
document.head.appendChild(s);const c=document.createElement('div');c.id='__cap';document.body.appendChild(c);const o=document.createElement('i');o.id='__ov';document.body.appendChild(o)};
window.__cap=(h)=>{add();const c=document.getElementById('__cap');if(!h){c.classList.remove('on');return}c.innerHTML=h;c.classList.add('on')};
window.__tap=(x,y)=>{add();const t=document.createElement('div');t.className='__tap';t.style.left=x+'px';t.style.top=y+'px';document.body.appendChild(t);setTimeout(()=>t.remove(),800)};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',add):add()})();
