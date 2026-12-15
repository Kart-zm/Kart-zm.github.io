/* كرت — محرّك الدعوة. كل صفحة دعوة بتعرّف window.INVITE وبعدين بتحمّل هاد الملف */
{
 /* معلومات الزبون بتيجي من الرابط (?i=...) وبتغطي على المعلومات التجريبية */
 const KEYS={k:'type',p:'pre',g:'groom',b:'bride',n:'name',f:'families',d:'date',v:'venue',a:'address',m:'map',q:'quote',r:'quoteBy',w:'wa',c:'cdLabel',y:'age',l:'plan',e:'event',ph:'photo',mu:'music',md:'mode'};
 const fromB64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const unpack=async s=>{let u=fromB64(s.slice(1));if(s[0]==='z')u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());return JSON.parse(new TextDecoder().decode(u))};
 const run=C=>{
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const [dPart,tPart='19:00']=(C.date||'2027-06-25T19:30').split('T');
 const [Y,M,D]=dPart.split('-').map(Number),[h,mi]=tPart.split(':').map(Number);
 const when=new Date(Y,M-1,D,h,mi);
 const fmt=o=>new Intl.DateTimeFormat('ar-JO-u-nu-latn',o).format(when);
 const hr=h%12||12,ampm=h<12?'صباحاً':'مساءً';
 const time=`${hr}:${String(mi).padStart(2,'0')} ${ampm}`;
 const to=new URLSearchParams(location.search).get('to');
 const single=!!C.name;
 const who=single?C.name:`${C.groom} و ${C.bride}`;
 const initials=C.initials||(single?C.name[0]:((C.groom||' ')[0]+'·'+(C.bride||' ')[0]));
 const album=!!(C.event&&C.plan>=3&&window.kartCall&&KART_API),party=new Date()>=new Date(when-12*3600e3);
 const B=C.mode==='birth';
 const map=C.map||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(C.mapQuery||C.address||''));

 if(!C.demo)document.title=`${C.type||'دعوة'} · ${who}`;
 const app=document.getElementById('app');
 app.innerHTML=`
 <div class="stage" id="stage">
  ${to?`<p class="to">إلى<b>${esc(to)}</b></p>`:`<p class="to">${esc(C.type||'دعوة')}<b>${esc(who)}</b></p>`}
  <button class="env" id="env" aria-label="افتح الدعوة">
   <span class="e-back"></span>
   <span class="e-letter"><span class="foil">${esc(who)}</span></span>
   <span class="e-front"></span>
   <span class="e-lines"><svg viewBox="0 0 142 100" preserveAspectRatio="none"><path d="M0 0 L71 54 L142 0" fill="none" stroke="var(--env-line,var(--accent))" stroke-width="1" vector-effect="non-scaling-stroke"/><rect x=".5" y=".5" width="141" height="99" fill="none" stroke="var(--env-line,var(--accent))" stroke-opacity=".5" vector-effect="non-scaling-stroke"/></svg></span>
   <span class="e-flap"></span>
   <span class="e-seal"><span>${esc(C.seal||initials)}</span></span>
  </button>
  <p class="hint"><i></i>${esc(C.hint||'اضغط لفتح الدعوة')}</p>
 </div>
 <main id="inv">
  <header>
   ${C.photo&&window.kartImg?`<div class="photo rv"><img src="${esc(kartImg(C.photo))}" alt="" referrerpolicy="no-referrer"></div>`:C.ornament?`<div class="rv">${C.ornament}</div>`:''}
   <p class="pre rv">${esc(C.pre||'يتشرّفون بدعوتكم لحضور حفل الزفاف')}</p>
   <h1 class="rv">${single?`<span class="foil">${esc(C.name)}</span>`:`<span class="foil">${esc(C.groom)}</span><span class="and">و</span><span class="foil">${esc(C.bride)}</span>`}</h1>
   ${C.families?`<p class="fam rv">${esc(C.families)}</p>`:''}
  </header>
  ${B?`<p class="cd-t rv born">${esc(C.bornLabel||'تاريخ الولادة')}</p>`:''}
  <div class="date rv">
   <p><b>${fmt({weekday:'long'})}</b>${fmt({month:'long'})}</p>
   <div class="day foil">${D}</div>
   <p><b>${Y}</b>${time}</p>
  </div>
  <section class="rv">
   <p class="cd-t">${B?esc(C.cdLabel||'عمره هلّق'):when>new Date()?esc(C.cdLabel||'باقي على الفرح'):'اليوم الموعود'}</p>
   <div class="cd" dir="ltr"><div><b id="dd">0</b><small>Days</small></div><div><b id="hh">0</b><small>Hours</small></div><div><b id="mm">0</b><small>Minutes</small></div><div><b id="ss">0</b><small>Seconds</small></div></div>
  </section>
  ${C.quote?`<section class="rv"><blockquote>${esc(C.quote)}${C.quoteBy?`<small>${esc(C.quoteBy)}</small>`:''}</blockquote></section>`:''}
  ${B&&!C.venue?'':`<section class="venue rv">
   <h2 class="foil">المكان</h2>
   <p class="v">${esc(C.venue)}</p>
   <p class="a">${esc(C.address)}</p>
   <a class="btn" href="${esc(map)}" target="_blank" rel="noopener">افتح الموقع على الخريطة</a>
  </section>`}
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
  </section>`:`<section class="rv">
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
  ${album?`<section class="album rv"><h2 class="foil">ألبوم الحفلة</h2>
   <p class="a" id="alT">${party?'شاركونا صوركم من الحفلة، وشوفوا صور الكل هون':'بعد الحفلة بتقدروا تشاركونا صوركم هون'}</p>
   ${party?'<label class="btn up">📷 أضف صورك<input type="file" id="alF" accept="image/*" multiple hidden></label><p class="a" id="alS"></p>':''}
   <div class="grid" id="alG"></div></section>`:''}
  <footer class="rv">صُمّمت بحب من <b class="foil">كرت</b>${C.demo?'<div class="demo">نموذج تجريبي: الأسماء والمكان والتاريخ وهمية.</div>':''}</footer>
 </main>`;

 /* برواز مزخرف حوالين الدعوة: بينرسم لما تنفتح، بلون التصميم (--accent). تصميم ما بده اياه: frame:false */
 if(C.frame!==false){const fr=document.createElement('div');fr.className='frm';fr.setAttribute('aria-hidden','true');
  fr.innerHTML=`<i class="c c1"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="c c2"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="c c3"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="c c4"><svg viewBox='0 0 100 100' fill='none' stroke='currentColor' stroke-linecap='round'><path pathLength='1' d='M4 96V30C4 15 15 4 30 4h66' stroke-width='1.6'/><path pathLength='1' d='M11 96V34c0-13 10-23 23-23h62' stroke-width='.8'/><path pathLength='1' d='M30 30c0-10 13-12 15-3s-8 11-10 5' stroke-width='1.3'/><path pathLength='1' d='M30 30c-10 0-12 13-3 15s11-8 5-10' stroke-width='1.3'/><path pathLength='1' d='M45 27c8-6 18-4 24 2M27 45c-6 8-4 18 2 24' stroke-width='1'/><path pathLength='1' d='M60 11c3 4 8 4 11 0M11 60c4 3 4 8 0 11' stroke-width='1'/><circle cx='30' cy='30' r='2.6' fill='currentColor' stroke='none'/><circle cx='80' cy='11' r='1.4' fill='currentColor' stroke='none'/><circle cx='11' cy='80' r='1.4' fill='currentColor' stroke='none'/></svg></i><i class="m m1"><svg viewBox='0 0 60 24' fill='none' stroke='currentColor'><path pathLength='1' d='M2 12h16M42 12h16' stroke-width='.9'/><path pathLength='1' d='M30 3l9 9-9 9-9-9z' stroke-width='1.2'/><circle cx='30' cy='12' r='2.2' fill='currentColor' stroke='none'/><path pathLength='1' d='M18 12c3-4 6-4 6 0s-3 4-6 0M42 12c-3-4-6-4-6 0s3 4 6 0' stroke-width='.9'/></svg></i><i class="m m2"><svg viewBox='0 0 60 24' fill='none' stroke='currentColor'><path pathLength='1' d='M2 12h16M42 12h16' stroke-width='.9'/><path pathLength='1' d='M30 3l9 9-9 9-9-9z' stroke-width='1.2'/><circle cx='30' cy='12' r='2.2' fill='currentColor' stroke='none'/><path pathLength='1' d='M18 12c3-4 6-4 6 0s-3 4-6 0M42 12c-3-4-6-4-6 0s3 4 6 0' stroke-width='.9'/></svg></i>`;document.body.append(fr)}
 const $=id=>document.getElementById(id);
 const music=MUSIC(C.music);
 document.querySelectorAll('.rv').forEach((e,i)=>e.style.transitionDelay=Math.min(i,6)*0.12+'s');
 const reveal=()=>requestAnimationFrame(()=>document.body.classList.add('shown'));
 const stage=$('stage'),env=$('env');
 if(location.hash==='#open'){stage.remove();reveal()}
 else{
  document.body.classList.add('locked');
  env.addEventListener('click',()=>{
   if(env.classList.contains('open'))return;
   env.classList.add('open');
   const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
   music.start();
   setTimeout(()=>{stage.classList.add('gone');document.body.classList.remove('locked');scrollTo(0,0);reveal()},still?100:1900);
   setTimeout(()=>stage.remove(),still?1000:2900);
  });
 }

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
 }else{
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
  if(C.event&&window.kartCall&&KART_API)kartCall({a:'rsvp',e:C.event,n:name,s:yes?'yes':'no',c:yes?n:0,m:song?'🎵 '+song:''}).catch(()=>{});
  // الرد بينحفظ بصفحة الردود؛ زر الواتساب بس للدعوات اللي ما إلها صفحة ردود
  if(C.wa&&!C.event){const a=document.createElement('a');a.className='btn';a.target='_blank';a.rel='noopener';
   a.href='https://wa.me/'+C.wa+'?text='+encodeURIComponent((yes?'تأكيد حضور: ':'اعتذار: ')+name+(yes?' — عدد الأشخاص: '+n:'')+(song?'\n🎵 بدي أسمع: '+song:''));
   a.textContent='أرسل الرد على واتساب';ok.append(a)}
  ok.classList.add('on');$('f').style.display='none'});
 }

 if(album){
  const G=$('alG');
  const load=()=>kartCall({a:'album',e:C.event}).then(r=>{G.innerHTML=r.ids.map(id=>`<a href="${esc(kartImg(id,2000))}" target="_blank" rel="noopener"><img loading="lazy" referrerpolicy="no-referrer" src="${esc(kartImg(id,500))}" alt=""></a>`).join('');if(!r.ids.length&&party)G.innerHTML='<p class="a">لسا ما في صور. كونوا أول من يشارك!</p>'}).catch(()=>{});
  load();
  if($('alF'))$('alF').onchange=async e=>{const fs=[...e.target.files].slice(0,20),S=$('alS');let k=0;
   for(const f of fs){S.textContent=`عم نرفع ${++k} من ${fs.length}…`;try{await kartCall({a:'album_add',e:C.event,mime:'image/jpeg',name:'photo.jpg',data:await kartShrink(f,1800,.82)})}catch(err){S.textContent='صار خطأ: '+err.message;return}}
   S.textContent='وصلت صوركم، شكراً ❤';e.target.value='';load()};
 }
 };

 /* الموسيقى صارت بملف assets/music.js (مشترك مع التصاميم التفاعلية) */
 function MUSIC(m){return window.KART_MUSIC?KART_MUSIC(m):{start(){}}}

 (async()=>{
  const C=Object.assign({},window.INVITE||{});
  const i=new URLSearchParams(location.search).get('i');
  if(i){try{const o=await unpack(i);for(const[k,v]of Object.entries(KEYS))if(k in o)C[v]=o[k];C.demo=false;if(!C.name)delete C.name;if(!C.map)C.mapQuery=[C.venue,C.address].filter(Boolean).join(' ')}catch(e){console.warn('رابط الدعوة غير صالح',e)}}
  if(typeof C.ornament==='function')C.ornament=C.ornament(C);
  run(C);
 })();
}
