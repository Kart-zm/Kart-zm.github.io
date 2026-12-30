// Drawn scenery for the invitation: balcony (s0), linen (s1), night sky (s2), and the embroidery chart.
export const W=900,H=1948,CELL=16,COLS=45,ROWS=55;
export let L={},stars=[];export let stitches=[];const GX=0,GY=0;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,b)=>cl((t-a)/(b-a)),out=x=>1-Math.pow(1-x,3);
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let rnd;
function lin(g,y0,y1,st){const l=g.createLinearGradient(0,y0,0,y1);st.forEach(([o,c])=>l.addColorStop(o,c));return l}
const hx=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),x=p(a),y=p(b);return`rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*k))})`};
function cypress(g,x,y,h,c,c2){const w=h*.16;g.fillStyle=c;g.beginPath();g.moveTo(x,y-h);g.bezierCurveTo(x+w,y-h*.55,x+w*1.2,y-h*.1,x+w*.35,y);g.lineTo(x-w*.35,y);g.bezierCurveTo(x-w*1.2,y-h*.1,x-w,y-h*.55,x,y-h);g.fill();g.strokeStyle=c2;g.lineWidth=Math.max(1,h/90);for(let i=0;i<h/7;i++){const u=rnd(),yy=y-h*(.05+u*.8),ww=w*.75*(1-u*.8);const xx=x+(rnd()*1.2-.9)*ww;g.beginPath();g.moveTo(xx,yy);g.quadraticCurveTo(xx+3,yy-h*.03,xx+1,yy-h*.07);g.stroke()}}
// terraced stone houses on a hill
function hill(g,base,amp,ph,scale,wall,shade,far,night){const top=x=>base-amp*(.5+.5*Math.sin(x/W*3.4+ph))-amp*.25*Math.sin(x/W*8+ph*2);
 g.fillStyle=far;g.beginPath();g.moveTo(-5,H+5);for(let x=-5;x<=W+5;x+=6)g.lineTo(x,top(x)+16*scale);g.lineTo(W+5,H+5);g.fill();
 for(let row=0;row<6;row++){let x=-60+rnd()*40;while(x<W+20){const w=(46+rnd()*54)*scale,h=(42+rnd()*50)*scale,y=top(x+w/2)+row*46*scale+rnd()*14;
  const k=rnd()*.35+row*.05;g.fillStyle=hx(wall,shade,k);g.fillRect(x,y-h,w,h+60*scale);g.fillStyle=hx(wall,shade,.75);g.fillRect(x+w*.72,y-h,w*.28,h+60*scale);g.fillStyle=hx(wall,'#ffffff',.25);g.fillRect(x-2,y-h-3*scale,w+4,5*scale);
  if(rnd()<.18){g.fillStyle=hx(wall,shade,.2);g.beginPath();g.arc(x+w*.4,y-h,w*.24,Math.PI,0);g.fill()}
  const n=1+Math.floor(rnd()*3);for(let i=0;i<n;i++){const wx=x+w*(.1+i*.21),wy=y-h*(.72),ww=w*.11,wh=h*.3;const lit=rnd()<(night?.62:.42);g.fillStyle=lit?(night?'#ffc766':'#ffdf9c'):hx(shade,'#201820',.45);g.beginPath();g.moveTo(wx,wy+wh);g.lineTo(wx,wy);g.arc(wx+ww/2,wy,ww/2,Math.PI,0);g.lineTo(wx+ww,wy+wh);g.fill();if(lit&&night){const q=g.createRadialGradient(wx+ww/2,wy,0,wx+ww/2,wy,30*scale);q.addColorStop(0,'rgba(255,180,80,.4)');q.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=q;g.fillRect(wx-40,wy-40,90,90)}}
  x+=w*(.8+rnd()*.35)}
  for(let i=0;i<3;i++){const cx=rnd()*W;cypress(g,cx,top(cx)+row*46*scale+30*scale,(70+rnd()*50)*scale,night?'#0f1a2c':'#4c5b3f',night?'#1c2b40':'#7c8456')}}}
function couple(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);
 // groom (from behind)
 g.fillStyle='#1d1d2b';g.beginPath();g.moveTo(18,-196);g.quadraticCurveTo(24,-206,44,-206);g.quadraticCurveTo(66,-206,72,-194);g.quadraticCurveTo(80,-150,76,-100);g.lineTo(70,-96);g.lineTo(72,0);g.lineTo(50,0);g.lineTo(46,-86);g.lineTo(42,0);g.lineTo(20,0);g.lineTo(18,-100);g.quadraticCurveTo(14,-150,18,-196);g.fill();
 g.strokeStyle='#33344a';g.lineWidth=2;g.beginPath();g.moveTo(46,-196);g.lineTo(46,-96);g.stroke();
 g.fillStyle='#fff';g.fillRect(37,-212,16,6);g.fillStyle='#c99877';g.fillRect(38,-222,14,12);g.fillStyle='#241a18';g.beginPath();g.ellipse(45,-234,14,17,0,0,7);g.fill();
 // bride
 const d=g.createLinearGradient(-110,0,20,0);d.addColorStop(0,'#e6cfc0');d.addColorStop(.45,'#fffaf2');d.addColorStop(1,'#ecd8ca');g.fillStyle=d;g.beginPath();g.moveTo(-34,-186);g.lineTo(-4,-186);g.quadraticCurveTo(-2,-150,-8,-132);g.bezierCurveTo(6,-90,18,-40,22,0);g.quadraticCurveTo(-40,16,-150,6);g.bezierCurveTo(-90,-20,-52,-80,-32,-132);g.quadraticCurveTo(-38,-160,-34,-186);g.fill();
 g.strokeStyle='rgba(190,150,130,.45)';g.lineWidth=1.6;for(let i=0;i<8;i++){g.beginPath();g.moveTo(-26+i*2.4,-126);g.quadraticCurveTo(-50+i*8,-60,-112+i*17,4);g.stroke()}
 g.strokeStyle='#d2a384';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(-6,-182);g.quadraticCurveTo(8,-160,20,-140);g.stroke();
 g.fillStyle='#d2a384';g.fillRect(-25,-204,11,20);g.fillStyle='#3a241d';g.beginPath();g.ellipse(-19,-216,13,16,0,0,7);g.fill();g.beginPath();g.arc(-20,-206,10,0,7);g.fill();
 g.fillStyle='rgba(255,252,246,.6)';g.beginPath();g.moveTo(-20,-226);g.bezierCurveTo(-46,-190,-60,-90,-130,2);g.lineTo(-44,6);g.bezierCurveTo(-26,-80,-14,-150,-12,-222);g.fill();
 g.fillStyle='#fff';for(let i=0;i<5;i++){g.beginPath();g.arc(-29+i*4.6,-222-Math.sin(i/4*3.14)*4,3,0,7);g.fill()}
 g.restore()}
export function jasmine(g,x,y,s,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);for(let i=0;i<5;i++){g.rotate(Math.PI*.4);g.fillStyle='#fffaf0';g.beginPath();g.moveTo(0,0);g.bezierCurveTo(8,-6,9,-20,0,-27);g.bezierCurveTo(-9,-20,-8,-6,0,0);g.fill();g.strokeStyle='rgba(190,160,140,.5)';g.lineWidth=1;g.beginPath();g.moveTo(0,-4);g.lineTo(0,-18);g.stroke()}g.fillStyle='#e9b64c';g.beginPath();g.arc(0,0,3.6,0,7);g.fill();g.restore()}
export function initPage(r){rnd=r;let c,g;
 // section 0: golden-hour balcony
 [c,g]=mk();g.fillStyle=lin(g,0,1100,[[0,'#6d8fa6'],[.35,'#d9a58e'],[.62,'#f3bd84'],[1,'#fbe0ae']]);g.fillRect(0,0,W,H);
 {const q=g.createRadialGradient(610,800,10,610,800,430);q.addColorStop(0,'rgba(255,250,220,1)');q.addColorStop(.13,'rgba(255,240,190,.95)');q.addColorStop(.16,'rgba(255,225,160,.55)');q.addColorStop(1,'rgba(255,210,140,0)');g.fillStyle=q;g.fillRect(0,300,W,1000)}
 for(let i=0;i<7;i++){g.fillStyle=`rgba(255,235,215,${.1+rnd()*.13})`;const y=470+i*48,x=rnd()*W;for(let k=0;k<7;k++){g.beginPath();g.ellipse(x+(k-3)*70,y+rnd()*12,80,7+rnd()*9,0,0,7);g.fill()}}
 g.strokeStyle='#57475a';g.lineWidth=3;for(let i=0;i<7;i++){const x=170+i*34+rnd()*20,y=560+rnd()*90;g.beginPath();g.moveTo(x-11,y-5);g.quadraticCurveTo(x-4,y-7,x,y);g.quadraticCurveTo(x+5,y-8,x+12,y-6);g.stroke()}
 hill(g,1010,90,1.0,.55,'#e2b494','#b07f7c','#cf9f86',0);g.fillStyle='rgba(250,205,150,.32)';g.fillRect(0,800,W,700);
 hill(g,1170,110,3.3,.95,'#f0d2a2','#b07a5e','#c49a74',0);
 // terrace
 g.fillStyle=lin(g,1500,H,[[0,'#ecd3a8'],[1,'#c9a478']]);g.fillRect(0,1500,W,H);g.strokeStyle='rgba(130,90,60,.4)';g.lineWidth=2.5;for(let i=-9;i<20;i++){g.beginPath();g.moveTo(W/2+(i-5)*70,1500);g.lineTo(W/2+(i-5)*190,H);g.stroke()}for(const y of[1530,1572,1630,1710,1820]){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 g.fillStyle='#f3dfb8';g.fillRect(0,1385,W,24);g.fillRect(0,1490,W,20);for(let x=10;x<W;x+=46){g.beginPath();g.moveTo(x+8,1409);g.bezierCurveTo(x-4,1440,x-4,1470,x+8,1490);g.lineTo(x+22,1490);g.bezierCurveTo(x+34,1470,x+34,1440,x+22,1409);g.fillStyle='#e6c999';g.fill()}
 g.fillStyle='rgba(90,50,40,.25)';g.beginPath();g.ellipse(400,1640,170,16,0,0,7);g.fill();couple(g,450,1640,1.55);
 // arch frame with jasmine
 g.fillStyle='#dcbf92';g.beginPath();g.rect(0,0,W,H);g.moveTo(80,H);g.lineTo(80,560);g.bezierCurveTo(80,300,300,250,450,130);g.bezierCurveTo(600,250,820,300,820,560);g.lineTo(820,H);g.closePath();g.fill('evenodd');
 g.strokeStyle='#a87c55';g.lineWidth=5;g.beginPath();g.moveTo(80,H);g.lineTo(80,560);g.bezierCurveTo(80,300,300,250,450,130);g.bezierCurveTo(600,250,820,300,820,560);g.lineTo(820,H);g.stroke();
 g.strokeStyle='rgba(140,100,65,.45)';g.lineWidth=2.5;for(let y=620;y<H;y+=95){g.beginPath();g.moveTo(0,y);g.lineTo(78,y);g.moveTo(822,y);g.lineTo(W,y);g.stroke()}
 for(let i=0;i<150;i++){const s=rnd()<.5?-1:1,u=Math.pow(rnd(),1.4);const x=W/2+s*(W/2-20-rnd()*75*(1+1.6*(1-u))*(u<.35?1.7:1)),y=90+u*1250;g.save();g.translate(x,y);g.rotate(rnd()*6);g.fillStyle=['#5b6b41','#74834f','#465735'][i%3];g.beginPath();g.ellipse(0,0,8+rnd()*6,22+rnd()*12,0,0,7);g.fill();g.restore();if(i%2)jasmine(g,x+rnd()*20-10,y+rnd()*20-10,.7+rnd()*.5,rnd()*6)}
 L.s0=c;
 // section 1: linen
 [c,g]=mk(W,H+70);g.save();g.fillStyle='#ecdfc6';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=4){g.fillStyle=`rgba(120,90,55,${.05+rnd()*.12})`;g.fillRect(0,y,W,1.6)}for(let x=0;x<W;x+=4){g.fillStyle=`rgba(120,90,55,${.04+rnd()*.11})`;g.fillRect(x,0,1.6,H)}
 g.fillStyle=lin(g,0,90,[[0,'rgba(90,50,30,.4)'],[1,'rgba(90,50,30,0)']]);g.fillRect(0,0,W,90);
 g.strokeStyle='#a3172b';g.lineWidth=4;g.setLineDash([18,10]);g.strokeRect(44,70,W-88,H-130);g.setLineDash([]);
 for(let x=3;x<W;x+=9){g.strokeStyle=['#ecdfc6','#d9c6a3','#c9b48e'][Math.floor(x/9)%3];g.lineWidth=5;g.beginPath();g.moveTo(x,H-6);g.quadraticCurveTo(x+rnd()*8-4,H+30,x+rnd()*10-5,H+48+rnd()*14);g.stroke()}
 
 g.restore();L.s1=c;
 // section 2/3 sky
 [c,g]=mk(W,H*2);g.fillStyle=lin(g,0,H*2,[[0,'#2c2350'],[.3,'#171d45'],[.6,'#121a3c'],[.85,'#3a2a58'],[1,'#7a4560']]);g.fillRect(0,0,W,H*2);
 for(let i=0;i<520;i++){g.fillStyle=`rgba(255,244,220,${rnd()*.7})`;g.beginPath();g.arc(rnd()*W,rnd()*H*1.75,.6+rnd()*1.7,0,7);g.fill()}
 g.save();g.translate(0,H);hill(g,1610,70,2.1,.6,'#3a335c','#1c1c3c','#262347',1);hill(g,1770,80,.4,1,'#4a3a5a','#1b1a34','#201d3a',1);g.restore();
 L.s2=c;for(let i=0;i<40;i++)stars.push([rnd()*W,rnd()*H*1.7,rnd()*7]);
 // embroidery grid: 0 empty 1 red 2 teal 3 ochre 4 olive
 const N=55,G=[...Array(N)].map(()=>Array(COLS).fill(0)),m=22,set=(x,y,v)=>{if(y>=0&&y<N&&x>=0&&x<COLS)G[y][x]=v},sy=(d,y,v)=>{set(m+d,y,v);set(m-d,y,v)};
 for(const y0 of[0,N-5])for(let x=0;x<COLS;x++){const k=Math.abs(x-m)%6,q=Math.abs(k-3);set(x,y0+q,1);if(q>=2)set(x,y0+4-q+(q==3?0:0),2);if(q==0)set(x,y0+4,3);if(q==1&&0)set(x,y0+3,1)}
 for(let y=-12;y<=12;y++)for(let x=0;x<=12;x++){const a=Math.abs(x),b=Math.abs(y),lo=Math.min(a,b),hi=Math.max(a,b);let v=0;const inS=(hi<=8)||(a+b<=11);if(inS){v=1;if(a==b||lo==0)v=(hi<=8)?3:1;if(hi<=2)v=2;if(hi==5&&lo<5)v=2;if(a+b==0)v=3}if(v)sy(x,18+y,v)}
 for(const [dx,y0,h] of[[17,30,22]]){for(let j=0;j<h;j++){const w=Math.min(3,Math.floor(j/3.2)-(j%4==3?1:0));if(j<h-3)for(let k=-w;k<=w;k++)sy(dx+k,y0-h+j+1,(k==0&&j%2)?3:4);else sy(dx,y0-h+j+1,3)}}
 const bird=['......##.....','.....#o##....','...######....','.....#####...','.....######.#','.....########','......####ooo','.......###oo#','........##...','........#....','.......###...'];
 bird.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!='.')sy(3+i-1,34+j,q=='o'?3:1)}));
 for(let j=0;j<13;j++){sy(0,33+j,4);if(j%4==1){sy(1,33+j,4);}}sy(0,33,3);sy(0,32,1);sy(1,33,1);
 for(const [x,y] of[[18,36],[18,43]])for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const d=Math.abs(a)+Math.abs(b);if(d<=3)sy(x+a,y+b,d==3?1:d==0?3:d==1?2:0)}
 for(let y=0;y<N;y++)for(let x=0;x<COLS;x++)if(G[y][x])stitches.push({x:GX+x*CELL,y:GY+y*CELL,c:G[y][x],t:2,j:rnd()});
 }
const COL={1:['#a3172b','#d0364a','#6d0c1c'],2:['#1f6a6c','#3f979a','#103f41'],3:['#cf8f2e','#efb95c','#8c5a14'],4:['#5f7038','#879a58','#38451d']};
export function stitch(g,s,k){const c=COL[s.c],n=CELL;g.lineCap='round';const l=(x0,y0,x1,y1,q)=>{x1=x0+(x1-x0)*q;y1=y0+(y1-y0)*q;g.strokeStyle='rgba(70,35,20,.35)';g.lineWidth=5.5;g.beginPath();g.moveTo(x0+1.5,y0+2.5);g.lineTo(x1+1.5,y1+2.5);g.stroke();g.strokeStyle=c[0];g.lineWidth=5.4;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=c[1];g.lineWidth=1.6;g.beginPath();g.moveTo(x0-.8,y0-1);g.lineTo(x1-.8,y1-1);g.stroke()};
 l(s.x+3,s.y+n-3,s.x+n-3,s.y+3,cl(k*2));if(k>.5)l(s.x+3,s.y+3,s.x+n-3,s.y+n-3,cl(k*2-1))}
