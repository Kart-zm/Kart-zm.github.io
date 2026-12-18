/* كرت — Business Card: رسم الكرت على canvas من القالب + معلومات الزبون.
   KBC.render(canvas, data, {base, logo}) ; data = {s,n,t,p,e,w,i,l,lb,lf,lg} */
window.KBC=(()=>{
const ICO={
 wa:{vb:32,f:1,d:'M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.5z'},
 mail:{vb:24,d:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-10 6L2 7'},
 web:{vb:24,d:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20'},
 map:{vb:24,d:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'},
 ig:{vb:24,d:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8zM17.5 6.5h.01'},
};
const GOLD=['#8f6218','#ffe9a8','#d9a63c','#7a5212'],SILV=['#7d8799','#ffffff','#b9c2d0','#6d7789'];
const PILL={c:'#ffffff',ic:'glyph',fg:'#f0c45a',glow:'rgba(255,196,96,.45)',tsh:'rgba(0,0,0,.55)'},QRW={light:'#ffffff',dark:'#111111'};
const T={
 1:{w:1672,h:941,med:{x:522,y:392,d:420,ring:['#6b3f1f','#f0cf86','#a8742f','#5a3519']},
    name:{x:522,y:688,s:54,c:'#3c2412'},title:{x:522,y:750,s:30,c:'#7a5532'},
    rows:{ix:1028,tx:1100,ys:[212,305,399,494],cap:27,c:'#33200f',max:1515,ic:'tile',tile:{s:62,r:13,bg:['#7a4b28','#4f2e16'],fg:'#f6e3c2'},
          lines:{x0:1083,x1:1478,ys:[258,350,443],c:'rgba(74,44,23,.28)'},sh:'rgba(255,250,240,.9)'},
    qr:{b:[1296,600,1473,775],r:9,light:'#f6eee0',q:[1302,606,1467,769],dark:'#34200f'}},
 2:{w:1536,h:1024,med:{x:528,y:352,d:390,ring:GOLD},
    name:{x:528,y:622,s:48,c:GOLD},title:{x:528,y:682,s:27,c:'#eadcbc'},
    rows:{ix:948,tx:1018,ys:[252,334,413,493],cap:25,c:'#faf3e2',max:1402,ic:'glyph',gs:44,fg:'#e6b84c',glow:'rgba(255,210,130,.35)'},
    qr:{b:[1199,569,1376,761],r:10,light:'#e2ba62',q:[1209,580,1366,750],dark:'#16110a'}},
 3:{w:1536,h:1024,med:{x:566,y:352,d:430,ring:['#a8641a','#ffe0a0','#ffb648','#8a4f12']},
    name:{x:566,y:650,s:50,c:['#ffe6a8','#ffb648','#d9851e']},title:{x:566,y:712,s:28,c:'#efe3ff'},
    rows:{ix:1026,tx:1100,ys:[247,333,418,509],cap:25.5,c:'#ffffff',max:1448,ic:'tile',tile:{s:62,r:13,bg:['#2a1747','#170c2c'],fg:'#ffc35a',bd:'#ffb648',glow:'rgba(176,47,201,.55)'},glow:'rgba(255,190,120,.3)'},
    qr:{b:[1092,592,1279,783],r:10,light:'#faf1e4',q:[1100,601,1271,775],dark:'#140e1e'}},
 4:{w:1672,h:941,med:{x:551,y:430,d:470,ring:SILV},
    name:{x:930,y:262,s:56,c:SILV,al:'left'},title:{x:930,y:330,s:28,c:'#d5dceb',al:'left'},bar:{x0:930,x1:1175,y:376,c:'#3b82f6'},
    rows:{ix:958,tx:1017,ys:[455,536,616,694],cap:23.5,c:'#f4f7fb',max:1316,ic:'glyph',gs:46,fg:'#dfe5ee',glow:'rgba(150,190,255,.3)'},
    qr:{b:[1333,572,1492,738],r:12,light:'#eceff4',q:[1342,580,1484,722],dark:'#0a1020',fin:'#1e50be'}},
 // 5–11: صفوف بكبسولات جاهزة بالقالب (L = [مركز الأيقونة x,y ، بداية النص، آخر النص])
 5:{w:1254,h:1254,lb:'d',med:{x:640,y:250,d:330,ring:GOLD},name:{x:640,y:482,s:60,c:GOLD,max:560},title:{x:640,y:548,s:32,c:'#eadcbc',max:560},
    rows:{L:[[665,693,728,985],[675,755,733,990],[680,815,737,995],[683,877,742,1000]],cap:24,...PILL,gs:32},
    qr:{b:[355,694,535,868],r:8,...QRW,q:[364,703,526,859]}},
 6:{w:1536,h:1024,lb:'d',med:{x:555,y:398,d:230,ring:GOLD},name:{x:560,y:548,s:46,c:GOLD,rot:-5,max:290},title:{x:563,y:604,s:26,c:'#eadcbc',rot:-5,max:290},
    n2:{x:930,y:830,s:50,c:GOLD,rot:-5,max:240},
    rows:{L:[[774,330,816,1005],[782,394,823,1012],[788,455,830,1020],[796,514,837,1028]],rot:-4.5,cap:21,...PILL,gs:25},
    qr:{b:[1072,312,1243,478],r:8,rot:-4.5,...QRW,q:[1080,320,1235,470]}},
 7:{w:1672,h:941,lb:'d',med:{x:585,y:360,d:330,ring:GOLD},name:{x:585,y:598,s:62,c:GOLD,max:500},title:{x:585,y:664,s:32,c:'#efe3ff',max:500},
    rows:{L:[[944,279,1009,1235],[952,365,1012,1240],[956,444,1015,1245],[956,526,1017,1245]],rot:2.5,cap:23,...PILL,gs:36},
    qr:{b:[1300,288,1497,497],r:8,...QRW,q:[1309,297,1488,488]}},
 8:{w:1536,h:1024,lb:'d',med:{x:890,y:195,d:240,ring:GOLD},name:{x:892,y:372,s:48,c:GOLD,max:440},title:{x:892,y:432,s:26,c:'#dfe8f6',max:440},
    n2:{x:847,y:964,s:34,c:GOLD,max:190},
    rows:{L:[[701,535,746,940],[707,592,754,950],[715,646,762,960],[721,705,769,970]],rot:-1,cap:20,...PILL,gs:25},
    qr:{b:[996,528,1168,684],r:8,...QRW,q:[1004,536,1160,676]}},
 9:{w:1536,h:1024,lb:'d',med:{x:465,y:400,d:350,ring:GOLD},name:{x:1085,y:292,s:50,c:'#3c2412',rot:-3,max:420},title:{x:1087,y:356,s:28,c:'#7a5532',rot:-3,max:420},
    seal:{x:1108,y:562,s:54,c:['#6e430c','#f6d58a','#9a6a1c']},
    rows:{L:[[446,682,504,760],[441,744,500,790],[435,803,495,790]],rot:1.5,cap:21,...PILL,gs:28},
    qr:{b:[170,651,335,812],r:8,...QRW,q:[178,659,327,804]}},
 10:{w:1672,h:941,lb:'d',med:{x:515,y:280,d:300,ring:GOLD},name:{x:515,y:478,s:56,c:GOLD,max:460},title:{x:515,y:540,s:28,c:'#eadcbc',max:460},
    rows:{L:[[896,229,969,1235],[896,315,969,1235],[896,396,969,1235],[896,475,969,1235]],cap:22,...PILL,gs:32},
    qr:{b:[1310,298,1508,508],r:8,...QRW,q:[1319,307,1499,499]}},
 11:{w:1672,h:941,lb:'d',med:{x:632,y:360,d:330,ring:GOLD},name:{x:632,y:600,s:62,c:GOLD,max:450},title:{x:632,y:668,s:32,c:'#eadcbc',max:450},
    rows:{L:[[964,289,1020,1255],[970,363,1024,1258],[974,439,1028,1262],[978,519,1031,1265]],rot:2,cap:24,...PILL,gs:31},
    qr:{b:[1345,287,1519,476],r:8,...QRW,q:[1353,295,1511,468]}}
};
const AR=/[\u0600-\u06FF]/,V=4;
const digits=s=>String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g,'');
function intl(p){let d=digits(p).replace(/^\+/,'').replace(/^00/,'');if(/^07\d{8}$/.test(d))d='962'+d.slice(1);if(/^7\d{8}$/.test(d))d='962'+d;return d}
function fmtPhone(p){const d=intl(p);if(/^9627\d{8}$/.test(d))return '+962 '+d.slice(3,5)+' '+d.slice(5,8)+' '+d.slice(8);return d?'+'+d:''}
function rows(D){const r=[];if(D.p)r.push(['wa',fmtPhone(D.p)]);if(D.e)r.push(['mail',D.e]);if(D.w)r.push(['web',String(D.w).replace(/^https?:\/\//,'').replace(/\/$/,'')]);
 if(D.i)r.push(['ig','@'+String(D.i).replace(/^@/,'').replace(/^https?:\/\/(www\.)?instagram\.com\//,'').replace(/\/.*$/,'')]);if(D.l)r.push(['map',D.l]);return r}
function grad(x,c,x0,y0,x1,y1){if(typeof c==='string')return c;const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((s,i)=>g.addColorStop(i/(c.length-1),s));return g}
function fit(x,txt,font,size,max){let s=size;x.font=font(s);while(s>10&&x.measureText(txt).width>max){s-=1;x.font=font(s)}return s}
function icon(x,k,cx,cy,sz,col,lw){const I=ICO[k],p=new Path2D(I.d),sc=sz/I.vb;x.save();x.translate(cx-sz/2,cy-sz/2);x.scale(sc,sc);
 if(I.f){x.fillStyle=col;x.fill(p)}else{x.strokeStyle=col;x.lineWidth=lw/sc;x.lineCap='round';x.lineJoin='round';x.stroke(p)}x.restore()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function initials(n){const w=String(n||'').replace(/^(م\.|د\.|أ\.|المحامي|المهندس|الدكتور|Dr\.?|Eng\.?)\s*/i,'').trim().split(/\s+/).filter(Boolean);
 if(!w.length)return '';if(AR.test(w[0]))return w[0][0]==='ه'?'هـ':w[0][0];return (w[0][0]+(w[1]?w[1][0]:'')).toUpperCase()}
function mecard(D){const e=s=>String(s).replace(/([\\;,:"])/g,'\\$1');let s='MECARD:N:'+e(D.n||'')+';';if(D.p)s+='TEL:+'+intl(D.p)+';';if(D.e)s+='EMAIL:'+e(D.e)+';';
 if(D.w)s+='URL:'+e(/^https?:/.test(D.w)?D.w:'https://'+D.w)+';';return s+';'}
const cache={};
const logoURL=id=>'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w700';
// اللوجو بـ CORS أول (عشان نقدر ننزّل صورة الكرت)، وإذا ما زبط بدونه
function logoImg(id){const ld=c=>new Promise((ok,no)=>{const i=new Image();if(c)i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=no;i.src=logoURL(id)});return ld(1).catch(()=>ld(0))}
// حفظ صورة: على الموبايل بنفتح قائمة المشاركة (فيها "حفظ الصورة")، وعلى الكمبيوتر تنزيل عادي. لازم تنادى مباشرة من الكبسة والـ blob جاهز
function saveImg(blob,name){const f=new File([blob],name,{type:blob.type||'image/jpeg'});
 if(navigator.canShare&&navigator.share&&/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).then(()=>1,e=>e&&e.name==='AbortError'?0:dl());
 return Promise.resolve(dl());function dl(){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return 1}}
// اسم الملف: الاسم إذا بالإنجليزي، وإلا business-card (بعض المتصفحات بتخرب الأسماء العربية)
const fileName=n=>{n=String(n||'').replace(/[^A-Za-z0-9 _-]/g,'').trim().replace(/\s+/g,'-');return (n?n+'-':'')+'business-card.jpg'};
const toBlob=cv=>new Promise((ok,no)=>{try{cv.toBlob(b=>b?ok(b):no(new Error('blob')),'image/jpeg',.92)}catch(e){no(e)}});
function img(src){return cache[src]||(cache[src]=new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=no;i.src=src}))}
const rad=d=>(d||0)*Math.PI/180;
const nRows=t=>t.rows.L?t.rows.L.length:t.rows.ys.length;
// o.disp=true: نسخة العرض (لوجو كرت بالقالب d) ؛ o.qr: نص الـ QR بدل جهة الاتصال
async function render(cv,D,o={}){if(o.logo===undefined&&D.lg)o.logo=await logoImg(D.lg).catch(()=>null);
 const k=T[D.s]?D.s:1,t=T[k],base=o.base||'',disp=!!o.disp;
 await Promise.all(['500 20px "Open Sans"','700 20px "Open Sans"','800 20px Tajawal','700 20px Tajawal','500 20px Tajawal'].map(f=>document.fonts.load(f).catch(()=>0)));
 const bg=await img(base+(o.tpl||'assets/bc/'+(disp?'d':'t')+k+'.jpg?v='+V));
 cv.width=t.w;cv.height=t.h;const x=cv.getContext('2d');x.drawImage(bg,0,0);
 const dark=(D.lb||t.lb)==='d';
 // text helper (centered/left, rotation)
 const tx=(st,txt,w)=>{if(!st||!txt)return;const ar=AR.test(txt),al=st.al||'center';x.save();x.translate(st.x,st.y);x.rotate(rad(st.rot));x.direction=ar?'rtl':'ltr';x.textAlign=al;x.textBaseline='middle';
  const max=st.max||(al==='center'?Math.min(620,(Math.min(st.x,t.w-st.x)-40)*2):380);const s=fit(x,txt,z=>w+' '+z+'px '+(ar||w>700?'Tajawal':'"Open Sans"'),st.s,max);
  const tw=x.measureText(txt).width,x0=al==='center'?-tw/2:0;if(st.sh){x.fillStyle=st.sh;x.fillText(txt,0,1.5)}x.fillStyle=grad(x,st.c,x0,-s/2,x0+tw,s/2);x.fillText(txt,0,0);x.restore()};
 if(!disp){
  // medallion
  const m=t.med,R=m.d/2;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=36;x.shadowOffsetY=14;x.beginPath();x.arc(m.x,m.y,R,0,7);x.fillStyle=grad(x,m.ring,m.x-R,m.y-R,m.x+R,m.y+R);x.fill();x.restore();
  const ir=R-Math.max(7,R*.045);x.beginPath();x.arc(m.x,m.y,ir,0,7);
  const ig=x.createRadialGradient(m.x-ir*.3,m.y-ir*.35,ir*.1,m.x,m.y,ir);
  if(dark){ig.addColorStop(0,'#2b2620');ig.addColorStop(1,'#0c0b0a')}else{ig.addColorStop(0,'#ffffff');ig.addColorStop(1,'#efe9df')}
  x.fillStyle=ig;x.fill();
  if(o.logo){x.save();x.beginPath();x.arc(m.x,m.y,ir,0,7);x.clip();const L=o.logo,cover=D.lf==='c';
   const sc=cover?Math.max(2*ir/L.width,2*ir/L.height):Math.min(1.42*ir/L.width,1.42*ir/L.height);const w=L.width*sc,h=L.height*sc;x.drawImage(L,m.x-w/2,m.y-h/2,w,h);x.restore()}
  else{const s=initials(D.n);if(s){const ar=AR.test(s);x.fillStyle=dark?'#e8c46a':'#5a3a1c';x.textAlign='center';x.textBaseline='middle';x.direction=ar?'rtl':'ltr';
   x.font=(ar?'800 ':'700 ')+Math.round(ir*(ar?.95:.72))+'px '+(ar?'Tajawal':'"Open Sans"');x.fillText(s,m.x,m.y+(ar?ir*.08:ir*.02))}}
  tx(t.name,D.n,800);tx(t.title,D.t,500);tx(t.n2,D.n,800);
  if(t.seal){const s=initials(D.n);if(s){const ar=AR.test(s);x.save();x.textAlign='center';x.textBaseline='middle';x.font=(ar?'800 ':'700 ')+t.seal.s+'px '+(ar?'Tajawal':'"Open Sans"');
   x.shadowColor='rgba(60,30,0,.6)';x.shadowBlur=3;x.shadowOffsetY=2;x.fillStyle=grad(x,t.seal.c,t.seal.x-30,t.seal.y-30,t.seal.x+30,t.seal.y+30);x.fillText(s,t.seal.x,t.seal.y+(ar?5:1));x.restore()}}
  if(t.bar){const g=x.createLinearGradient(t.bar.x0,0,t.bar.x1,0);g.addColorStop(0,t.bar.c);g.addColorStop(.6,'#9fc4ff');g.addColorStop(1,t.bar.c);x.fillStyle=g;rr(x,t.bar.x0,t.bar.y-3,t.bar.x1-t.bar.x0,6,3);x.fill()}
 }
 // rows
 const r=t.rows,L=r.L||r.ys.map(y=>[r.ix,y,r.tx,r.max]),n=disp&&t.dn?t.dn:L.length,list=rows(D).slice(0,n),rot=rad(r.rot);
 const FF=ar=>z=>'500 '+z+'px '+(ar?'Tajawal':'"Open Sans"');
 // نفس حجم الخط لكل الصفوف (أصغر حجم بيوسع)
 const F0=list.reduce((m,[k2,v],i)=>{const ar=AR.test(v),[ix,iy,X0,X1]=L[i];return Math.min(m,fit(x,v,FF(ar),r.cap/.714*(ar?.92:1),(X1-X0)/Math.cos(rot))/(ar?.92:1))},r.cap/.714);const F0c=Math.max(F0,r.cap/.714*.8);
 list.forEach(([k2,v],i)=>{const [ix,iy,X0,X1]=L[i];
  if(r.ic==='tile'){const s=r.tile.s,a=ix-s/2,b=iy-s/2;x.save();x.shadowColor=r.tile.glow||'rgba(60,30,10,.35)';x.shadowBlur=r.tile.glow?16:8;x.shadowOffsetY=r.tile.glow?0:3;
    rr(x,a,b,s,s,r.tile.r);x.fillStyle=grad(x,r.tile.bg,a,b,a+s,b+s);x.fill();x.restore();if(r.tile.bd){rr(x,a+1,b+1,s-2,s-2,r.tile.r);x.strokeStyle=r.tile.bd;x.lineWidth=2.5;x.stroke()}
    icon(x,k2,ix,iy,s*.58,r.tile.fg,2.2)}
  else{x.save();if(r.glow){x.shadowColor=r.glow;x.shadowBlur=10}x.translate(ix,iy);x.rotate(rot);icon(x,k2,0,0,r.gs,r.fg,2.1);x.restore()}
  const ar=AR.test(v),ty=iy+(X0-ix)*Math.tan(rot);x.save();x.translate(X0,ty);x.rotate(rot);x.direction=ar?'rtl':'ltr';x.textAlign='left';x.textBaseline='alphabetic';
  const fs=Math.min(fit(x,v,FF(ar),r.cap/.714*(ar?.92:1),(X1-X0)/Math.cos(rot)),F0c*(ar?.92:1));x.font=FF(ar)(fs);
  const by=ar?fs*.33:r.cap/2;if(r.sh){x.fillStyle=r.sh;x.fillText(v,0,by+1.2)}if(r.tsh){x.shadowColor=r.tsh;x.shadowBlur=4;x.shadowOffsetY=1.5}else if(r.glow){x.shadowColor=r.glow;x.shadowBlur=8}x.fillStyle=r.c;x.fillText(v,0,by);x.restore()});
 if(r.lines)r.lines.ys.slice(0,Math.max(0,list.length-1)).forEach(y=>{x.fillStyle=r.lines.c;x.fillRect(r.lines.x0,y,r.lines.x1-r.lines.x0,1.6)});
 // QR (جهة الاتصال)
 const q=t.qr,cx=(q.b[0]+q.b[2])/2,cy=(q.b[1]+q.b[3])/2;x.save();x.translate(cx,cy);x.rotate(rad(q.rot));
 rr(x,q.b[0]-cx,q.b[1]-cy,q.b[2]-q.b[0],q.b[3]-q.b[1],q.r);x.fillStyle=q.light;x.fill();
 if(window.qrcode){qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const Q=qrcode(0,'M');Q.addData(o.qr||mecard(D),'Byte');Q.make();const N=Q.getModuleCount();
  const [a,b,c,d]=q.q,cs=Math.min(c-a,d-b)/N,ox=a-cx+((c-a)-cs*N)/2,oy=b-cy+((d-b)-cs*N)/2;x.fillStyle=q.dark;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(Q.isDark(i,j))x.fillRect(ox+j*cs-.25,oy+i*cs-.25,cs+.5,cs+.5);
  if(q.fin){x.fillStyle=q.fin;[[0,0],[0,N-7],[N-7,0]].forEach(([R2,C])=>x.fillRect(ox+(C+2)*cs,oy+(R2+2)*cs,cs*3,cs*3))}}
 x.restore();
 return cv}
// بيانات الرابط: JSON → base64url
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const NAMES={1:'Ivory',2:'Black Gold',3:'Violet',4:'Navy Silver',5:'Royal Round',6:'Gift Box',7:'Neon Glass',8:'Smart Phone',9:'Golden Envelope',10:'Crystal',11:'Gold Glass'};
// الاسم بالعربي لكل ستايل
const AR_NAMES={1:'كريمي وبني',2:'أسود وذهبي',3:'بنفسجي وذهبي',4:'كحلي وفضي',5:'الدائرة الملكية',6:'علبة الهدية',7:'زجاج نيون',8:'شاشة الموبايل',9:'الظرف الذهبي',10:'الكريستال',11:'الزجاج الذهبي'};
const KEYS=Object.keys(T).map(Number);
return {logoURL,saveImg,fileName,toBlob,render,rows,nRows,fmtPhone,intl,mecard,enc,dec,T,NAMES,AR_NAMES,KEYS,img,V}})();
