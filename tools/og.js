// صورة المعاينة اللي بتطلع بالواتساب لكل تصميم (og.jpg بمجلد التصميم): ظرف مختوم بدون أسماء
// التشغيل: python3 -m http.server 8765 (من مجلد المشروع) وبعدين node tools/og.js
const {chromium}=require('playwright');const {execFileSync}=require('child_process');
const D=['wed-lily','save-date','baby-gold','baby-bunny','baby-girl','baby-boy','birthday-princess','birthday-trex','noir','ivory','olive','midnight','blush','andalus','min-navy','min-brown','min-lavender','min-sage','birthday','birthday-cake','birthday-gold','birthday-space','birthday-hero','birthday-pixel','birthday-doodle','birthday-forest','birthday-castle','birthday-dino','birthday-cars','birthday-mermaid','graduation','grad-diploma','grad-tawjihi','grad-rose'];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
for(const d of (process.argv[2]?[process.argv[2]]:D)){
 await p.goto(`http://localhost:8765/${d}/`);await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.evaluate(()=>{const st=document.createElement('style');st.textContent=`.stage{flex-direction:row;gap:80px;padding:0 90px}.hint{display:none}.to{font-size:24px}.to b{font-size:64px;margin-top:6px}.env{width:520px!important;max-width:none!important;flex:none}`;document.head.append(st);
  const to=document.querySelector('.to');to.innerHTML=(window.INVITE||{}).mode==='birth'?'اضغط لتشوف المولود الجديد<b>خبر حلو</b>':'اضغط لفتح الدعوة<b>دعوتك وصلت</b>';
  const orn=document.querySelector('#inv header .rv:first-child');
  if(orn&&!/^\d+$/.test(orn.textContent.trim())&&!document.querySelector('.ogk')){const w=document.createElement('div');w.className='ogk';w.innerHTML=orn.innerHTML;w.style.cssText='width:300px;margin:0 auto 6px;max-height:190px;display:flex;justify-content:center;align-items:flex-end';to.prepend(w);w.querySelectorAll('svg,img').forEach(e=>{e.style.maxHeight='190px';e.style.width='auto';e.style.maxWidth='300px';e.style.margin='0'})}
  document.querySelector('.e-seal span').innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2 0 3.6 1.1 5.4 3 1.8-1.9 3.4-3 5.4-3C21 5 23.1 8.6 21.6 11.9 19.5 16.4 12 21 12 21z"/></svg>';});
 await p.waitForTimeout(300);const png=`/tmp/og-${d}.png`;await p.screenshot({path:png});
 execFileSync('python3',['-c',`from PIL import Image;Image.open('${png}').convert('RGB').save('${d}/og.jpg',quality=84,optimize=True,progressive=True)`]);console.log(d)}
await b.close()})();
