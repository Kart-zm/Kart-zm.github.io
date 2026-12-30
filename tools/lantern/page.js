// ليلة الفوانيس (lab/lantern): كل اللي بيشتغل بدون 3D: الرسومات، التطريز، القمر والعدّاد، الصوت، تأكيد الحضور.
// معلومات الزبون بتيجي من assets/lab.js (data-f و LAB_WHEN و LAB_HOOK). بعد أي تعديل: bash tools/lantern/build.sh
import {L,W,H,CELL,COLS,ROWS,initPage,stitches,stitch,jasmine} from './art.js';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=77;const rnd=()=>{seed=Math.imul(seed^seed>>>15,2246822519)+0x9e3779b9|0;return((seed^seed>>>13)>>>0)/4294967296};
initPage(rnd);
for(const [id,k] of [['c0','s0'],['c1','s1'],['c2','s2']])$(id).getContext('2d').drawImage(L[k],0,0);
const seen={};new IntersectionObserver(es=>es.forEach(e=>seen[e.target.id]=e.isIntersecting),{threshold:.01}).observe($('home'));
const io=new IntersectionObserver(es=>es.forEach(e=>seen[e.target.id]=e.isIntersecting),{threshold:.55});for(const i of['thread','moonS','lamp'])io.observe($(i));
const state={opened:false,seen,needle:null,name:''};window.invite=state;

// embroidery: the needle works along a spiral; a touch stitches wherever the finger is
const sc=$('sew'),sg=sc.getContext('2d');sg.translate(8,8);
const path=u=>{const a=u*Math.PI*2*3.6-1.5,r=Math.pow(u,.62);return[COLS*CELL/2+Math.cos(a)*r*330,ROWS*CELL/2+Math.sin(a)*r*410]};
for(const s of stitches)s.t=2;
for(let i=0;i<=700;i++){const[a,b]=path(i/700);for(const s of stitches)if(s.t>1&&Math.hypot(s.x-a,s.y-b)<78+40*i/700)s.t=i/700}
for(const s of stitches){if(s.t>1)s.t=.93+s.j*.06;s.at=0}
let prog=0,left=stitches.length,finger=null;
const base=document.createElement('canvas');base.width=sc.width;base.height=sc.height;const bg=base.getContext('2d');bg.translate(8,8);
const ghost=document.createElement('canvas');ghost.width=sc.width;ghost.height=sc.height;{const g=ghost.getContext('2d');g.translate(8,8);g.fillStyle='rgba(120,80,50,.22)';for(const s of stitches){g.beginPath();g.arc(s.x+8,s.y+8,2,0,7);g.fill()}}
bg.drawImage(ghost,-8,-8);const show=()=>{sg.clearRect(-8,-8,sc.width,sc.height);sg.drawImage(base,-8,-8)};show();
function sew(now,dt){if(!left){state.needle=null;return}
 prog=Math.min(1,prog+dt/11);const live=[];
 for(const s of stitches){if(s.done)continue;if(!s.at&&(prog>=s.t||finger&&Math.hypot(s.x-finger[0],s.y-finger[1])<70))s.at=now+(finger?s.j*160:0);
  if(s.at&&now>s.at){const k=(now-s.at)/220;if(k>=1){stitch(bg,s,1);s.done=true;left--}else live.push([s,k])}}
 show();for(const[s,k]of live)stitch(sg,s,k);
 const r=sc.getBoundingClientRect(),q=r.width/sc.width,p=finger||path(prog),b=path(Math.max(0,prog-.05));
 state.needle=left?{x:r.left+(p[0]+8)*q,y:r.top+(p[1]+8)*q,x0:r.left+(b[0]+8)*q,y0:r.top+(b[1]+8)*q}:null;
 if(!left)$('sewtip').textContent='كملت النقشة'}
const at=e=>{const r=sc.getBoundingClientRect(),q=sc.width/r.width;finger=[(e.clientX-r.left)*q-8,(e.clientY-r.top)*q-8]};
sc.addEventListener('pointerdown',at);sc.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||e.buttons)at(e)});for(const x of['pointerup','pointercancel','pointerleave'])sc.addEventListener(x,()=>setTimeout(()=>finger=null,120));
if(calm){for(const s of stitches){stitch(bg,s,1);s.done=true}left=0;show()}

// القمر: شكله الحقيقي بأي ليلة. البدر المرجعي 20/5/2027 الساعة 10:59 UTC
const FULL=Date.parse('2027-05-20T10:59:00Z'),DAY=864e5,day=$('day');
let WED=Date.parse('2027-05-20T19:00:00+03:00'),total=1;
const fmt=new Intl.DateTimeFormat('ar-JO-u-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});
const days=n=>n==1?'ليلة واحدة':n==2?'ليلتين':n<11?n+' ليالي':n+' ليلة';
const phase=t=>(((t-FULL)/(29.530588*DAY)+.5)%1+1)%1;
const shape=f=>f<.035||f>.965?'محاق والنجوم كلها إلكم':f<.215?'هلال':f<.285?'نص قمر':f<.455?'قرّب يصير بدر':f<.545?'بدر':f<.715?'أحدب منوّر':f<.785?'نص قمر':'هلال آخر الشهر';
function night(){const n=+day.value,end=n>=total,t=end?WED:Date.now()+n*DAY;state.phase=phase(t);state.moonDirty=true;
 $('mw').style.setProperty('--g',6+34*(1-Math.cos(state.phase*2*Math.PI))/2+'px');
 $('sel').textContent=end?'ليلة الفرح، والقمر '+shape(state.phase):n==0?'هيك القمر الليلة. اسحبه لليلة الفرح':`بعد ${days(n)}، ${fmt.format(t)}`}
function setDate(){total=Math.max(0,Math.round((WED-Date.now())/DAY));day.max=Math.max(1,total);day.value=0;const f=phase(WED);$('mt').textContent=f>.455&&f<.545?'موعدنا ليلة البدر':'موعدنا تحت هالقمر';night()}
setDate();
day.addEventListener('input',night);
{let x=null,v=0;const m=$('mw');m.addEventListener('pointerdown',e=>{x=e.clientX;v=+day.value;m.setPointerCapture(e.pointerId)});m.addEventListener('pointermove',e=>{if(x==null)return;day.value=Math.round(v-(e.clientX-x)/m.clientWidth*30);day.dispatchEvent(new Event('input',{bubbles:true}))});for(const q of['pointerup','pointercancel'])m.addEventListener(q,()=>x=null)}
$('ring').insertAdjacentHTML('beforeend',[...Array(28)].map((_,i)=>`<path d="M0-124l2.4 4.5L0-115l-2.4-4.5z" transform="rotate(${i*360/28})"/>`).join(''));
$('cd').innerHTML=['يوم','ساعة','دقيقة','ثانية'].map(x=>`<span><b></b>${x}</span>`).join('');const nums=$('cd').querySelectorAll('b');
const tick=()=>{let s=Math.max(0,Math.floor((WED-Date.now())/1000));[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((n,i)=>nums[i].textContent=n)};tick();setInterval(tick,1000);

// falling jasmine
const fg=$('fall').getContext('2d');
function fall(t){fg.clearRect(0,0,450,974);for(let i=0;i<14;i++){const u=(t*.05+i*.137)%1;jasmine(fg,(i*98%450)+Math.sin(t*1.1+i)*22,u*1020-20,.32+(i%4)*.06,t*.7+i)}}
let last=0;function loop(ms){requestAnimationFrame(loop);const dt=Math.min(.05,(ms-last)/1000);last=ms;if(!calm&&seen.home)fall(ms/1000);if(state.opened&&seen.thread)sew(ms,dt);else state.needle=null}requestAnimationFrame(loop);

// معلومات الزبون (قبل ما lab.js يشغّل موسيقته): "لحن كرت" هون = لحن الفوانيس نفسه، وغيره بيشغّله lab.js، وبدون = سكوت
let tune=true;
window.LAB_HOOK=o=>{tune=o.mu==='box';if(tune)o.mu='';WED=+window.LAB_WHEN;setDate();tick();fit()};
const fit=()=>{for(const [e,max,w] of[[document.querySelector('#names h1'),62,()=>$('names').clientWidth],[document.querySelector('#cover span'),40,()=>210]]){if(!e)continue;let z=max;e.style.fontSize=z+'px';while(e.scrollWidth>w()&&z>24)e.style.fontSize=--z+'px'}};
document.fonts.ready.then(fit);addEventListener('resize',fit);
const to=new URLSearchParams(location.search).get('to');if(to)state.name=to.slice(0,18);

// الصوت بيبلش مع ضغطة الفتح
// (ملفات <audio> مش Web Audio، عشان الآيفون ما يسكّتها على الصامت)
let au;
function sound(){const d=new Audio('door.mp3');d.volume=.5;d.play().catch(()=>{});if(!tune)return;
 au=new Audio('music.mp3');au.loop=true;au.volume=.7;const s=$('snd'),set=()=>s.setAttribute('aria-pressed',!au.paused);au.onplay=au.onpause=set;s.hidden=false;au.play().catch(()=>{});
 s.onclick=()=>au.paused?au.play():au.pause();let was=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){was=!au.paused;au.pause()}else if(was)au.play().catch(()=>{})})}

// الفتح. الـ 3D بملف لحاله (scene.js): إذا ما اشتغل، الدعوة بتنفتح عادي بدونه
const cover=$('cover'),root=document.documentElement;
const need=()=>{if(need.d)return;need.d=1;const s=document.createElement('script');s.src='scene.js?v=0';s.onerror=ready;document.body.append(s)};
const ready=()=>{$('hint').textContent='اضغط لتفتح';state.ready=true};
const enter=()=>{root.classList.remove('shut');cover.remove();state.opened=true;$('home').classList.add('in')};
state.live=()=>{ready();cover.classList.add('live')};state.fail=ready;
if(location.hash==='#open'){enter();for(const e of['scroll','pointerdown','touchstart'])addEventListener(e,need,{once:true,passive:true})}
else{root.classList.add('shut');need();setTimeout(ready,7000);
 cover.addEventListener('click',()=>{if(!state.ready||state.t0)return;state.t0=performance.now()/1000;sound();setTimeout(enter,calm||!state.on3d?0:1300)})}

// تأكيد الحضور
$('nm').addEventListener('input',e=>state.name=e.target.value.trim());
$('spot').addEventListener('click',()=>state.launch&&state.launch(state.name||''));
$('no').addEventListener('change',()=>$('go').textContent='أرسل الاعتذار');$('yes').addEventListener('change',()=>$('go').textContent='أطلق فانوسي وأكّد حضوري');
$('f').addEventListener('submit',e=>{e.preventDefault();const n=$('nm').value.trim(),y=$('yes').checked;if(!n){$('nm').focus();return}
 $('nm').blur();if(y&&state.launch)state.launch(n);state.name='';const ok=$('ok'),b=document.createElement('b');b.textContent=y?`طار فانوسك يا ${n}، ونوّرت ليلتنا`:`شكراً ${n}، بنشتاقلك`;ok.append(b);if(window.LAB)LAB.rsvp(ok,n,y,'map');$('f').hidden=true});
