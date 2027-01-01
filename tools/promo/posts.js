// بوستات إنستغرام 1080×1350 ← reels/posts/ (مش للموقع). شغّل سيرفر: python3 -m http.server 8765
const {chromium}=require('playwright');
const B='http://localhost:8765/',OUT=__dirname+'/../../reels/posts/';
const LIST=[['01-intro','intro'],['02-how-1','how1'],['03-how-2','how2'],['04-how-3','how3'],['05-how-4','how4'],['06-how-5','how5'],
 ['07-weddings','wed'],['08-vip','vip','dark'],['09-guests','guests'],['10-song','song'],['11-birthdays','bday'],['12-graduation','grad'],['13-baby','baby'],['14-why','why','dark']];
(async()=>{
 const br=await chromium.launch(),ctx=await br.newContext({viewport:{width:1080,height:1350},deviceScaleFactor:1});
 await ctx.route('https://script.google.com/**',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({ok:true,ids:[],rows:[
  {n:'محمد العلي',s:'yes',c:4,t:Date.now()-3e6,m:'🎵 على دلعونا'},{n:'ريم وسامي',s:'yes',c:2,t:Date.now()-5e6,m:'🎵 عمرو دياب'},
  {n:'خالة سلمى',s:'yes',c:3,t:Date.now()-8e6},{n:'محمد العلي',s:'no',c:0,t:Date.now()-9e6},{n:'دار أبو خالد',s:'yes',c:5,t:Date.now()-12e6,m:'🎵 دبكة'},
  {n:'لينا',s:'yes',c:1,t:Date.now()-15e6},{n:'سيف',s:'no',c:0,t:Date.now()-2e7}]})}));
 const p0=await ctx.newPage();await p0.goto(B+'guests/');
 const I=await p0.evaluate(()=>KART.pack({g:'أحمد',b:'سارة',k:'حفل زفاف',e:'demo'}));await p0.close();
 const G=`guests/?s=noir&k=demo&i=${I}`;
 for(const [f,p,dark] of LIST.filter(x=>!process.argv[2]||x[0].includes(process.argv[2]))){
  const pg=await ctx.newPage();
  await pg.goto(`${B}tools/promo/posts.html?p=${p}${dark?'&dark=1':''}&g=${encodeURIComponent(G)}`);
  await pg.evaluate(()=>document.fonts.ready);await pg.evaluate(()=>ready());
  await pg.waitForTimeout(4500);await pg.evaluate(()=>scrollFrames());await pg.waitForTimeout(800);
  await pg.screenshot({path:OUT+f+'.png'});await pg.close();console.log(f)}
 await br.close()})();
