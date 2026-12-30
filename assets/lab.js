/* كرت — معلومات الزبون للتصاميم التفاعلية (lab/*)
 * المعلومات بتيجي من الرابط (?i=...) نفس باقي الدعوات، وبتنحط بالعناصر اللي عليها data-f="المفتاح".
 * إذا المفتاح فاضي العنصر بيفضى (ما بيضل النص التجريبي)، وإذا جوّا data-opt بيختفي (مثلاً الآية إذا ما في آية). data-map = رابط الخريطة. data-to = "إلى فلان" من ?to=
 * العدّاد بيقرا window.LAB_WHEN. وتأكيد الحضور بينادي LAB.rsvp(...) (واتساب الزبون + قائمة الردود).
 * بيتحمّل قبل سكربت الصفحة، والصفحة اللي بدها تستنى (زي الستوري) بتستعمل LAB.ready.
 * الموسيقى (mu) بتشتغل عن طريق assets/music.js مع أول ضغطة.
 * بدون ?i= الصفحة بتضل نموذج تجريبي زي ما هي. */
(()=>{
 const q=new URLSearchParams(location.search),I=q.get('i'),to=q.get('to');
 const LAB=window.LAB={C:null,F:null,
  rsvp(ok,name,yes=true,cls='btn'){const C=LAB.C;if(!C)return;if(C.pv){const n=document.createElement('p');n.style.cssText='margin-top:10px;font-size:13px;opacity:.8';n.textContent='(هاي معاينة، الردود بتنحفظ بعد التفعيل)';ok.append(n);return}const sg=document.getElementById('song'),song=yes&&sg?sg.value.trim():'';
   if(C.e&&window.kartCall&&window.KART_API)kartCall({a:'rsvp',e:C.e,n:name,s:yes?'yes':'no',c:yes?1:0,m:song?'🎵 '+song:''}).catch(()=>{});
   if(C.w&&!C.e){const a=document.createElement('a');a.className=cls;a.target='_blank';a.rel='noopener';a.style.marginTop='12px';
    a.href='https://wa.me/'+C.w+'?text='+encodeURIComponent((yes?'تأكيد حضور: ':'اعتذار: ')+name+(song?'\n🎵 بدي أسمع: '+song:''));a.textContent='أرسل الرد على واتساب';
    ok.append(document.createElement('br'),a)}}};
 const go=async()=>{
  if(!I)return;
  let o;try{o=await KART.unpack(I)}catch(_){return}
  LAB.C=o;
  const [dp,tp='19:00']=(o.d||'2027-06-25T19:30').split('T'),[Y,M,D]=dp.split('-').map(Number),[h,mi]=tp.split(':').map(Number);
  const when=window.LAB_WHEN=new Date(Y,M-1,D,h,mi);
  const fmt=x=>new Intl.DateTimeFormat('ar-JO-u-nu-latn',x).format(when);
  const time=`${h%12||12}:${String(mi).padStart(2,'0')} ${h<12?'صباحاً':'مساءً'}`,p2=n=>String(n).padStart(2,'0');
  const F=LAB.F={who:KART.who(o),g:o.g,b:o.b,n:o.n,k:o.k,p:o.p,f:o.f,v:o.v,a:o.a,q:o.q,r:o.r,c:o.c,y:o.y,sa:o.sa,sb:o.sb,sc:o.sc,sd:o.sd,
   wday:fmt({weekday:'long'}),month:fmt({month:'long'}),day:p2(D),mnum:p2(M),year:String(Y),time,
   dmy:`${p2(D)}/${p2(M)}/${Y}`,wdmy:`${fmt({weekday:'long'})} ${p2(D)}/${p2(M)}/${Y}`,
   full:`${fmt({weekday:'long'})} ${p2(D)}/${p2(M)}/${Y} · الساعة ${time}`,
   place:[o.v,o.a].filter(Boolean).join('، '),flight:`KR ${p2(D)}${p2(M)}`,code:`KART · ZM · ${p2(D)}${p2(M)}${Y}`};
  document.querySelectorAll('[data-f]').forEach(el=>{const v=F[el.dataset.f];if(v){el.textContent=v;const x=el.closest('[data-opt]');if(x)x.hidden=false}else{el.textContent='';const x=el.closest('[data-opt]');if(x)x.hidden=true}});
  const map=o.m||('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([o.v,o.a].filter(Boolean).join(' ')));
  document.querySelectorAll('[data-map]').forEach(a=>a.href=map);
  document.querySelectorAll('[data-venue]').forEach(x=>x.hidden=!!o.hv);document.querySelectorAll('[data-rsvp]').forEach(x=>x.hidden=!!o.hr);
  if(to)document.querySelectorAll('[data-to]').forEach(el=>{el.textContent='إلى '+to;el.hidden=false});
  document.querySelectorAll('.demo').forEach(el=>el.remove());
  document.title=`${o.k||'دعوة'} · ${F.who}`;
  if(window.LAB_HOOK)LAB_HOOK(o,F);
  /* معاينة (من صفحة جرّب): علامة مائية وشريط فوق، وبعد ما تخلص المدة صفحة "انتهت المعاينة" */
  if(o.pv){const d=document.createElement('div');
   if(Date.now()>o.pv){d.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#0b0a09;display:grid;place-items:center;text-align:center;color:#f3ead2;font:500 17px Tajawal,sans-serif;padding:30px';d.innerHTML='<div><b style="font-size:26px">انتهت مدة المعاينة</b><p>هاي كانت معاينة لمدة 48 ساعة. لتفعيلها تواصلوا معنا.</p><a style="color:#25d366" href="https://wa.me/962793300700">واتساب كرت</a></div>';document.body.append(d);return}
   d.setAttribute('aria-hidden','true');d.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2147483646;opacity:.16;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27240%27 height=%27160%27%3E%3Ctext x=%27120%27 y=%2790%27 text-anchor=%27middle%27 font-family=%27sans-serif%27 font-size=%2726%27 font-weight=%27700%27 fill=%27%23888%27 transform=%27rotate(-24 120 80)%27%3E%D9%85%D8%B9%D8%A7%D9%8A%D9%86%D8%A9 %C2%B7 %D9%83%D8%B1%D8%AA%3C/text%3E%3C/svg%3E")';
   const t=document.createElement('div');t.style.cssText='position:fixed;top:0;inset-inline:0;z-index:2147483647;text-align:center;font:600 13px Tajawal,sans-serif;padding:7px;background:#000b;color:#fff;pointer-events:none';t.innerHTML='معاينة فقط · <b style="color:#f0d28a">كرت</b>';document.body.append(d,t)}
  /* الموسيقى: بتبلش مع أول ضغطة على الدعوة (فتح البوابة)، وزر 🎵 بالزاوية للإيقاف */
  if(o.mu&&o.mu!=='0'&&window.KART_MUSIC){const M=KART_MUSIC(o.mu);if(M.btn){M.btn.hidden=true;let s=0;
   const first=e=>{if(s||(e.target&&e.target.closest&&e.target.closest('.mus')))return;s=1;M.btn.hidden=false;M.start();
    removeEventListener('click',first,true);removeEventListener('touchend',first,true)};
   addEventListener('click',first,true);addEventListener('touchend',first,true)}}
 };
 /* أعراس: خانة "شو حابب تسمع بالحفلة؟" بفورم التأكيد، بنفس شكل خانة الاسم */
 const songField=()=>{const f=document.getElementById('f'),nm=document.getElementById('nm');if(!f||!nm||document.getElementById('song'))return;
  const o=LAB.C;if(o?!(o.g&&o.b):!/\/lab\/(lantern|door|scratch|ticket|story)\//.test(location.pathname))return;
  const lb=f.querySelector('label[for="nm"]'),w=document.createElement('div');w.id='songW';w.style.marginTop='10px';
  if(lb){const l=lb.cloneNode(false);l.htmlFor='song';l.textContent='🎵 شو حابب تسمع بالحفلة؟ (اختياري)';w.append(l)}
  const i=nm.cloneNode(false);i.id='song';i.required=false;i.value='';i.maxLength=120;i.placeholder='اسم الأغنية أو المغنّي';i.removeAttribute('name');if(!lb){i.setAttribute('aria-label','شو حابب تسمع بالحفلة؟');i.placeholder='🎵 شو حابب تسمع بالحفلة؟ (اختياري)'}w.append(i);
  const sub=f.querySelector('button[type=submit],button:not([type])');sub?sub.before(w):f.append(w);
  const no=document.getElementById('no'),yes=document.getElementById('yes');if(no&&yes){const s=()=>w.hidden=no.checked;no.addEventListener('change',s);yes.addEventListener('change',s)}};
 LAB.ready=new Promise(r=>{const s=()=>go().catch(()=>{}).then(()=>{try{songField()}catch(_){}r()});document.readyState==='loading'?document.addEventListener('DOMContentLoaded',s):s()});
})();
