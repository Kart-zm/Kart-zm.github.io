// مسجّل فيديوهات كرت الترويجية: بيوقّف وقت الصفحة وبيمشيه فريم فريم (30 بالثانية)،
// وبياخذ صورة 1080×1920 لكل فريم. الحركات (CSS وJS) بتطلع ناعمة ومظبوطة مهما كان الجهاز بطيء.
// وبيلقط أي صوت بتشغّله الصفحة (ملفات WAV) مع لحظته، لحتى نركّبه على الفيديو بالضبط.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const FPS=30;
const HOOK=()=>{window.__snd=[];const P=HTMLMediaElement.prototype,op=P.play;
 P.play=function(){try{window.__snd.push({src:this.currentSrc||this.src,t:performance.now(),loop:!!this.loop})}catch(_){}return op.apply(this,arguments)};
 const pp=P.pause;P.pause=function(){try{window.__snd.push({pause:this.currentSrc||this.src,t:performance.now()})}catch(_){}return pp.apply(this,arguments)};
 // حركات CSS بتمشي على الوقت الوهمي
 window.__anim=()=>{const vt=performance.now();for(const a of document.getAnimations()){if(a.__b===undefined){a.__b=vt-(a.currentTime||0);a.pause()}try{a.currentTime=vt-a.__b}catch(_){}}}};
async function record({url,out,run,w=432,h=768,init,reduced=false}){const sc=1080/w;
 fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:sc,reducedMotion:reduced?'reduce':'no-preference'});
 const p=await ctx.newPage();await p.addInitScript(HOOK);if(init)await p.addInitScript(typeof init==='string'?{content:init}:init);
 await p.clock.install();
 await p.goto(url);await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.clock.pauseAt(await p.evaluate(()=>Date.now()+50));
 const cdp=await ctx.newCDPSession(p);let n=0;const v0=await p.evaluate(()=>performance.now());
 const shot=async()=>{const sy=await p.evaluate(()=>{window.__anim();return [scrollX,scrollY]});const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:93,optimizeForSpeed:true,clip:{x:sy[0],y:sy[1],width:w,height:h,scale:sc}});
  fs.writeFileSync(path.join(out,`f${String(n++).padStart(5,'0')}.jpg`),Buffer.from(r.data,'base64'))};
 const R={
  // صوّر ms من الوقت
  play:async ms=>{const k=Math.round(ms/1000*FPS);for(let i=0;i<k;i++){await shot();await p.clock.runFor(1000/FPS)}},
  // الوقت الحالي بالثواني من أول الفيديو
  t:()=>n/FPS,
  // كمّل الوقت بدون تصوير (مثلاً قبل ما نبلّش)
  skip:ms=>p.clock.runFor(ms)};
 const marks=(await run(p,R))||{};
 const snd=await p.evaluate(()=>window.__snd);const sounds=[];const seen={};
 // وقت الصوت = (لحظته بالصفحة - أول فريم)، والفريم i بلحظة v0+i/FPS
 for(const s of snd){const t=(s.t-v0)/1000;if(s.pause){sounds.push({pause:true,t});continue}if(!s.src)continue;
  if(!(s.src in seen)){const b64=await p.evaluate(async u=>{const r=await fetch(u);const a=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode.apply(null,a.subarray(i,i+32768));return btoa(s)},s.src);
   const f=path.join(out,`snd${Object.keys(seen).length}.wav`);fs.writeFileSync(f,Buffer.from(b64,'base64'));seen[s.src]=f}
  sounds.push({file:seen[s.src],t,loop:s.loop})}
 await b.close();
 const meta={dir:out,n,fps:FPS,sounds,marks};fs.writeFileSync(path.join(out,'meta.json'),JSON.stringify(meta));return meta}
module.exports={record,FPS};
