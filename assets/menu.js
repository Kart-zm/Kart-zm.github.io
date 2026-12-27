/* كرت · منيو المطاعم (QR). كل مطعم صفحته m/<الاسم>/index.html فيها window.MENU، وهاد الملف بيرسم المنيو.
 MENU={name:{ar,en},tag:{ar,en},logo,cover,theme:'gold'|'cream'|'olive'|'rose',cur:'د.أ',phone,wa,map,ig,hours:{ar,en},
  cats:[{id,e,ar,en,items:[{ar,en,dar,den,p,img,tags:['new','hot','veg','best'],out:true}]}]} */
window.KMENU={render(M){if(!M)return;M.cats=(M.cats||[]).map(c=>Object.assign({items:[]},c));
// صور الدرايف: lh3 أسرع (بدون تحويل)، وإذا فشلت بنرجع لرابط الدرايف العادي
const isD=v=>v&&!/[/:.]/.test(v)&&v.length>=20,DI=v=>isD(v)?'https://lh3.googleusercontent.com/d/'+encodeURIComponent(v)+'=w700':v;
const FB=v=>isD(v)?` onerror="this.onerror=null;this.src='https://drive.google.com/thumbnail?id=${encodeURIComponent(v)}&amp;sz=w700'"`:'';
const TH={gold:{bg:'#0e0c0a',card:'#17130e',line:'#2b241b',ink:'#f3ead8',soft:'#a99d88',acc:'#e2ad3e',acc2:'#fbe7a6',btn:'#1a1206'},
 cream:{bg:'#f7f1e7',card:'#fffdf9',line:'#e8dccb',ink:'#2e2419',soft:'#8a7a66',acc:'#a8742a',acc2:'#c99a45',btn:'#fff'},
 olive:{bg:'#10140f',card:'#171d15',line:'#283224',ink:'#eef0e6',soft:'#9aa58f',acc:'#a9c46a',acc2:'#d6e8a8',btn:'#141a0e'},
 orange:{bg:'#fff7ef',card:'#ffffff',line:'#f3dfca',ink:'#2a1a0c',soft:'#8a6d55',acc:'#ff6a1a',acc2:'#e2550a',btn:'#fff'},
 white:{bg:'#f6f6f4',card:'#ffffff',line:'#e7e7e2',ink:'#1b1b1b',soft:'#77776f',acc:'#1b1b1b',acc2:'#1b1b1b',btn:'#fff'},
 paper:{bg:'#f3ead7',card:'#f3ead7',line:'#cdb994',ink:'#3b2a17',soft:'#7a6446',acc:'#8a2e1c',acc2:'#5a1e10',btn:'#fff'},
 emerald:{bg:'#f3ecdc',card:'#f3ecdc',line:'#cdbb8f',ink:'#1e2a20',soft:'#6b6a55',acc:'#1f4a33',acc2:'#a07a2c',btn:'#fff'},
 navy:{bg:'#0f1a2e',card:'#14223b',line:'#26385a',ink:'#eef1f7',soft:'#9aa6bd',acc:'#d4af6a',acc2:'#f1d9a6',btn:'#0f1a2e'},
 neon:{bg:'#0a0a14',card:'#12122a',line:'#2a2a55',ink:'#f2f2ff',soft:'#9a9ac8',acc:'#ff3d8b',acc2:'#3ef2ff',btn:'#0a0a14'},
 coffee:{bg:'#f4ede4',card:'#ffffff',line:'#e6d9c8',ink:'#2b1d14',soft:'#8a7462',acc:'#6b3e26',acc2:'#8f5a3a',btn:'#fff'},
 teal:{bg:'#f6f3f1',card:'#ffffff',line:'#e4dcd2',ink:'#24363d',soft:'#857a70',acc:'#3e5c66',acc2:'#a68d69',btn:'#fff'},
 rose:{bg:'#fbf4f2',card:'#ffffff',line:'#f0dcd6',ink:'#3a2522',soft:'#9a7d78',acc:'#c0646a',acc2:'#e3989c',btn:'#fff'}};
const U=new URLSearchParams(location.search);if(U.get('l'))M.layout=U.get('l');if(U.get('t'))M.theme=U.get('t');
const LY=M.layout||'classic';document.body.className=document.body.className.replace(/\bly-\S+/g,'').trim();document.body.classList.add('ly-'+LY);
const t=TH[M.theme]||TH.gold,R=document.documentElement;Object.entries(t).forEach(([k,v])=>R.style.setProperty('--'+k,v));
const TG={new:['جديد','New'],hot:['حار 🌶️','Spicy 🌶️'],veg:['نباتي 🌿','Veggie 🌿'],best:['الأكثر طلباً','Best seller']};
let L=localStorage.getItem('kart-menu-lang')||M.lang||'ar';if(!/^(ar|en)$/.test(L))L='ar';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=(o,k='')=>o?(o[L+k]??o[(L==='ar'?'en':'ar')+k]??''):'';
const T=(a,e)=>L==='ar'?a:e;
const price=p=>p==null||p===''?'':`<span class="pr">${esc(p)} <small>${T(M.cur||'د.أ','JD')}</small></span>`;
const ic={call:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',wa:'<path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6L3 21"/>',map:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg>`;
// الأقسام: العروض أول، بعدين "الأكثر طلباً" (بيتعبّى لحاله)، بعدين الباقي
const OFF=M.cats.filter(c=>c.kind==='offers'&&c.items.length),REG=M.cats.filter(c=>c.kind!=='offers');
const BEST=REG.flatMap(c=>c.items.filter(i=>(i.tags||[]).includes('best')&&!i.out));
const SECS=[...OFF,...(M.trend!==false&&BEST.length>=2?[{id:'top',e:'⭐',ar:'الأكثر طلباً',en:'Trending now',top:1,items:BEST}]:[]),...REG];
const ALL=[];const key=it=>{let k=ALL.indexOf(it);if(k<0){ALL.push(it);k=ALL.length-1}return k};
const sdata=it=>esc((it.ar||'')+' '+(it.en||'')+' '+(it.dar||'')+' '+(it.den||'')).toLowerCase();
const desc=it=>L==='ar'?it.dar||it.den:it.den||it.dar;
const tagsH=it=>(it.tags||[]).length||it.out?`<div class="tgs">${it.out?`<span class="so">${T('خلصان اليوم','Sold out today')}</span>`:''}${(it.tags||[]).map(g=>TG[g]?`<span class="t-${g}">${T(...TG[g])}</span>`:'').join('')}</div>`:'';
const img=(v,c)=>v?`<div class="${c||'im'}"><img src="${esc(DI(v))}"${FB(v)} alt="" loading="lazy" decoding="async"></div>`:'';
function item(it){return `<article class="it${it.out?' out':''}${it.img?'':' ni'}" data-k="${key(it)}" data-s="${sdata(it)}" tabindex="0">${img(it.img)}
   <div class="tx"><div class="nm"><b>${esc(tx(it))}</b>${LY==='paper'?'<i class="dots"></i>':''}${price(it.p)}</div>${desc(it)?`<p>${esc(desc(it))}</p>`:''}${tagsH(it)}</div></article>`}
function offer(it){return `<article class="it of${it.img?'':' ni'}" data-k="${key(it)}" data-s="${sdata(it)}" tabindex="0">${img(it.img)}
   <div class="tx"><b>${esc(tx(it))}</b>${desc(it)?`<p>${esc(desc(it))}</p>`:''}<small>${T('اضغط للتفاصيل','Tap to view')}</small></div>${it.p?`<span class="opr">${esc(it.p)} <small>${T(M.cur||'د.أ','JD')}</small></span>`:''}</article>`}
// رقم الطاولة من الـ QR: ?tb=12
const TB=String(U.get('tb')||'').replace(/[^\w-]/g,'').slice(0,6);
function draw(){R.lang=L;R.dir=L==='ar'?'rtl':'ltr';document.title=tx(M.name)+' · '+T('المنيو','Menu');
 const acts=[M.phone&&['call','tel:'+M.phone,T('اتصال','Call')],M.wa&&['wa','https://wa.me/'+(d=>d.startsWith('00')?d.slice(2):d.startsWith('0')?'962'+d.slice(1):d)(String(M.wa).replace(/\D/g,'')),T('واتساب','WhatsApp')],M.map&&['map',/^https?:/.test(M.map)?M.map:'https://maps.google.com/?q='+encodeURIComponent(M.map),T('الموقع','Location')],M.ig&&['ig','https://instagram.com/'+M.ig.trim().replace(/^.*instagram\.com\//,'').replace(/^@/,'').replace(/[/?].*$/,''),'Instagram']].filter(Boolean);
 document.getElementById('app').innerHTML=`
 <header class="hd"${M.cover?` style="--cv:url('${esc(DI(M.cover))}')"`:''}><div class="hdi">
  <button class="lg" id="lng" type="button">${T('English','عربي')}</button>${TB?`<span class="tbl">${T('طاولة','Table')} <b>${esc(TB)}</b></span>`:''}
  ${M.logo?`<img class="lo" src="${esc(DI(M.logo))}"${FB(M.logo)} alt="">`:`<div class="lo li">${esc(tx(M.name).trim()[0]||'')}</div>`}
  <h1>${esc(tx(M.name))}</h1>${tx(M.tag)?`<p class="tg">${esc(tx(M.tag))}</p>`:''}
  ${tx(M.hours)?`<p class="hr">🕒 ${esc(tx(M.hours))}</p>`:''}
  ${acts.length?`<div class="acts">${acts.map(([k,h,n])=>`<a href="${esc(h)}" target="_blank" rel="noopener">${svg(k)}<span>${n}</span></a>`).join('')}</div>`:''}
 </div></header>
 <div class="bar"><input id="q" type="search" placeholder="${T('🔎 دوّر على صنف…','🔎 Search the menu…')}"><nav id="ch">${SECS.map(c=>`<a href="#c-${esc(c.id)}" data-c="${esc(c.id)}">${c.e?c.e+' ':''}${esc(tx(c))}</a>`).join('')}</nav></div>
 <main id="ls">${SECS.map(c=>`<section id="c-${esc(c.id)}" class="cat${c.kind==='offers'?' offs':''}${c.top?' tops':''}"><h2>${c.e?`<i>${c.e}</i>`:''}${esc(tx(c))}</h2><div class="its">${c.items.map(it=>c.kind==='offers'?offer(it):item(it)).join('')}</div></section>`).join('')}<p class="none" id="none" hidden>${T('ما في صنف بهاد الاسم','No items found')}</p></main>
 <footer><a href="https://kart-zm.com/menu/" target="_blank" rel="noopener">${T('منيو إلكتروني من','Digital menu by')} <b>Kart · كرت</b></a></footer>`;
 const ls=document.getElementById('ls');const openIt=k=>{const it=ALL[+k];if(!it)return;let d=document.getElementById('dlg');if(!d){d=document.createElement('div');d.id='dlg';document.body.appendChild(d)}
  d.innerHTML=`<div class="dbg"></div><div class="dbox" role="dialog" aria-modal="true"><button class="dx" type="button" aria-label="${T('سكّر','Close')}">✕</button>${it.img?`<img src="${esc(DI(it.img).replace('=w700','=w1200'))}"${FB(it.img)} alt="">`:''}
   <div class="dtx"><h3>${esc(tx(it))}</h3>${it.ar&&it.en?`<div class="dalt">${esc(L==='ar'?it.en:it.ar)}</div>`:''}${it.p?`<div class="dpr">${price(it.p)}</div>`:''}${desc(it)?`<p>${esc(desc(it))}</p>`:''}${tagsH(it)}</div></div>`;
  d.className='on';document.body.style.overflow='hidden';const cl=()=>{d.className='';document.body.style.overflow='';if(history.state&&history.state.kdlg)history.back()};
  d.querySelector('.dbg').onclick=cl;d.querySelector('.dx').onclick=cl;history.pushState({kdlg:1},'');onpopstate=()=>{d.className='';document.body.style.overflow=''}};
 ls.onclick=e=>{const a=e.target.closest('.it');if(a)openIt(a.dataset.k)};ls.onkeydown=e=>{if(e.key==='Enter'){const a=e.target.closest('.it');if(a)openIt(a.dataset.k)}};
 document.getElementById('lng').onclick=()=>{L=L==='ar'?'en':'ar';localStorage.setItem('kart-menu-lang',L);draw()};
 const q=document.getElementById('q');q.oninput=()=>{const v=q.value.trim().toLowerCase();let n=0;
  document.querySelectorAll('.it').forEach(a=>{const top=a.closest('.tops');const ok=(!v||a.dataset.s.includes(v))&&!(v&&top);a.hidden=!ok;if(ok)n++});
  document.querySelectorAll('.cat').forEach(s=>s.hidden=![...s.querySelectorAll('.it')].some(a=>!a.hidden));document.getElementById('none').hidden=!!n};
 // القسم الظاهر بيتلوّن بالشريط
 const chs=[...document.querySelectorAll('#ch a')],io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id.slice(2);chs.forEach(a=>{const on=a.dataset.c===id;a.classList.toggle('on',on);if(on)a.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})})}}),{rootMargin:'-30% 0px -60% 0px'});
 document.querySelectorAll('.cat').forEach(s=>io.observe(s));
 chs.forEach(a=>a.onclick=e=>{e.preventDefault();const s=document.querySelector(a.getAttribute('href'));scrollTo({top:s.getBoundingClientRect().top+scrollY-document.querySelector('.bar').offsetHeight-6,behavior:'smooth'})})}
draw()}};
if(window.MENU)KMENU.render(window.MENU);
