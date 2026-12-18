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
    qr:{b:[1333,572,1492,738],r:12,light:'#eceff4',q:[1342,580,1484,722],dark:'#0a1020',fin:'#1e50be'}}
};
const AR=/[\u0600-\u06FF]/;
const digits=s=>String(s||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\d+]/g,'');
function intl(p){let d=digits(p).replace(/^\+/,'').replace(/^00/,'');if(/^07\d{8}$/.test(d))d='962'+d.slice(1);if(/^7\d{8}$/.test(d))d='962'+d;return d}
function fmtPhone(p){const d=intl(p);if(/^9627\d{8}$/.test(d))return '+962 '+d.slice(3,5)+' '+d.slice(5,8)+' '+d.slice(8);return d?'+'+d:''}
function rows(D){const r=[];if(D.p)r.push(['wa',fmtPhone(D.p)]);if(D.e)r.push(['mail',D.e]);if(D.w)r.push(['web',String(D.w).replace(/^https?:\/\//,'').replace(/\/$/,'')]);
 if(D.i)r.push(['ig','@'+String(D.i).replace(/^@/,'').replace(/^https?:\/\/(www\.)?instagram\.com\//,'').replace(/\/.*$/,'')]);if(D.l)r.push(['map',D.l]);return r.slice(0,4)}
function grad(x,c,x0,y0,x1,y1){if(typeof c==='string')return c;const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((s,i)=>g.addColorStop(i/(c.length-1),s));return g}
function fit(x,txt,font,size,max){let s=size;x.font=font(s);while(s>10&&x.measureText(txt).width>max){s-=1;x.font=font(s)}return s}
function icon(x,k,cx,cy,sz,col,lw){const I=ICO[k],p=new Path2D(I.d),sc=sz/I.vb;x.save();x.translate(cx-sz/2,cy-sz/2);x.scale(sc,sc);
 if(I.f){x.fillStyle=col;x.fill(p)}else{x.strokeStyle=col;x.lineWidth=lw/sc;x.lineCap='round';x.lineJoin='round';x.stroke(p)}x.restore()}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function initials(n){const w=String(n||'').replace(/^(م\.|د\.|أ\.|المحامي|المهندس|الدكتور|Dr\.?|Eng\.?)\s*/i,'').trim().split(/\s+/).filter(Boolean);
 if(!w.length)return '';if(AR.test(w[0]))return w[0][0];return (w[0][0]+(w[1]?w[1][0]:'')).toUpperCase()}
function mecard(D){const e=s=>String(s).replace(/([\\;,:"])/g,'\\$1');let s='MECARD:N:'+e(D.n||'')+';';if(D.p)s+='TEL:+'+intl(D.p)+';';if(D.e)s+='EMAIL:'+e(D.e)+';';
 if(D.w)s+='URL:'+e(/^https?:/.test(D.w)?D.w:'https://'+D.w)+';';return s+';'}
const cache={};
const logoURL=id=>'https://drive.google.com/thumbnail?id='+encodeURIComponent(id)+'&sz=w700';
function logoImg(id){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=logoURL(id)})}
function img(src){return cache[src]||(cache[src]=new Promise((ok,no)=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=no;i.src=src}))}
async function render(cv,D,o={}){if(o.logo===undefined&&D.lg)o.logo=await logoImg(D.lg).catch(()=>null);
 const t=T[D.s]||T[1],base=o.base||'';
 await Promise.all(['500 20px "Open Sans"','800 20px Tajawal','700 20px Tajawal'].map(f=>document.fonts.load(f).catch(()=>0)));
 const bg=await img(base+'assets/bc/t'+(T[D.s]?D.s:1)+'.jpg?v=1');
 cv.width=t.w;cv.height=t.h;const x=cv.getContext('2d');x.drawImage(bg,0,0);
 // medallion
 const m=t.med,R=m.d/2;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=36;x.shadowOffsetY=14;x.beginPath();x.arc(m.x,m.y,R,0,7);x.fillStyle=grad(x,m.ring,m.x-R,m.y-R,m.x+R,m.y+R);x.fill();x.restore();
 const ir=R-9,dark=D.lb==='d';x.beginPath();x.arc(m.x,m.y,ir,0,7);
 const ig=x.createRadialGradient(m.x-ir*.3,m.y-ir*.35,ir*.1,m.x,m.y,ir);
 if(dark){ig.addColorStop(0,'#2b2620');ig.addColorStop(1,'#0c0b0a')}else{ig.addColorStop(0,'#ffffff');ig.addColorStop(1,'#efe9df')}
 x.fillStyle=ig;x.fill();
 if(o.logo){x.save();x.beginPath();x.arc(m.x,m.y,ir,0,7);x.clip();const L=o.logo,cover=D.lf==='c';
  const sc=cover?Math.max(2*ir/L.width,2*ir/L.height):Math.min(1.42*ir/L.width,1.42*ir/L.height);const w=L.width*sc,h=L.height*sc;x.drawImage(L,m.x-w/2,m.y-h/2,w,h);x.restore()}
 else{const s=initials(D.n);if(s){const ar=AR.test(s);x.fillStyle=dark?'#e8c46a':'#5a3a1c';x.textAlign='center';x.textBaseline='middle';x.direction=ar?'rtl':'ltr';
  x.font=(ar?'800 ':'700 ')+Math.round(ir*(ar?.95:.72))+'px '+(ar?'Tajawal':'"Open Sans"');x.fillText(s,m.x,m.y+(ar?ir*.08:ir*.02))}}
 // name + title
 const tx=(st,txt,w)=>{if(!txt)return;const ar=AR.test(txt),al=st.al||'center';x.direction=ar?'rtl':'ltr';x.textAlign=al;x.textBaseline='middle';
  const max=al==='center'?Math.min(st.max||620,(Math.min(st.x,t.w-st.x)-40)*2):380;const s=fit(x,txt,z=>w+' '+z+'px Tajawal',st.s,max);
  const tw=x.measureText(txt).width,x0=al==='center'?st.x-tw/2:st.x;x.fillStyle=grad(x,st.c,x0,st.y-s/2,x0+tw,st.y+s/2);x.fillText(txt,st.x,st.y)};
 tx(t.name,D.n,800);tx(t.title,D.t,500);
 if(t.bar){const g=x.createLinearGradient(t.bar.x0,0,t.bar.x1,0);g.addColorStop(0,t.bar.c);g.addColorStop(.6,'#9fc4ff');g.addColorStop(1,t.bar.c);x.fillStyle=g;rr(x,t.bar.x0,t.bar.y-3,t.bar.x1-t.bar.x0,6,3);x.fill()}
 // rows
 const r=t.rows,list=rows(D);x.textAlign='left';x.textBaseline='alphabetic';
 list.forEach(([k,v],i)=>{const y=r.ys[i];
  if(r.ic==='tile'){const s=r.tile.s,a=r.ix-s/2,b=y-s/2;x.save();x.shadowColor=r.tile.glow||'rgba(60,30,10,.35)';x.shadowBlur=r.tile.glow?16:8;x.shadowOffsetY=r.tile.glow?0:3;
    rr(x,a,b,s,s,r.tile.r);x.fillStyle=grad(x,r.tile.bg,a,b,a+s,b+s);x.fill();x.restore();if(r.tile.bd){rr(x,a+1,b+1,s-2,s-2,r.tile.r);x.strokeStyle=r.tile.bd;x.lineWidth=2.5;x.stroke()}
    icon(x,k,r.ix,y,s*.58,r.tile.fg,2.2)}
  else{x.save();if(r.glow){x.shadowColor=r.glow;x.shadowBlur=10}icon(x,k,r.ix,y,r.gs,r.fg,2.1);x.restore()}
  const ar=AR.test(v);x.direction=ar?'rtl':'ltr';x.textAlign='left';const fs=fit(x,v,z=>(ar?'500 ':'500 ')+z+'px '+(ar?'Tajawal':'"Open Sans"'),r.cap/.714*(ar?.92:1),r.max-r.tx);
  const by=y+(ar?fs*.33:r.cap/2);x.save();if(r.sh){x.fillStyle=r.sh;x.fillText(v,r.tx,by+1.2)}if(r.glow){x.shadowColor=r.glow;x.shadowBlur=8}x.fillStyle=r.c;x.fillText(v,r.tx,by);x.restore()});
 if(r.lines)r.lines.ys.slice(0,Math.max(0,list.length-1)).forEach(y=>{x.fillStyle=r.lines.c;x.fillRect(r.lines.x0,y,r.lines.x1-r.lines.x0,1.6)});
 // QR (contact card)
 const q=t.qr;rr(x,q.b[0],q.b[1],q.b[2]-q.b[0],q.b[3]-q.b[1],q.r);x.fillStyle=q.light;x.fill();
 if(window.qrcode){qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const Q=qrcode(0,'M');Q.addData(mecard(D),'Byte');Q.make();const n=Q.getModuleCount();
  const [a,b,c,d]=q.q,cs=Math.min(c-a,d-b)/n,ox=a+((c-a)-cs*n)/2,oy=b+((d-b)-cs*n)/2;x.fillStyle=q.dark;
  for(let rr2=0;rr2<n;rr2++)for(let cc=0;cc<n;cc++)if(Q.isDark(rr2,cc))x.fillRect(ox+cc*cs-.25,oy+rr2*cs-.25,cs+.5,cs+.5);
  if(q.fin){x.fillStyle=q.fin;[[0,0],[0,n-7],[n-7,0]].forEach(([R2,C])=>x.fillRect(ox+(C+2)*cs,oy+(R2+2)*cs,cs*3,cs*3))}}
 return cv}
// بيانات الرابط: JSON → base64url
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/')))));
const NAMES={1:'Ivory',2:'Black Gold',3:'Violet',4:'Navy Silver'};
return {logoURL,render,rows,fmtPhone,intl,mecard,enc,dec,T,NAMES,img}})();
