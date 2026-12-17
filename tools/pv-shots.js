const {chromium}=require('playwright');const fs=require('fs');const vm=require('vm');
const ctx={window:{},document:{},IntersectionObserver:function(){},ResizeObserver:function(){}};
let src=fs.readFileSync('assets/home-data.js','utf8');
const H=vm.runInNewContext(src.replace(/^\s*(const|var|let)\s+(\w+)\s*=/m,'$2='),ctx)||ctx;
const g=Object.values(ctx).find(v=>v&&v.cats)||H;const items=new Map();
g.cats.forEach(c=>c.items.forEach(x=>{if(!x.img)items.set(x.d,x.src)}));
const only=process.env.K?process.env.K.split(','):null;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:845}});
await p.route(/script\.google\.com/,r=>r.abort());
for(const [d,s] of items){if(only&&!only.includes(d))continue;
 try{await p.goto('http://localhost:8765/'+s,{timeout:20000,waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);
 await p.evaluate(()=>document.querySelectorAll('video').forEach(v=>v.pause()));
 await p.screenshot({path:`${process.env.O}/${d}.png`});console.log('ok',d)}catch(e){console.log('FAIL',d,e.message.slice(0,80))}}
await b.close()})();
