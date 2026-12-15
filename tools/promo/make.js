// فيديوهات كرت الترويجية (ستوري وريلز 9:16، 1080×1920، MP4 مع صوت)
// التشغيل: python3 -m http.server 8765 (من جذر الموقع) وبعدين: node tools/promo/make.js [اسم الفيديو...]
// النتيجة بمجلد brand/promo/
const {record,FPS}=require('./rec.js');
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const ROOT=path.resolve(__dirname,'../..'),OUT=path.join(ROOT,'brand/promo'),TMP=process.env.PROMO_TMP||'/tmp/kart-promo',BASE='http://localhost:8765';
const OV=fs.readFileSync(path.join(__dirname,'overlay.js'),'utf8');
fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(TMP,{recursive:true});
// كبسة مع دائرة الإصبع (R = المسجّل، بنصوّر الدائرة قبل الكبسة)
async function tap(p,R,sel){await p.evaluate(s=>{const b=document.querySelector(s).getBoundingClientRect();window.__tap(b.left+b.width/2,b.top+b.height/2)},sel);
 await R.play(200);await p.click(sel,{force:true})}
const cap=(p,h)=>p.evaluate(h=>window.__cap(h),h||'');
// نزول ناعم لنسبة من الصفحة خلال ms (بيمشي مع الوقت الوهمي؛ لازم بعدها R.play)
const scroll=(p,ms,frac=1)=>p.evaluate(([T,frac])=>{const H=(document.documentElement.scrollHeight-innerHeight)*frac,y0=scrollY,s=performance.now();const f=()=>{const k=Math.min(1,(performance.now()-s)/T);const e=k<.5?2*k*k:1-(-2*k+2)**2/2;scrollTo(0,y0+(H-y0)*e);k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)},[ms,frac]);

// بطاقة النهاية (بتتسجّل مرة وحدة لكل نص)
const outroCache={};
async function outro(key,w,pr,theme){const dir=path.join(TMP,'outro-'+key);if(outroCache[dir])return outroCache[dir];
 const url=`${BASE}/tools/promo/card.html?hold&w=${encodeURIComponent(w)}&p=${encodeURIComponent(pr||'')}${theme?'&t='+theme:''}`;
 const m=await record({url,out:dir,w:540,h:960,run:async(p,R)=>{await R.play(4000)}});
 return outroCache[dir]={meta:m,from:0,to:m.n}}

// المقاطع (فريمات) بتنحط ورا بعض كفيديو 30 فريم، والصوت بيتركّب فوقها
// seg={meta,from,to} بالفريمات · track={file,at(ثواني),loop,vol,until,fin}
function build(name,segs,tracks,{fadeOut=1.2}={}){
 const seq=path.join(TMP,'seq-'+name);fs.rmSync(seq,{recursive:true,force:true});fs.mkdirSync(seq);let n=0;const starts=[];
 for(const s of segs){starts.push(n/FPS);for(let i=s.from??0;i<(s.to??s.meta.n);i++)fs.symlinkSync(path.join(s.meta.dir,`f${String(i).padStart(5,'0')}.jpg`),path.join(seq,`f${String(n++).padStart(5,'0')}.jpg`))}
 const T=n/FPS;
 const args=['-y','-v','error','-framerate',String(FPS),'-i',path.join(seq,'f%05d.jpg')];const fl=[];let k=1;
 tracks=tracks.filter(t=>t.at<T);
 for(const t of tracks){if(t.loop)args.push('-stream_loop','-1');args.push('-i',t.file);
  const at=Math.max(0,t.at),dur=Math.max(0.05,(t.until??T)-at);const ms=Math.round(at*1000);
  fl.push(`[${k}:a]aformat=sample_rates=44100:channel_layouts=stereo,atrim=0:${dur.toFixed(3)},volume=${t.vol??1}${t.fin?`,afade=t=in:d=${t.fin}`:''}${t.fout?`,afade=t=out:st=${(dur-t.fout).toFixed(3)}:d=${t.fout}`:''},adelay=${ms}|${ms}[a${k}]`);k++}
 if(!tracks.length){args.push('-f','lavfi','-i','anullsrc=r=44100:cl=stereo');fl.push(`[1:a]anull[a1]`);tracks=[{}]}
 fl.push(`${tracks.map((_,i)=>`[a${i+1}]`).join('')}amix=inputs=${tracks.length}:normalize=0:duration=longest,apad,atrim=0:${T.toFixed(3)},afade=t=out:st=${(T-fadeOut).toFixed(3)}:d=${fadeOut}[aout]`);
 fl.push(`[0:v]format=yuv420p,fade=t=in:d=0.2[vout]`);
 const out=path.join(OUT,name+'.mp4');
 args.push('-filter_complex',fl.join(';'),'-map','[vout]','-map','[aout]','-c:v','libx264','-preset','slow','-crf','18','-profile:v','high','-pix_fmt','yuv420p','-r',String(FPS),'-c:a','aac','-b:a','192k','-movflags','+faststart','-t',T.toFixed(3),out);
 execFileSync('ffmpeg',args,{stdio:'inherit'});console.log('✔',path.relative(ROOT,out),T.toFixed(1)+'s');return {out,starts,T}}

// الصوت الملتقط من مقطع بيصير تراكات على خط الزمن (offset = وين بيبلّش المقطع بالفيديو)
const soundsOf=(seg,offset=0,o={})=>{const f0=(seg.from??0)/FPS,f1=(seg.to??seg.meta.n)/FPS;
 return seg.meta.sounds.filter(s=>!s.pause&&s.t>=f0-0.3&&s.t<f1).map(s=>({file:s.file,at:offset+(s.t-f0),loop:s.loop,vol:o.vol??1,...(o.until!==undefined?{until:o.until}:{})}))};

module.exports={record,outro,build,soundsOf,tap,cap,scroll,BASE,TMP,OUT,OV,ROOT,FPS};
