// قائمة الفيديوهات الترويجية. التشغيل: node tools/promo/reels.js bday-cars reveal-girl ...  (أو all)
const M=require('./make.js');const {record,outro,build,soundsOf,tap,cap,scroll,BASE,TMP,OV}=M;const path=require('path');
const BD=[['birthday-cake','Cake'],['birthday','Balloons'],['birthday-gold','Gold'],['birthday-space','Space'],['birthday-hero','Super Hero'],['birthday-pixel','Pixel World'],['birthday-doodle','Doodles'],['birthday-forest','Mushroom Forest'],['birthday-castle','Princess Castle'],['birthday-dino','Dinosaurs'],['birthday-cars','Race Cars'],['birthday-mermaid','Mermaid']];
const R={};
const BD_OUT=['دعوة عيد ميلاد بتتحرك وبتغنّي 🎂<br>12 تصميم للولاد والبنات','بـ <b>7</b> دنانير بس'];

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
const RV_OUT=['كشف جنس المولود 🎈<br>الضيوف بيتوقّعوا وبيفجّروا البالون','بـ <b>10</b> دنانير'];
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
const ST=[['moon','Moon'],['clouds','Clouds'],['blossom','Blossom'],['butterfly','Butterfly']];
async function storyFrames(k,dir,sec,start=0){fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:540,height:960}});
 await p.goto(`${BASE}/story/?d=${k}&embed=1`);await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
 const n=Math.round(sec*M.FPS);
 for(let i=0;i<n;i++){const d=await p.evaluate(t=>{draw(Math.min(t,DUR));return document.getElementById('cv').toDataURL('image/jpeg',.93)},start+i/M.FPS);
  fs.writeFileSync(path.join(dir,`f${String(i).padStart(5,'0')}.jpg`),Buffer.from(d.split(',')[1],'base64'))}
 await b.close();return {dir,n,sounds:[]}}
const ST_OUT=['فيديو ستوري لإعلان المولود 👶<br>بالاسم والتاريخ والدعاء','بـ <b>5</b> دنانير'];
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
 segs.push(await outro('env','دعوات إلكترونية بتنفتح من الظرف 💌<br>أعراس · خطوبات · أعياد ميلاد · تخرّج','من <b>7</b> دنانير'));
 build(name,segs,[{file:await tune('box'),at:0,loop:true,vol:1,fin:.3}])};

// مونتاج: تصاميم فيديو المولود الأربعة
R['story-all']=async name=>{const segs=[];
 for(const [i,[k]] of ST.entries()){const m=await storyFrames(k,path.join(TMP,name+'-'+i),i===0?7.5:2.8,i===0?0:6.2);segs.push({meta:m})}
 segs.push(await outro('story',...ST_OUT,'light'));build(name,segs,[{file:await tune('box'),at:0,loop:true,vol:.9,fin:.3}])};

module.exports=R;
if(require.main===module)(async()=>{let a=process.argv.slice(2);if(a[0]==='all')a=Object.keys(R);if(a[0]==='list'){console.log(Object.keys(R).join('\n'));return}
 for(const n of a){if(!R[n]){console.log('مش موجود:',n);continue}const t=Date.now();await R[n](n);console.log('  ('+((Date.now()-t)/1000|0)+'s)')}})();
