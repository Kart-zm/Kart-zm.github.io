// قائمة الفيديوهات الترويجية. التشغيل: node tools/promo/reels.js bday-cars reveal-girl ...  (أو all)
const M=require('./make.js');const {record,outro,build,soundsOf,tap,cap,scroll,BASE,TMP,OV}=M;const path=require('path');
const BD=[['birthday-cake','Cake'],['birthday','Balloons'],['birthday-gold','Gold'],['birthday-space','Space'],['birthday-hero','Super Hero'],['birthday-pixel','Pixel World'],['birthday-doodle','Doodles'],['birthday-forest','Mushroom Forest'],['birthday-castle','Princess Castle'],['birthday-dino','Dinosaurs'],['birthday-cars','Race Cars'],['birthday-mermaid','Mermaid']];
const R={};
const BD_OUT=['دعوة عيد ميلاد بتتحرك وبتغنّي 🎂',''];// بدون أسعار بالفيديوهات

// عيد ميلاد: الظرف مسكّر ← كبسة ← الدعوة بحركتها وموسيقاها ← نزول ← بطاقة كرت
const bdayKey=k=>'bday-'+(k==='birthday'?'balloons':k.replace('birthday-',''));
for(const [k,n] of BD)R[bdayKey(k)]=async name=>{
 const seg=await record({url:`${BASE}/${k}/`,out:path.join(TMP,name),init:OV,run:async(p,R)=>{
  await cap(p,'دعوة عيد ميلاد 💌<small>'+n+' · من كرت</small>');await R.play(2200);
  await tap(p,R,'#env');await R.play(900);await cap(p,'');await R.play(3800);
  await scroll(p,6500,1);await R.play(7300)}});
 const s={meta:seg};const o=await outro('bday',...BD_OUT);
 // الموسيقى بتكمّل فوق بطاقة النهاية
 build(name,[s,o],soundsOf(s,0,{until:undefined}))};

// لحن مولّد من كرت (box علبة موسيقى · bday شرقي · hb Happy Birthday): بنفتح أي تصميم بالموسيقى ونلقط الملف
const tunes={};
async function tune(kind){if(tunes[kind])return tunes[kind];
 const i='j'+Buffer.from(JSON.stringify({mu:kind,l:2})).toString('base64url');
 const m=await record({url:`${BASE}/noir/?i=${i}`,out:path.join(TMP,'tune-'+kind),run:async(p,R)=>{await p.click('#env');await R.play(100)}});
 return tunes[kind]=m.sounds.find(s=>s.file).file}

// كشف الجنس: التوقّع ← 3 كبسات عالبالون ← بينفجر وبيطلع الجواب
const RV_OUT=['كشف جنس المولود 🎈<br>الضيوف بيتوقّعوا وبيفجّروا البالون',''];
for(const x of ['g','b'])R['reveal-'+(x==='g'?'girl':'boy')]=async name=>{
 const D={t:'عندنا خبر حلو 👶',n:'أحمد و سارة',p:'قرّبت الفرحة، وحابين تعرفوا معنا',x,bn:x==='g'?'لين':'آدم'};
 const i='j'+Buffer.from(JSON.stringify(D)).toString('base64url');
 const guess=x==='g'?'.guess .b':'.guess .g';// التوقّع غلط عشان تطلع "توقّعك ما زبط" وهي أحلى
 const seg=await record({url:`${BASE}/reveal/?i=${i}`,out:path.join(TMP,name),init:OV,run:async(p,R)=>{
  await R.play(1300);await tap(p,R,guess);await R.play(1300);
  for(let k=0;k<3;k++){await tap(p,R,'#bal');await R.play(k<2?750:200)}
  await R.play(5200)}});
 const s={meta:seg};const o=await outro('reveal',...RV_OUT,'light');const bed=await tune('box');
 build(name,[s,o],[{file:bed,at:0,loop:true,vol:.55,fin:.5},...soundsOf(s,0,{vol:1.1})])};

// فيديو المولود: الصفحة بترسم كل فريم بـ draw(t) على كانفس 1080×1920، فبناخذ الكانفس نفسه فريم فريم
const {chromium}=require('playwright');const fs=require('fs');
const ST=[['moon','Moon'],['clouds','Clouds'],['blossom','Blossom'],['butterfly','Butterfly'],['royal','Little Prince'],['stork','Stork'],['teddy','Teddy'],['pearl','Pearl'],['bunny','Bunny'],['rainbow','Rainbow'],['sleepy','Sleepy Cloud'],['hello','Hello World'],['balloon','Air Balloon'],['cradle','Cradle'],['meadow','Meadow'],['rum','Wadi Rum'],['sea','Sea Breeze'],['roses','Rose Garden'],['lavender','Lavender'],['sakura','Sakura'],['olive','Olive Grove'],['forest','Pine Forest'],['night','Starry Night'],['tulips','Tulip Field'],['swing','Garden Swing'],['lanterns','Lantern Night']];
async function storyFrames(k,dir,sec,start=0){fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:540,height:960}});
 await p.goto(`${BASE}/story/?d=${k}&embed=1`);await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 const n=Math.round(sec*M.FPS);
 for(let i=0;i<n;i++){const d=await p.evaluate(t=>{draw(Math.min(t,DURF()));return document.getElementById('cv').toDataURL('image/jpeg',.93)},start+i/M.FPS);
  fs.writeFileSync(path.join(dir,`f${String(i).padStart(5,'0')}.jpg`),Buffer.from(d.split(',')[1],'base64'))}
 await b.close();return {dir,n,sounds:[]}}
const ST_OUT=['فيديو ستوري لإعلان المولود 👶<br>بالاسم والتاريخ والدعاء',''];
for(const [k,n] of ST)R['story-'+k]=async name=>{
 const s={meta:await storyFrames(k,path.join(TMP,name),13)};const o=await outro('story',...ST_OUT,'light');
 build(name,[s,o],[{file:await tune('box'),at:0,loop:true,vol:.9,fin:.3}])};

// مونتاج: كل تصاميم أعياد الميلاد ورا بعض على نفس اللحن
R['bday-all']=async name=>{const segs=[];let snd=[];
 for(const [i,[k,n]] of BD.entries()){
  const m=await record({url:`${BASE}/${k}/`,out:path.join(TMP,name+'-'+i),init:OV,run:async(p,R)=>{
   if(i===0){await cap(p,'12 تصميم لأعياد الميلاد 🎂<small>بتتحرك وبتغنّي · من كرت</small>');await R.play(1800)}else await R.play(300);
   const a=R.t();await tap(p,R,'#env');await R.play(1900);await cap(p,n);await R.play(i===0?2600:2300);return {a}}});
  const from=i===0?0:Math.round((m.marks.a+2.25)*M.FPS);segs.push({meta:m,from});
  if(i===0)snd=soundsOf(segs[0],0)}
 segs.push(await outro('bday',...BD_OUT));build(name,segs,snd)};

// مونتاج: الظرف المختوم بينفتح، تصميم ورا تصميم
const ENV=[['noir','Royal · أعراس'],['ivory','Ivory · أعراس'],['blush','Blush · أعراس'],['midnight','Midnight · خطوبة'],['birthday-castle','Princess Castle · عيد ميلاد'],['birthday-space','Space · عيد ميلاد'],['grad-tawjihi','Tawjihi · توجيهي'],['graduation','Burgundy · تخرّج']];
R['envelopes']=async name=>{const segs=[];
 for(const [i,[k,n]] of ENV.entries()){
  const m=await record({url:`${BASE}/${k}/`,out:path.join(TMP,name+'-'+i),init:OV,run:async(p,R)=>{
   await cap(p,i===0?'دعوتك بظرف مختوم 💌<small>'+n+'</small>':n);await R.play(i===0?1500:500);await tap(p,R,'#env');await R.play(i===0?2200:1700);
   if(i===ENV.length-1)await R.play(1500)}});
  segs.push({meta:m})}
 segs.push(await outro('env','دعوات إلكترونية بتنفتح من الظرف 💌<br>أعراس · خطوبات · أعياد ميلاد · تخرّج',''));
 build(name,segs,[{file:await tune('box'),at:0,loop:true,vol:1,fin:.3}])};

// مونتاج: تصاميم فيديو المولود الأربعة
R['story-all']=async name=>{const segs=[];
 for(const [i,[k]] of ST.entries()){const m=await storyFrames(k,path.join(TMP,name+'-'+i),i===0?7.5:2.8,i===0?0:6.2);segs.push({meta:m})}
 segs.push(await outro('story',...ST_OUT,'light'));build(name,segs,[{file:await tune('box'),at:0,loop:true,vol:.9,fin:.3}])};

// أعراس وتخرّج: نفس فكرة عيد الميلاد، والموسيقى (لحن علبة كرت) من الدعوة نفسها
const MU='j'+Buffer.from(JSON.stringify({mu:'box',l:2})).toString('base64url');
const WED=[['ivory','Ivory'],['olive','Olive'],['noir','Royal'],['midnight','Midnight'],['blush','Blush']];
const GR=[['grad-tawjihi','Tawjihi'],['graduation','Burgundy'],['grad-rose','Rose Gold'],['grad-diploma','Diploma']];
const WED_OUT=['دعوة زفاف بتنفتح من الظرف 💌<br>الأسماء والعدّاد والموقع وتأكيد الحضور',''];
const GR_OUT=['دعوة تخرّج تليق بالنجاح 🎓<br>توجيهي · جامعة · ماجستير',''];
const invite=(k,n,title,out,key)=>async name=>{
 const seg=await record({url:`${BASE}/${k}/?i=${MU}`,out:path.join(TMP,name),init:OV,run:async(p,R)=>{
  await cap(p,title+'<small>'+n+' · من كرت</small>');await R.play(2200);
  await tap(p,R,'#env');await R.play(900);await cap(p,'');await R.play(3800);
  await scroll(p,7000,1);await R.play(7800)}});
 const s={meta:seg};const o=await outro(key,...out);build(name,[s,o],soundsOf(s,0,{until:undefined}))};
for(const [k,n] of WED)R['wed-'+n.toLowerCase()]=invite(k,n,'دعوة زفاف 💍',WED_OUT,'wed');
for(const [k,n] of GR)R['grad-'+n.toLowerCase().replace(' ','-')]=invite(k,n,'دعوة تخرّج 🎓',GR_OUT,'grad');

// التصاميم التفاعلية VIP: كل وحدة بحركتها (طرق، كشط، شموع، هدية، طاقية، ختم...)
const VIP_OUT=['دعوة تفاعلية VIP ✨<br>الضيف بيلعب فيها قبل ما تنكشف',''];
const drag=async(p,R,sel)=>{const b=await p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.width,r.height]},sel);
 // الكشط دايرة: بنبلّش من النص وبنمشي زقزاق جوّا المربع اللي بقلبها
 const cx=b[0]+b[2]/2,cy=b[1]+b[3]/2,h=b[2]*.36;await p.mouse.move(cx,cy);await p.mouse.down();
 for(let k=0;k<=16;k++){await p.mouse.move(cx+(k%2?h:-h),cy-h+2*h*(k/16),{steps:3});await R.play(34)}
 await p.mouse.up()};
const VIP={
 door:['Damascene Door','دعوة زفاف 💍',async(p,R)=>{await R.play(1800);await cap(p,'');await tap(p,R,'#knock');await R.play(6500);await scroll(p,6000,.8);await R.play(6600)}],
 scratch:['Scratch & Reveal','احفظوا الموعد 💍',async(p,R)=>{await R.play(1600);await cap(p,'');for(const i of [0,1,2]){await drag(p,R,`#sc${i} canvas`);await R.play(300)}await R.play(3500);await scroll(p,5000,.8);await R.play(5400)}],
 ticket:['Boarding Pass','دعوة زفاف ✈️',async(p,R)=>{await R.play(4200);await cap(p,'');await scroll(p,3500,.55);await R.play(3800);await tap(p,R,'#board').catch(()=>{});await R.play(4000);await scroll(p,3000,1);await R.play(3300)}],
 story:['Story','دعوة زفاف 💍',async(p,R)=>{await R.play(2200);await cap(p,'');await R.play(14000)}],
 candles:['Make a Wish','عيد ميلاد 🎂',async(p,R)=>{await R.play(1600);await cap(p,'');const n=await p.evaluate(()=>document.querySelectorAll('.wick').length);
  for(let i=0;i<n;i++){await tap(p,R,`.wick[data-i="${i}"]`);await R.play(450)}await R.play(4800);await scroll(p,5000,.8);await R.play(5400)}],
 gift:['Surprise Gift','عيد ميلاد 🎁',async(p,R)=>{await R.play(1600);await cap(p,'');for(let i=0;i<3;i++){await tap(p,R,'#box');await R.play(700)}await R.play(4800);await scroll(p,5000,.8);await R.play(5400)}],
 cap:['Cap Toss','تخرّج 🎓',async(p,R)=>{await R.play(1800);await cap(p,'');await tap(p,R,'#capw');await R.play(5500);await scroll(p,5000,.8);await R.play(5400)}],
 scroll:['The Scroll','تخرّج 🎓',async(p,R)=>{await R.play(1800);await cap(p,'');await tap(p,R,'#seal');await R.play(3200);
  if(await p.evaluate(()=>{const g=document.getElementById('go');return g&&!g.hidden}))await tap(p,R,'#go');await R.play(3500);await scroll(p,5000,.8);await R.play(5400)}]};
for(const [k,[n,title,run]] of Object.entries(VIP))R['vip-'+k]=async name=>{
 const seg=await record({url:`${BASE}/lab/${k}/`,out:path.join(TMP,name),init:OV,run:async(p,R)=>{await p.addStyleTag({content:'.demo{display:none!important}'});await cap(p,title+'<small>'+n+' · VIP · من كرت</small>');await run(p,R)}});
 const s={meta:seg};const o=await outro('vip',...VIP_OUT);
 build(name,[s,o],[{file:await tune(/عيد ميلاد/.test(title)?'hb':'box'),at:0,loop:true,vol:.8,fin:.4},...soundsOf(s,0,{vol:1})])};

// ريل فخم لتصاميم المولود الجديدة: مقدمة ذهبية ← 4 بطاقات بتنفتح بالاسم ← Hello Baby VIP ← فيديوهات سينمائية ← بطاقة كرت
const J=o=>'j'+Buffer.from(JSON.stringify(o)).toString('base64url');
// بطاقة تهنئة (md:'birth'): التاريخ = تاريخ الولادة والعدّاد عمره
const NB=o=>J({k:'بطاقة تهنئة',p:'الحمد لله على السلامة، وألف مبروك قدوم',c:'عمره هلّق',d:'2026-12-09T09:00',md:'birth',l:1,mu:'0',...o});
R['baby-new']=async name=>{const segs=[],snd=[];let t=0;const push=(m,from,to)=>{const s={meta:m,from,to};segs.push(s);const st=t;t+=((to??m.n)-(from??0))/M.FPS;return [s,st]};
 const intro=await record({url:`${BASE}/tools/promo/intro.html?h=${encodeURIComponent('أهلاً بالمولود')}&en=WELCOME%20BABY`,out:path.join(TMP,name+'-in'),w:540,h:960,run:async(p,R)=>{await R.play(3300)}});
 push(intro);
 // بدون أي نص شرح فوق التصاميم: التصاميم بتحكي عن حالها
 const PO=[['baby-gold','آدم',0],['baby-bunny','لين',1],['baby-girl','جوري',1],['baby-boy','يزن',0]];
 for(const [i,[k,nm,girl]] of PO.entries()){
  const m=await record({url:`${BASE}/${k}/?i=${NB({n:nm,f:'أهل '+nm,...(girl?{c:'عمرها هلّق'}:{})})}`,out:path.join(TMP,name+'-p'+i),init:OV,run:async(p,R)=>{
   await R.play(800);await tap(p,R,'#pcard');const a=R.t();await R.play(k==='baby-bunny'?8700:k==='baby-gold'?4200:2600);return {a}}});
  push(m)}
 const vb=await record({url:`${BASE}/lab/baby/?i=${NB({n:'سند',f:'أهل سند'})}`,out:path.join(TMP,name+'-vip'),init:OV,run:async(p,R)=>{
  await p.addStyleTag({content:'.demo{display:none!important}'});await R.play(2600);
  for(let i=0;i<3;i++){await tap(p,R,'#bun');await R.play(550)}await R.play(3600)}});
 const [vs,vt]=push(vb);snd.push(...soundsOf(vs,vt,{vol:.9}));
 for(const [i,[k,st]] of [['sakura',5.6],['lanterns',5.6],['meadow',5.6]].entries()){const m=await storyFrames(k,path.join(TMP,name+'-s'+i),2.6,st);push(m)}
 const o=await outro('babynew2',' ','');push(o.meta,o.from,o.to);
 build(name,segs,[{file:path.join(M.ROOT,'assets/kart-lullaby.m4a'),at:0,vol:1,fin:.4},...snd])};

// ريل الأعراس: بدون نصوص شرح وبدون موسيقى (الصوت بيتحط من إنستغرام). عنوان ذهبي ← أحلى التصاميم ← بطاقة كرت
const WD=o=>J({k:'دعوة زفاف',p:'يتشرّفون بدعوتكم لحضور حفل الزفاف',c:'باقي على الفرح',d:'2027-06-25T20:00',v:'فندق الرويال',a:'عمّان',l:2,mu:'0',...o});
R['wed-new']=async name=>{const segs=[];const push=(m,from,to)=>segs.push({meta:m,from,to});
 // مقدمة خاصة بالأعراس (wed-intro.html): خاتمين بيتشابكوا ولمعة و"ليلة العمر" بتنكتب
 push(await record({url:`${BASE}/tools/promo/wed-intro.html`,out:path.join(TMP,name+'-in'),w:540,h:960,run:async(p,R)=>{await p.evaluate(()=>document.getAnimations().forEach(a=>{if(a.effect&&a.effect.getTiming().iterations!==Infinity)a.currentTime=0}));await R.play(3900)}}));
 const SH=[['wed-lily',{g:'سلطان',b:'ليلى',en:'Sultan & Laila'},'#pcard',4300],['save-date',{g:'كرم',b:'جود',en:'Karam & Joud'},'#pcard',3800],
  ['andalus',{g:'زيد',b:'سارة'},'#env',4200],['noir',{g:'يوسف',b:'ريم'},'#env',5600]];
 for(const [i,[k,o,sel,ms]] of SH.entries())push(await record({url:`${BASE}/${k}/?i=${WD(o)}`,out:path.join(TMP,name+'-'+i),init:OV,run:async(p,R)=>{await R.play(900);await tap(p,R,sel);await R.play(ms)}}));
 push(await record({url:`${BASE}/lab/door/?i=${WD({g:'عمر',b:'لانا'})}`,out:path.join(TMP,name+'-door'),init:OV,run:async(p,R)=>{await p.addStyleTag({content:'.demo{display:none!important}'});await R.play(1500);await tap(p,R,'#knock');await R.play(6200)}}));
 for(const [i,[k,st]] of [['w_arch',10],['r_fawn',13.8]].entries())push(await storyFrames(k,path.join(TMP,name+'-s'+i),3.4,st));
 const o=await outro('babynew2',' ','');push(o.meta,o.from,o.to);
 build(name,segs,[])};

module.exports=R;
if(require.main===module)(async()=>{let a=process.argv.slice(2);if(a[0]==='all')a=Object.keys(R);if(a[0]==='list'){console.log(Object.keys(R).join('\n'));return}
 for(const n of a){if(!R[n]){console.log('مش موجود:',n);continue}const t=Date.now();await R[n](n);console.log('  ('+((Date.now()-t)/1000|0)+'s)')}})();
