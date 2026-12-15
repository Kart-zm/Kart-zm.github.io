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
  let on=false,audio;
  const btn=document.createElement('button');btn.className='mus';btn.type='button';btn.setAttribute('aria-label','الموسيقى');btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>';document.body.append(btn);
  /* اللحن بيتحوّل لملف صوت (WAV) ويشتغل كملف: الآيفون بيسكّت Web Audio على الصامت، بس الملف بيشتغل */
  const bday2=()=>{const SR=22050,B=.32,hz=n=>440*Math.pow(2,(n-69)/12);
 const M=[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],[67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]];
 const CH=[[48,[60,64,67]],[43,[59,62,65]],[43,[59,62,65]],[48,[60,64,67]],[48,[60,64,67]],[41,[60,65,69]],[43,[59,62,67]],[48,[60,64,67]]];
 const PASS=27,L=PASS*2,N=Math.round(L*B*SR),buf=new Float32Array(N);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647*2-1;
 const add=(t,len,fn)=>{const s0=Math.round(t*SR),n=Math.round(len*SR);for(let k=0;k<n;k++)buf[(s0+k)%N]+=fn(k/SR,k)};
 const piano=(t,n,d,v)=>{const f=hz(n),w=2*Math.PI*f;add(t,d+.6,(tt)=>{const a=(tt<.005?tt/.005:1)*Math.exp(-tt*(2.2+f/900))*(tt>d?Math.exp(-(tt-d)*9):1);return v*a*(Math.sin(w*tt)+.45*Math.sin(2*w*tt+.3)*Math.exp(-tt*3)+.2*Math.sin(3*w*tt)*Math.exp(-tt*5)+.08*Math.sin(5.02*w*tt)*Math.exp(-tt*8))})};
 const bell=(t,n,v)=>{const f=hz(n),w=2*Math.PI*f;add(t,1.4,tt=>v*Math.exp(-tt*3.2)*(Math.sin(w*tt)+.5*Math.sin(2.76*w*tt)*Math.exp(-tt*4)+.25*Math.sin(5.4*w*tt)*Math.exp(-tt*7)))};
 const bass=(t,n,d,v)=>{const w=2*Math.PI*hz(n);add(t,d+.1,tt=>v*(tt<.01?tt/.01:1)*Math.exp(-tt*2.5)*(tt>d?Math.exp(-(tt-d)*30):1)*(Math.sin(w*tt)+.3*Math.sin(2*w*tt)))};
 const kick=(t,v)=>{let ph=0;add(t,.22,tt=>{ph+=2*Math.PI*(45+90*Math.exp(-tt*28))/SR;return v*Math.exp(-tt*14)*Math.sin(ph)})};
 const hat=(t,v)=>{let p=0;add(t,.06,tt=>{const r=rnd(),y=r-p;p=r;return v*Math.exp(-tt*70)*y})};
 const clap=(t,v)=>{let p=0;add(t,.16,tt=>{const r=rnd(),y=r-.6*p;p=r;const e=Math.exp(-((tt%.012)<.006&&tt<.03?0:1)*tt*28);return v*e*y*.8})};
 for(let pass=0;pass<2;pass++){const o=pass*PASS*B;let bt=0;
  for(const[n,d]of M){piano(o+bt*B,n,d*B*.95,.34);if(pass)bell(o+bt*B,n+12,.13);bt+=d}
  CH.forEach(([r,c],i)=>{const m=o+(1+i*3)*B;kick(m,.5);bass(m,r,B*.9,.36);for(const bb of[1,2]){c.forEach(n=>piano(m+bb*B,n,B*.35,.075));clap(m+bb*B,pass?.13:.08)}for(let h=0;h<6;h++)hat(m+h*B/2,h%2?.07:.035)});
  kick(o,.35);hat(o+B*.5,.05);bass(o+24*B,36,B*2.5,.3);}
 let pk=0;for(let i=0;i<N;i++)pk=Math.max(pk,Math.abs(buf[i]));const g=.85/pk;for(let i=0;i<N;i++)buf[i]*=g;
 return {buf,SR}};
  const sharqi=()=>{const SR=22050,E=.25,BAR=8*E,hz=n=>440*Math.pow(2,(n-69)/12);
 const MEL=[[[69,1],[69,1],[70,1],[69,1],[67,1],[66,1],[67,2]],[[69,2],[66,1],[67,1],[63,2],[62,2]],
  [[69,1],[69,1],[70,1],[72,1],[70,1],[69,1],[67,2]],[[69,1],[70,1],[69,1],[67,1],[66,4]],
  [[74,2],[72,1],[70,1],[72,2],[70,1],[69,1]],[[70,2],[69,1],[67,1],[69,4]],
  [[67,1],[69,1],[70,1],[72,1],[70,1],[69,1],[67,1],[66,1]],[[67,1],[66,1],[63,1],[66,1],[62,4]]];
 const BASS=[38,38,38,36,43,38,36,38],NB=1+8*2,N=Math.round(NB*BAR*SR),buf=new Float32Array(N);
 let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647*2-1;
 const add=(t,len,fn)=>{const s0=Math.round(t*SR),n=Math.round(len*SR);for(let k=0;k<n;k++)buf[(s0+k)%N]+=fn(k/SR)};
 const pluck=(t,n,len,v,bright)=>{const p=Math.max(2,Math.round(SR/hz(n))),d=new Float32Array(p);for(let i=0;i<p;i++)d[i]=rnd()*(bright?1:.7);let i=0,last=0;const s0=Math.round(t*SR),L=Math.round(len*SR),damp=bright?.4985:.497;
  for(let k=0;k<L;k++){const j=(i+1)%p,y=damp*(d[i]+d[j]);const o=d[i];d[i]=y;i=j;const env=k<L-400?1:(L-k)/400;buf[(s0+k)%N]+=v*o*env;last=o}};
 const dum=(t,v)=>{let ph=0;add(t,.34,tt=>{ph+=2*Math.PI*(68+70*Math.exp(-tt*30))/SR;return v*(Math.exp(-tt*9)*Math.sin(ph)+.15*Math.exp(-tt*60)*rnd())})};
 const tek=(t,v)=>{let p=0;add(t,.07,tt=>{const r=rnd(),y=r-p;p=r;return v*(Math.exp(-tt*80)*y*.45+Math.exp(-tt*55)*Math.sin(2*Math.PI*640*tt)*.6)})};
 const riq=(t,v)=>{let p=0,q=0;add(t,.14,tt=>{const r=rnd(),y=r-p;p=r;const z=y-q;q=y;return v*Math.exp(-tt*30)*z*.5})};
 const clap=(t,v)=>{let p=0;add(t,.15,tt=>{const r=rnd(),y=r-.5*p;p=r;const burst=tt<.03?(Math.floor(tt/.009)%2?.4:1):1;return v*burst*Math.exp(-tt*24)*y})};
 const bass=(t,n,d,v)=>{const w=2*Math.PI*hz(n);add(t,d+.08,tt=>v*(tt<.008?tt/.008:1)*Math.exp(-tt*3)*(tt>d?Math.exp(-(tt-d)*35):1)*(Math.sin(w*tt)+.35*Math.sin(2*w*tt)+.1*Math.sin(3*w*tt)))};
 const drums=(b0,full)=>{const t0=b0*BAR;
  dum(t0,.55);tek(t0+E,.32);tek(t0+3*E,.36);dum(t0+4*E,.5);tek(t0+6*E,.36);
  if(full){tek(t0+2*E,.14);tek(t0+5*E,.14);tek(t0+7*E,.2);clap(t0+2*E,.2);clap(t0+6*E,.2)}
  for(let e=0;e<8;e++)riq(t0+e*E,e%2?.06:.1)};
 drums(0,0);riq(BAR-E*.5,.2);tek(BAR-E*.5,.2);
 for(let pass=0;pass<2;pass++)for(let b=0;b<8;b++){const bi=1+pass*8+b,t0=bi*BAR;drums(bi,pass===1||b>=4);
  bass(t0,BASS[b],E*1.5,.42);bass(t0+3*E,BASS[b],E*.8,.25);bass(t0+4*E,BASS[b],E*1.5,.38);bass(t0+6*E,BASS[b]+7,E*.9,.25);
  let e=0;for(const[n,d]of MEL[b]){const t=t0+e*E;
   if(d>=4){for(let r=0;r<d*2;r++)pluck(t+r*E/2,n,E*.9,r?.17:.3,1)}else pluck(t,n,d*E+.25,.3,1);
   if(pass===1)pluck(t,n+12,d*E+.15,.13,1);else pluck(t,n-12,d*E+.2,.1,0);e+=d}}
 let pk=0;for(let i=0;i<N;i++)pk=Math.max(pk,Math.abs(buf[i]));const g=.88/pk;for(let i=0;i<N;i++)buf[i]*=g;
 return {buf,SR}};
  const wavURL=(buf,SR,G)=>{const N=buf.length;
   const wav=new DataView(new ArrayBuffer(44+N*2)),str=(o,x)=>{for(let i=0;i<x.length;i++)wav.setUint8(o+i,x.charCodeAt(i))};
   str(0,'RIFF');wav.setUint32(4,36+N*2,true);str(8,'WAVEfmt ');wav.setUint32(16,16,true);wav.setUint16(20,1,true);wav.setUint16(22,1,true);wav.setUint32(24,SR,true);wav.setUint32(28,SR*2,true);wav.setUint16(32,2,true);wav.setUint16(34,16,true);str(36,'data');wav.setUint32(40,N*2,true);
   for(let i=0;i<N;i++)wav.setInt16(44+i*2,Math.max(-1,Math.min(1,buf[i]*G))*32767,true);
   return URL.createObjectURL(new Blob([wav],{type:'audio/wav'}))};
  const synth=kind=>{const SR=22050,hz=n=>440*Math.pow(2,(n-69)/12),ev=[];let L,G;
   if(kind==='bday'){const r=sharqi();return wavURL(r.buf,r.SR,1)}
   if(kind==='hb'){const r=bday2();return wavURL(r.buf,r.SR,1)}
   {const B=.36,ch=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],mel=[76,74,72,74,72,71,69,71,69,67,65,67,71,72,74,79];
    for(let st=0;st<32;st++){const c=ch[Math.floor(st/8)%4],i=st%8;ev.push([st*B,c[[0,1,2,1,0,1,2,1][i]]-12,1.6,.5]);if(i%2===0)ev.push([st*B,mel[Math.floor(st/2)%16],2.2,.42])}L=32*B;G=.16}
   const N=Math.round(L*SR),buf=new Float32Array(N);
   for(const[t,n,d,v]of ev){const f=hz(n),s0=Math.round(t*SR),len=Math.round((d+.05)*SR),k1=Math.log(.0005/v)/d,k2=Math.log(.0001/(v*.08))/(d*.4),w=2*Math.PI*f/SR;
    for(let k=0;k<len;k++){const tt=k/SR,a=tt<.01?v*tt/.01:v*Math.exp(k1*(tt-.01));let y=a*Math.sin(w*k);if(tt<d*.4)y+=v*.08*Math.exp(k2*tt)*Math.sin(4*w*k);buf[(s0+k)%N]+=y*G}}
   return wavURL(buf,SR,1.6)};
  let url;const built=m==='box'||m==='bday'||m==='hb';if(built)setTimeout(()=>{if(!url)url=synth(m)},700);
  const go=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(_){}
   if(!audio){audio=new Audio(built?(url||(url=synth(m))):(window.kartFile?kartFile(m):m));audio.loop=true;audio.setAttribute('playsinline','')}
   audio.play().catch(()=>{});on=true;btn.classList.add('on')};
  const stop=()=>{if(audio)audio.pause();on=false;btn.classList.remove('on')};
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
