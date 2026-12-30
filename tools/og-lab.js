// صورة المعاينة بالواتساب للتصاميم التفاعلية (lab/<التصميم>/og.jpg) 1200×630:
// شاشة البداية تبعت التصميم (بدون الأسماء التجريبية) جوّا تلفون، وجنبها "دعوتك وصلت".
// وكمان og-base.jpg: نفس الشي بدون كتابة، صفحة التجهيز بترسم عليه أسماء الزبون (صورة الواتساب لكل دعوة).
// التشغيل: python3 -m http.server 8765 (من مجلد المشروع) وبعدين node tools/og-lab.js [اسم التصميم]
// وبعدين python3 tools/lab_pages.py && python3 tools/gen.py (لرقم نسخة الصورة)
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const fs=require('fs');
const D={lantern:'افتح الشبابيك',door:'ادخل وشوف',scratch:'اكشط واكتشف',ticket:'تذكرتك جاهزة',story:'شوف القصة',candles:'طفّي الشموع',gift:'افتح الهدية',cap:'ارمِ الطاقية',scroll:'افتح الشهادة',baby:'فكّ الشريطة'};
const TMP=process.env.TMPDIR||'/tmp';
(async()=>{const b=await chromium.launch();
 const shot=await b.newPage({viewport:{width:400,height:840},deviceScaleFactor:2});
 const card=await b.newPage({viewport:{width:1200,height:630}});
 for(const d of (process.argv[2]?[process.argv[2]]:Object.keys(D))){
  await shot.goto(`http://localhost:8765/lab/${d}/?og`);await shot.waitForLoadState('networkidle');await shot.evaluate(()=>document.fonts.ready);await shot.waitForTimeout(1200);
  // الأسماء التجريبية بتنشال، عشان ما حدا يفكر إنها دعوة لغيره
  await shot.evaluate(()=>{for(const k of ['n','who','g','b','f'])document.querySelectorAll(`[data-f="${k}"]`).forEach(e=>e.textContent='');
   document.querySelectorAll('h1 i,h1 .w,.gate .gt').forEach(e=>{if(!e.textContent.replace(/[و\s🎁]|عندك هدية من|مبروك يا/g,''))e.style.visibility='hidden'});
   document.querySelectorAll('.demo').forEach(e=>e.remove())});
  await shot.waitForTimeout(200);const png=`${TMP}/og-lab-${d}.png`;await shot.screenshot({path:png});
  const img='data:image/png;base64,'+fs.readFileSync(png).toString('base64');
  await card.setContent(`<html dir="rtl"><head><link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Tajawal:wght@500;700&display=swap" rel="stylesheet"><style>
   body{margin:0;width:1200px;height:630px;display:flex;align-items:center;justify-content:center;gap:90px;background:radial-gradient(ellipse at 70% 40%,#2a1f12,#0b0908 70%);font-family:Tajawal,sans-serif;color:#f2e8d5}
   .ph{width:250px;height:525px;border-radius:40px;padding:10px;background:linear-gradient(160deg,#5a4626,#17120c 38%,#2e2416 70%,#4a3a22);box-shadow:0 0 0 1px #6b5330,0 30px 60px #000c;position:relative}
   .ph img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:31px;display:block}
   .vip{position:absolute;top:-14px;left:50%;transform:translateX(-50%);padding:6px 20px;border-radius:999px;background:linear-gradient(135deg,#f6e3a8,#c99a45 50%,#8a6424);color:#1a1206;font:800 16px Tajawal;letter-spacing:4px}
   .t{text-align:center}.t p{margin:0;font-size:30px;opacity:.8}.t h1{margin:6px 0 18px;font:700 96px/1.2 "Aref Ruqaa",serif;background:linear-gradient(135deg,#f6e3a8,#c99a45 45%,#f0d28a 60%,#8a6424);-webkit-background-clip:text;color:transparent}
   .t b{display:inline-block;padding:12px 30px;border-radius:999px;border:2px solid #c99a45;color:#f0d28a;font-size:28px}.k{margin-top:26px;font:700 40px "Aref Ruqaa",serif;color:#c99a45}
  </style></head><body><div class="ph"><span class="vip">VIP</span><img src="${img}"></div><div class="t"><p>اضغط لفتح الدعوة</p><h1>دعوتك وصلت</h1><b>${D[d]} ✨</b><div class="k">كرت</div></div></body></html>`);
  await card.evaluate(()=>document.fonts.ready);await card.waitForTimeout(500);
  const out=`${TMP}/og-lab-${d}-card.png`;await card.screenshot({path:out});
  execFileSync('python3',['-c',`from PIL import Image;Image.open('${out}').convert('RGB').save('lab/${d}/og.jpg',quality=84,optimize=True,progressive=True)`]);
  // og-base.jpg: نفس الكرت بس التلفون عاليمين والشمال فاضي، صفحة التجهيز بتكتب عليه أسماء الزبون
  await card.evaluate(()=>{document.querySelector('.t').remove();Object.assign(document.body.style,{justifyContent:'flex-start',paddingRight:'150px',boxSizing:'border-box'})});
  await card.waitForTimeout(200);await card.screenshot({path:out});
  execFileSync('python3',['-c',`from PIL import Image;Image.open('${out}').convert('RGB').save('lab/${d}/og-base.jpg',quality=86,optimize=True,progressive=True)`]);console.log(d)}
 await b.close()})();
