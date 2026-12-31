/* كرت — موسيقى الدعوة (للدعوات العادية والتفاعلية)
 * KART_MUSIC(m): 'box' / 'bday' / 'hb' = لحن من كرت، غير هيك = رقم ملف أغنية على Drive.
 * بترجع {start, btn}: start لازم تنادى من ضغطة المستخدم (الجوالات ما بتشغّل صوت لحالها). */
{
 const st=document.createElement('style');
 st.textContent=":where(.mus){position:fixed;top:14px;left:14px;z-index:60;width:42px;height:42px;padding:0;border-radius:50%;border:1px solid #d8b56a;background:#000a;color:#d8b56a;display:grid;place-items:center;cursor:pointer}:where(.mus) svg{display:block}:where(.mus:not(.on)){opacity:.75}";
 document.head.append(st);
 /* أغنية من يوتيوب: مشغّل صغير عالزاوية. بيشتغل لحاله بعد ما الضيف يفتح الدعوة، وإذا الجوال منع، الضيف بيكبس ▶ عالمشغّل */
 /* كلمة صغيرة تحت زر 🎵: بتضل ظاهرة لحد ما تشتغل الأغنية (بعض الجوالات ما بتشغّل الصوت إلا بكبسة) */
 function musHint(btn,isOn){const st=document.createElement('style');st.textContent='.mush{position:fixed;z-index:61;pointer-events:none;font:700 11.5px/1.2 Tajawal,"Readex Pro",sans-serif;color:#fff;background:#000b;padding:4px 9px;border-radius:999px;white-space:nowrap;animation:mushp 1.6s ease-in-out infinite;transition:opacity .3s}.mush:before{content:"";position:absolute;top:-5px;left:14px;border:5px solid transparent;border-top:0;border-bottom-color:#000b}@keyframes mushp{50%{transform:translateY(2px)}}';document.head.append(st);
  const h=document.createElement('div');h.className='mush';h.textContent='اكبس 🎵 لتسمع الأغنية';document.body.append(h);
  const put=()=>{if(!btn.isConnected||btn.hidden||!btn.offsetWidth){h.style.opacity=0;return}const r=btn.getBoundingClientRect();h.style.top=(r.bottom+7)+'px';h.style.left=Math.max(6,r.left)+'px';h.style.opacity=isOn()?0:1};
  put();setInterval(put,700);addEventListener('resize',put);addEventListener('scroll',put,{passive:true})}
 function ytMusic(v){const [id,t]=v.split('@'),s=document.createElement('style');
  // المشغّل مخفي (بس الصوت). إذا الجوال منع التشغيل لحاله (الآيفون غالباً)، بيطلع المشغّل صغير عالزاوية والضيف بيكبس ▶ مرة وحدة
  s.textContent='.ytm{position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;overflow:hidden;z-index:61;transition:opacity .3s}.ytm iframe{width:200px;height:113px;border:0;display:block}'
   +'.ytm.ask{left:12px;bottom:max(12px,env(safe-area-inset-bottom));width:200px;height:auto;opacity:1;border-radius:14px;background:#000;box-shadow:0 10px 30px #0006;border:1px solid #d8b56a}'
   +'.ytm b{display:none;padding:5px 8px;font:700 12px Tajawal,sans-serif;color:#f3e2b8;background:#15110c;text-align:center}.ytm.ask b{display:block}';document.head.append(s);
  const btn=document.createElement('button');btn.className='mus';btn.type='button';btn.setAttribute('aria-label','الموسيقى');
  btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>';
  let box,fr,on=false,playing=false,chk;const cmd=f=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:[]}),'*')}catch(_){}};
  addEventListener('message',e=>{if(!/youtube/.test(e.origin))return;let d;try{d=JSON.parse(e.data)}catch(_){return}const st=d&&d.info&&d.info.playerState;
   if(st===1){playing=true;if(box)box.classList.remove('ask')}else if(st===2||st===0)playing=false});
  const go=()=>{if(!box){box=document.createElement('div');box.className='ytm';
    const q='autoplay=1&playsinline=1&loop=1&playlist='+encodeURIComponent(id)+'&enablejsapi=1&rel=0&origin='+encodeURIComponent(location.origin)+(t?'&start='+(+t||0):'');
    box.innerHTML='<b>🎵 اكبس ▶ لتشغيل أغنية الدعوة</b><iframe allow="autoplay; encrypted-media" title="أغنية الدعوة" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?'+q+'"></iframe>';
    document.body.append(box);fr=box.querySelector('iframe');
    fr.onload=()=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:1}),'*')}catch(_){}[300,1200].forEach(d=>setTimeout(()=>cmd('playVideo'),d))};
    if(!btn.isConnected){document.body.append(btn);musHint(btn,()=>playing)}}else cmd('playVideo');
   on=true;btn.classList.add('on');};
  btn.onclick=()=>{if(on&&playing){cmd('pauseVideo');on=false;btn.classList.remove('on')}else go()};
  return{start:go,btn:null}}
 /* الموسيقى: 'box' = لحن علبة موسيقى من كرت، غير هيك = ملف من Drive */
 window.KART_MUSIC=function(m){
  if(!m||m==='0')return{start(){}};
  if(/^yt:/.test(m))return ytMusic(m.slice(3));
  let on=false,audio;
  const btn=document.createElement('button');btn.className='mus';btn.type='button';btn.setAttribute('aria-label','الموسيقى');btn.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>';document.body.append(btn);musHint(btn,()=>!!(audio&&!audio.paused));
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
  return{start:go,btn};
 };
}
