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
   <div class="cd"><div><b id="dd">0</b><small>يوم</small></div><div><b id="hh">0</b><small>ساعة</small></div><div><b id="mm">0</b><small>دقيقة</small></div><div><b id="ss">0</b><small>ثانية</small></div></div>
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
 $('minus').onclick=()=>{if(n>1)$('n').textContent=--n};
 $('f').addEventListener('submit',e=>{e.preventDefault();
  const name=$('nm').value.trim(),yes=$('yes').checked,ok=$('ok');ok.textContent='';
  const t=document.createElement('strong');t.className='foil';t.textContent=yes?`شكراً ${name}، بانتظاركم`:`شكراً ${name}، نتمنى نشوفكم قريباً`;
  const p=document.createElement('div');p.style.fontSize='14px';
  p.textContent=yes?(n==1?'تم تسجيل حضور شخص واحد.':n==2?'تم تسجيل حضور شخصين.':`تم تسجيل حضور ${n} أشخاص.`):'تم تسجيل اعتذارك.';
  ok.append(t,p);
  if(C.event&&window.kartCall&&KART_API)kartCall({a:'rsvp',e:C.event,n:name,s:yes?'yes':'no',c:yes?n:0}).catch(()=>{});
  if(C.wa){const a=document.createElement('a');a.className='btn';a.target='_blank';a.rel='noopener';
   a.href='https://wa.me/'+C.wa+'?text='+encodeURIComponent((yes?'تأكيد حضور: ':'اعتذار: ')+name+(yes?' — عدد الأشخاص: '+n:''));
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

 /* الموسيقى: 'box' = لحن علبة موسيقى من كرت، غير هيك = ملف من Drive */
 function MUSIC(m){
  if(!m||m==='0')return{start(){}};
  let on=false,audio,ctx,timer;
  const btn=document.createElement('button');btn.className='mus';btn.type='button';btn.setAttribute('aria-label','الموسيقى');btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>';document.body.append(btn);
  const box=()=>{ctx=new (window.AudioContext||window.webkitAudioContext)();const out=ctx.createGain();out.gain.value=.16;out.connect(ctx.destination);
   const hz=n=>440*Math.pow(2,(n-69)/12);
   const ch=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],mel=[76,74,72,74,72,71,69,71,69,67,65,67,71,72,74,79];
   const note=(n,t,d,v)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=hz(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05);
    const o2=ctx.createOscillator(),g2=ctx.createGain();o2.frequency.value=hz(n)*4;g2.gain.setValueAtTime(v*.08,t);g2.gain.exponentialRampToValueAtTime(.0001,t+d*.4);o2.connect(g2).connect(out);o2.start(t);o2.stop(t+d)};
   const B=.36;let next=ctx.currentTime+.1,step=0;
   timer=setInterval(()=>{while(next<ctx.currentTime+.6){const bar=Math.floor(step/8)%4,c=ch[bar],i=step%8;
     note(c[[0,1,2,1,0,1,2,1][i]]-12,next,1.6,.5);
     if(i%2===0)note(mel[(Math.floor(step/2))%16],next,2.2,.42);
     next+=B;step++}},100)};
  /* أغنية عيد ميلاد سعيد (لحن ملكية عامة) بصوت علبة موسيقى */
  const bday=()=>{ctx=new (window.AudioContext||window.webkitAudioContext)();const out=ctx.createGain();out.gain.value=.18;out.connect(ctx.destination);
   const hz=n=>440*Math.pow(2,(n-69)/12);
   const note=(n,t,d,v)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=hz(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05);
    const o2=ctx.createOscillator(),g2=ctx.createGain();o2.frequency.value=hz(n)*4;g2.gain.setValueAtTime(v*.08,t);g2.gain.exponentialRampToValueAtTime(.0001,t+d*.4);o2.connect(g2).connect(out);o2.start(t);o2.stop(t+d)};
   const M=[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],[67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]];
   const CH=[[48,52,55],[43,47,50],[43,47,50],[48,52,55],[48,52,55],[41,45,48],[43,47,50],[48,52,55]];
   const B=.42,LEN=27;let ev=[],bt=0;for(const[n,d]of M){ev.push([bt,n,d]);bt+=d}
   CH.forEach((c,i)=>{const at=1+i*3;c.forEach((n,j)=>ev.push([at+j*.5,n+12,2.2,1]))});ev.sort((a,b)=>a[0]-b[0]);
   let start=ctx.currentTime+.15,idx=0;
   timer=setInterval(()=>{while(true){const e=ev[idx];const t=start+e[0]*B;if(t>ctx.currentTime+.6)break;
     if(e[3])note(e[1],t,e[2]*B,.22);else note(e[1],t,Math.max(e[2]*B*1.6,.5),.5);
     idx++;if(idx>=ev.length){idx=0;start+=LEN*B}}},100)};
  const go=()=>{if(m==='box'||m==='bday'){if(!ctx)(m==='bday'?bday:box)();else ctx.resume()}else{if(!audio){audio=new Audio(window.kartFile?kartFile(m):m);audio.loop=true}audio.play().catch(()=>{})}on=true;btn.classList.add('on')};
  const stop=()=>{if(ctx)ctx.suspend();if(audio)audio.pause();on=false;btn.classList.remove('on')};
  btn.onclick=()=>on?stop():go();
  return{start:go};
 }

 (async()=>{
  const C=Object.assign({},window.INVITE||{});
  const i=new URLSearchParams(location.search).get('i');
  if(i){try{const o=await unpack(i);for(const[k,v]of Object.entries(KEYS))if(k in o)C[v]=o[k];C.demo=false;if(!C.name)delete C.name;if(!C.map)C.mapQuery=[C.venue,C.address].filter(Boolean).join(' ')}catch(e){console.warn('رابط الدعوة غير صالح',e)}}
  if(typeof C.ornament==='function')C.ornament=C.ornament(C);
  run(C);
 })();
}
