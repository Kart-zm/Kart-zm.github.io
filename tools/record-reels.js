// فيديوهات Reel لعدة تصاميم مرة وحدة (1080×1920)
// الاستعمال: شغّل السيرفر المحلي (python3 -m http.server 8765) وبعدين:
//   node tools/record-reels.js                 ← كل القائمة
//   node tools/record-reels.js birthday-dino   ← تصميم واحد
// الناتج: brand/reel-<الاسم>.mp4
const {chromium}=require('playwright');
const {execFileSync}=require('child_process');
const fs=require('fs'),path=require('path');
const BASE='http://localhost:8765/';
const LIST={
 'bday-dino':['birthday-dino','سلمى'],'bday-cars':['birthday-cars','أبو كرم'],'bday-castle':['birthday-castle','خالتو رنا'],
 'bday-hero':['birthday-hero','عمو سامي'],'bday-mermaid':['birthday-mermaid','تيتا'],'bday-space':['birthday-space','أبو زيد'],
 'grad-tawjihi':['grad-tawjihi','أبو محمد'],'grad-diploma':['grad-diploma','د. هالة'],'grad-rose':['grad-rose','لين'],'grad-maroon':['graduation','عمو فادي'],
 'reveal':['reveal',null]
};
const ease=k=>k<.5?2*k*k:1-(-2*k+2)**2/2;
const scroll=(p,T)=>p.evaluate(T=>new Promise(r=>{const H=document.documentElement.scrollHeight-innerHeight,s=performance.now(),y0=scrollY;const f=t=>{const k=Math.min(1,(t-s)/T);const e=k<.5?2*k*k:1-(-2*k+2)**2/2;scrollTo(0,y0+(H-y0)*e);k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)}),T);

async function rec(b,name,[dir,to]){
 const out=path.join('tools','vid',name);fs.rmSync(out,{recursive:true,force:true});
 const ctx=await b.newContext({viewport:{width:1080,height:1920},recordVideo:{dir:out,size:{width:1080,height:1920}}});
 const p=await ctx.newPage();
 const zoom=dir==='reveal'?'2.6':'2';
 await p.addInitScript(z=>{document.addEventListener('DOMContentLoaded',()=>{document.documentElement.style.zoom=z})},zoom);
 const t0=Date.now();
 await p.goto(BASE+dir+'/'+(to?'?to='+encodeURIComponent(to):''));
 await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);
 const lead=(Date.now()-t0)/1000;
 await p.waitForTimeout(2000);
 if(dir==='reveal'){
  await p.click('.guess button[data-g="g"]');await p.waitForTimeout(900);
  await p.evaluate(()=>document.getElementById('stage').scrollIntoView({block:'center',behavior:'smooth'}));await p.waitForTimeout(900);
  for(let i=0;i<3;i++){await p.click('#bal',{force:true});await p.waitForTimeout(i<2?850:200)}
  await p.waitForTimeout(6500);
 }else{
  await p.click('#env');await p.waitForTimeout(4200);await scroll(p,7000);await p.waitForTimeout(1500);
 }
 const v=p.video();await p.close();await ctx.close();
 const webm=await v.path(),mp4=path.join('brand','reel-'+name+'.mp4');
 execFileSync('ffmpeg',['-v','error','-y','-ss',(lead+.3).toFixed(2),'-i',webm,'-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-preset','slow','-r','30','-movflags','+faststart','-an',mp4]);
 fs.rmSync(out,{recursive:true,force:true});console.log('✓',mp4);
}
(async()=>{const b=await chromium.launch();const only=process.argv.slice(2);
 for(const [n,v] of Object.entries(LIST))if(!only.length||only.includes(n))await rec(b,n,v);
 await b.close()})();
