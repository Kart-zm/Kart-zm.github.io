/* كرت · منيو المطاعم (QR). كل مطعم صفحته m/<الاسم>/index.html فيها window.MENU، وهاد الملف بيرسم المنيو.
 MENU={name:{ar,en},tag:{ar,en},logo,cover,theme:'gold'|'cream'|'olive'|'rose',cur:'د.أ',phone,wa,map,ig,hours:{ar,en},
  cats:[{id,e,ar,en,items:[{ar,en,dar,den,p,img,tags:['new','hot','veg','best'],out:true,hide:true,opts:[{ar,en,multi,req,ch:[{ar,en,p}]}]}]}],
  order,kitchen,otypes:['take','del'],codes:[{c,pct|amt,min}],branches:[{ar,en,wa}],loy:{n,ar,en}} */
window.KMENU={render(M){if(!M)return;M.cats=(M.cats||[]).map(c=>Object.assign({items:[]},c)).map(c=>Object.assign({},c,{items:(c.items||[]).filter(i=>!i.hide)})).filter(c=>!c.hide);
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
 salma:{bg:'#f7efdf',card:'#fffaf0',line:'#e3d3b4',ink:'#3a261c',soft:'#7a6650',acc:'#7a1f22',acc2:'#2f5a35',btn:'#fff'},
 ruby:{bg:'#faf5f3',card:'#ffffff',line:'#efdcd7',ink:'#2a1c1b',soft:'#87706b',acc:'#b5121b',acc2:'#3b3b3b',btn:'#fff'},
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
const ic={call:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',wa:'<path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6L3 21"/>',map:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',fb:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>'};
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
// الطلب: الزبون بيضيف أصناف (مع الإضافات والخيارات)، وبيبعت الطلب عالواتساب أو لشاشة المطبخ (M.kitchen)
const waN=v=>(d=>!d?'':d.startsWith('00')?d.slice(2):d.startsWith('0')?'962'+d.slice(1):d)(String(v||'').replace(/\D/g,''));
const BR=(M.branches||[]).filter(b=>b&&(b.ar||b.en));
let BI=Math.min(BR.length-1,Math.max(0,+(sessionStorage.getItem('kart-br-'+(window.__E||'p'))||0)));
const WA=()=>waN(BR.length&&BR[BI]&&BR[BI].wa||M.wa);
const KIT=!!(M.kitchen&&window.__E&&window.kartCall);
const ORD=!!(M.order&&(waN(M.wa)||BR.some(b=>waN(b.wa))||KIT)),CUR=()=>T(M.cur||'د.أ','JD'),CK='kart-cart-'+(window.__E||'p');
let CART=[];try{CART=JSON.parse(sessionStorage.getItem(CK)||'[]')}catch(_){}
const num=p=>{const m=String(p??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\d+(\.\d+)?/);return m?+m[0]:0};
const fmt=n=>String(Math.round(n*100)/100);
const cid=it=>(it.ar||it.en||'')+'|'+(it.p||'');
const qOf=it=>CART.filter(x=>x.id===cid(it)||x.id.startsWith(cid(it)+'|')).reduce((a,x)=>a+x.q,0);
const cnm=c=>L==='ar'?c.ar||c.en:c.en||c.ar;
const onm=c=>c.o?(L==='ar'?c.o.ar||c.o.en:c.o.en||c.o.ar):'';
const sum=()=>CART.reduce((a,c)=>a+c.q*num(c.p),0),cnt=()=>CART.reduce((a,c)=>a+c.q,0);
const keepC=()=>{CART=CART.filter(x=>x.q>0);try{sessionStorage.setItem(CK,JSON.stringify(CART))}catch(_){}};
// إضافة سطر للطلب: id الصنف + الخيارات اللي انختارت (نفس الخيارات = نفس السطر)
function addLine(it,q,o,unit){const id=cid(it)+(o&&o.k?'|'+o.k:'');let c=CART.find(x=>x.id===id);
 if(!c){if(q<=0)return;c={id,ar:it.ar||'',en:it.en||'',p:fmt(unit),q:0};if(o&&o.k)c.o={ar:o.ar,en:o.en};CART.push(c)}c.q=Math.max(0,Math.min(99,q));keepC();paint()}
function setQ(it,q){addLine(it,q,null,num(it.p))}
// كود الخصم: M.codes=[{c:'WELCOME',pct:10}|{c,amt},min]
const CODES=(M.codes||[]).filter(x=>x&&x.c);let CODE=sessionStorage.getItem('kart-code-'+(window.__E||'p'))||'';
const codeOf=v=>CODES.find(x=>String(x.c).trim().toUpperCase()===String(v||'').trim().toUpperCase());
const disc=s=>{const c=codeOf(CODE);if(!c||s<(+c.min||0))return 0;return Math.min(s,c.pct?s*(+c.pct)/100:(+c.amt||0))};
// بطاقة الولاء: كل N طلبات من نفس الجوال = هدية (M.loy={n,ar,en})
const LOY=M.loy&&+M.loy.n>1?M.loy:null,LK='kart-loy-'+(window.__E||'p');const loyN=()=>+(localStorage.getItem(LK)||0);
function paint(){if(!ORD)return;document.querySelectorAll('.it[data-k]').forEach(a=>{const it=ALL[+a.dataset.k],q=it?qOf(it):0;let b=a.querySelector('.qb');
  if(q){if(!b){b=document.createElement('span');b.className='qb';a.appendChild(b)}b.textContent='×'+q}else if(b)b.remove()});
 let bar=document.getElementById('cbar');if(!bar){bar=document.createElement('button');bar.id='cbar';bar.type='button';document.body.appendChild(bar);bar.onclick=()=>openCart()}
 const n=cnt(),s=sum();bar.hidden=!n;document.body.classList.toggle('has-cart',!!n);
 bar.innerHTML=`<span class="cn">${n}</span><b>🛒 ${T('شوف طلبك','View order')}</b><span class="cs">${s?fmt(s-disc(s))+' '+CUR():''}</span>`}
// نافذة من تحت (للصنف وللطلب): بتنفتح مرة وحدة بالـ history، وبتتعبّى من جديد لما يتغيّر إشي
function sheet(html){let d=document.getElementById('dlg');if(!d){d=document.createElement('div');d.id='dlg';document.body.appendChild(d)}
 d.innerHTML=`<div class="dbg"></div><div class="dbox" role="dialog" aria-modal="true"><button class="dx" type="button" aria-label="${T('سكّر','Close')}">✕</button>${html}</div>`;
 const was=d.className==='on';d.className='on';if(was){d.querySelector('.dbox').style.animation='none';d.querySelector('.dbg').style.animation='none'}document.body.style.overflow='hidden';
 const cl=()=>{d.className='';document.body.style.overflow='';if(history.state&&history.state.kdlg)history.back()};
 d.querySelector('.dbg').onclick=cl;d.querySelector('.dx').onclick=cl;if(!was){history.pushState({kdlg:1},'');onpopstate=()=>{d.className='';document.body.style.overflow=''}}
 d.close=cl;return d}
const wai='<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';
// نوع الطلب: بالطاولة (من الـ QR) أو سفري أو توصيل
const OT={in:['صالة','Dine in'],take:['سفري','Takeaway'],del:['توصيل','Delivery']};
const OTS=(M.otypes&&M.otypes.length?M.otypes:['take','del']).filter(k=>OT[k]);
let NOTE='',WHO='',PH='',TY=TB?'in':(OTS[0]||'take'),SENT=0;
function openCart(){if(!CART.length){const d=document.getElementById('dlg');if(d&&d.close)d.close();return}
 const s=sum(),ds=disc(s),cd=codeOf(CODE);
 const d=sheet(`<div class="dtx ctx"><h3>🛒 ${T('طلبك','Your order')}</h3>
  <ul class="cl">${CART.map((c,i)=>`<li><div><b>${esc(cnm(c))}</b>${onm(c)?`<em>${esc(onm(c))}</em>`:''}${num(c.p)?`<small>${esc(c.p)} ${CUR()}</small>`:''}</div><div class="qs"><button type="button" data-i="${i}" data-d="-1" aria-label="-">−</button><b>${c.q}</b><button type="button" data-i="${i}" data-d="1" aria-label="+">+</button></div></li>`).join('')}</ul>
  ${s?`<div class="ctot"><span>${T('المجموع','Total')}</span><b>${ds?`<s>${fmt(s)}</s> `:''}${fmt(s-ds)} ${CUR()}</b></div>`:''}
  ${CODES.length?`<div class="ccode"><input id="ccd" maxlength="24" value="${esc(CODE)}" placeholder="${T('كود خصم (إذا معك)','Discount code (optional)')}" dir="ltr"><button type="button" id="ccb">${T('طبّق','Apply')}</button></div>${CODE?`<p class="cmsg ${ds?'ok':''}">${ds?`🎉 ${T('خصم','Discount')} ${fmt(ds)} ${CUR()}`:cd?`${T('الكود بيشتغل على طلب من','Code needs a minimum of')} ${cd.min} ${CUR()}`:T('الكود مش صحيح','Invalid code')}</p>`:''}`:''}
  ${LOY?`<div class="cloy">⭐ ${T('بطاقة الولاء','Loyalty card')}: <b>${(loyN()%LOY.n)+1}/${LOY.n}</b> ${((loyN()%LOY.n)+1)===+LOY.n?`· 🎁 ${T('هاد الطلب إلك عليه','This order earns you')}: ${esc(tx(LOY))}`:`· ${T('على الطلب رقم','On order')} ${LOY.n}: ${esc(tx(LOY))}`}</div>`:''}
  ${BR.length>1?`<label class="cbr">📍 ${T('الفرع','Branch')}<select id="cbrs">${BR.map((b,i)=>`<option value="${i}"${i===BI?' selected':''}>${esc(tx(b))}</option>`).join('')}</select></label>`:''}
  ${TB?`<div class="ctb">🪑 ${T('طاولة','Table')} <b>${esc(TB)}</b></div>`:`${OTS.length>1?`<div class="cty">${OTS.map(k=>`<button type="button" data-t="${k}" class="${TY===k?'on':''}">${T(...OT[k])}</button>`).join('')}</div>`:''}
  <input id="cwho" maxlength="120" value="${esc(WHO)}" placeholder="${TY==='del'?T('الاسم والعنوان','Name and address'):T('اسمك (اختياري)','Your name (optional)')}">${KIT||TY==='del'?`<input id="cph" maxlength="20" inputmode="tel" dir="ltr" value="${esc(PH)}" placeholder="${T('رقم جوالك','Your phone number')}">`:''}`}
  <textarea id="cnote" rows="2" maxlength="300" placeholder="${T('ملاحظات على الطلب (اختياري)','Notes for the order (optional)')}">${esc(NOTE)}</textarea>
  ${KIT?`<button class="csend ckit" type="button">✅ ${T('أرسل الطلب','Send order')}</button>${WA()?`<button class="cwa" type="button">${T('أو ابعته عالواتساب','or send it on WhatsApp')}</button>`:''}`:`<button class="csend" type="button">${wai} ${T('أرسل الطلب عالواتساب','Send order on WhatsApp')}</button>
  <p class="cnote">${T('بينفتح الواتساب والرسالة جاهزة، بس اكبس إرسال','WhatsApp opens with your order ready, just tap send')}</p>`}
  <button class="cclr" type="button">${T('فضّي الطلب','Clear order')}</button></div>`);
 const keep=()=>{const n=d.querySelector('#cnote'),w=d.querySelector('#cwho'),p=d.querySelector('#cph'),c=d.querySelector('#ccd');if(n)NOTE=n.value;if(w)WHO=w.value;if(p)PH=p.value;if(c)CODE=c.value.trim()};
 d.querySelectorAll('.cl .qs button').forEach(b=>b.onclick=()=>{keep();const c=CART[+b.dataset.i];c.q+= +b.dataset.d;keepC();paint();openCart()});
 d.querySelectorAll('.cty button').forEach(b=>b.onclick=()=>{keep();TY=b.dataset.t;openCart()});
 const cb=d.querySelector('#ccb');if(cb)cb.onclick=()=>{keep();try{sessionStorage.setItem('kart-code-'+(window.__E||'p'),CODE)}catch(_){}paint();openCart()};
 const bs=d.querySelector('#cbrs');if(bs)bs.onchange=()=>{BI=+bs.value;try{sessionStorage.setItem('kart-br-'+(window.__E||'p'),BI)}catch(_){}};
 d.querySelector('.cclr').onclick=()=>{if(!confirm(T('أكيد بدك تفضّي الطلب؟','Clear your order?')))return;CART=[];NOTE='';try{sessionStorage.removeItem(CK)}catch(_){}paint();d.close()};
 const need=()=>{if(!TB&&TY==='del'&&(!WHO.trim()||(d.querySelector('#cph')&&!PH.trim()))){alert(T('اكتب الاسم والعنوان ورقم الجوال للتوصيل','Please add your name, address and phone for delivery'));return 1}};
 const body=()=>{const s=sum(),ds=disc(s),line='━━━━━━━━',ln=LOY?(loyN()%LOY.n)+1:0;
  return [`🍽️ ${T('طلب جديد من المنيو','New order from the menu')} · ${tx(M.name)}`,BR.length?`📍 ${tx(BR[BI])}`:'',TB?`🪑 ${T('طاولة','Table')} ${TB}`:`🛍️ ${T(...OT[TY])}`,!TB&&WHO.trim()?`👤 ${WHO.trim()}`:'',!TB&&PH.trim()?`📞 ${PH.trim()}`:'',line,
   ...CART.map(c=>`${c.q} × ${cnm(c)}${onm(c)?` (${onm(c)})`:''}${num(c.p)?` — ${fmt(c.q*num(c.p))}`:''}`),line,s?`${T('المجموع','Total')}: ${fmt(s)} ${CUR()}`:'',
   ds?`🏷️ ${T('كود','Code')} ${CODE.toUpperCase()}: −${fmt(ds)} · ${T('المطلوب','To pay')}: ${fmt(s-ds)} ${CUR()}`:'',
   LOY?`⭐ ${T('بطاقة الولاء','Loyalty')}: ${ln}/${LOY.n}${ln===+LOY.n?` 🎁 ${tx(LOY)}`:''}`:'',NOTE.trim()?`📝 ${T('ملاحظات','Notes')}: ${NOTE.trim()}`:''].filter(Boolean).join('\n')};
 const done=no=>{if(LOY)localStorage.setItem(LK,loyN()+1);if(window.kmLog)kmLog('o',{n:cnt(),s:sum()-disc(sum())});CART=[];NOTE='';keepC();paint();
  if(no!=null)sheet(`<div class="dtx cdone"><div class="cbig">✅</div><h3>${T('وصل طلبك','Order received')}</h3><p>${T('رقم الطلب','Order number')}</p><b class="cno">#${no}</b><p class="cnote">${TB?T('بنجيبه عالطاولة','We will bring it to your table'):T('بنجهّزه إلك هلأ','We are preparing it now')}</p></div>`)};
 const toWA=()=>{const u='https://wa.me/'+WA()+'?text='+encodeURIComponent(body());done(null);if(!window.open(u,'_blank'))location.href=u};
 const w=d.querySelector('.cwa');if(w)w.onclick=()=>{keep();if(need())return;toWA()};
 d.querySelector('.csend').onclick=async()=>{keep();if(need())return;if(!KIT)return toWA();if(SENT)return;SENT=1;const b=d.querySelector('.csend');b.disabled=true;b.textContent=T('عم يتبعت…','Sending…');
  const s=sum(),ds=disc(s);
  try{const r=await kartCall({a:'mord',e:window.__E,ty:TB?'in':TY,tb:TB,n:WHO.trim(),ph:PH.trim(),br:BR.length?tx(BR[BI]):'',s:fmt(s-ds),
    nt:[NOTE.trim(),ds?`كود ${CODE.toUpperCase()} −${fmt(ds)}`:'',LOY&&(loyN()%LOY.n)+1===+LOY.n?`🎁 ${tx(LOY)}`:''].filter(Boolean).join(' · '),
    it:JSON.stringify(CART.map(c=>({n:c.ar||c.en,q:c.q,o:c.o?c.o.ar||c.o.en:'',s:num(c.p)*c.q})))});SENT=0;done(r.no)}
  catch(e){SENT=0;b.disabled=false;b.textContent=T('أرسل الطلب','Send order');if(WA()&&confirm(T('ما قدرنا نوصل للمطعم. نبعت الطلب عالواتساب؟','Could not reach the restaurant. Send on WhatsApp instead?')))toWA()}}}
// الخيارات والإضافات للصنف: it.opts=[{ar,en,multi,req,ch:[{ar,en,p}]}]
const OPS=it=>(it.opts||[]).filter(g=>g&&(g.ch||[]).length);
function draw(){R.lang=L;R.dir=L==='ar'?'rtl':'ltr';document.title=tx(M.name)+' · '+T('المنيو','Menu');
 const acts=[M.phone&&['call','tel:'+M.phone,T('اتصال','Call')],M.wa&&['wa','https://wa.me/'+(d=>d.startsWith('00')?d.slice(2):d.startsWith('0')?'962'+d.slice(1):d)(String(M.wa).replace(/\D/g,'')),T('واتساب','WhatsApp')],M.map&&['map',/^https?:/.test(M.map)?M.map:'https://maps.google.com/?q='+encodeURIComponent(M.map),T('الموقع','Location')],M.fb&&['fb',/^https?:\/\//.test(M.fb.trim())?M.fb.trim():'https://facebook.com/'+M.fb.trim().replace(/^@/,''),'Facebook'],M.ig&&['ig','https://instagram.com/'+M.ig.trim().replace(/^.*instagram\.com\//,'').replace(/^@/,'').replace(/[/?].*$/,''),'Instagram']].filter(Boolean);
 document.getElementById('app').innerHTML=`
 <header class="hd"${M.cover?` style="--cv:url('${esc(DI(M.cover))}')"`:''}><div class="hdi">
  <button class="lg" id="lng" type="button">${T('English','عربي')}</button>${TB?`<span class="tbl">${T('طاولة','Table')} <b>${esc(TB)}</b></span>`:''}
  ${M.logo?`<img class="lo" src="${esc(DI(M.logo))}"${FB(M.logo)} alt="">`:`<div class="lo li">${esc(tx(M.name).trim()[0]||'')}</div>`}
  <h1>${esc(tx(M.name))}</h1>${tx(M.tag)?`<p class="tg">${esc(tx(M.tag))}</p>`:''}
  ${tx(M.hours)?`<p class="hr">🕒 ${esc(tx(M.hours))}</p>`:''}
  ${acts.length?`<div class="acts">${acts.map(([k,h,n])=>`<a href="${esc(h)}" target="_blank" rel="noopener">${svg(k)}<span>${n}</span></a>`).join('')}</div>`:''}
 </div></header>
 <div class="bar"><input id="q" type="search" placeholder="${T('🔎 دوّر على صنف…','🔎 Search the menu…')}"><nav id="ch">${SECS.map(c=>`<a href="#c-${esc(c.id)}" data-c="${esc(c.id)}">${c.e?c.e+' ':''}${esc(tx(c))}</a>`).join('')}</nav></div>
 <main id="ls">${ORD?`<p class="ohint">🛒 ${T('اضغط على أي صنف وأضفه لطلبك، وابعت الطلب للمطعم عالواتساب','Tap any item to add it to your order, then send it to the restaurant on WhatsApp')}</p>`:''}${SECS.map(c=>`<section id="c-${esc(c.id)}" class="cat${c.kind==='offers'?' offs':''}${c.top?' tops':''}"><h2>${c.e?`<i>${c.e}</i>`:''}${esc(tx(c))}</h2><div class="its">${c.items.map(it=>c.kind==='offers'?offer(it):item(it)).join('')}</div></section>`).join('')}<p class="none" id="none" hidden>${T('ما في صنف بهاد الاسم','No items found')}</p></main>
 <footer><a href="https://kart-zm.com/menu/" target="_blank" rel="noopener">${T('منيو إلكتروني من','Digital menu by')} <b>Kart · كرت</b></a></footer>`;
 const ls=document.getElementById('ls');const openIt=k=>{const it=ALL[+k];if(!it)return;if(window.kmLog&&!SEEN.has(k)){SEEN.add(k);kmLog('i',{i:it.ar||it.en||''})}
  const G=OPS(it),hasO=G.length>0;let q=hasO?1:Math.max(1,qOf(it));const had=hasO?0:qOf(it);
  const sel=G.map(g=>g.multi?[]:(g.req!==false&&!g.multi?[0]:[]));
  const extra=()=>G.reduce((a,g,gi)=>a+sel[gi].reduce((b,ci)=>b+num(g.ch[ci].p),0),0);
  const og=()=>G.map((g,gi)=>`<div class="dopt"><b>${esc(tx(g))}${g.multi?` <small>${T('(اختار اللي بدك)','(choose any)')}</small>`:''}</b>${g.ch.map((c,ci)=>`<button type="button" data-g="${gi}" data-c="${ci}" class="${sel[gi].includes(ci)?'on':''}${g.multi?' m':''}"><span>${esc(tx(c))}</span>${num(c.p)?`<small>+${fmt(num(c.p))} ${CUR()}</small>`:''}</button>`).join('')}</div>`).join('');
  const d=sheet(`${it.img?`<img src="${esc(DI(it.img).replace('=w700','=w1200'))}"${FB(it.img)} alt="">`:''}
   <div class="dtx"><h3>${esc(tx(it))}</h3>${it.ar&&it.en?`<div class="dalt">${esc(L==='ar'?it.en:it.ar)}</div>`:''}${it.p?`<div class="dpr">${price(it.p)}</div>`:''}${desc(it)?`<p>${esc(desc(it))}</p>`:''}${tagsH(it)}
   ${hasO&&!it.out?`<div class="dopts">${og()}</div>`:''}
   ${ORD&&!it.out?`<div class="dord"><div class="qs"><button type="button" data-d="-1" aria-label="-">−</button><b>${q}</b><button type="button" data-d="1" aria-label="+">+</button></div><button class="dadd" type="button">${had?T('حدّث الطلب','Update order'):T('أضف للطلب','Add to order')}<span class="dtot"></span></button></div>${had?`<button class="drm" type="button">${T('شيله من الطلب','Remove from order')}</button>`:''}`:''}</div>`);
  const tot=()=>{const t=d.querySelector('.dtot');if(t){const u=num(it.p)+extra();t.textContent=u?' · '+fmt(u*q)+' '+CUR():''}};tot();
  const box=d.querySelector('.dopts');if(box)box.onclick=e=>{const b=e.target.closest('button[data-g]');if(!b)return;const gi=+b.dataset.g,ci=+b.dataset.c,g=G[gi],S=sel[gi];
   if(g.multi){const x=S.indexOf(ci);x<0?S.push(ci):S.splice(x,1)}else{if(S[0]===ci&&g.req===false)S.length=0;else{S.length=0;S.push(ci)}}
   box.querySelectorAll(`button[data-g="${gi}"]`).forEach(x=>x.classList.toggle('on',S.includes(+x.dataset.c)));tot()};
  if(ORD&&!it.out){const qb=d.querySelector('.dord .qs b');d.querySelectorAll('.dord .qs button').forEach(b=>b.onclick=()=>{q=Math.max(1,Math.min(99,q+ +b.dataset.d));qb.textContent=q;tot()});
   d.querySelector('.dadd').onclick=()=>{if(!hasO){setQ(it,q);d.close();return}
    const ch=G.flatMap((g,gi)=>sel[gi].map(ci=>g.ch[ci])),k=G.map((g,gi)=>sel[gi].slice().sort().join('.')).join('-');
    const id=cid(it)+'|'+k,ex=(CART.find(x=>x.id===id)||{}).q||0;
    addLine(it,ex+q,ch.length?{k,ar:ch.map(c=>c.ar||c.en).join('، '),en:ch.map(c=>c.en||c.ar).join(', ')}:{k},num(it.p)+extra());d.close()};
   const rm=d.querySelector('.drm');if(rm)rm.onclick=()=>{setQ(it,0);d.close()}}};
 ls.onclick=e=>{const a=e.target.closest('.it');if(a)openIt(a.dataset.k)};ls.onkeydown=e=>{if(e.key==='Enter'){const a=e.target.closest('.it');if(a)openIt(a.dataset.k)}};
 document.getElementById('lng').onclick=()=>{L=L==='ar'?'en':'ar';localStorage.setItem('kart-menu-lang',L);draw()};
 const q=document.getElementById('q');q.oninput=()=>{const v=q.value.trim().toLowerCase();let n=0;
  document.querySelectorAll('.it').forEach(a=>{const top=a.closest('.tops');const ok=(!v||a.dataset.s.includes(v))&&!(v&&top);a.hidden=!ok;if(ok)n++});
  document.querySelectorAll('.cat').forEach(s=>s.hidden=![...s.querySelectorAll('.it')].some(a=>!a.hidden));document.getElementById('none').hidden=!!n};
 // القسم الظاهر بيتلوّن بالشريط
 const chs=[...document.querySelectorAll('#ch a')],io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=e.target.id.slice(2);chs.forEach(a=>{const on=a.dataset.c===id;a.classList.toggle('on',on);if(on)a.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})})}}),{rootMargin:'-30% 0px -60% 0px'});
 document.querySelectorAll('.cat').forEach(s=>io.observe(s));
 chs.forEach(a=>a.onclick=e=>{e.preventDefault();const s=document.querySelector(a.getAttribute('href'));scrollTo({top:s.getBoundingClientRect().top+scrollY-document.querySelector('.bar').offsetHeight-6,behavior:'smooth'})});paint()}
const SEEN=new Set();draw()}};
if(window.MENU)KMENU.render(window.MENU);
