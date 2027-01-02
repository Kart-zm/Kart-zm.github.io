/* كرت — محرّك الدعوة. كل صفحة دعوة بتعرّف window.INVITE وبعدين بتحمّل هاد الملف */
{
 /* معلومات الزبون بتيجي من الرابط (?i=...) وبتغطي على المعلومات التجريبية */
 const KEYS={ms:'msg',k:'type',p:'pre',g:'groom',b:'bride',n:'name',f:'families',d:'date',v:'venue',a:'address',m:'map',q:'quote',r:'quoteBy',w:'wa',c:'cdLabel',y:'age',l:'plan',e:'event',ph:'photo',mu:'music',md:'mode',pv:'preview',op:'opening',en:'en',hv:'hideVenue',hr:'hideRsvp',nq:'noQr',ln:'lines',pg:'program',vo:'voice',pt:'partner'};
 const fromB64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const unpack=async s=>{let u=fromB64(s.slice(1));if(s[0]==='z')u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());return JSON.parse(new TextDecoder().decode(u))};
 const run=C=>{
 if(C.preview&&Date.now()>C.preview){document.body.className='';document.getElementById('app').innerHTML=`<div class="pvx"><p class="foil">كرت</p><h1>انتهت مدة المعاينة</h1><p>هاي كانت دعوة تجريبية لمدة 48 ساعة. لتفعيلها بشكل دائم وبدون علامة، تواصلوا معنا.</p><a class="btn" href="https://wa.me/962793300700?text=${encodeURIComponent('مرحبا، بدي أفعّل دعوتي: '+location.href)}" target="_blank" rel="noopener">تواصل مع كرت على واتساب</a></div>`;return}
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const [dPart,tPart='19:00']=(C.date||'2027-06-25T19:30').split('T');
 const [Y,M,D]=dPart.split('-').map(Number),[h,mi]=tPart.split(':').map(Number);
 const when=new Date(Y,M-1,D,h,mi);
 const p2=n=>String(n).padStart(2,'0'),DMY=`${p2(D)}/${p2(M)}/${Y}`;
 const fmt=o=>new Intl.DateTimeFormat('ar-JO-u-nu-latn',o).format(when);
 const hr=h%12||12,ampm=h<12?'صباحاً':'مساءً';
 const time=`${hr}:${String(mi).padStart(2,'0')} ${ampm}`;
 const to=new URLSearchParams(location.search).get('to');
 const single=!!C.name;
 const who=single?C.name:`${C.groom} و ${C.bride}`;
 const initials=C.initials||(single?C.name[0]:((C.groom||' ')[0]+'·'+(C.bride||' ')[0]));
 const album=!!(C.event&&C.plan>=3&&window.kartCall&&KART_API),party=new Date()>=new Date(when-12*3600e3);
 const B=C.mode==='birth',DW=B?'البطاقة':'الدعوة',SCR=C.opening==='scratch',RIB=C.opening==='ribbon',CUR=C.opening==='curtain'||(!C.opening&&C.curtain),PV=!!C.preview;
 const wish=!!(!B&&C.event&&!PV&&window.kartCall&&KART_API);
 try{if(C.event&&!PV&&window.kartCall&&KART_API&&!sessionStorage.getItem('kh-'+C.event)){sessionStorage.setItem('kh-'+C.event,'1');kartCall({a:'hit',k:'i'}).catch(()=>{})}}catch(_){}
 const CARD=!!(C.poster&&!SCR&&!RIB&&!CUR);
 /* برنامج الحفل: كل سطر "8:00 استقبال الضيوف"، والأيقونة بتنختار من الكلام */
 const PROG=String(C.program||'').split('\n').map(l=>l.trim()).filter(Boolean).slice(0,10).map(l=>{const m=l.match(/^(\d{1,2}(?:[:.]\d{2})?\s*(?:ص|م|صباحاً|مساءً|am|pm|AM|PM)?)\s*[-–:·]?\s*(.+)$/);return m?[m[1].replace('.',':'),m[2]]:['',l]});
 const PI={ring:'<circle cx="12" cy="14" r="6"/><path d="M9 5l3 3 3-3"/>',food:'<path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 2-2 6 0 8v10"/>',music:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',cake:'<path d="M4 21h16v-8H4zM4 17c2 1 4 1 6 0s4-1 6 0 3 1 4 0M12 13V9M12 6v.5"/>',door:'<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18M14 12h.01"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',moon:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',star:'<path d="M12 3l2.6 6 6.4.6-4.9 4.2 1.5 6.2L12 16.8 6.4 20l1.5-6.2L3 9.6 9.4 9z"/>'};
 const picon=x=>{const k=/قران|كتب الكتاب|خطوب|دبل|خاتم|شبكة/.test(x)?'ring':/عشاء|غداء|بوفيه|ضيافة|أكل/.test(x)?'food':/زفة|سهرة|رقص|دبكة|أغاني|فرقة|dj|DJ/.test(x)?'music':/كيك|قالب|جاتو/.test(x)?'cake':/استقبال|وصول|دخول/.test(x)?'door':/صور|تصوير/.test(x)?'cam':/ختام|وداع|نهاية/.test(x)?'moon':'star';return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${PI[k]}</svg>`};
 const VOICE=!!(C.voice&&C.event&&!PV&&window.kartCall&&KART_API&&window.MediaRecorder);
 const NV=!!C.hideVenue,NR=!!C.hideRsvp&&!B;
 const map=C.map||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.mapQuery||C.address||''));
 /* أضفها على التقويم: ملف .ics (آيفون/كمبيوتر) أو Google Calendar، مع تذكير قبل بيوم وقبل بـ3 ساعات. الوقت بتوقيت عمّان (+03:00) */
 const CAL=!B&&!PV&&when>new Date();
 const calOpen=()=>{const st=new Date(Date.UTC(Y,M-1,D,h-3,mi)),en=new Date(st.getTime()+3*36e5),z=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const title=`${C.type||'دعوة'} · ${who}`,loc=NV?'':[C.venue,C.address].filter(Boolean).join('، '),url=location.href.split('#')[0],desc=`${title}\n${url}`;
  const ie=t=>String(t).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/[,;]/g,m=>'\\'+m);
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Kart//kart-zm.com//AR','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',`UID:${z(st)}-${Math.random().toString(36).slice(2)}@kart-zm.com`,`DTSTAMP:${z(new Date())}`,`DTSTART:${z(st)}`,`DTEND:${z(en)}`,`SUMMARY:${ie(title)}`,loc?`LOCATION:${ie(loc)}`:'',`DESCRIPTION:${ie(desc)}`,`URL:${url}`,
   'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${ie(title)}`,'TRIGGER:-P1D','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${ie(title)}`,'TRIGGER:-PT3H','END:VALARM','END:VEVENT','END:VCALENDAR'].filter(Boolean).join('\r\n');
  const g='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)+'&dates='+z(st)+'/'+z(en)+'&ctz=Asia/Amman&details='+encodeURIComponent(desc)+(loc?'&location='+encodeURIComponent(loc):'');
  const f='kart-'+(single?C.name:C.groom+'-'+C.bride).replace(/[^\p{L}\p{N}]+/gu,'-')+'.ics',ics64=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));
  let m=document.getElementById('calm');if(m)m.remove();m=document.createElement('div');m.id='calm';m.className='calm';
  m.innerHTML=`<div class="calm-in" role="dialog" aria-label="أضف للتقويم"><p class="calm-t">📅 أضف موعد ${esc(DW==='البطاقة'?'المناسبة':'الحفل')} على تقويمك</p><p class="calm-s">${fmt({weekday:'long'})} <bdi>${DMY}</bdi> · ${time}<br>وبيذكّرك قبلها بيوم وقبل بـ3 ساعات</p>
   <a class="calm-b" href="${ics64}" download="${esc(f)}">🍎 آيفون / تقويم الجهاز</a><a class="calm-b" href="${esc(g)}" target="_blank" rel="noopener">📆 Google Calendar (أندرويد)</a><button type="button" class="calm-x">إلغاء</button></div>`;
  if(/Android/i.test(navigator.userAgent))m.querySelector('.calm-in').insertBefore(m.querySelectorAll('.calm-b')[1],m.querySelectorAll('.calm-b')[0]);
  m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.calm-x')||e.target.closest('.calm-b'))setTimeout(()=>m.remove(),e.target.closest('.calm-b')?600:0)});
  document.body.append(m)};
 document.addEventListener('click',e=>{if(e.target.closest('.calb'))calOpen()});

 if(!C.demo)document.title=`${C.type||'دعوة'} · ${who}`;
 const app=document.getElementById('app');
 /* تصميم من صورة (poster): الصورة بتتحرك على canvas، والأسماء والتاريخ بينكتبوا فوقها بأماكنهم */
 const PST=C.poster,PH=(PST&&PST.hide)||[];
 const posterVal=k=>{const en=new Intl.DateTimeFormat('en-GB',{weekday:'long'}).format(when);
  return {names:single?C.name:`${C.groom||''} & ${C.bride||''}`,name:C.name||C.groom,groom:C.groom,bride:C.bride,en:C.en,dmy:DMY,wday:fmt({weekday:'long'}),wdmy:`${fmt({weekday:'long'})} ${DMY}`,wdmyEn:`${en}, ${DMY}`,
   time:`الساعة ${time}`,timeEn:`${p2(hr)}:${p2(mi)} ${h<12?'AM':'PM'}`,venue:C.venue,address:C.address,place:[C.venue,C.address].filter(Boolean).join(' – '),age:C.age,pre:C.pre,prename:[C.pre,C.name].filter(Boolean).join(' ')}[k]};
 const posterHTML=(id='pst',cl='rv')=>`<div class="pst ${cl}${PST.video?' pvid':''}" id="${id}" style="aspect-ratio:${PST.w}/${PST.h}${PST.video&&PST.img?`;background:#f3ede6 url(${PST.img}) center/cover`:''}">${PST.video?`<video src="${PST.video}" poster="${PST.img||''}" muted playsinline webkit-playsinline preload="auto" aria-hidden="true"></video>${PST.nosnd?'':'<i class="psnd" aria-hidden="true">🔊</i>'}`:`<canvas width="${PST.w}" height="${PST.h}" aria-hidden="true"></canvas>`}${(PST.slots||[]).map((o,i)=>{const LN=o.seq?String(C.lines||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,6):[];if(LN.length)return LN.map((t,q)=>slotHTML({...o,t},i,` data-q="${q}" data-n="${LN.length}"`)).join('');return slotHTML(o,i,'')}).join('')}</div>`;
 /* f:'card' = كل كلام الدعوة على الكرت اللي بآخر الفيديو: الجملة، الأسماء، التاريخ، الساعة، المكان */
 /* كرت بصفحات: الأسماء، وبعدها كلام الدعوة (C.msg: الصفحات مفصولة بسطر فاضي)، وآخر صفحة الموعد والمكان. بتتقلّب لحالها بعد ما يثبت الكرت */
 const INCARD=!!(PST&&(PST.slots||[]).some(o=>o.f==='card'));
 const pagesHTML=o=>{const L=a=>a.filter(x=>x[0]).map(([v,c])=>`<div class="pc-${c}">${esc(v)}</div>`).join('');
  /* vf: الآية (لو الزبون كتبها) أول، وبعدها كل التفاصيل بصفحة وحدة */
  if(o&&o.vf){const pv=[C.quote?L([[C.quote,'q'],[C.quoteBy,'r']]):'',cardHTML()].filter(Boolean);return pv.map((h,j)=>`<div class="pcp${j?'':' on'}">${h}</div>`).join('')}
  const lc=t=>t.startsWith('﴿')?'q':t.startsWith('[')?'r':t.startsWith('بسم الله')?'b':'t';
  const pg=[L([[C.pre,'pre'],[posterVal('names'),'nm'],[C.families,'fm']]),...String(C.msg||'').split(/\n\s*\n/).map(b=>L(b.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>[x,lc(x)]))).filter(Boolean),
   L([[posterVal('wdmy'),'dt'],[posterVal('time'),'tm'],[NV?'':posterVal('place'),'vn']])];
  return pg.map((h,j)=>`<div class="pcp${j?'':' on'}">${h}</div>`).join('')};
 const cardHTML=()=>[[C.pre,'pre'],[posterVal('names'),'nm'],[C.families,'fm'],[posterVal('wdmy'),'dt'],[posterVal('time'),'tm'],[NV?'':posterVal('place'),'vn']].filter(x=>x[0]).map(([v,c])=>`<div class="pc-${c}">${esc(v)}</div>`).join('');
 const slotHTML=(o,i,ex)=>{if(o.f==='card')return `<div class="pst-s kf pcd-b${o.pg?' pgd':''}" data-i="${i}" dir="rtl" data-s="${o.s}" style="left:${o.x}%;top:${o.y}%;width:${o.w}%;height:${o.h}cqw;font:${o.wt||500} ${o.s}cqw/1.35 ${(o.font||'var(--f-body)').replace(/"/g,"'")};color:${o.c||'var(--ink)'};--nc:${o.nc||'var(--accent)'};--nf:${(o.nf||'var(--f-title)').replace(/"/g,"'")};${o.st||''}">${o.pg?pagesHTML(o):cardHTML()}</div>`;
  const v=o.t!=null?o.t:posterVal(o.f);if(!v)return'';
  return `<div class="pst-s${o.late?' late':''}${o.kf?' kf':''}" data-i="${i}"${ex} dir="${o.ltr?'ltr':'auto'}" data-s="${o.s}" style="left:${o.x}%;top:${o.y}%;width:${o.w||80}%;font:${o.wt||700} ${o.s}cqw/1.25 ${(o.font||'var(--f-title)').replace(/"/g,"'")};${o.g?`background:${o.g};-webkit-background-clip:text;background-clip:text;color:transparent`:`color:${o.c||'var(--ink)'}`};${o.st||''}">${esc(v)}</div>`};
 app.innerHTML=`
 <div class="stage" id="stage">
  ${CARD&&!to?'':to?`<p class="to">إلى<b>${esc(to)}</b></p>`:`<p class="to">${esc(C.type||'دعوة')}<b>${esc(who)}</b></p>`}
  ${CARD?`<button type="button" class="pcard" id="pcard" style="--pa:${PST.w/PST.h}" aria-label="افتح ${DW}">${posterHTML('pst0','')}<i class="shine"></i></button>
  <p class="hint"><i></i>${esc(C.hint||(B?'اضغط على البطاقة وشوفوا الخبر الحلو 🤍':'اضغط على البطاقة لفتح الدعوة'))}</p>`:RIB?`<div class="scr rib" id="rib" role="button" tabindex="0" aria-label="فك الشريطة لفتح ${DW}"><div class="scr-in"><small>${esc(C.type||'دعوة')}</small><b class="foil">${esc(who)}</b><span dir="ltr">${DMY}</span></div><i class="rb rv1"></i><i class="rb rv2"></i><i class="rb rh1"></i><i class="rb rh2"></i><svg class="bow" viewBox="0 0 120 90" aria-hidden="true"><path class="tl" d="M54 50 L40 88 L49 82 L54 89 L60 54Z M66 50 L80 86 L71 81 L66 89 L60 54Z"/><path d="M60 44 C44 20 14 10 8 26 C2 42 30 56 60 46Z M60 44 C76 20 106 10 112 26 C118 42 90 56 60 46Z"/><path class="sh" d="M56 44 C42 30 22 22 16 28 C26 26 42 34 56 44Z M64 44 C78 30 98 22 104 28 C94 26 78 34 64 44Z"/><rect x="51" y="36" width="18" height="18" rx="6"/><rect class="sh2" x="54" y="38" width="6" height="14" rx="3"/></svg></div>
  <p class="hint"><i></i>اسحب الشريطة 🎀</p>`:SCR?`<div class="scr" id="scr"><div class="scr-in"><small>${esc(C.type||'دعوة')}</small><b class="foil">${esc(who)}</b><span dir="ltr">${DMY}</span></div><canvas id="scC" aria-label="اكشط لفتح ${DW}"></canvas></div>
  <p class="hint"><i></i>اكشط الذهب بإصبعك ✨</p>`:CUR?`<button type="button" class="cur" id="cur" aria-label="ارفع الستارة لفتح ${DW}"><span class="cur-hall" aria-hidden="true"><svg viewBox="0 0 200 120" class="cur-ch"><g fill="none" stroke="#f7dc95" stroke-width="1.1" stroke-linecap="round"><path d="M100 0v22"/><path d="M60 40q40 26 80 0M70 52q30 18 60 0M80 64q20 10 40 0"/><path d="M60 40v10M80 44v12M100 46v14M120 44v12M140 40v10M70 52v9M130 52v9M90 60v9M110 60v9"/></g><g fill="#fff3c8">${[60,80,100,120,140,70,130,90,110].map((x,i)=>`<circle cx="${x}" cy="${[52,58,62,58,52,63,63,71,71][i]}" r="2.2"/>`).join('')}</g><ellipse cx="100" cy="30" rx="16" ry="6" fill="none" stroke="#f7dc95"/></svg><span class="cur-names"><small>${esc(C.type||'دعوة')}</small><b>${esc(who)}</b><i dir="ltr">${DMY}</i></span></span><span class="cur-l" aria-hidden="true"></span><span class="cur-r" aria-hidden="true"></span><span class="cur-v" aria-hidden="true"></span><span class="cur-tie l" aria-hidden="true"></span><span class="cur-tie r" aria-hidden="true"></span></button>
  <p class="hint"><i></i>${esc(C.hint||'اضغط لرفع الستارة')}</p>`:`<button class="env" id="env" aria-label="افتح ${DW}">
   <span class="e-back"></span>
   <span class="e-letter"><span class="foil">${esc(who)}</span></span>
   <span class="e-front"></span>
   <span class="e-lines"><svg viewBox="0 0 142 100" preserveAspectRatio="none"><path d="M0 0 L71 54 L142 0" fill="none" stroke="var(--env-line,var(--accent))" stroke-width="1" vector-effect="non-scaling-stroke"/><rect x=".5" y=".5" width="141" height="99" fill="none" stroke="var(--env-line,var(--accent))" stroke-opacity=".5" vector-effect="non-scaling-stroke"/></svg></span>
   <span class="e-flap"></span>
   ${C.glow?'<span class="e-glow"></span>':''}<span class="e-seal"><span>${esc(C.seal||initials)}</span></span>
  </button>
  <p class="hint"><i></i>${esc(C.hint||'اضغط لفتح '+DW)}</p>`}
 </div>
 ${C.preview?`<div class="pvw">معاينة فقط · <b>كرت</b><small id="pvh"></small></div><div class="pvm" aria-hidden="true"></div>`:''}
 <main id="inv">
  <header>
   ${C.poster?posterHTML():C.photo&&(window.kartImg||/^(\.|\/|https?:|[\w-]+\.(jpe?g|png|webp)$)/.test(C.photo))?`<div class="photo rv"><img src="${esc(/^(\.|\/|https?:|[\w-]+\.(jpe?g|png|webp)$)/.test(C.photo)?C.photo:kartImg(C.photo))}" alt="" referrerpolicy="no-referrer"></div>`:C.ornament?`<div class="rv">${C.ornament}</div>`:''}
   ${PH.includes('pre')?'':`<p class="pre rv">${esc(C.pre||'يتشرّفون بدعوتكم لحضور حفل الزفاف')}</p>`}
   <h1 class="rv${PH.includes('h1')?' vh':''}">${single?`<span class="foil">${esc(C.name)}</span>`:`<span class="foil">${esc(C.groom)}</span><span class="and">و</span><span class="foil">${esc(C.bride)}</span>`}</h1>
   ${C.families&&!INCARD?`<p class="fam rv">${esc(C.families)}</p>`:''}
  </header>
  ${B?`<p class="cd-t rv born">${esc(C.bornLabel||'تاريخ الولادة')}</p>`:''}
  <div class="date rv">
   <p><b>${fmt({weekday:'long'})}</b></p>
   <div class="day foil" dir="ltr">${DMY}</div>
   <p>الساعة ${time}</p>
   ${CAL?'<button type="button" class="btn calb">📅 أضفها على التقويم</button>':''}
  </div>
  <section class="rv">
   <p class="cd-t">${B?esc(C.cdLabel||'عمره هلّق'):when>new Date()?esc(C.cdLabel||'باقي على الفرح'):'اليوم الموعود'}</p>
   <div class="cd" dir="ltr"><div><b id="dd">0</b><small>Days</small></div><div><b id="hh">0</b><small>Hours</small></div><div><b id="mm">0</b><small>Minutes</small></div><div><b id="ss">0</b><small>Seconds</small></div></div>
  </section>
  ${C.quote?`<section class="rv"><blockquote>${esc(C.quote)}${C.quoteBy?`<small>${esc(C.quoteBy)}</small>`:''}</blockquote></section>`:''}
  ${(B&&!C.venue)||NV?'':`<section class="venue rv">
   <h2 class="foil">المكان</h2>
   <p class="v">${esc(C.venue)}</p>
   <p class="a">${esc(C.address)}</p>
   <a class="btn" href="${esc(map)}" target="_blank" rel="noopener">افتح الموقع على الخريطة</a>
  </section>`}
  ${PROG.length?`<section class="prog rv"><h2 class="foil">برنامج ${B?'المناسبة':'الحفل'}</h2><ol>${PROG.map(([t,x])=>`<li><i>${picon(x)}</i><div><b dir="auto">${esc(t)}</b><span>${esc(x)}</span></div></li>`).join('')}</ol></section>`:''}
  ${B?`<section class="rv">
   <h2 class="foil">${esc(C.congratsTitle||'شاركونا الفرحة')}</h2>
   <form id="f">
    <label for="nm">الاسم</label>
    <input type="text" id="nm" placeholder="اكتب اسمك" required value="${esc(to||'')}">
    <label for="msg">التهنئة</label>
    <div class="chips">${['مبروك، يتربّى بعزّكم','الحمد لله على السلامة','الله يخليلكم إياه'].map(t=>`<button type="button" class="chip">${t}</button>`).join('')}</div>
    <textarea id="msg" rows="3" placeholder="اكتب تهنئتك…"></textarea>
    <div style="height:18px"></div>
    <button type="submit">أرسل التهنئة</button>
   </form>
   <div class="done" id="ok"></div>
  </section>`:NR?'':`<section class="rv">
   <h2 class="foil">تأكيد الحضور</h2>
   <form id="f">
    <label for="nm">الاسم</label>
    <input type="text" id="nm" placeholder="اكتب اسمك" required value="${esc(to||'')}">
    <label>هل ستحضر؟</label>
    <div class="opts"><label><input type="radio" name="a" id="yes" checked> سأحضر</label><label><input type="radio" name="a" id="no"> أعتذر</label></div>
    <label>عدد الأشخاص</label>
    <div class="cnt"><button type="button" id="minus" aria-label="أقل">−</button><output id="n">1</output><button type="button" id="plus" aria-label="أكثر">+</button></div>
    ${single?'':`<div class="song" id="songW"><label for="song">🎵 شو حابب تسمع بالحفلة؟ <small>(اختياري)</small></label>
    <input type="text" id="song" maxlength="120" placeholder="اسم الأغنية أو المغنّي"></div>`}
    <div style="height:18px"></div>
    <button type="submit">أرسل التأكيد</button>
   </form>
   <div class="done" id="ok"></div>
  </section>`}
  ${wish?`<section class="wish rv" id="wsh" hidden><h2 class="foil">سجل التهاني</h2>
   <p class="a">اكتبولهم كلمة حلوة، بتضل ذكرى إلهم 💌</p>
   <form id="wf"><input type="text" id="wn" maxlength="60" placeholder="اسمك" required value="${esc(to||'')}"><textarea id="wm" maxlength="400" rows="3" placeholder="تهنئتك…" required></textarea><button type="submit">أرسل التهنئة</button></form>
   <p class="a" id="wS"></p><div class="wl" id="wL"></div></section>`:''}
  ${VOICE?`<section class="voice rv"><h2 class="foil">تهنئة بصوتك</h2><p class="a">سجّلولهم رسالة صوت لحد دقيقة، بتوصلهم هم بس 💌</p>
   <input type="text" id="vn" maxlength="60" placeholder="اسمك" value="${esc(to||'')}">
   <div class="vrec"><button type="button" class="vbtn" id="vB" aria-label="سجّل"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><div><b id="vT">0:00</b><span id="vH">اكبس وسجّل، واكبس كمان مرة لتوقّف</span></div></div>
   <audio id="vA" controls hidden></audio><div class="vact" id="vX" hidden><button type="button" id="vR" class="btn">سجّل من جديد</button><button type="button" id="vS">أرسل التهنئة</button></div><p class="a" id="vM"></p></section>`:''}
  ${album?`<section class="album rv"><h2 class="foil">ألبوم الحفلة</h2>
   <p class="a" id="alT">${party?'شاركونا صوركم من الحفلة، وشوفوا صور الكل هون':'بعد الحفلة بتقدروا تشاركونا صوركم هون'}</p>
   ${party?'<label class="btn up">📷 أضف صورك<input type="file" id="alF" accept="image/*" multiple hidden></label><p class="a" id="alS"></p>':''}
   <div class="grid" id="alG"></div></section>`:''}
  <footer class="rv">${C.partner?`<div class="ptn">بالتعاون مع <b>${esc(C.partner)}</b></div>`:''}صُمّمت بحب من <b class="foil">كرت</b>${C.demo?'<div class="demo">نموذج تجريبي: الأسماء والمكان والتاريخ وهمية.</div>':''}</footer>
 </main>`;

 /* برواز مزخرف حوالين الدعوة: بينرسم لما تنفتح، بلون التصميم (--accent). تصميم ما بده اياه: frame:false */
 if(C.frame!==false){const fr=document.createElement('div');fr.className='frm';fr.setAttribute('aria-hidden','true');
  fr.innerHTML=`<i class="c c1"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="c c2"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="c c3"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="c c4"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="m m1"><svg viewBox='0 0 60 24' fill='none' stroke='currentColor'><path pathLength='1' d='M2 12h16M42 12h16' stroke-width='.9'/><path pathLength='1' d='M30 3l9 9-9 9-9-9z' stroke-width='1.2'/><circle cx='30' cy='12' r='2.2' fill='currentColor' stroke='none'/><path pathLength='1' d='M18 12c3-4 6-4 6 0s-3 4-6 0M42 12c-3-4-6-4-6 0s3 4 6 0' stroke-width='.9'/></svg></i><i class="m m2"><svg viewBox='0 0 60 24' fill='none' stroke='currentColor'><path pathLength='1' d='M2 12h16M42 12h16' stroke-width='.9'/><path pathLength='1' d='M30 3l9 9-9 9-9-9z' stroke-width='1.2'/><circle cx='30' cy='12' r='2.2' fill='currentColor' stroke='none'/><path pathLength='1' d='M18 12c3-4 6-4 6 0s-3 4-6 0M42 12c-3-4-6-4-6 0s3 4 6 0' stroke-width='.9'/></svg></i>`;document.body.append(fr)}
 const $=id=>document.getElementById(id);
 if(PST)posterRun($('pst'),PST);
 if(CARD&&location.hash!=='#open')posterRun($('pst0'),PST,1);
 /* تصاميم الصور: الدعوة شاشة وحدة على قد الجوال. البطاقة بالنص، وتحتها التاريخ والعدّاد وأزرار،
    والتفاصيل (المكان، تأكيد الحضور، التهاني، الألبوم) بتطلع بلوح من تحت لما تنكبس */
 if(PST){document.body.classList.add('pmode');
  const inv=$('inv'),hd=inv.querySelector('header'),ps=$('pst');
  const sh=document.createElement('div');sh.className='psh';sh.innerHTML='<div class="psh-in"><button type="button" class="psh-x" aria-label="سكّر">✕</button><div class="psh-c"></div></div>';
  const pc=sh.querySelector('.psh-c');[...inv.children].filter(e=>e!==hd).forEach(e=>pc.append(e));document.body.append(sh);
  const sec=q=>{const e=pc.querySelector(q);return e&&(e.closest('section')||e)};
  const R=sec('#f'),V=pc.querySelector('.venue'),WS=$('wsh'),AL=pc.querySelector('.album');
  const bar=document.createElement('div');bar.className='pbar';
  bar.innerHTML=`<p class="pinfo"><b>${fmt({weekday:'long'})} <bdi>${DMY}</bdi></b> · ${time}</p><p class="pcd" id="pcd"></p>${CAL?'<p class="pcal"><button type="button" class="calb">📅 أضفها على التقويم عشان ما تنساها</button></p>':''}<div class="pbtn">${R?`<button type="button" data-go="r" class="on">${B?'💌 باركولنا':'✅ تأكيد الحضور'}</button>`:''}${V?`<a href="${esc(map)}" target="_blank" rel="noopener">📍 الموقع</a>`:''}${WS?'<button type="button" data-go="w" hidden>💌 التهاني</button>':''}${AL?'<button type="button" data-go="a">📷 الألبوم</button>':''}<button type="button" data-go="d">التفاصيل</button></div>`;
  hd.after(bar);
  // فيديو طولي على الجوال: الفيديو بطول الشاشة، والتاريخ والأزرار شفافين فوق آخره
  const OVL=!!(PST.video&&PST.h>PST.w&&innerWidth<=600);
  if(OVL){document.body.classList.add('povl');ps.style.position='relative';ps.appendChild(bar)}
  /* خلفية لوح التفاصيل من البطاقة نفسها: صورة مصغّرة كثير (بتطلع ضبابية) وفوقها لون الصفحة شفاف، عشان الكتابة تضل واضحة */
  let tinted=false;const tint=()=>{if(tinted)return;try{const src=ps.querySelector('video,canvas,img');if(!src)return;const c=document.createElement('canvas');c.width=18;c.height=32;const x=c.getContext('2d');x.drawImage(src,0,0,18,32);
   const d=x.getImageData(0,0,18,32).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}const n=d.length/4;r/=n;g/=n;b/=n;if(r+g+b<3)return;
   const L=(r*.3+g*.59+b*.11)/255,inn=sh.querySelector('.psh-in'),img=`url(${c.toDataURL('image/jpeg',.8)}) center/cover no-repeat`;
   if(L<.5){/* بطاقة غامقة: لوح غامق بلونها وكتابة فاتحة */
    inn.style.background=`linear-gradient(rgba(12,9,7,.42),rgba(12,9,7,.58)),${img}`;
    Object.entries({'--ink':'#fbf6ee','--soft':'#e6dccd','--line':'#ffffff30','--card':'rgba(255,255,255,.1)','--btn':'#fbf6ee','--btn-ink':'#1a140e'}).forEach(([k,v])=>inn.style.setProperty(k,v));inn.classList.add('pdark')}
   else{const bg=getComputedStyle(document.body).backgroundColor.match(/\d+/g)||[246,240,232],ov=`rgba(${bg[0]},${bg[1]},${bg[2]},.6)`;
    inn.style.background=`linear-gradient(${ov},rgba(${bg[0]},${bg[1]},${bg[2]},.72)),${img}`;inn.style.setProperty('--card','rgba(255,255,255,.62)')}
   inn.classList.add('ptint');tinted=true}catch(_){}};
  const open=k=>{tint();sh.classList.add('on');const t={r:R,w:WS,a:AL}[k];requestAnimationFrame(()=>{const c=sh.querySelector('.psh-in');c.scrollTop=t?t.offsetTop-12:0})};
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)open(b.dataset.go)});
  sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('.psh-x'))sh.classList.remove('on')});
  const pbn=()=>{const c=bar.querySelector('.pbtn');if(c)c.dataset.n=[...c.children].filter(e=>!e.hidden).length};pbn();
  if(WS)new MutationObserver(()=>{const b=bar.querySelector('[data-go=w]');if(b)b.hidden=WS.hidden;pbn()}).observe(WS,{attributes:true,attributeFilter:['hidden']});
  const cd=$('pcd'),tick=()=>{let d=when-new Date();if(B)d=-d;if(d<0){cd.textContent=B?'':'اليوم الموعود 🤍';return}const D=Math.floor(d/864e5),H=Math.floor(d/36e5)%24,Mi=Math.floor(d/6e4)%60;
   cd.textContent=(B?(C.cdLabel||'عمره').replace(/\s*هلّق$/,'')+' ':((C.cdLabel||'باقي')+' '))+(D?`${D} يوم و ${H} ساعة`:`${H} ساعة و ${Mi} دقيقة`)};tick();setInterval(tick,30000);
  const fitP=()=>{const r=PST.w/PST.h;ps.style.width='40px';const other=hd.offsetHeight-ps.offsetHeight,vh=Math.min(innerHeight,window.visualViewport?visualViewport.height:innerHeight),avH=vh-(OVL?0:bar.offsetHeight)-other-(OVL?(matchMedia('(pointer:coarse)').matches?70:24):(matchMedia('(pointer:coarse)').matches?90:34)),avW=hd.clientWidth;
   ps.style.width=Math.max(160,Math.min(avW,avH*r,OVL?600:520))+'px'};
  fitP();addEventListener('resize',fitP);(document.fonts?document.fonts.ready:Promise.resolve()).then(fitP);if(window.ResizeObserver){let lh=0;new ResizeObserver(()=>{if(bar.offsetHeight!==lh){lh=bar.offsetHeight;fitP();ovFit()}}).observe(bar)}
  // بالشكل الطولي: إذا كرت الكتابة نازل لتحت الأزرار، بنقصّر الكرت من تحت (والكتابة بتصغر لحالها لتساع)
  function ovFit(){if(!OVL)return;const W=ps.clientWidth;if(!W)return;const top=bar.offsetTop-8;
   ps.querySelectorAll('.pcd-b').forEach(t=>{if(!t.dataset.h0)t.dataset.h0=parseFloat(t.style.height);t.style.height=t.dataset.h0+'cqw';
    const pr=ps.getBoundingClientRect(),r=t.getBoundingClientRect(),over=(r.bottom-pr.top)-top;
    if(over>0){const h=Math.max(r.height*.35,r.height-2*over);t.style.height=(h/W*100)+'cqw'}});
   try{pfit(ps)}catch(_){}}
  if(OVL){addEventListener('resize',()=>setTimeout(ovFit,50));(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(ovFit,60));setTimeout(ovFit,400)}}
 const music=MUSIC(C.music);window.__KMUS=!!(C.music&&C.music!=='0');
 document.querySelectorAll('.rv').forEach((e,i)=>e.style.transitionDelay=Math.min(i,6)*0.12+'s');
 const reveal=()=>requestAnimationFrame(()=>document.body.classList.add('shown'));
 const stage=$('stage'),env=$('env');
 if(location.hash==='#open'){stage.remove();reveal();if(C.music&&C.music!=='0'){const f=()=>{music.start();removeEventListener('pointerdown',f,true)};addEventListener('pointerdown',f,true)}}
 else{
  document.body.classList.add('locked');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go=d=>{setTimeout(()=>{stage.classList.add('gone');document.body.classList.remove('locked');scrollTo(0,0);reveal()},still?100:d);setTimeout(()=>stage.remove(),still?1000:d+1000)};
  if(CARD){const K=$('pcard');let done=false;K.addEventListener('click',()=>{if(done)return;done=true;const pv=$('pst');if(pv&&pv.__vplay)pv.__vplay();music.start();K.classList.add('go');go(420)})}
  else if(RIB){const R=$('rib');let x0,y0,done=false;const untie=()=>{if(done)return;done=true;music.start();R.classList.add('untie');go(1300)};
   R.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY;music.start()});
   R.addEventListener('pointermove',e=>{if(x0!=null&&Math.hypot(e.clientX-x0,e.clientY-y0)>40)untie()});
   R.addEventListener('click',untie);R.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')untie()})}
  else if(SCR)scratch($('scC'),()=>music.start(),()=>go(900));
  else if(CUR){const K=$('cur');K.addEventListener('click',()=>{if(K.classList.contains('open'))return;K.classList.add('open');music.start();go(2300)})}
  else env.addEventListener('click',()=>{
   if(env.classList.contains('open'))return;
   env.classList.add('open');
   music.start();go(1900);
  });
 }
 if(PV){const u=()=>{const m=Math.max(0,C.preview-Date.now()),h=Math.floor(m/3600e3),mn=Math.floor(m%3600e3/60e3);$('pvh').textContent=` · باقي ${h}س ${mn}د`;if(!m)location.reload()};u();setInterval(u,30000)}

 const tick=()=>{let s=Math.max(0,Math.floor((B?new Date()-when:when-new Date())/1000));
  $('dd').textContent=Math.floor(s/86400);s%=86400;
  $('hh').textContent=Math.floor(s/3600);s%=3600;
  $('mm').textContent=Math.floor(s/60);$('ss').textContent=s%60};
 tick();setInterval(tick,1000);

 if(B){
  document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{$('msg').value=c.textContent;$('msg').focus()});
  $('f').addEventListener('submit',e=>{e.preventDefault();
   const name=$('nm').value.trim(),msg=$('msg').value.trim()||'مبروك، يتربّى بعزّكم',ok=$('ok');ok.textContent='';
   const t=document.createElement('strong');t.className='foil';t.textContent=`شكراً ${name} ❤`;
   const p=document.createElement('div');p.style.fontSize='14px';p.textContent=C.wa?'اكبس الزر لتوصل تهنئتك على الواتساب':'وصلت تهنئتك';
   ok.append(t,p);
   if(C.wa){const a=document.createElement('a');a.className='btn';a.target='_blank';a.rel='noopener';
    a.href='https://wa.me/'+C.wa+'?text='+encodeURIComponent(`تهنئة من ${name} 🤍\n${msg}`);a.textContent='أرسل التهنئة على واتساب';ok.append(a)}
   ok.classList.add('on');$('f').style.display='none'});
 }else if(!NR){
 let n=1;
 $('plus').onclick=()=>{if(n<15)$('n').textContent=++n};
 if($('songW')){const sw=()=>$('songW').hidden=$('no').checked;$('yes').onchange=$('no').onchange=sw}
 $('minus').onclick=()=>{if(n>1)$('n').textContent=--n};
 $('f').addEventListener('submit',e=>{e.preventDefault();
  const name=$('nm').value.trim(),yes=$('yes').checked,ok=$('ok');ok.textContent='';
  const t=document.createElement('strong');t.className='foil';t.textContent=yes?`شكراً ${name}، بانتظاركم`:`شكراً ${name}، نتمنى نشوفكم قريباً`;
  const p=document.createElement('div');p.style.fontSize='14px';
  p.textContent=yes?(n==1?'تم تسجيل حضور شخص واحد.':n==2?'تم تسجيل حضور شخصين.':`تم تسجيل حضور ${n} أشخاص.`):'تم تسجيل اعتذارك.';
  ok.append(t,p);
  const song=yes&&$('song')?$('song').value.trim():'';
  if(PV){p.textContent='هاي دعوة معاينة: الرد ما بينحفظ لحد ما تتفعّل الدعوة.';ok.classList.add('on');$('f').style.display='none';return}
  const tk=yes&&C.event&&!C.noQr?{c:Math.random().toString(36).slice(2,8),n:name,k:n}:null;
  if(C.event&&window.kartCall&&KART_API)kartCall({a:'rsvp',e:C.event,n:name,s:yes?'yes':'no',c:yes?n:0,m:[song?'🎵 '+song:'',tk?'#T:'+tk.c:''].filter(Boolean).join(' ')}).catch(()=>{});
  try{if(C.event)tk?localStorage.setItem('kart-tk-'+C.event,JSON.stringify(tk)):localStorage.removeItem('kart-tk-'+C.event)}catch(_){}
  if(tk)ticket(ok,tk);
  // الرد بينحفظ بصفحة الردود؛ زر الواتساب بس للدعوات اللي ما إلها صفحة ردود
  if(C.wa&&!C.event){const a=document.createElement('a');a.className='btn';a.target='_blank';a.rel='noopener';
   a.href='https://wa.me/'+C.wa+'?text='+encodeURIComponent((yes?'تأكيد حضور: ':'اعتذار: ')+name+(yes?' — عدد الأشخاص: '+n:'')+(song?'\n🎵 بدي أسمع: '+song:''));
   a.textContent='أرسل الرد على واتساب';ok.append(a)}
  ok.classList.add('on');$('f').style.display='none'});
 let sv=null;try{sv=C.event&&!PV&&!C.noQr&&JSON.parse(localStorage.getItem('kart-tk-'+C.event))}catch(_){}
 if(sv){const ok=$('ok'),t=document.createElement('strong');t.className='foil';t.textContent=`أهلاً ${sv.n}، حضورك مأكّد`;ok.append(t);ticket(ok,sv);const ch=document.createElement('button');ch.type='button';ch.className='btn';ch.style.marginTop='10px';ch.textContent='غيّر ردّي';ch.onclick=()=>{ok.classList.remove('on');ok.textContent='';$('f').style.display=''};ok.append(ch);ok.classList.add('on');$('f').style.display='none'}
 }

 /* تذكرة دخول QR: بتطلع للضيف بعد ما يأكّد، وبتنمسح عالباب من صفحة door/ */
 function ticket(box,tk){const d=document.createElement('div');d.className='tk';
  d.innerHTML=`<small>تذكرة دخول</small><div class="tkq" id="tkq"></div><b>${esc(tk.n)}</b><span>${tk.k==1?'شخص واحد':tk.k==2?'شخصين':tk.k+' أشخاص'} · <bdi>${DMY}</bdi> · ${time}</span><p>اعرض هاي التذكرة عالباب يوم ${esc(C.type&&C.type.includes('زفاف')?'الفرح':'الحفلة')}</p><button type="button" class="btn" id="tkS">احفظ التذكرة صورة</button>`;box.append(d);
  const val='KART1|'+C.event+'|'+tk.c;
  const draw=()=>{const q=qrcode(0,'M');q.addData(val);q.make();$('tkq').innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true});
   $('tkS').onclick=()=>{const N=q.getModuleCount(),cv=document.createElement('canvas');cv.width=900;cv.height=1300;const x=cv.getContext('2d'),cs=getComputedStyle(document.body),ac=cs.getPropertyValue('--accent').trim()||'#c99a45';
    x.fillStyle='#fffaf2';x.fillRect(0,0,900,1300);x.strokeStyle=ac;x.lineWidth=6;x.strokeRect(30,30,840,1240);x.lineWidth=2;x.strokeRect(46,46,808,1208);x.textAlign='center';x.direction='rtl';x.fillStyle='#3a2c1c';
    x.font='500 34px Tajawal,sans-serif';x.fillText('تذكرة دخول',450,130);x.font='700 60px "Aref Ruqaa",serif';x.fillText(who,450,220);
    const S=560,cell=S/(N+4),ox=170,oy=280;x.fillStyle='#fff';x.fillRect(ox,oy,S,S);x.fillStyle='#111';for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(q.isDark(r,c))x.fillRect(ox+(c+2)*cell,oy+(r+2)*cell,cell+.5,cell+.5);
    x.fillStyle='#3a2c1c';x.font='700 52px Tajawal,sans-serif';x.fillText(tk.n,450,940);x.font='400 34px Tajawal,sans-serif';x.fillText((tk.k==1?'شخص واحد':tk.k==2?'شخصين':tk.k+' أشخاص'),450,1000);
    x.fillText(fmt({weekday:'long'})+' '+DMY+' · '+time,450,1060);if(C.venue)x.fillText(C.venue,450,1115);x.fillStyle=ac;x.font='500 26px Tajawal,sans-serif';x.fillText('كرت · kart-zm.com',450,1215);
    cv.toBlob(async b=>{const f=new File([b],'kart-ticket.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(_){}}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kart-ticket.png';a.click()},'image/png')}};
  if(window.qrcode)draw();else{const sc=document.createElement('script');sc.src='../assets/qr.js?v=1';sc.onload=draw;document.head.append(sc)}}

 if(wish){const W=$('wsh'),L=$('wL'),S=$('wS'),F=$('wf');
  const card=r=>`<figure><blockquote>${esc(r.m)}</blockquote><figcaption>${esc(r.n)}</figcaption></figure>`;
  kartCall({a:'wishes',e:C.event}).then(r=>{W.hidden=false;L.innerHTML=(r.rows||[]).map(card).join('')}).catch(()=>{});
  F.onsubmit=async e=>{e.preventDefault();const n=$('wn').value.trim(),m=$('wm').value.trim();if(!n||!m)return;const b=F.querySelector('button');b.disabled=true;S.textContent='عم نبعث…';
   try{await kartCall({a:'wish',e:C.event,n,m});L.insertAdjacentHTML('afterbegin',card({n,m}));$('wm').value='';S.textContent='وصلت تهنئتك، شكراً ❤'}catch(err){S.textContent='صار خطأ، جرّب كمان مرة'}b.disabled=false}}

 if(VOICE){let rec,chunks=[],blob=null,t0=0,tick=0;const B=$('vB'),T=$('vT'),H=$('vH'),A=$('vA'),X=$('vX'),M=$('vM');
  const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg'].find(m=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
  const stop=()=>{if(rec&&rec.state==='recording')rec.stop()};
  const fmtT=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  B.onclick=async()=>{if(rec&&rec.state==='recording')return stop();
   try{const st=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];rec=new MediaRecorder(st,mime?{mimeType:mime}:{});
    rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
    rec.onstop=()=>{st.getTracks().forEach(t=>t.stop());clearInterval(tick);B.classList.remove('on');blob=new Blob(chunks,{type:rec.mimeType||mime||'audio/webm'});A.src=URL.createObjectURL(blob);A.hidden=false;X.hidden=false;H.textContent='اسمعها، وإذا عجبتك ابعتها'};
    rec.start();t0=Date.now();B.classList.add('on');H.textContent='عم نسجّل… اكبس لتوقّف';M.textContent='';A.hidden=true;X.hidden=true;
    tick=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);T.textContent=fmtT(s);if(s>=60)stop()},250)}
   catch(_){M.textContent='لازم تسمح للمتصفح يستعمل المايكروفون'}};
  $('vR').onclick=()=>{blob=null;A.hidden=true;X.hidden=true;T.textContent='0:00';H.textContent='اكبس وسجّل، واكبس كمان مرة لتوقّف'};
  $('vS').onclick=async()=>{const n=$('vn').value.trim();if(!n){M.textContent='اكتب اسمك أول';$('vn').focus();return}if(!blob)return;const b=$('vS');b.disabled=true;M.textContent='عم نبعث…';
   try{const d=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.readAsDataURL(blob)});await kartCall({a:'vwish',e:C.event,n,data:d,mime:blob.type});
    M.textContent='وصلت تهنئتك الصوتية، شكراً ❤';X.hidden=true;A.hidden=true;T.textContent='0:00';H.textContent='بدك تبعث كمان وحدة؟ اكبس وسجّل'}
   catch(err){M.textContent='صار خطأ، جرّب كمان مرة'}b.disabled=false}}

 if(album){
  const G=$('alG');
  const load=()=>kartCall({a:'album',e:C.event}).then(r=>{G.innerHTML=r.ids.map(id=>`<a href="${esc(kartImg(id,2000))}" target="_blank" rel="noopener"><img loading="lazy" referrerpolicy="no-referrer" src="${esc(kartImg(id,500))}" alt=""></a>`).join('');if(!r.ids.length&&party)G.innerHTML='<p class="a">لسا ما في صور. كونوا أول من يشارك!</p>'}).catch(()=>{});
  load();
  if($('alF'))$('alF').onchange=async e=>{const fs=[...e.target.files].slice(0,20),S=$('alS');let k=0;
   for(const f of fs){S.textContent=`عم نرفع ${++k} من ${fs.length}…`;try{await kartCall({a:'album_add',e:C.event,mime:'image/jpeg',name:'photo.jpg',data:await kartShrink(f,1800,.82)})}catch(err){S.textContent='صار خطأ: '+err.message;return}}
   S.textContent='وصلت صوركم، شكراً ❤';e.target.value='';load()};
 }
 };

 /* محرّك الصورة المتحركة: فريمات (GIF مقسوم) بتنمزج ببعض، عناصر معلّقة بتتمرجح، لمعات، شموع، وأشياء بتطير */
 function pfit(el){return el.clientWidth&&el.querySelectorAll('.pst-s').forEach(t=>{t.style.fontSize=t.dataset.s+'cqw';let k=0;
  if(t.classList.contains('pgd')){t.querySelectorAll('.pcp').forEach(p=>{p.style.fontSize='1.25em';let j=0;while((p.scrollHeight>p.clientHeight+1||p.scrollWidth>p.clientWidth+1)&&j++<40)p.style.fontSize=(parseFloat(getComputedStyle(p).fontSize)*.94)+'px'});return}while((t.scrollWidth>t.clientWidth+1||(t.style.height&&t.scrollHeight>t.clientHeight+1))&&k++<30)t.style.fontSize=(parseFloat(getComputedStyle(t).fontSize)*.94)+'px'})}
 /* تصميم فيديو: الفيديو بيشتغل وفوقه الكلام، وكل سطر بيمشي مع مكانه بالفيديو (kf: [فريم,x,y,سكيل x,سكيل y,شفافية,ضباب]) */
 function videoRun(el,P,loop){const v=el.querySelector('video'),fps=P.fps||24,W=P.w,H=P.h;
  const S=[...el.querySelectorAll('.pst-s.kf')].map(t=>{const o=P.slots[+t.dataset.i];return{t,k:o.kf,fl:o.fl||'',sq:t.dataset.n?[+t.dataset.q,+t.dataset.n,o.seq]:null}});
  const at=(k,f)=>{if(f<=k[0][0])return k[0];for(let i=1;i<k.length;i++)if(f<=k[i][0]){const a=k[i-1],b=k[i],u=(f-a[0])/(b[0]-a[0]);return a.map((x,j)=>x+(((b[j]??x)-x)*u))}return k[k.length-1]};
  const put=()=>{const f=v.currentTime*fps+1;for(const{t,k,fl,sq}of S){let[,x,y,sx=1,sy=1,o=1,b=0,r=0]=at(k,f);
    /* أكثر من سطر: كل سطر إله دور، بيطلع وبعدين بيختفي وبيجي اللي بعده، والأخير بيضل */
    if(sq){const[q,n,[f0,fd]]=sq,D=(v.duration||P.dur||10)*fps,sp=(D-f0)/n,a=f0+q*sp,e=a+sp,c=u=>Math.max(0,Math.min(1,u)),i1=c((f-a)/fd);o=i1*(q<n-1?c((e-f)/fd):1);y+=(1-i1)*10}
    t.style.left=x/W*100+'%';t.style.top=y/H*100+'%';t.style.transform=`translate(-50%,-50%)${r?` rotate(${r}deg)`:''} scale(${sx},${sy})`;t.style.opacity=o;t.style.filter=((b>.1?`blur(${b}px) `:'')+fl)||''}};
  const tick=()=>{put();if(!v.paused&&!v.ended)requestAnimationFrame(tick)};
  /* صفحات الكرت: بتبلّش لما يثبت الكرت وبتكمّل حتى بعد ما يخلص الفيديو، والأخيرة بتضل */
  const PG=[...el.querySelectorAll('.pgd')].map(t=>{const k=P.slots[+t.dataset.i].kf,f0=(k.find(r=>(r[5]??1)>=1)||k[0])[0],ps=[...t.querySelectorAll('.pcp')];
   return{f0,ps,du:ps.map(p=>Math.min(8,Math.max(3.2,1.6+p.textContent.length*.05))),t0:null,cur:0}});
  if(PG.length)setInterval(()=>{const f=v.currentTime*fps+1,now=performance.now();for(const g of PG){if(f<g.f0-2){g.t0=null}else if(g.t0==null)g.t0=now;
   let i=0;if(g.t0!=null){let e=(now-g.t0)/1000;while(i<g.ps.length-1&&e>=g.du[i]){e-=g.du[i];i++}}
   if(i!==g.cur){g.ps[g.cur].classList.remove('on');g.ps[i].classList.add('on');g.cur=i}}},120);
  v.addEventListener('play',()=>{el.classList.remove('pdone');requestAnimationFrame(tick)});v.addEventListener('seeked',put);v.addEventListener('loadeddata',put);
  v.addEventListener('ended',()=>{put();el.classList.add('pdone')});
  (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>pfit(el));addEventListener('resize',()=>pfit(el));put();
  const play=snd=>{if(window.__KMUS)snd=false;v.loop=false;v.currentTime=0;v.muted=!snd;el.classList.toggle('muted',!snd);const p=v.play();if(p&&p.catch)p.catch(()=>{if(snd){v.muted=true;el.classList.add('muted');v.play().catch(()=>{})}})};
  if(loop){play(false);v.loop=true;return}
  /* بالكبسة: بيعيد من الأول مع الصوت */
  let started=false;el.__vplay=()=>{started=true;play(true)};
  el.style.cursor='pointer';el.addEventListener('click',e=>{if(e.target.closest('.pbar'))return;started=true;play(true)});
  const auto=()=>{if(!started){started=true;play(false);if(window.top!==window)v.loop=true}};
  if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&document.body.classList.contains('shown')){io.disconnect();setTimeout(auto,350)}},{threshold:.3});io.observe(el);
   new MutationObserver((_,mo)=>{if(document.body.classList.contains('shown')){mo.disconnect();io.unobserve(el);io.observe(el)}}).observe(document.body,{attributes:true,attributeFilter:['class']})}else auto()}
  function posterRun(el,P,now){if(!el)return;if(P.video)return videoRun(el,P,now);const cv=el.querySelector('canvas'),x=cv.getContext('2d'),W=P.w,H=P.h,N=P.frames||1,im=new Image();
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit=()=>pfit(el);
  (document.fonts?document.fonts.ready:Promise.resolve()).then(fit);addEventListener('resize',fit);
  im.onload=()=>{
   const R=(P.bob||[]).map(([rx,ry,rw,rh,ax,ay,per=4,ph=0,rot=0])=>{const c=document.createElement('canvas');c.width=rw;c.height=rh;const g=c.getContext('2d');
    g.drawImage(im,rx,ry,rw,rh,0,0,rw,rh);g.globalCompositeOperation='destination-in';g.translate(rw/2,rh/2);g.scale(1,rh/rw);const gr=g.createRadialGradient(0,0,0,0,0,rw/2);gr.addColorStop(0,'#000');gr.addColorStop(.62,'#000');gr.addColorStop(1,'#0000');g.fillStyle=gr;g.fillRect(-rw/2,-rw/2,rw,rw);
    return{c,rx,ry,rw,rh,ax,ay,per,ph,rot}});
   const rnd=(a,b)=>a+Math.random()*(b-a),FX=[];const fc=P.fxc||['#fff'];
   for(let i=0;i<(P.fxn||(P.fx?16:0));i++)FX.push({x:rnd(0,W),y:rnd(-H,H),v:rnd(.04,.09)*H/10,s:rnd(.6,1.3),r:rnd(0,6),rv:rnd(-1,1),p:rnd(0,6),c:fc[i%fc.length]});
   let t0=null,doneF=false;const once=P.mode==='once',fps=P.fps||2.2;
   const draw=now=>{if(t0==null)t0=now;const t=(now-t0)/1000;
    if(N>1){let p;if(once){p=Math.min(N-1,t*fps);if(p>=N-1&&!doneF){doneF=true;el.classList.add('pdone')}}else{const L=(N-1)*2;let q=(t*fps)%L;p=q<N-1?q:L-q}
     const i=Math.floor(p),a=p-i;x.globalAlpha=1;x.drawImage(im,0,i*H,W,H,0,0,W,H);if(a>0&&i+1<N){x.globalAlpha=a;x.drawImage(im,0,(i+1)*H,W,H,0,0,W,H);x.globalAlpha=1}}
    else x.drawImage(im,0,0);
    for(const r of R){const k=Math.sin(t*2*Math.PI/r.per+r.ph);x.save();x.translate(r.rx+r.rw/2+r.ax*k,r.ry+r.rh/2+r.ay*Math.sin(t*2*Math.PI/r.per+r.ph+.8));if(r.rot)x.rotate(r.rot*k*Math.PI/180);x.drawImage(r.c,-r.rw/2,-r.rh/2);x.restore()}
    for(const[gx,gy,gr,gc='255,190,90']of P.glow||[]){const f=.55+.25*Math.sin(t*9+gx)+.15*Math.sin(t*23+gy);const g=x.createRadialGradient(gx,gy,0,gx,gy,gr);g.addColorStop(0,`rgba(${gc},${.5*f})`);g.addColorStop(1,`rgba(${gc},0)`);x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(gx-gr,gy-gr,gr*2,gr*2);x.globalCompositeOperation='source-over'}
    for(const[sx,sy,ss=14,sp=0]of P.tw||[]){const a=Math.max(0,Math.sin(t*2.2+sp*1.7+sx*.01));if(a<.05)continue;x.save();x.translate(sx,sy);x.rotate(t*.6+sp);x.globalAlpha=a;x.globalCompositeOperation='lighter';
     const g=x.createRadialGradient(0,0,0,0,0,ss);g.addColorStop(0,'rgba(255,250,225,.95)');g.addColorStop(.25,'rgba(255,230,160,.45)');g.addColorStop(1,'rgba(255,220,140,0)');x.fillStyle=g;
     x.beginPath();for(let j=0;j<8;j++){const rr=j%2?ss*.16:ss;x.lineTo(Math.cos(j*Math.PI/4)*rr,Math.sin(j*Math.PI/4)*rr)}x.fill();x.restore()}
    for(const o of FX){const y=((o.y+t*o.v*60)%(H+80))-40,xx=o.x+Math.sin(t*.9+o.p)*W*.03;x.save();x.translate(xx,y);x.rotate(o.r+t*o.rv);x.scale(o.s*W/800,o.s*W/800);x.globalAlpha=.85;x.fillStyle=o.c;
     if(P.fx==='petals'){x.beginPath();x.ellipse(0,0,14,7,0,0,7);x.fill()}
     else if(P.fx==='hearts'){x.beginPath();x.moveTo(0,4);x.bezierCurveTo(-14,-6,-6,-16,0,-8);x.bezierCurveTo(6,-16,14,-6,0,4);x.fill()}
     else if(P.fx==='confetti'){x.fillRect(-8,-4,16,8)}
     else{x.globalCompositeOperation='lighter';const g=x.createRadialGradient(0,0,0,0,0,10);g.addColorStop(0,o.c);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-10,-10,20,20)}
     x.restore()}
    if(!still)requestAnimationFrame(draw);else el.classList.add('pdone')};
   let go=false;const start=()=>{if(go)return;go=true;fit();requestAnimationFrame(draw)};
   x.drawImage(im,0,once?0:0,W,H,0,0,W,H);
   if(now)start();else if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&document.body.classList.contains('shown')){io.disconnect();setTimeout(start,350)}},{threshold:.3});io.observe(el);
    new MutationObserver((_,mo)=>{if(document.body.classList.contains('shown')){mo.disconnect();io.unobserve(el);io.observe(el)}}).observe(document.body,{attributes:true,attributeFilter:['class']})}else start()};
  im.src=P.src}

 /* شاشة البداية "اكشط الذهب\": طبقة ذهبية بتنكشط بالإصبع، ولما ينكشط نصها بتنفتح الدعوة */
 function scratch(cv,first,done){const P=cv.parentNode,dp=Math.min(2,devicePixelRatio||1);let x,W,H,started=false,fin=false,mv=0,last=null;
  const paint=()=>{W=P.clientWidth;H=P.clientHeight;cv.width=W*dp;cv.height=H*dp;x=cv.getContext('2d');x.scale(dp,dp);const g=x.createLinearGradient(0,0,W,H);['#8a6424','#d9b25f','#f7e3a3','#c89a45','#f2d78f','#9c7330'].forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.fillStyle=g;x.fillRect(0,0,W,H);
   for(let i=0;i<W*H/40;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.18)':'rgba(90,60,20,.14)';x.fillRect(Math.random()*W,Math.random()*H,1.4,1.4)}
   x.strokeStyle='rgba(255,246,220,.55)';x.lineWidth=1.5;x.strokeRect(10,10,W-20,H-20);x.fillStyle='rgba(80,52,16,.55)';x.textAlign='center';x.textBaseline='middle';x.font='600 18px Tajawal,sans-serif';x.fillText('✨ اكشط هون ✨',W/2,H/2);x.globalCompositeOperation='destination-out'};
  paint();
  const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  const rub=([a,b])=>{x.lineCap='round';x.lineWidth=46;x.beginPath();x.moveTo(...(last||[a,b]));x.lineTo(a,b);x.stroke();last=[a,b];if(++mv%8===0)check()};
  const check=()=>{const d=x.getImageData(0,0,cv.width,cv.height).data;let n=0,c=0;for(let i=3;i<d.length;i+=4*37){n++;if(d[i]<40)c++}if(c/n>.5&&!fin){fin=true;cv.style.transition='opacity .8s';cv.style.opacity=0;P.classList.add('won');done()}};
  cv.addEventListener('pointerdown',e=>{if(!started){started=true;first()}cv.setPointerCapture(e.pointerId);last=null;rub(pt(e))});
  cv.addEventListener('pointermove',e=>{if(e.buttons||e.pressure)rub(pt(e))});cv.addEventListener('pointerup',()=>{last=null;check()})}

 /* الموسيقى صارت بملف assets/music.js (مشترك مع التصاميم التفاعلية) */
 function MUSIC(m){return window.KART_MUSIC?KART_MUSIC(m):{start(){}}}

 (async()=>{
  const C=Object.assign({},window.INVITE||{});
  const i=new URLSearchParams(location.search).get('i');
  if(i){try{const o=await unpack(i);for(const[k,v]of Object.entries(KEYS))if(k in o)C[v]=o[k];C.demo=false;if(!('en'in o)&&!(C.poster&&C.poster.video))C.en='';if(!('ln'in o))C.lines='';if(!('hv'in o))C.hideVenue=false;if(!('md'in o))C.mode='';if(!('hr'in o))C.hideRsvp=false;if(!('nq'in o))C.noQr=false;if(o.md==='birth'&&!('v'in o)){C.venue='';C.address=''}if(!C.name)delete C.name;if(!C.map)C.mapQuery=[C.venue,C.address].filter(Boolean).join(' ')}catch(e){console.warn('رابط الدعوة غير صالح',e)}}
  if(typeof C.ornament==='function')C.ornament=C.ornament(C);
  run(C);
 })();
}
