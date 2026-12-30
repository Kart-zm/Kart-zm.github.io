// ليلة الفوانيس: اللي بيطلع من الشاشة (three.js): الشبابيك، الإبرة والخيط، الفوانيس، ورسم القمر.
import * as T from 'three';
(async()=>{try{
const $=i=>document.getElementById(i),st=window.invite,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(window.LAB)await LAB.ready;
await Promise.race([Promise.all(['700 40px "Aref Ruqaa"','400 40px "El Messiri"','700 40px "El Messiri"'].map(f=>document.fonts.load(f,'كرت'))),new Promise(r=>setTimeout(r,3000))]);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),P=(t,a,b)=>cl((t-a)/(b-a)),smooth=x=>x*x*(3-2*x),mix=(a,b,k)=>a+(b-a)*k,rnd=Math.random;
// one unit is 100 CSS pixels at z = 0, so 3D things can sit on page elements
const U=100,D=15,R=new T.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true});R.setClearColor(0,0);R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,60);cam.position.z=D;let vw,vh;
function size(){vw=innerWidth;vh=innerHeight;R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(vw,vh,false);cam.aspect=vw/vh;cam.fov=2*Math.atan(vh/U/2/D)*180/Math.PI;cam.updateProjectionMatrix()}size();addEventListener('resize',size);
const wx=x=>(x-vw/2)/U,wy=y=>(vh/2-y)/U;
S.add(new T.HemisphereLight('#ffe9cc','#8a6a50',1.1));
const sun=new T.DirectionalLight('#ffcf94',3.2);sun.position.set(-7,7,11);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;S.add(sun);
const env=document.createElement('canvas');env.width=256;env.height=128;{const g=env.getContext('2d'),l=g.createLinearGradient(0,0,0,128);l.addColorStop(0,'#fff1d8');l.addColorStop(.5,'#8d7a6a');l.addColorStop(1,'#231d22');g.fillStyle=l;g.fillRect(0,0,256,128)}
const et=new T.CanvasTexture(env);et.mapping=T.EquirectangularReflectionMapping;et.colorSpace=T.SRGBColorSpace;S.environment=et;S.environmentIntensity=.8;
const catcher=new T.Mesh(new T.PlaneGeometry(40,30),new T.ShadowMaterial({opacity:.32}));catcher.receiveShadow=true;S.add(catcher);
// shutters, with real holes
const SW=Math.min(520,vw)/U,SH=vh/U;
const wood=new T.MeshStandardMaterial({color:'#1f6a6c',roughness:.55,metalness:.05,envMapIntensity:.5}),brass=new T.MeshStandardMaterial({color:'#d8a24a',roughness:.3,metalness:1}),DISC=Math.min(1.2,SW*.3);
function medal(side){const c=document.createElement('canvas');c.width=c.height=768;const g=c.getContext('2d');g.fillStyle='#174f52';g.fillRect(0,0,768,768);g.translate(384,384);g.strokeStyle='#e3b765';g.lineWidth=7;g.beginPath();g.arc(0,0,356,0,7);g.stroke();g.lineWidth=2.5;g.beginPath();g.arc(0,0,334,0,7);g.stroke();
 g.fillStyle='#e3b765';for(let i=0;i<48;i++){g.save();g.rotate(i*Math.PI/24);g.beginPath();g.moveTo(0,-326);g.lineTo(8,-310);g.lineTo(0,-294);g.lineTo(-8,-310);g.fill();g.restore()}
 g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.fillStyle='#f7e6c0';const og=/[?&]og\b(?!=)/.test(location.search),F=window.LAB&&LAB.F,nm=(t,x)=>{let z=210;do g.font=`700 ${z}px Aref Ruqaa`;while(g.measureText(t).width>262&&(z-=6)>60);g.fillText(t,x,-30)};if(og){g.font='700 120px Aref Ruqaa';g.fillText('أنتم مدعوون',0,-15,560)}else{nm(F?F.g||'':'يزن',160);nm(F?F.b||'':'ليان',-160);g.font='400 90px Aref Ruqaa';g.fillText('و',0,20)}g.font='400 46px El Messiri';g.fillStyle='#e3b765';g.fillText(F&&F.k||'دعوة زفاف',0,170,420);g.font='400 38px El Messiri';g.fillText('اضغط لتفتح',0,-205);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const mtx=medal();
function star(cx,cy,r){const h=new T.Path();for(let i=0;i<16;i++){const a=i*Math.PI/8+Math.PI/8,q=i%2?r:r*.74;const x=cx+Math.cos(a)*q,y=cy+Math.sin(a)*q;i?h.lineTo(x,y):h.moveTo(x,y)}h.closePath();return h}
function dia(cx,cy,r){const h=new T.Path();h.moveTo(cx+r,cy);h.lineTo(cx,cy+r);h.lineTo(cx-r,cy);h.lineTo(cx,cy-r);h.closePath();return h}
const shut=[1,-1].map(s=>{ // s=1: left panel, hinge at left
 const g=new T.Group(),w=SW/2-.008,h=SH,r=.02,sh=new T.Shape();
 const X=x=>s*x; sh.moveTo(X(r),-h/2);sh.lineTo(X(w),-h/2);sh.lineTo(X(w),h/2);sh.lineTo(X(r),h/2);
 for(let i=1;i<=10;i++){const a=i/10*Math.PI/2;sh.lineTo(X(r-Math.sin(a)*r),h/2-r+Math.cos(a)*r)}
 for(let i=0;i<10;i++){const a=i/10*Math.PI/2;sh.lineTo(X(r-Math.cos(a)*r),-h/2+r-Math.sin(a)*r)}
 const cols=Math.max(2,Math.round((w-.2)/.46)),c=(w-.16)/cols,x0=(w-c*cols)/2+c/2;const rows=Math.floor((h-.2)/c);
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=x0+i*c,y=(j-(rows-1)/2)*c;if(Math.hypot(w-x,y)<DISC+.22)continue;sh.holes.push(star(X(x),y,.2*c/.46));
  if(i<cols-1&&j<rows-1&&Math.hypot(w-x-c/2,y+c/2)>DISC+.1)sh.holes.push(dia(X(x+c/2),y+c/2,.085*c/.46))}
 const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.07,bevelSize:.014,bevelThickness:.018,bevelSegments:2,curveSegments:6}),wood);m.position.z=.02;m.castShadow=m.receiveShadow=true;g.add(m);
 const fr=new T.Mesh(new T.BoxGeometry(.05,h*.97,.05),wood);fr.position.set(X(w-.03),0,.12);fr.castShadow=true;g.add(fr);
 const ds=new T.Shape();ds.absarc(0,0,DISC,s>0?Math.PI/2:-Math.PI/2,s>0?Math.PI*1.5:Math.PI/2);ds.closePath();
 const dg=new T.ExtrudeGeometry(ds,{depth:.06,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:40});
 {const p=dg.attributes.position,u=dg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/DISC/2.06+.5,p.getY(i)/DISC/2.06+.5)}
 const d=new T.Mesh(dg,new T.MeshStandardMaterial({map:mtx,roughness:.5,envMapIntensity:.5}));d.position.set(X(w),0,.13);d.castShadow=true;g.add(d);
 for(const y of [-h*.37,h*.37]){const k=new T.Mesh(new T.CylinderGeometry(.045,.045,.34,14),brass);k.position.set(X(.03),y,.1);g.add(k)}
 g.position.x=-s*SW/2;S.add(g);return g});

// needle and thread
const steel=new T.MeshStandardMaterial({color:'#f2ead8',metalness:1,roughness:.18});
const needle=new T.Group();{const pts=[[0,0],[.012,.12],[.026,.4],[.03,.8],[.034,1.05],[.03,1.18],[0,1.24]].map(a=>new T.Vector2(a[0],a[1]));const m=new T.Mesh(new T.LatheGeometry(pts,14),steel);m.castShadow=true;needle.add(m);const e=new T.Mesh(new T.TorusGeometry(.036,.011,8,18),steel);e.scale.y=2;e.position.y=1.14;needle.add(e)}
needle.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(.55,.45,.75).normalize());needle.scale.setScalar(.85);S.add(needle);
const thread=new T.Mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({color:'#b3142c',roughness:.8}));thread.castShadow=true;S.add(thread);
// lanterns; the guest's name is written on the paper
function glowTex(a,b){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,a);q.addColorStop(.25,b);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,256,256);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const lg=new T.LatheGeometry([[.27,0],[.29,.03],[.36,.35],[.37,.6],[.31,.78],[.17,.88],[0,.9]].map(a=>new T.Vector2(...a)),24);
const gt=glowTex('rgba(255,190,90,.85)','rgba(255,120,30,.26)');

function paper(name){const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),l=g.createLinearGradient(0,512,0,0);[[0,'#fff3bd'],[.3,'#ffc25a'],[.7,'#f5812c'],[1,'#c9501f']].forEach(a=>l.addColorStop(...a));g.fillStyle=l;g.fillRect(0,0,1024,512);g.strokeStyle='rgba(120,40,10,.4)';g.lineWidth=6;for(let i=0;i<8;i++){g.beginPath();g.moveTo(i*128+64,0);g.lineTo(i*128+64,512);g.stroke()}
 if(name){g.fillStyle='#5a1408';g.textAlign='center';g.direction='rtl';g.font='700 118px "Aref Ruqaa"';g.fillText(name,512,330,270)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const plain=paper('');
function lantern(tex){const g=new T.Group(),m=new T.Mesh(lg,new T.MeshBasicMaterial({map:tex,toneMapped:false,side:T.DoubleSide}));m.rotation.y=Math.PI;g.add(m);const s=new T.Sprite(new T.SpriteMaterial({map:gt,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true,toneMapped:false}));s.scale.setScalar(2.1);s.position.y=.35;g.add(s);g.rotation.x=.12;S.add(g);return{g,m,s,ph:rnd()*7}}
let idle=lantern(paper('')),shown='',born=0,fly=[];
st.launch=name=>{const now=performance.now()/1000,p=idle.g.position;const big=idle;big.m.material.map.dispose();big.m.material.map=paper(name);Object.assign(big,{t0:now,x:p.x,y:p.y,sc:big.g.scale.x,vx:.05,vy:.62,vz:.55});fly.push(big);
 for(let i=0;i<(calm?0:34);i++){const L=lantern(plain);fly.push(Object.assign(L,{t0:now+.5+rnd()*3.5,x:(rnd()-.5)*Math.min(6,vw/U)*.95,y:-vh/U/2-.7,sc:.4+rnd()*.7,vx:(rnd()-.5)*.35,vy:.75+rnd()*.7,vz:rnd()*.5}))}
 idle=lantern(paper(''));shown='';born=now+2.4};
// moon, on its own small canvas, redrawn only when the night changes
const moonM=new T.ShaderMaterial({uniforms:{sd:{value:new T.Vector3()}},vertexShader:`varying vec3 n;varying vec3 p;void main(){n=normal;p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 n;varying vec3 p;uniform vec3 sd;
float h(vec3 q){return fract(sin(dot(q,vec3(127.1,311.7,74.7)))*43758.5453);}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 x){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(x);x=x*2.1+3.1;a*=.5;}return s;}
float cr(vec3 x){vec3 i=floor(x);float b=0.;for(int a=-1;a<2;a++)for(int c=-1;c<2;c++)for(int d=-1;d<2;d++){vec3 g=i+vec3(a,c,d);vec3 o=g+vec3(h(g),h(g+7.),h(g+13.));float r=.12+.3*h(g+3.);float l=length(x-o)/r;b+=-smoothstep(1.,.5,l)*.7+smoothstep(.75,1.,l)*smoothstep(1.35,1.,l);}return b;}
float ht(vec3 q){return cr(q*2.6)*.016+cr(q*6.3)*.012+fb(q*7.)*.07;}
void main(){vec3 q=normalize(p);float e=.012;float h0=ht(q);vec3 gr=vec3(ht(q+vec3(e,0,0))-h0,ht(q+vec3(0,e,0))-h0,ht(q+vec3(0,0,e))-h0)/e;
vec3 N=normalize(n-.55*(gr-dot(gr,n)*n));float mar=smoothstep(.40,.58,fb(q*1.7+4.));vec3 c=mix(vec3(1.,.95,.84),vec3(.55,.53,.55),mar*.9);c*=.84+.32*fb(q*14.);c*=1.-.10*clamp(-cr(q*2.6),0.,1.)+.10*clamp(cr(q*6.3),0.,1.);
float g=dot(normalize(n),sd);float d=max(0.,dot(N,sd))*smoothstep(-.05,.12,g);d=pow(d,.6);vec3 col=c*d*1.08+c*vec3(.05,.065,.13);gl_FragColor=vec4(pow(col,vec3(.92)),1.);}`});
const MR=new T.WebGLRenderer({canvas:$('moon'),antialias:true,alpha:true});MR.setSize(600,600,false);const mS=new T.Scene(),mC=new T.OrthographicCamera(-1.01,1.01,1.01,-1.01,.1,5);mC.position.z=3;const mm=new T.Mesh(new T.SphereGeometry(1,72,48),moonM);mS.add(mm);
function drawMoon(){st.moonDirty=false;const a=Math.PI-2*Math.PI*st.phase;moonM.uniforms.sd.value.set(Math.sin(a),.1,Math.cos(a)).normalize();MR.render(mS,mC)}
let cleared=false;
function draw(ms){requestAnimationFrame(draw);const t=ms/1000;let busy=false;
 if(st.moonDirty&&st.opened)drawMoon();
 const t0=st.t0,o=t0?(calm?1:P(t-t0,0,2.4)):st.opened?1:0;shut.forEach((g,i)=>{const s=i?-1:1;g.visible=o<1;if(o<1){busy=true;g.rotation.y=-s*(smooth(o)*2.0+(t0?0:.012*Math.sin(t*2)))}});catcher.visible=sun.castShadow=o<1||!!st.needle;
 const n=st.needle;needle.visible=thread.visible=!!n;
 if(n){busy=true;const a=wx(n.x),b=wy(n.y),hop=.08+.14*Math.abs(Math.sin(t*12));needle.position.set(a,b,hop);const eye=new T.Vector3(0,1.14*.85,0).applyQuaternion(needle.quaternion).add(needle.position),a0=wx(n.x0),b0=wy(n.y0);thread.geometry.dispose();thread.geometry=new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(a0,b0,0),new T.Vector3(mix(a0,eye.x,.3)-.2,mix(b0,eye.y,.35)-.25,.3),new T.Vector3(eye.x-.16,eye.y-.04,eye.z*.8),eye]),30,.013,6)}
 const r=$('spot').getBoundingClientRect(),vis=st.opened&&r.bottom>0&&r.top<vh&&t>born;idle.g.visible=vis;
 if(vis){busy=true;if(st.name!==shown){shown=st.name;idle.m.material.map.dispose();idle.m.material.map=paper(shown)}
  const k=Math.min(r.height/U*.72/.9,2.1)*(1-Math.pow(1-P(t,born,born+.6),3));idle.g.scale.setScalar(Math.max(.001,k));idle.g.position.set(wx(r.left+r.width/2),wy(r.top+r.height/2)-.45*k+Math.sin(t*1.4)*.05,.3);idle.g.rotation.z=Math.sin(t*1.1)*.04;idle.m.material.color.setScalar(shown?1:.72);idle.s.material.opacity=shown?.7:.25}
 fly=fly.filter(L=>{const e=t-L.t0;L.g.visible=e>0;busy=true;if(e<=0)return true;const d=e*e*.12+e*.55*smooth(P(e,0,1.2));L.g.position.set(L.x+L.vx*d*1.6+Math.sin(t*1.2+L.ph)*.1*Math.min(1,e),L.y+L.vy*d*1.9,.3+L.vz*d);L.g.rotation.z=Math.sin(t*1.5+L.ph)*.09;L.g.scale.setScalar(L.sc);const f=1+.06*Math.sin(t*11+L.ph*5);L.m.material.color.setScalar(f);L.s.material.opacity=.7*f;
  if(L.g.position.y>vh/U/2+3){S.remove(L.g);if(L.m.material.map!==plain)L.m.material.map.dispose();L.m.material.dispose();L.s.material.dispose();return false}return true});
 if(busy||!cleared){R.render(S,cam);cleared=!busy}
}
draw(performance.now());st.on3d=true;st.live();
}catch(e){console.warn(e);st.fail()}})();
