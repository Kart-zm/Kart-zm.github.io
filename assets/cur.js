/* كرت · شريط أعلام الدول وتحويل الأسعار لعملة الزائر.
   الأسعار الأصلية بالموقع بالدينار، وهاد الملف بيحوّل أي "رقم + دينار/دنانير/د.أ/JD" للعملة المختارة ويقرّبها لرقم حلو.
   العملة: اختيار الزائر (localStorage 'kart-cur')، وإذا ما اختار: حسب توقيت جهازه. سعر الصرف تقريبي (1 دينار = R). */
(()=>{
const C=[// كود، اسم الدولة، العملة بالعربي، بالإنجليزي، كم بتساوي 1 دينار، خانات عشرية
 ['JO','الأردن','دينار','JD',1,1],['SA','السعودية','ريال','SAR',5.29,0],['AE','الإمارات','درهم','AED',5.18,0],['KW','الكويت','د.ك','KWD',.433,1],
 ['QA','قطر','ريال قطري','QAR',5.14,0],['BH','البحرين','د.ب','BHD',.532,1],['OM','عُمان','ر.ع','OMR',.543,1],['EG','مصر','جنيه','EGP',68,0],
 ['IQ','العراق','دينار عراقي','IQD',1850,0],['PS','فلسطين','شيكل','ILS',5.1,0],['LB','لبنان','دولار','USD',1.41,0],['US','أمريكا','دولار','USD',1.41,0],
 ['EU','أوروبا','يورو','EUR',1.3,0],['GB','بريطانيا','باوند','GBP',1.12,0],['CA','كندا','دولار كندي','CAD',1.93,0],['AU','أستراليا','دولار أسترالي','AUD',2.16,0]];
const BY=Object.fromEntries(C.map(c=>[c[0],c]));
const TZ={'Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Kuwait':'KW','Asia/Qatar':'QA','Asia/Bahrain':'BH','Asia/Muscat':'OM','Africa/Cairo':'EG','Asia/Baghdad':'IQ',
 'Asia/Gaza':'PS','Asia/Hebron':'PS','Asia/Beirut':'LB','Europe/London':'GB','Asia/Amman':'JO'};
function guess(){try{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';if(TZ[z])return TZ[z];
 if(/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns|Montreal)/.test(z))return 'CA';
 if(z.startsWith('America/'))return 'US';if(z.startsWith('Australia/'))return 'AU';if(z.startsWith('Europe/'))return 'EU'}catch(e){}return 'JO'}
let cur=BY[localStorage.getItem('kart-cur')]||BY[guess()];
const EN=document.documentElement.lang==='en';
// تقريب لرقم حلو (طريقة أ): الصغير لأقرب نص، والكبير بيخلص بـ 9 أو مضاعفات
function nice(v,dec){if(dec)return v<20?Math.ceil(v*2)/2:Math.ceil(v);
 if(v<30)return Math.ceil(v);if(v<200)return Math.ceil(v/5)*5-1;if(v<1000)return Math.ceil(v/10)*10-1;if(v<10000)return Math.ceil(v/50)*50;return Math.ceil(v/500)*500}
const fmt=n=>(Math.round(n*10)/10).toLocaleString('en-US');
const conv=jd=>cur[0]==='JO'?jd:nice(jd*cur[4],cur[5]);
const UNIT='(دينار|دنانير|د\\.أ|JD|JOD)';
const RX=new RegExp('(\\d+(?:\\.\\d+)?)(\\s*)'+UNIT,'g'),UH=new RegExp('^(\\s*)'+UNIT),NUM=/^\s*(\d+(?:\.\d+)?)\s*$/;
const unit=(u,n)=>cur[0]==='JO'?u:(EN?cur[3]:cur[2]);
// كل نص عدّلناه: الأصل (بالدينار) واللي كتبناه، عشان نرجع نحوّل لما تتغيّر العملة
const T=new Map();let busy=false;
function setT(nd,orig,f){const out=f(orig);T.set(nd,{orig,out,f});if(nd.nodeValue!==out){busy=true;nd.nodeValue=out;busy=false}}
const fFull=s=>s.replace(RX,(m,n,sp,u)=>fmt(conv(+n))+sp+unit(u,+n));
const fNum=s=>s.replace(NUM,(m,n)=>m.replace(n,fmt(conv(+n))));
const fUnit=s=>s.replace(UH,(m,sp,u)=>sp+unit(u));
const fBoth=s=>{const m=s.match(UH);return m?fUnit(m[0])+fFull(s.slice(m[0].length)):fFull(s)};
const skip=el=>el&&el.closest&&el.closest('script,style,textarea,input,.kcur,[data-nocur]');
function prevText(nd){// الرقم اللي قبل الوحدة: نص أو عنصر جوّاه رقم بس
 let p=nd.previousSibling;while(p&&p.nodeType===3&&!p.nodeValue.trim())p=p.previousSibling;
 if(!p&&nd.parentNode&&nd.parentNode.previousSibling){p=nd.parentNode.previousSibling;while(p&&p.nodeType===3&&!p.nodeValue.trim())p=p.previousSibling}
 if(!p)return null;if(p.nodeType===3)return NUM.test(p.nodeValue)?p:null;
 const w=document.createTreeWalker(p,4);let t,last=null;while(t=w.nextNode())if(t.nodeValue.trim())last=t;return last&&NUM.test(last.nodeValue)&&p.textContent.trim()===last.nodeValue.trim()?last:null}
function scan(root){
 const w=document.createTreeWalker(root,4);const L=[];let n;while(n=w.nextNode())L.push(n);
 for(const nd of L){if(skip(nd.parentElement))continue;const v=nd.nodeValue,k=T.get(nd);
  const orig=k&&k.out===v?k.orig:v;if(k&&k.out===v)continue;
  if(UH.test(orig)){const p=prevText(nd);if(p){const kp=T.get(p),po=kp&&kp.out===p.nodeValue?kp.orig:p.nodeValue;setT(p,po,fNum);setT(nd,orig,fBoth);continue}}
  RX.lastIndex=0;if(RX.test(orig))setT(nd,orig,fFull)}}
function redo(){for(const[nd,k]of T){if(!nd.isConnected){T.delete(nd);continue}if(nd.nodeValue===k.out)setT(nd,k.orig,k.f)}scan(document.body);mark()}
// رسائل الواتساب: السعر بعملة الزائر + اسم دولته
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(!a)return;
 if(a.dataset.kwa&&a.href===a.dataset.kout)a.href=a.dataset.kwa;if(cur[0]==='JO')return;
 try{const u=new URL(a.href);a.dataset.kwa=a.href;const t=u.searchParams.get('text')||'';u.searchParams.set('text',fFull(t)+'\n🌍 '+cur[1]+' ('+cur[3]+')');a.href=a.dataset.kout=u.toString()}catch(x){}},true);
// الأعلام (رسم بسيط)
const S=(w)=>`<svg viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">${w}</svg>`,R=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`,
 H3=(a,b,c)=>R(0,0,30,7,a)+R(0,6.66,30,7,b)+R(0,13.33,30,6.7,c),V3=(a,b,c)=>R(0,0,10,20,a)+R(10,0,10,20,b)+R(20,0,10,20,c),
 ST=(cx,cy,r,c)=>{let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(2)+' '+(cy+rr*Math.sin(a)).toFixed(2)}return `<path d="${p}Z" fill="${c}"/>`},
 SER=(x,c)=>{let p=`M0 0H${x}`;for(let i=0;i<9;i++){p+=`L${x+4} ${(i+.5)*20/9}L${x} ${(i+1)*20/9}`}return R(0,0,30,20,c)+`<path d="${p}H0Z" fill="#fff"/>`},
 UJ=(s=1)=>`<g transform="scale(${s})">${R(0,0,30,20,'#012169')}<path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.4"/></g>`;
const F={
 JO:S(H3('#000','#fff','#007a3d')+'<path d="M0 0L13 10L0 20Z" fill="#ce1126"/>'+ST(4.6,10,2.1,'#fff')),
 PS:S(H3('#000','#fff','#007a3d')+'<path d="M0 0L12 10L0 20Z" fill="#ce1126"/>'),
 SA:S(R(0,0,30,20,'#006c35')+'<path d="M8 8.5h14M9 7c2-1 4 0 6-1s4 0 6-1" stroke="#fff" stroke-width=".9" fill="none"/><path d="M8 13h13l2-.8" stroke="#fff" stroke-width="1" fill="none"/>'),
 AE:S(R(0,0,30,7,'#00732f')+R(0,6.66,30,7,'#fff')+R(0,13.33,30,6.7,'#000')+R(0,0,8,20,'#ff0000')),
 KW:S(H3('#007a3d','#fff','#ce1126')+'<path d="M0 0L8 6.66V13.33L0 20Z" fill="#000"/>'),
 QA:S(SER(8,'#8a1538')),BH:S(SER(7,'#ce1126')),
 OM:S(R(0,0,30,7,'#fff')+R(0,6.66,30,7,'#db161b')+R(0,13.33,30,6.7,'#008000')+R(0,0,9,20,'#db161b')),
 EG:S(H3('#ce1126','#fff','#000')+'<circle cx="15" cy="10" r="2" fill="#c09300"/>'),
 IQ:S(H3('#ce1126','#fff','#000')+'<path d="M10.5 10.5c1-1 2 1 3 0s1-1.5 2-.5 2 1 3-.5" stroke="#007a3d" stroke-width="1" fill="none"/>'),
 LB:S(R(0,0,30,20,'#ed1c24')+R(0,5,30,10,'#fff')+'<path d="M15 6L19 13H11Z" fill="#00a651"/>'+R(14.3,12.5,1.4,2,'#00a651')),
 US:S(Array.from({length:7},(_,i)=>R(0,i*20/6.5,30,20/13,'#b22234')).join('')+R(0,0,13,10.8,'#3c3b6e')+[2,5,8,11].map(x=>[2.2,5.4,8.6].map(y=>`<circle cx="${x}" cy="${y}" r=".6" fill="#fff"/>`).join('')).join('')),
 EU:S(R(0,0,30,20,'#003399')+Array.from({length:12},(_,i)=>{const a=Math.PI/6*i;return ST(15+6*Math.cos(a),10+6*Math.sin(a),1,'#ffcc00')}).join('')),
 GB:S(UJ()),
 CA:S(R(0,0,30,20,'#fff')+R(0,0,7.5,20,'#d52b1e')+R(22.5,0,7.5,20,'#d52b1e')+'<path d="M15 4l1.3 2.6 1.6-.6-.5 3.3 2.2-1.6.5 1.4 1.9-.4-.8 2.3.9.5-3.6 2.4.4 1.3-3.6-.4V17h-.6v-2.2l-3.6.4.4-1.3-3.6-2.4.9-.5-.8-2.3 1.9.4.5-1.4 2.2 1.6-.5-3.3 1.6.6Z" fill="#d52b1e"/>'),
 AU:S(R(0,0,30,20,'#00008b')+`<svg width="15" height="10" viewBox="0 0 30 20">${UJ()}</svg>`+ST(7.5,15,2.2,'#fff')+ST(24,4.5,1.1,'#fff')+ST(20.5,9,1.1,'#fff')+ST(26.5,9.5,1.1,'#fff')+ST(24,15.5,1.1,'#fff'))};
// الشريط
const st=document.createElement('style');st.textContent=`.kcur{position:relative;z-index:30;display:flex;align-items:center;gap:10px;padding:6px 0 6px 10px;font:700 13px/1.2 Tajawal,"Readex Pro",sans-serif;background:color-mix(in srgb,currentColor 5%,transparent);border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent);overflow:hidden}
.kcur>b{flex:none;padding-inline-start:14px;white-space:nowrap;opacity:.85}
.kcur .vw{flex:1;min-width:0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
.kcur .tr{display:flex;gap:6px;width:max-content;animation:kcur 46s linear infinite}.kcur:hover .tr,.kcur.hold .tr{animation-play-state:paused}
html[dir=rtl] .kcur .tr{animation-name:kcurr}
@keyframes kcur{to{transform:translateX(-50%)}}@keyframes kcurr{to{transform:translateX(50%)}}
.kcur button{flex:none;display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 8px;border-radius:999px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);background:none;color:inherit;font:inherit;cursor:pointer;white-space:nowrap}
.kcur button svg{border-radius:3px;box-shadow:0 0 0 1px #0002;flex:none}
.kcur button.on{background:#d4a64a;border-color:#d4a64a;color:#1a1206}
@media(max-width:620px){.kcur>b{font-size:0;padding-inline-start:10px}.kcur>b:before{content:'🌍';font-size:16px}}
.kcur .ksel{flex:none;margin-inline-end:10px;max-width:42vw;padding:5px 8px;border-radius:10px;border:1px solid color-mix(in srgb,currentColor 25%,transparent);background:#fff;color:#231d2b;font:700 13px Tajawal,sans-serif}
@media (prefers-reduced-motion:reduce){.kcur .tr{animation:none}.kcur .vw{overflow-x:auto}}`;document.head.appendChild(st);
const bar=document.createElement('div');bar.className='kcur';bar.setAttribute('data-nocur','');
const btns=()=>C.map(c=>`<button data-c="${c[0]}" title="${EN?c[3]:c[1]}">${F[c[0]]}<span>${EN?c[3]:c[1]}</span></button>`).join('');
bar.innerHTML=`<b>🌍 ${EN?'We serve every country · pick yours':'بنخدمكم من أي دولة · اختار دولتك'}</b><div class="vw"><div class="tr">${btns()}${btns()}</div></div><select class="ksel" aria-label="${EN?'Country':'الدولة'}">${C.map(c=>`<option value="${c[0]}">${EN?c[0]+' · '+c[3]:c[1]+' · '+c[2]}</option>`).join('')}</select>`;
function mark(){bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===cur[0]));const s=bar.querySelector('.ksel');if(s)s.value=cur[0]}
bar.addEventListener('change',e=>{if(!e.target.classList.contains('ksel'))return;cur=BY[e.target.value];localStorage.setItem('kart-cur',cur[0]);redo()});
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=BY[b.dataset.c];localStorage.setItem('kart-cur',cur[0]);redo()});
bar.addEventListener('touchstart',()=>{bar.classList.add('hold');clearTimeout(bar._t);bar._t=setTimeout(()=>bar.classList.remove('hold'),4000)},{passive:true});
function start(){const nav=document.querySelector('body > nav, body > header, nav');if(nav&&nav.parentNode)nav.parentNode.insertBefore(bar,nav.nextSibling);else document.body.prepend(bar);
 mark();scan(document.body);
 let q=0;new MutationObserver(()=>{if(busy||q)return;q=setTimeout(()=>{q=0;scan(document.body)},30)}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(start,0));else setTimeout(start,0);
window.KCUR={get:()=>cur,list:C};
// عدّاد زيارات الموقع (كل الصفحات العامة): مرة وحدة بكل جلسة
try{const A=localStorage.getItem('kart-api')||'https://script.google.com/macros/s/AKfycbzrRzqBkYVlzG5VuhTdCD1019H7z1tkOYnTe3VVK-y-ZuraCFyC8dmQH8nzeQKhzD_0dA/exec',post=o=>fetch(A,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)}).then(r=>r.json());
 window.KHIT=sessionStorage.getItem('kart-hit')?post({a:'hits'}):(sessionStorage.setItem('kart-hit','1'),post({a:'hit',k:'s'}));window.KHIT.catch(()=>{})}catch(_){}
})();
