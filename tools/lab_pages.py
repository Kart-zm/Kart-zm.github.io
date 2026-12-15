# كرت — التصاميم التفاعلية لأعياد الميلاد والتخرّج (lab/candles, lab/gift, lab/cap, lab/scroll)
# كل صفحة: شاشة بداية تفاعلية خاصة فيها (gate) + جسم دعوة مشترك (التاريخ، العدّاد، المكان، تأكيد الحضور).
# معلومات الزبون بتيجي من الرابط عن طريق assets/lab.js (data-f). بدون ?i= الصفحة نموذج تجريبي.
# التشغيل: python3 tools/lab_pages.py  وبعدين  python3 tools/gen.py  (لأرقام النسخ)
import os, json, hashlib
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BASE_CSS = r"""
*{box-sizing:border-box;min-width:0}
html,body{margin:0}
body{background:var(--bg);color:var(--ink);font:400 16px/1.8 var(--fb);overflow-x:clip}
body.locked{overflow:hidden;height:100vh}
#fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40}
.gate{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;text-align:center;background:var(--gbg);color:var(--gink);transition:opacity .9s,visibility .9s;overflow:hidden}
.gate.gone{opacity:0;visibility:hidden}
.gate .to{margin:0;font-weight:700;opacity:.95}
.gate .gt{margin:0;font:var(--fh2);line-height:1.3}
.gate .gs{margin:0;opacity:.8;font-size:15px}
.gate .tap{min-height:48px;padding:0 24px;border-radius:999px;border:1.5px solid currentColor;background:none;color:inherit;font:600 16px var(--fb);cursor:pointer}
.gate .skip{background:none;border:0;color:inherit;opacity:.6;font:13px var(--fb);text-decoration:underline;cursor:pointer;padding:8px}
main{max-width:540px;margin:0 auto;padding:30px 20px 44px;text-align:center}
main .to{color:var(--acc);font-weight:700;margin:0 0 6px}
.pre{color:var(--soft);margin:0 0 4px}
h1{font:var(--fh);margin:0;color:var(--acc)}
.fam{color:var(--soft);margin:8px 0 0}
.age{display:inline-grid;place-items:center;width:96px;height:96px;border-radius:50%;margin:18px auto 0;background:var(--acc2);color:var(--on2);line-height:1}
.age b{font:var(--fh3)}.age small{font-size:13px;margin-top:-6px}
.date{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;margin-top:26px}
.date .d{font:var(--fh3);color:var(--acc);padding-inline:18px;border-inline:2px solid var(--acc2)}
.date p{margin:0}.date b{display:block;font-weight:700;font-size:17px}
.cdt{margin:24px 0 8px;color:var(--soft)}
.cd{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.cd div{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 4px}
.cd b{display:block;font-size:25px;font-weight:700;color:var(--acc);font-variant-numeric:tabular-nums}
.cd small{color:var(--soft);font-size:13px}
section{padding-top:30px}
blockquote{margin:0;font:var(--fq);color:var(--acc)}
blockquote small{display:block;font:400 13px var(--fb);color:var(--soft)}
h2{font:var(--fh2);color:var(--acc);margin:0 0 6px}
.v{font-weight:700;font-size:19px;margin:0}.a{color:var(--soft);margin:0 0 14px}
.btn,button.go{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;border-radius:999px;font:600 16px var(--fb);text-decoration:none;cursor:pointer}
.btn{border:1.5px solid var(--acc);color:var(--acc);background:none}
button.go{width:100%;border:0;background:var(--acc);color:var(--on);margin-top:16px}
.btn:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--acc2);outline-offset:3px}
form{text-align:start}
label{display:block;font-size:14px;color:var(--soft);margin:12px 0 4px}
input[type=text]{width:100%;font:16px var(--fb);padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.opts label{margin:0;display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}
.opts label:has(input:checked){border-color:var(--acc);box-shadow:0 0 0 1px var(--acc) inset}
.opts input{accent-color:var(--acc)}
.done{display:none;padding:20px;border-radius:16px;background:var(--card);border:1px solid var(--line)}
.done.on{display:block}.done b{font:var(--fh2);color:var(--acc);display:block}
.demo{font-size:12px;color:var(--soft);margin-top:26px}
[hidden]{display:none!important}
@media(prefers-reduced-motion:no-preference){.shown main>*{animation:up .8s both}.shown main>*:nth-child(2){animation-delay:.1s}.shown main>*:nth-child(3){animation-delay:.2s}.shown main>*:nth-child(4){animation-delay:.3s}.shown main>*:nth-child(5){animation-delay:.4s}}
@keyframes up{from{opacity:0;transform:translateY(22px)}}
"""

# الجسم المشترك. {pre} {name} {fam} {age} {date...} معلومات تجريبية
BODY = """<main id="inv">
 <p class="to" data-to hidden></p>
 {top}
 <p class="pre" data-f="p">{pre}</p>
 <h1 data-f="n">{name}</h1>
 <p class="fam" data-opt data-f="f">{fam}</p>
 {age}
 <div class="date"><p><b data-f="wday">{wday}</b><span data-f="month">{month}</span></p><div class="d" data-f="day">{day}</div><p><b data-f="year">{year}</b><span data-f="time">{time}</span></p></div>
 <p class="cdt" data-f="c">{cdt}</p>
 <div class="cd" dir="ltr"><div><b id="dd">0</b><small>Days</small></div><div><b id="hh">0</b><small>Hours</small></div><div><b id="mm">0</b><small>Minutes</small></div><div><b id="ss">0</b><small>Seconds</small></div></div>
 <section data-opt hidden><blockquote><span data-f="q"></span><small data-opt data-f="r"></small></blockquote></section>
 <section><h2>المكان</h2><p class="v" data-f="v">{venue}</p><p class="a" data-f="a">{addr}</p><a class="btn" data-map href="https://www.google.com/maps/search/?api=1&amp;query={mapq}" target="_blank" rel="noopener">افتح الموقع على الخريطة</a></section>
 <section><h2>{rsvp_t}</h2>
  <form id="f"><label for="nm">الاسم</label><input type="text" id="nm" required placeholder="اكتب اسمك">
  <label>رح تكون معنا؟</label><div class="opts"><label><input type="radio" name="a" id="yes" checked> أكيد جاي</label><label><input type="radio" name="a"> بعتذر</label></div>
  <button class="go" type="submit">أرسل الرد</button></form>
  <div class="done" id="ok"></div>
 </section>
 <p class="demo">نموذج تجريبي من مختبر كرت: الاسم والمكان والتاريخ وهمية.</p>
</main>"""

# الجافاسكربت المشترك: العدّاد، تأكيد الحضور، القصاصات، الأصوات، والكشف
COMMON_JS = r"""
 const $=id=>document.getElementById(id);
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const when=new Date(DEMO_WHEN);
 const tick=()=>{let s=Math.max(0,Math.floor(((window.LAB_WHEN||when)-new Date())/1000));$('dd').textContent=Math.floor(s/86400);s%=86400;$('hh').textContent=Math.floor(s/3600);s%=3600;$('mm').textContent=Math.floor(s/60);$('ss').textContent=s%60};
 tick();setInterval(tick,1000);
 $('f').addEventListener('submit',e=>{e.preventDefault();const n=$('nm').value.trim(),yes=$('yes').checked,ok=$('ok'),b=document.createElement('b');
  b.textContent=yes?YES_MSG.replace('{n}',n):`شكراً ${n}، بنشتاقلك`;ok.append(b);window.LAB&&LAB.rsvp(ok,n,yes);ok.classList.add('on');$('f').style.display='none'});
 const to=new URLSearchParams(location.search).get('to');if(to&&$('nm'))$('nm').value=to;
 // أصوات بسيطة بتتولّد بالمتصفح
 let AC=null;const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();return AC}catch(_){return null}};
 const tone=(f,d=.15,type='sine',v=.25,at=0,f2)=>{const A=ac();if(!A)return;const t=A.currentTime+at,o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+d+.05)};
 const noise=(d=.25,v=.3,hp=800,at=0)=>{const A=ac();if(!A)return;const t=A.currentTime+at,n=A.createBuffer(1,A.sampleRate*d,A.sampleRate),c=n.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length);const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=n;f.type='highpass';f.frequency.value=hp;g.gain.value=v;s.connect(f);f.connect(g);g.connect(A.destination);s.start(t)};
 const cheer=()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.35,'triangle',.18,i*.09))};
 // قصاصات الاحتفال
 const fx=$('fx'),X=fx.getContext('2d');
 const confetti=(cols,n=150)=>{if(still)return;fx.width=innerWidth;fx.height=innerHeight;
  const P=Array.from({length:n},()=>({x:innerWidth/2+(Math.random()-.5)*80,y:innerHeight*.5,vx:(Math.random()-.5)*15,vy:-Math.random()*15-5,r:Math.random()*6+4,c:cols[Math.random()*cols.length|0],a:Math.random()*6,s:(Math.random()-.5)*.3}));
  let t=0;const step=()=>{X.clearRect(0,0,fx.width,fx.height);P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.s;X.save();X.translate(p.x,p.y);X.rotate(p.a);X.fillStyle=p.c;X.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);X.restore()});if(++t<220)requestAnimationFrame(step);else X.clearRect(0,0,fx.width,fx.height)};step()};
 const gate=$('gate');
 const reveal=(delay=0)=>{setTimeout(()=>{gate.classList.add('gone');document.body.classList.remove('locked');document.body.classList.add('shown');scrollTo(0,0);setTimeout(()=>gate.remove(),1000)},still?0:delay)};
"""

PAGE = """<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{search}">
<meta property="og:title" content="دعوتك وصلت 💌">
<meta property="og:description" content="اضغط لفتح الدعوة وتأكيد الحضور">
<meta property="og:image" content="https://kart-zm.github.io/lab/{slug}/og.jpg?v={ogv}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="{fonts}" rel="stylesheet">
<style>
:root{{color-scheme:light;{vars}}}
{base}
{css}
</style>
</head>
<body class="locked">
<canvas id="fx" aria-hidden="true"></canvas>
<div class="gate" id="gate">
{gate}
</div>
{body}
<script src="../../assets/link.js?v=0"></script>
<script src="../../assets/api.js?v=0"></script>
<script src="../../assets/music.js?v=0"></script>
<script src="../../assets/lab.js?v=0"></script>
<script>
{{
 const DEMO_WHEN={when};const YES_MSG={yes};
{common}
{js}
 if(location.hash==='#open'){{gate.remove();document.body.classList.remove('locked')}}
}}
</script>
</body>
</html>
"""

def demo(**k):
    d = dict(top='', fam='', age='', cdt='باقي على الحفلة', rsvp_t='تأكيد الحضور')
    d.update(k)
    return BODY.format(**d)

def age_badge(n): return f'<div class="age" data-opt><b data-f="y">{n}</b><small id="ageL">سنين</small></div>'
AGE_HOOK = "window.LAB_HOOK=(o,F)=>{const y=+o.y;if(y)$('ageL').textContent=y===1?'سنة':y===2?'سنتين':y<=10?'سنين':'سنة';"

P = {}

# 1) انفخ الشمع — كيكة وشموع، الضيف بيكبس على كل شمعة لتنطفي
P['candles'] = dict(
 title='دعوة انفخ الشمع',
 search='دعوة عيد ميلاد إلكترونية تفاعلية: كيكة طبقات وردية عليها شموع مولّعة، يكبس الضيف على كل شمعة لينطفئ لهيبها ويطلع دخان خفيف، ولما تنطفي كل الشموع تنطلق قصاصات ملوّنة وتظهر دعوة عيد الميلاد بالاسم والعمر والتاريخ والعدّاد والمكان وتأكيد الحضور.',
 fonts='https://fonts.googleapis.com/css2?family=Lalezar&family=Tajawal:wght@400;500;700&display=swap',
 vars='--bg:#fff6ee;--ink:#3a2330;--soft:#8c6b78;--acc:#e0577d;--acc2:#ffc94d;--on:#fff;--on2:#3a2330;--card:#fff;--line:#f3dccf;--gbg:radial-gradient(ellipse at 50% 35%,#4a2a4f,#1d1024 75%);--gink:#ffe9c7;--fb:Tajawal,Tahoma,sans-serif;--fh:400 clamp(58px,17vw,88px)/1.15 Lalezar,serif;--fh2:400 28px Lalezar,serif;--fh3:400 54px/1 Lalezar,serif;--fq:400 22px/1.7 Lalezar,serif',
 css=r"""
.cake{width:min(78vw,320px);height:auto;overflow:visible}
.cake .wick{cursor:pointer;outline:none}
.cake .wick:focus-visible rect:nth-child(2){stroke:#fff;stroke-width:2}
.fl{transform-box:fill-box;transform-origin:50% 100%}
@media(prefers-reduced-motion:no-preference){.fl{animation:flick .5s ease-in-out infinite alternate}.smoke{animation:smk 1.4s ease-out forwards}}
@keyframes flick{to{transform:scale(.88,1.08) rotate(3deg)}}
@keyframes smk{from{opacity:.8;transform:translateY(0)}to{opacity:0;transform:translateY(-40px) scale(1.8)}}
.out .fl,.out .glow{display:none}
.wish{font:400 24px Lalezar,serif;min-height:1.5em;margin:0;color:#ffc94d}
""",
 gate="""<p class="to" data-to hidden></p>
<p class="gs"><span data-f="k">دعوة عيد ميلاد</span></p>
<p class="gt" data-f="n">لين</p>
<svg class="cake" id="cake" viewBox="0 0 300 260" aria-label="كيكة عيد ميلاد"><g id="cs"></g>
 <ellipse cx="150" cy="246" rx="132" ry="12" fill="#00000055"/>
 <rect x="38" y="170" width="224" height="70" rx="14" fill="#f7a8c0"/><path d="M38 186 q18 16 37 0 t37 0 t37 0 t37 0 t37 0 t37 0 V170 H38z" fill="#fff4f7"/>
 <g fill="#ffc94d">"""+''.join(f'<circle cx="{58+i*31}" cy="216" r="5"/>' for i in range(7))+"""</g>
 <rect x="70" y="118" width="160" height="56" rx="12" fill="#9ad8d0"/><path d="M70 132 q16 14 32 0 t32 0 t32 0 t32 0 t32 0 V118 H70z" fill="#fff4f7"/>
 <g fill="#e0577d">"""+''.join(f'<rect x="{84+i*28}" y="150" width="10" height="10" rx="2" transform="rotate(20 {89+i*28} 155)"/>' for i in range(5))+"""</g>
 <rect x="62" y="112" width="176" height="8" rx="4" fill="#fff"/>
</svg>
<p class="wish" id="wish" aria-live="polite"></p>
<p class="gs" id="hint">اكبس على الشموع وطفّيهم وحدة وحدة، وتمنّى أمنية 🎂</p>
<button class="skip" id="skip" type="button">طفّيهم كلهم مرة وحدة</button>""",
 body=demo(pre='شمعة جديدة وفرحة جديدة، تعالوا نحتفل مع', name='لين', fam='', age=age_badge(5),
   wday='السبت', month='نيسان', day='10', year='2027', time='5:00 مساءً', venue='حديقة المرح', addr='عمّان، خلدا', mapq='خلدا'),
 when="'2027-04-10T17:00'", yes="'يا هلا {n}، الكيكة بتستناك 🎂'",
 js=r"""
 const cs=$('cs');let left=0,total=0;
 const draw=n=>{n=Math.max(1,Math.min(10,n|0||5));total=left=n;let h='';
  const gap=Math.min(26,140/Math.max(n-1,1));for(let i=0;i<n;i++){const x=150+(i-(n-1)/2)*gap,c=['#e0577d','#9ad8d0','#ffc94d','#b48be0'][i%4];
   h+=`<g class="wick" data-i="${i}" tabindex="0" role="button" aria-label="شمعة ${i+1}"><rect x="${x-14}" y="20" width="28" height="96" fill="transparent"/><rect x="${x-4.5}" y="70" width="9" height="44" rx="3" fill="${c}"/><path d="M${x-4.5} 80 l9 -6 M${x-4.5} 92 l9 -6 M${x-4.5} 104 l9 -6" stroke="#fff8" stroke-width="2"/><line x1="${x}" y1="70" x2="${x}" y2="63" stroke="#3a2330" stroke-width="1.6"/><circle class="glow" cx="${x}" cy="54" r="14" fill="#ffc94d33"/><path class="fl" d="M${x} 40 q8 12 0 22 q-8 -10 0 -22z" fill="#ffb12e"/><path class="fl" d="M${x} 48 q4 7 0 13 q-4 -6 0 -13z" fill="#fff3c4"/></g>`}
  cs.innerHTML=h};
 draw(5);
 """+AGE_HOOK+"""draw(y||5)};
 const blow=g=>{if(!g||g.classList.contains('out'))return;g.classList.add('out');noise(.35,.25,1500);
  const r=g.querySelector('rect:nth-child(2)'),x=+r.getAttribute('x')+4.5;g.insertAdjacentHTML('beforeend',`<circle class="smoke" cx="${x}" cy="56" r="6" fill="#ffffff88"/>`);
  left--;$('wish').textContent=left?`باقي ${left}`:'تمنّيت؟ 🎉';if(!left)done()};
 const done=()=>{$('skip').hidden=true;$('hint').textContent='سنة حلوة يا جميل';setTimeout(()=>{cheer();confetti(['#e0577d','#ffc94d','#9ad8d0','#b48be0','#fff']);reveal(1400)},350)};
 cs.addEventListener('click',e=>blow(e.target.closest('.wick')));
 cs.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();blow(e.target.closest('.wick'))}});
 $('skip').onclick=()=>cs.querySelectorAll('.wick:not(.out)').forEach((g,i)=>setTimeout(()=>blow(g),i*120));
""")

# 2) افتح الهدية — علبة هدية بتنهز، 3 كبسات وبينفتح غطاها وبيطيروا بالونات
P['gift'] = dict(
 title='دعوة افتح الهدية',
 search='دعوة عيد ميلاد إلكترونية تفاعلية: علبة هدية ملوّنة بشريطة، يكبس الضيف عليها ثلاث مرات فتهتز أكثر كل مرة، وبالكبسة الثالثة يطير الغطاء وتطلع بالونات ملوّنة طايرة لفوق وقصاصات، وتظهر دعوة عيد الميلاد بالاسم والعمر والتاريخ والعدّاد والمكان وتأكيد الحضور.',
 fonts='https://fonts.googleapis.com/css2?family=Lalezar&family=Tajawal:wght@400;500;700&display=swap',
 vars='--bg:#f1fbfa;--ink:#17323a;--soft:#5d7f86;--acc:#ff6b4a;--acc2:#2bb3a3;--on:#fff;--on2:#fff;--card:#fff;--line:#d3ece8;--gbg:linear-gradient(180deg,#2bb3a3,#167c76);--gink:#fff;--fb:Tajawal,Tahoma,sans-serif;--fh:400 clamp(58px,17vw,88px)/1.15 Lalezar,serif;--fh2:400 28px Lalezar,serif;--fh3:400 54px/1 Lalezar,serif;--fq:400 22px/1.7 Lalezar,serif',
 css=r"""
.box{position:relative;width:min(64vw,250px);aspect-ratio:1/1.05;cursor:pointer;border:0;background:none;padding:0;color:inherit}
.box svg{position:absolute;left:0;width:100%;height:auto;overflow:visible}
.box .base{bottom:0}.box .lid{top:6%;transition:transform 1s cubic-bezier(.3,1.4,.5,1),opacity 1s}
.box.s1{animation:shk .35s}.box.s2{animation:shk .35s 2}
@keyframes shk{25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}
.box.open .lid{transform:translate(40%,-150%) rotate(35deg);opacity:0}
.bal{position:absolute;bottom:30%;width:46px;opacity:0;pointer-events:none}
.cnt{font:400 26px Lalezar,serif;min-height:1.4em;margin:0}
@media(prefers-reduced-motion:reduce){.box,.box *{animation:none!important;transition:none!important}}
""",
 gate="""<p class="to" data-to hidden></p>
<p class="gs"><span data-f="k">دعوة عيد ميلاد</span></p>
<p class="gt">عندك هدية من <span data-f="n">آدم</span> 🎁</p>
<button class="box" id="box" type="button" aria-label="افتح الهدية">
 """+''.join(f'<svg class="bal" style="left:{x}%" data-d="{d}" data-r="{r}" viewBox="0 0 40 70"><path d="M20 2 C34 2 38 18 34 30 C30 42 24 46 20 48 C16 46 10 42 6 30 C2 18 6 2 20 2z" fill="{c}"/><path d="M20 48 l-3 4 h6z" fill="{c}"/><path d="M20 52 q4 8 -2 18" fill="none" stroke="#fff" stroke-width="1.2"/></svg>' for x,d,r,c in [(10,0,-8,'#ff6b4a'),(36,.15,6,'#ffd23f'),(60,.05,-4,'#7b6cf6'),(22,.3,10,'#ff9ecd'),(70,.25,-10,'#fff')])+"""
 <svg class="base" viewBox="0 0 200 150"><rect x="14" y="10" width="172" height="136" rx="10" fill="#ff6b4a"/><rect x="88" y="10" width="24" height="136" fill="#ffd23f"/><rect x="14" y="10" width="172" height="14" fill="#00000018"/>"""+''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="#ffffff55"/>' for x,y in [(40,50),(150,40),(55,110),(140,118),(165,80),(35,85)])+"""</svg>
 <svg class="lid" viewBox="0 0 200 80"><path d="M100 30 C70 -4 40 4 56 26 C64 36 88 34 100 30 C112 34 136 36 144 26 C160 4 130 -4 100 30z" fill="#ffd23f" stroke="#e0a800" stroke-width="2"/><rect x="4" y="30" width="192" height="40" rx="8" fill="#ff8a6e"/><rect x="88" y="30" width="24" height="40" fill="#ffd23f"/></svg>
</button>
<p class="cnt" id="cnt" aria-live="polite"></p>
<p class="gs" id="hint">اكبس على الهدية 3 مرات وافتحها</p>""",
 body=demo(pre='أحلى هدية إنكم تكونوا معنا بعيد ميلاد', name='آدم', age=age_badge(7),
   wday='الجمعة', month='أيار', day='21', year='2027', time='4:30 مساءً', venue='نادي الألعاب', addr='عمّان، الصويفية', mapq='الصويفية'),
 when="'2027-05-21T16:30'", yes="'يا هلا {n}، جهّز حالك للمرح 🎈'",
 js=r"""
 """+AGE_HOOK+"""};
 let n=0;const box=$('box');
 box.onclick=()=>{if(n>=3)return;n++;box.classList.remove('s1','s2');void box.offsetWidth;
  if(n<3){box.classList.add(n===1?'s1':'s2');tone(n===1?330:440,.12,'square',.12);$('cnt').textContent=n===1?'كمان!':'كمان مرة!'}
  else{box.classList.add('open');if(!still)box.querySelectorAll('.bal').forEach(b=>b.animate([{opacity:0,transform:'translateY(0) rotate(0deg)'},{opacity:1,transform:'translateY(-12vh) rotate(0deg)',offset:.1},{opacity:1,transform:`translateY(-120vh) rotate(${b.dataset.r}deg)`}],{duration:2600,delay:b.dataset.d*1000,easing:'ease-in',fill:'forwards'}));noise(.2,.4,300);tone(600,.25,'triangle',.25,0,1200);$('cnt').textContent='مفاجأة! 🎉';$('hint').textContent='';setTimeout(()=>{cheer();confetti(['#ff6b4a','#ffd23f','#7b6cf6','#ff9ecd','#2bb3a3'])},300);reveal(2200)}};
""")

# 3) ارمِ الطاقية — طاقية تخرّج، الضيف بيسحبها لفوق أو بيكبس عليها وبتطير مع طواقي كمان
P['cap'] = dict(
 title='دعوة ارمِ الطاقية',
 search='دعوة تخرّج إلكترونية تفاعلية بالكحلي والذهبي: طاقية تخرّج سوداء بشرابة ذهبية، يسحبها الضيف لفوق أو يكبس عليها فتطير وهي تلف مع طواقي كثيرة وقصاصات ذهبية، وتظهر دعوة حفل التخرّج بالاسم والتخصص والتاريخ والعدّاد والمكان وتأكيد الحضور.',
 fonts='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Tajawal:wght@400;500;700&display=swap',
 vars='--bg:#f6f4ee;--ink:#14203a;--soft:#66708a;--acc:#1b2b55;--acc2:#d4a63c;--on:#fff;--on2:#14203a;--card:#fff;--line:#e4e0d4;--gbg:radial-gradient(ellipse at 50% 30%,#2a3f78,#0e1630 75%);--gink:#f6e7c1;--fb:Tajawal,Tahoma,sans-serif;--fh:700 clamp(54px,16vw,84px)/1.2 "Aref Ruqaa",serif;--fh2:700 28px "Aref Ruqaa",serif;--fh3:700 56px/1 "Aref Ruqaa",serif;--fq:700 22px/1.8 "Aref Ruqaa",serif',
 css=r"""
.capw{position:relative;width:min(70vw,280px);aspect-ratio:1.3;touch-action:none;cursor:grab}
.capw svg{width:100%;height:100%;overflow:visible}
.cap{transform-box:view-box;transform-origin:50% 50%}
.capw.fly .cap{animation:toss 1.6s cubic-bezier(.2,.7,.4,1) forwards}
@keyframes toss{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(-150vh) rotate(720deg)}}
.mini{position:fixed;bottom:-80px;width:60px;opacity:0;pointer-events:none;z-index:30}
.up{font-size:30px;line-height:1;opacity:.8}
@media(prefers-reduced-motion:no-preference){.up{animation:bob 1.2s ease-in-out infinite}}
@keyframes bob{50%{transform:translateY(-8px)}}
""",
 gate="""<p class="to" data-to hidden></p>
<p class="gs" data-f="k">دعوة حفل تخرّج</p>
<p class="gt">مبروك يا <span data-f="n">سارة</span></p>
<div class="up" aria-hidden="true">⬆</div>
<div class="capw" id="capw" role="button" tabindex="0" aria-label="ارمِ الطاقية"><svg viewBox="0 0 260 200"><g class="cap" id="cap">
 <path d="M70 92 v40 q60 32 120 0 v-40z" fill="#141a2b"/><path d="M70 120 q60 32 120 0" fill="none" stroke="#2a3350" stroke-width="3"/>
 <path d="M130 36 L250 82 L130 128 L10 82z" fill="#1f2740" stroke="#39436a" stroke-width="2"/>
 <circle cx="130" cy="82" r="7" fill="#d4a63c"/><path d="M130 82 Q190 92 214 104 V150" fill="none" stroke="#d4a63c" stroke-width="4"/>
 <path d="M206 148 h16 l4 34 h-24z" fill="#d4a63c"/><path d="M208 160 v22 M214 160 v22 M220 160 v22" stroke="#a47a1e" stroke-width="1.5"/>
</g></svg></div>
<p class="gs" id="hint">اسحب الطاقية لفوق أو اكبس عليها 🎓</p>""",
 body=demo(pre='رمينا الطاقية لفوق، وبدنا نحتفل فيكم بتخرّج', name='سارة', fam='بكالوريوس هندسة معمارية · الجامعة الأردنية',
   wday='الخميس', month='تموز', day='15', year='2027', time='7:00 مساءً', venue='قاعة الياسمين', addr='عمّان، الجبيهة', mapq='الجبيهة', cdt='باقي على الحفلة'),
 when="'2027-07-15T19:00'", yes="'يا هلا {n}، بنستناك نحتفل سوا 🎓'",
 js=r"""
 const capw=$('capw');let thrown=false,y0=null;
 const capSVG='<svg viewBox="0 0 260 200"><path d="M70 92 v40 q60 32 120 0 v-40z" fill="#5a6aa8"/><path d="M130 36 L250 82 L130 128 L10 82z" fill="#8090cc" stroke="#f6e7c1" stroke-width="3"/><path d="M130 82 Q190 92 214 104 V150" fill="none" stroke="#d4a63c" stroke-width="5"/></svg>';
 const toss=()=>{if(thrown)return;thrown=true;capw.classList.add('fly');noise(.5,.3,600);tone(300,.6,'sine',.15,0,900);$('hint').textContent='';
  if(!still)for(let i=0;i<14;i++){const m=document.createElement('div');m.className='mini';m.innerHTML=capSVG;m.style.left=(5+Math.random()*85)+'%';document.body.append(m);m.animate([{opacity:1,transform:'translate(0,0) rotate(0deg)'},{opacity:1,transform:`translate(${(Math.random()-.5)*200}px,-120vh) rotate(${(Math.random()-.5)*900}deg)`}],{duration:2200,delay:Math.random()*500,easing:'ease-out',fill:'forwards'});setTimeout(()=>m.remove(),3200)}
  setTimeout(()=>{cheer();confetti(['#d4a63c','#f6e7c1','#ffffff','#2a3f78'])},500);reveal(1900)};
 capw.addEventListener('pointerdown',e=>{y0=e.clientY;capw.setPointerCapture(e.pointerId)});
 capw.addEventListener('pointermove',e=>{if(y0!==null&&y0-e.clientY>40){y0=null;toss()}});
 capw.addEventListener('pointerup',()=>{if(y0!==null){y0=null;toss()}});
 capw.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toss()}});
""")

# 4) افتح الشهادة — لفافة مختومة بالشمع، الضيف بيكسر الختم وبتنفرد الشهادة
P['scroll'] = dict(
 title='دعوة افتح الشهادة',
 search='دعوة تخرّج إلكترونية تفاعلية: لفافة ورق قديم مربوطة بختم شمع أحمر، يكبس الضيف على الختم فينكسر وتنفرد اللفافة وتظهر شهادة فخر مكتوب عليها اسم الخريج بخط الرقعة، وبعدها دعوة حفل التخرّج بالتاريخ والعدّاد والمكان وتأكيد الحضور.',
 fonts='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Tajawal:wght@400;500;700&display=swap',
 vars='--bg:#f8f1e2;--ink:#3a2a18;--soft:#857055;--acc:#7a1f2b;--acc2:#c79a3e;--on:#fff;--on2:#3a2a18;--card:#fffaf0;--line:#e7d9bd;--gbg:radial-gradient(ellipse at 50% 40%,#5a3a24,#211309 75%);--gink:#f3e2bf;--fb:Tajawal,Tahoma,sans-serif;--fh:700 clamp(54px,16vw,84px)/1.2 "Aref Ruqaa",serif;--fh2:700 28px "Aref Ruqaa",serif;--fh3:700 56px/1 "Aref Ruqaa",serif;--fq:700 22px/1.8 "Aref Ruqaa",serif',
 css=r"""
.scr{position:relative;width:min(80vw,320px);display:flex;flex-direction:column;align-items:center}
.paper{width:88%;height:0;overflow:hidden;background:linear-gradient(90deg,#e9d6ad,#fbf1da 15%,#fbf1da 85%,#e9d6ad);color:#3a2a18;transition:height 1.4s cubic-bezier(.4,0,.2,1);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 16px;box-shadow:inset 0 0 30px #b8925055}
.scr.open .paper{height:300px}
.paper .ct{font:700 30px "Aref Ruqaa",serif;color:#7a1f2b;margin:0}
.paper .cn{font:700 44px/1.3 "Aref Ruqaa",serif;margin:6px 0}
.paper p{margin:0;font-size:14px;color:#6b5638}
.paper .orn{width:70%;height:10px;margin:10px 0;background:radial-gradient(circle,#c79a3e 2px,transparent 2.5px) 0 50%/14px 10px repeat-x}
.roll{width:100%;height:34px;border-radius:17px;background:linear-gradient(180deg,#c9a56a,#f3e0b5 40%,#a9844c);box-shadow:0 6px 14px #0006;position:relative;z-index:2}
.roll::before,.roll::after{content:"";position:absolute;top:4px;width:14px;height:26px;border-radius:7px;background:#5a3a24}
.roll::before{left:-6px}.roll::after{right:-6px}
.seal{position:absolute;top:50%;left:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border:0;border-radius:50%;background:radial-gradient(circle at 40% 35%,#b23a48,#6d1420);color:#f3c9a0;font:700 30px "Aref Ruqaa",serif;cursor:pointer;z-index:3;box-shadow:0 4px 10px #0007,inset 0 0 0 5px #8f2533;transition:transform .5s,opacity .5s}
.seal span{display:block;transform:translateY(-3px)}
.scr.open .seal{transform:scale(1.4) rotate(25deg);opacity:0;pointer-events:none}
.ribbon{position:absolute;top:50%;left:50%;width:30px;height:90px;margin:-10px 0 0 -15px;background:linear-gradient(90deg,#7a1f2b,#a8323f);clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%);transition:opacity .4s}
.scr.open .ribbon{opacity:0}
@media(prefers-reduced-motion:no-preference){.seal{animation:pls 2s ease-in-out infinite}.scr.open .seal{animation:none}}
@keyframes pls{50%{box-shadow:0 4px 10px #0007,inset 0 0 0 5px #8f2533,0 0 0 12px #b23a4822}}
""",
 gate="""<p class="to" data-to hidden></p>
<p class="gs" data-f="k">دعوة حفل تخرّج</p>
<div class="scr" id="scr">
 <div class="roll"></div>
 <div class="paper" id="paper"><p class="ct">شهادة فخر</p><div class="orn"></div><p>نشهد بكل حب إنه</p><p class="cn" data-f="n">يزن</p><p data-f="f">خرّيج دفعة 2027 · كلية الطب</p><div class="orn"></div></div>
 <div class="roll"></div>
 <div class="ribbon"></div>
 <button class="seal" id="seal" type="button" aria-label="اكسر الختم وافتح الشهادة"><span>ك</span></button>
</div>
<p class="gs" id="hint">اكبس على الختم وافتح الشهادة 📜</p>
<button class="tap" id="go" type="button" hidden>شوف الدعوة</button>""",
 body=demo(pre='بكل فخر واعتزاز، ندعوكم لمشاركتنا فرحة تخرّج', name='يزن', fam='خرّيج دفعة 2027 · كلية الطب',
   wday='السبت', month='آب', day='7', year='2027', time='8:00 مساءً', venue='فندق الأردن، القاعة الملكية', addr='عمّان، الدوار الثالث', mapq='الدوار الثالث'),
 when="'2027-08-07T20:00'", yes="'يا هلا {n}، نورتنا 🎓'",
 js=r"""
 window.LAB_HOOK=o=>{const x=$('paper');if(!o.f&&x)x.querySelector('[data-f="f"]').hidden=true};
 $('seal').onclick=()=>{$('scr').classList.add('open');noise(.18,.5,200);tone(180,.2,'square',.12);setTimeout(()=>noise(1.2,.12,2500),300);$('hint').hidden=true;
  setTimeout(()=>{cheer();confetti(['#c79a3e','#7a1f2b','#f3e2bf','#ffffff'],110);$('go').hidden=false;$('go').focus()},1300)};
 $('go').onclick=()=>reveal(0);
""")

def build():
    for k, d in P.items():
        os.makedirs(f'{ROOT}/lab/{k}', exist_ok=True)
        og = f'{ROOT}/lab/{k}/og.jpg'
        ogv = hashlib.md5(open(og,'rb').read()).hexdigest()[:8] if os.path.exists(og) else '0'
        html = PAGE.format(slug=k, ogv=ogv, title=d['title'], search=d['search'], fonts=d['fonts'], vars=d['vars'], base=BASE_CSS.strip(), css=d['css'].strip(),
                           gate=d['gate'], body=d['body'], when=d['when'], yes=d['yes'], common=COMMON_JS.rstrip(), js=d['js'].rstrip())
        open(f'{ROOT}/lab/{k}/index.html', 'w', encoding='utf-8').write(html)
    print('lab pages:', list(P))

if __name__ == '__main__':
    build()
