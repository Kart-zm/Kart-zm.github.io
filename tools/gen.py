import json, os, hashlib
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# رقم نسخة من محتوى الملفات المشتركة: لما يتغيروا، الجوالات بتجيب النسخة الجديدة بدل القديمة
VER=hashlib.md5(b''.join(open(os.path.join(ROOT,'assets',f),'rb').read() for f in ('invite.css','invite.js','api.js','music.js'))).hexdigest()[:8]

PAGE='''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{ogt}</title>
<meta name="claude:search" content="{search}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="كرت">
<meta property="og:title" content="{ogt}">
<meta property="og:description" content="{ogd}">
<meta property="og:image" content="https://kart-zm.com/{slug}/og.jpg?v={ogv}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?{fonts}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/invite.css?v={ver}">
<style>
:root{{color-scheme:{scheme};{vars}}}
{extra}
</style>
</head>
<body>
<div id="app"></div>
<script>
{pre}
window.INVITE={cfg};
{post}
</script>
<script src="../assets/api.js?v={ver}"></script>
<script src="../assets/music.js?v={ver}"></script>
<script src="../assets/invite.js?v={ver}"></script>
</body>
</html>
'''

def v(d): return ''.join(f'--{k}:{val};' for k,val in d.items())

themes={}

# 1. ملكي — أسود وذهبي
themes['noir']=dict(
 title='دعوة الملكي', scheme='dark',
 search='نموذج دعوة عرس إلكترونية فاخرة بالأسود والذهبي تبدأ بظرف أسود مختوم بالشمع ينفتح عند الضغط، فيها نجمة هندسية ذهبية وأسماء العروسين بخط الرقعة وعدّاد تنازلي وموقع القاعة وتأكيد حضور.',
 fonts='family=Aref+Ruqaa:wght@400;700&family=Tajawal:wght@300;400;500;700',
 vars=v({'bg':'#0b0908','ink':'#f2e8d5','soft':'#a8998a','accent':'#c99a45','foil':'linear-gradient(135deg,#f6e3a8,#c99a45 45%,#f0d28a 60%,#8a6424)','card':'#15110d','line':'#3b3026',
  'stage':'radial-gradient(ellipse at 50% 40%,#2a1d10,#0b0908 70%)','env':'#1c1712','env2':'#16120e','env3':'#231c15','paper':'#0d0b09','seal':'radial-gradient(circle at 40% 35%,#a3263f,#4f0b1b)',
  'f-title':'"Aref Ruqaa",serif','f-body':'Tajawal,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#f6e3a8,#c99a45 50%,#8a6424)','btn-ink':'#1a1206','r':'2px','r-btn':'2px','f-num':'Tajawal,sans-serif'}),
 extra='main{border-inline:1px solid #3b3026;max-width:540px}body{background:radial-gradient(ellipse at 50% 0,#22180e,#0b0908 60%) fixed}',
 pre='',
 cfg=dict(type='دعوة زفاف',pre='يتشرّف آل الزعبي وآل المصري بدعوتكم لحضور حفل زفاف',groom='يوسف',bride='ريم',families='نجل السيد إبراهيم الزعبي · كريمة السيد هاني المصري',
  date='2027-06-25T19:30',venue='قاعة القصر',address='عمّان، عبدون',mapQuery='عبدون عمان',demo=True,wa='',
  ornament='<svg class="orn" viewBox="-110 -110 220 220" style="width:min(52%,190px)"><defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#f6e3a8"/><stop offset="1" stop-color="#8a6424"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="1.2"><rect x="-68" y="-68" width="136" height="136"/><rect x="-68" y="-68" width="136" height="136" transform="rotate(22.5)"/><rect x="-68" y="-68" width="136" height="136" transform="rotate(45)"/><rect x="-68" y="-68" width="136" height="136" transform="rotate(67.5)"/><circle r="98"/><circle r="104" stroke-width=".5"/><rect x="-32" y="-32" width="64" height="64" transform="rotate(45)"/><circle r="16"/></g><circle r="5" fill="url(#g)"/></svg>'),
 post='')

# 2. عاجي — أبيض وذهب الشمبانيا
themes['ivory']=dict(
 title='دعوة العاجي', scheme='light',
 search='نموذج دعوة عرس إلكترونية عصرية بالأبيض العاجي وذهبي الشمبانيا تبدأ بظرف فاتح مختوم ينفتح عند الضغط، فيها قوس بخطوط رفيعة وأغصان، وأسماء العروسين بخط عربي أنيق وعدّاد تنازلي وموقع القاعة وتأكيد حضور.',
 fonts='family=Amiri:wght@400;700&family=Alexandria:wght@300;400;600',
 vars=v({'bg':'#fbfaf7','ink':'#1f1d1a','soft':'#7b746a','accent':'#b0905a','foil':'linear-gradient(135deg,#8f7040,#c9ab72 50%,#8f7040)','card':'#ffffff','line':'#e8e0d2',
  'stage':'linear-gradient(#f3eee5,#e9e1d3)','env':'#e4dac8','env2':'#efe8dc','env3':'#e9e0d0','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#d9be86,#9a7a45)','seal-ink':'#fff','env-line':'#c9ab72',
  'f-title':'Amiri,serif','f-body':'Alexandria,Tahoma,sans-serif','w-body':'300','btn':'#1f1d1a','btn-ink':'#fbfaf7','r':'4px','r-btn':'4px','f-num':'Alexandria,sans-serif','names':'clamp(54px,16vw,84px)'}),
 extra='h1 .and{font-family:Alexandria,sans-serif;font-weight:300}',
 pre='''const sprig=(x,y,dir)=>{let s=`<path d="M${x} ${y} q${dir*14} -40 ${dir*4} -78" fill="none" stroke="#b0905a"/>`;for(let i=1;i<6;i++){const yy=y-i*13,xx=x+dir*(Math.sin(i/2)*8);s+=`<ellipse cx="${xx+dir*7}" cy="${yy}" rx="7" ry="2.6" transform="rotate(${dir*-30} ${xx+dir*7} ${yy})" fill="#c9ab72"/><ellipse cx="${xx-dir*6}" cy="${yy-5}" rx="6" ry="2.3" transform="rotate(${dir*30} ${xx-dir*6} ${yy-5})" fill="#d9c49b"/>`}return s};
const ORN=`<svg class="orn" viewBox="0 0 240 190"><g fill="none" stroke="#b0905a" stroke-width="1.2"><path d="M62 190 V96 Q62 34 120 8 Q178 34 178 96 V190"/><path d="M74 190 V100 Q74 46 120 22 Q166 46 166 100 V190" stroke-width=".6"/></g><circle cx="120" cy="8" r="3" fill="#b0905a"/>${sprig(52,190,-1)}${sprig(188,190,1)}</svg>`;''',
 cfg=dict(type='دعوة زفاف',pre='بكل الحب، ندعوكم لمشاركتنا فرحة زفاف',groom='أحمد',bride='ليلى',families='نجل السيد محمود الخطيب · كريمة السيد خالد النجار',
  date='2027-07-16T20:00',venue='فندق ومنتجع الياسمين، القاعة الكبرى',address='عمّان، الدوار السابع',mapQuery='الدوار السابع عمان',quote='«وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً»',quoteBy='سورة الروم',demo=True,wa=''),
 post='window.INVITE.ornament=ORN;')

# 3. وردي عصري
themes['blush']=dict(
 title='دعوة الوردي', scheme='light',
 search='نموذج دعوة عرس إلكترونية عصرية بألوان وردية دافئة وتدرجات الغروب تبدأ بظرف وردي ينفتح عند الضغط، فيها دوائر متداخلة كشمس وقمر وخاتمين، وأسماء العروسين بخط كوفي حديث وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Reem+Kufi:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#fdf1ec','ink':'#3b1f2b','soft':'#8a6670','accent':'#c4677f','foil':'linear-gradient(135deg,#d77a8f,#9c3f5c)','card':'#fffaf7','line':'#f0d3ca',
  'stage':'linear-gradient(160deg,#fbe0d6,#f0bccb)','env':'#e7a3b2','env2':'#f2c3cc','env3':'#eab0bd','paper':'#fffaf7','seal':'radial-gradient(circle at 40% 35%,#d7708a,#9c3f5c)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'"Reem Kufi",sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'#3b1f2b','btn-ink':'#fff','r':'20px','f-num':'"Readex Pro",sans-serif'}),
 extra='body{background:linear-gradient(180deg,#fbe3da 0,#fdf1ec 420px)}.cd div{box-shadow:0 8px 20px #c4677f14}',
 pre='',
 cfg=dict(type='دعوة زفاف',pre='يسعدنا دعوتكم لحفل زفاف',groom='سامي',bride='نور',families='نجل السيد عمر الحسن · كريمة السيد فادي العلي',
  date='2027-05-14T18:00',venue='مطعم وحديقة السنديان',address='عمّان، دابوق',mapQuery='دابوق عمان',demo=True,wa='',
  ornament='<svg class="orn" viewBox="0 0 300 180"><defs><linearGradient id="s1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7b9a4"/><stop offset="1" stop-color="#d7708a"/></linearGradient><linearGradient id="s2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#f6d2c6" stop-opacity=".6"/></linearGradient></defs><circle cx="128" cy="96" r="72" fill="url(#s1)"/><circle cx="182" cy="84" r="56" fill="url(#s2)"/><g fill="none" stroke="#fff" stroke-width="3"><circle cx="144" cy="104" r="20"/><circle cx="170" cy="104" r="20"/></g><circle cx="58" cy="40" r="6" fill="#d7708a" opacity=".5"/><circle cx="252" cy="146" r="12" fill="none" stroke="#d7708a" stroke-width="1.5"/><path d="M30 172 H270" stroke="#e7a3b2"/></svg>'),
 post='')

# 4. زيتوني
themes['olive']=dict(
 title='دعوة الزيتون', scheme='dark',
 search='نموذج دعوة عرس إلكترونية فخمة بالأخضر الزيتوني والذهبي تبدأ بظرف زيتوني مختوم ينفتح عند الضغط، فيها غصن زيتون مرسوم، وأسماء العروسين بخط نسخ عربي وعدّاد تنازلي وبيت شعر وموقع القاعة وتأكيد حضور.',
 fonts='family=Scheherazade+New:wght@400;700&family=Tajawal:wght@300;400;500;700',
 vars=v({'bg':'#27301f','ink':'#f3eedc','soft':'#bcb79b','accent':'#d6b86a','foil':'linear-gradient(135deg,#f3dc9c,#c9a24f 55%,#9c7a32)','card':'#2f3a25','line':'#46523a',
  'stage':'radial-gradient(ellipse at 50% 40%,#3a4730,#1d2417 75%)','env':'#3b4830','env2':'#33402a','env3':'#435238','paper':'#f4efdf','seal':'radial-gradient(circle at 40% 35%,#9a4a2c,#5c2414)','seal-ink':'#f3dc9c',
  'f-title':'"Scheherazade New",serif','f-body':'Tajawal,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#f3dc9c,#c9a24f)','btn-ink':'#1d2417','r':'10px','f-num':'Tajawal,sans-serif','names':'clamp(54px,15vw,80px)'}),
 extra='',
 pre='''const OL=(()=>{let s='<svg class="orn" viewBox="0 0 300 130"><path d="M20 96 Q150 10 282 70" fill="none" stroke="#c9a24f" stroke-width="2" stroke-linecap="round"/>';const P=t=>[(1-t)**2*20+2*(1-t)*t*150+t*t*282,(1-t)**2*96+2*(1-t)*t*10+t*t*70];for(let i=1;i<14;i++){const t=i/14,[x,y]=P(t),[x2,y2]=P(t+.01),a=Math.atan2(y2-y,x2-x)*180/Math.PI,side=i%2?-1:1;s+=`<ellipse cx="${x}" cy="${y}" rx="16" ry="4.5" transform="rotate(${a+side*38} ${x} ${y}) translate(${14} 0)" fill="${i%3?'#8fa36a':'#b2c08a'}"/>`;if(i%4==2)s+=`<ellipse cx="${x}" cy="${y+side*10}" rx="5.5" ry="7" fill="#1d2417" stroke="#c9a24f" stroke-width="1"/>`}return s+'</svg>'})();''',
 cfg=dict(type='دعوة زفاف',pre='بفرحٍ يملأ القلوب، ندعوكم لحضور حفل زفاف',groom='عمر',bride='سلمى',families='نجل السيد زياد العمري · كريمة السيد نبيل حدّاد',
  date='2027-09-10T19:00',venue='مزرعة الزيتونة للمناسبات',address='جرش، الطريق السياحي',mapQuery='جرش الأردن',quote='على هذه الأرض ما يستحقّ الحياة',quoteBy='محمود درويش',demo=True,wa=''),
 post='window.INVITE.ornament=OL;')

# 5. كحلي ولؤلؤي — خطوبة
themes['midnight']=dict(
 title='دعوة الليلي', scheme='dark',
 search='نموذج دعوة خطوبة إلكترونية فخمة بالكحلي الغامق والفضي اللؤلؤي تبدأ بظرف كحلي بختم لؤلؤي ينفتح عند الضغط، فيها نافذة على شكل قوس إسلامي مع هلال ونجوم، وأسماء الخطيبين وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=El+Messiri:wght@500;700&family=Alexandria:wght@300;400;600',
 vars=v({'bg':'#0d1530','ink':'#eef0f6','soft':'#9aa3bf','accent':'#cfd6e6','foil':'linear-gradient(135deg,#ffffff,#b9c2d8 45%,#eef1f8 60%,#8a94ad)','card':'#141d3d','line':'#26315a',
  'stage':'radial-gradient(ellipse at 50% 30%,#1d2a5c,#0a1026 75%)','env':'#18234a','env2':'#121b3d','env3':'#1c2853','paper':'#0d1530','seal':'radial-gradient(circle at 40% 35%,#ffffff,#aab3c9)','seal-ink':'#0d1530','env-line':'#b9c2d8',
  'f-title':'"El Messiri",sans-serif','f-body':'Alexandria,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#ffffff,#b9c2d8)','btn-ink':'#0d1530','r':'16px','f-num':'Alexandria,sans-serif'}),
 extra='body{background:radial-gradient(ellipse at 50% 0,#1c2857,#0d1530 55%) fixed}',
 pre='',
 cfg=dict(type='دعوة خطوبة',pre='يسعدنا دعوتكم لمشاركتنا فرحة خطوبة',groom='كريم',bride='دانة',families='نجل السيد سامر القاسم · كريمة السيد رامي الشريف',
  date='2027-08-12T20:30',venue='روف توب ليالي عمّان',address='عمّان، جبل عمّان',mapQuery='جبل عمان',demo=True,wa='',
  ornament='<svg class="orn" viewBox="0 0 240 200"><defs><linearGradient id="p" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8a94ad"/></linearGradient></defs><g fill="none" stroke="url(#p)" stroke-width="1.3"><path d="M50 200 V96 C50 56 84 28 120 6 C156 28 190 56 190 96 V200"/><path d="M64 200 V100 C64 66 92 42 120 22 C148 42 176 66 176 100 V200" stroke-width=".6"/><path d="M120 6 V0"/></g><circle cx="120" cy="84" r="22" fill="url(#p)"/><circle cx="131" cy="77" r="19" fill="#0d1530"/><g fill="#eef1f8"><path d="M90 128 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/><path d="M152 118 l1.5 4.5 4.5 1.5 -4.5 1.5 -1.5 4.5 -1.5 -4.5 -4.5 -1.5 4.5 -1.5z"/><path d="M138 150 l1 3 3 1 -3 1 -1 3 -1 -3 -3 -1 3 -1z"/><circle cx="102" cy="160" r="1.5"/><circle cx="160" cy="160" r="1.2"/></g></svg>'),
 post='')


# 6. عيد ميلاد
themes['birthday']=dict(
 title='دعوة عيد ميلاد', scheme='light',
 search='نموذج دعوة عيد ميلاد إلكترونية مرحة وأنيقة تبدأ بظرف مرجاني مختوم ينفتح عند الضغط، فيها بالونات ملوّنة وقصاصات احتفال، واسم صاحب الحفلة بخط عربي مرح وعدّاد تنازلي وموقع الحفلة وتأكيد حضور.',
 fonts='family=Lemonada:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#fff8ef','ink':'#2b2340','soft':'#7a6f86','accent':'#ff6f61','foil':'linear-gradient(135deg,#ff6f61,#f4a23f)','card':'#ffffff','line':'#f3e1cc',
  'stage':'linear-gradient(160deg,#fff1df,#ffd9cf)','env':'#ff8a7a','env2':'#ff9d8f','env3':'#ff7d6c','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffd27a,#e89a1c)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'Lemonada,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'#2b2340','btn-ink':'#fff','r':'18px','f-num':'"Readex Pro",sans-serif','names':'clamp(56px,17vw,92px)'}),
 extra='body{background:radial-gradient(circle at 15% 8%,#ffe3d6 0,transparent 30%),radial-gradient(circle at 90% 20%,#d9f2ee 0,transparent 28%),#fff8ef}.fam{font-size:16px;color:var(--ink)}',
 pre=r"""const BAL=(()=>{const b=(x,y,r,c1,c2,id)=>`<defs><radialGradient id="${id}" cx=".35" cy=".3"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><path d="M${x} ${y+r*1.18} q-10 30 6 60 q14 26 -4 52" fill="none" stroke="#c9bfd0" stroke-width="1.2"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.18}" fill="url(#${id})"/><path d="M${x-5} ${y+r*1.18+6} l5 -7 l5 7z" fill="${c2}"/><ellipse cx="${x-r*.38}" cy="${y-r*.45}" rx="${r*.18}" ry="${r*.3}" fill="#fff" opacity=".55" transform="rotate(-25 ${x-r*.38} ${y-r*.45})"/>`;
let s='<svg class="orn" viewBox="0 0 280 220"><g class="a-bob" style="animation-delay:-.4s">'+b(92,78,40,'#ffb3a8','#ff6f61','b1')+'</g><g class="a-bob" style="animation-delay:-1.6s;animation-duration:3.8s">'+b(190,70,44,'#9fe3d8','#2a9d8f','b2')+'</g><g class="a-bob" style="animation-delay:-2.4s;animation-duration:3.5s">'+b(142,52,36,'#ffe19a','#f4a23f','b3')+'</g>';
const cf=[[30,40,'#ff6f61',20],[250,30,'#2a9d8f',-30],[40,150,'#f4a23f',45],[245,140,'#ff6f61',10],[70,200,'#2a9d8f',-15],[215,205,'#f4a23f',35],[20,95,'#9b8cd9',60],[262,90,'#9b8cd9',-50]];
s+=cf.map(([x,y,c,a])=>`<g class="a-tw" style="animation-delay:-${(x%9)/3}s"><rect x="${x}" y="${y}" width="10" height="5" rx="2" fill="${c}" transform="rotate(${a} ${x} ${y})"/></g>`).join('');return s+'</svg>'})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='تدعوكم لمشاركتها فرحة عيد ميلادها',name='لين',families='تتمّ عامها الخامس',
  date='2027-04-23T17:00',venue='حديقة ومطعم الربيع',address='عمّان، خلدا',mapQuery='خلدا عمان',cdLabel='باقي على الحفلة',demo=True,wa=''),
 post='window.INVITE.ornament=BAL;')

# 7. تخرّج
themes['graduation']=dict(
 title='دعوة تخرّج', scheme='dark',
 search='نموذج دعوة حفل تخرّج إلكترونية فخمة بالعنابي الغامق والذهبي تبدأ بظرف عنابي مختوم ينفتح عند الضغط، فيها قبعة تخرّج وغصنا غار ذهبيان، واسم الخرّيج وتخصصه وعدّاد تنازلي وبيت شعر وموقع الحفل وتأكيد حضور.',
 fonts='family=Noto+Kufi+Arabic:wght@500;700&family=Tajawal:wght@300;400;500;700',
 vars=v({'bg':'#3b0d1a','ink':'#f7ecdf','soft':'#cfb2a8','accent':'#d9b25f','foil':'linear-gradient(135deg,#f6dc98,#d0a24c 50%,#9b7330)','card':'#4a1424','line':'#61243a',
  'stage':'radial-gradient(ellipse at 50% 35%,#5a1628,#2a0812 75%)','env':'#5a1a2b','env2':'#4d1524','env3':'#661f32','paper':'#f7ecdf','seal':'radial-gradient(circle at 40% 35%,#f6dc98,#b08637)','seal-ink':'#3b0d1a','env-line':'#d9b25f',
  'f-title':'"Noto Kufi Arabic",sans-serif','f-body':'Tajawal,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#f6dc98,#d0a24c)','btn-ink':'#2a0812','r':'8px','r-btn':'8px','f-num':'Tajawal,sans-serif','f-quote':'Tajawal,sans-serif','names':'clamp(50px,15vw,80px)'}),
 extra='body{background:radial-gradient(ellipse at 50% 0,#561627,#3b0d1a 55%) fixed}.fam{color:var(--ink);font-size:16px}blockquote{font-size:20px;font-weight:500}',
 pre=r"""const CAP=(()=>{let s='<svg class="orn" viewBox="0 0 280 200"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc98"/><stop offset="1" stop-color="#9b7330"/></linearGradient></defs>';
const leaf=(cx,cy,a)=>`<ellipse cx="${cx}" cy="${cy}" rx="11" ry="4.5" transform="rotate(${a} ${cx} ${cy})" fill="url(#gg)"/>`;
for(const d of [-1,1]){s+=`<path d="M${140+d*30} 188 Q${140+d*112} 160 ${140+d*96} 60" fill="none" stroke="url(#gg)" stroke-width="2"/>`;for(let i=0;i<8;i++){const t=i/8,y=182-t*118,x=140+d*(34+Math.sin(t*2.6)*68);s+=leaf(x+d*9,y,d*-40)+leaf(x-d*7,y-6,d*40)}}
s+='<path d="M140 52 L232 90 L140 128 L48 90Z" fill="#2a0812" stroke="url(#gg)" stroke-width="2"/><path d="M92 108 V140 Q140 162 188 140 V108 L140 128Z" fill="#2a0812" stroke="url(#gg)" stroke-width="2"/><circle cx="140" cy="90" r="5" fill="url(#gg)"/><path d="M140 90 L206 104 V138" fill="none" stroke="url(#gg)" stroke-width="2"/><path d="M200 138 h12 l3 18 h-18z" fill="url(#gg)"/>';
return s+'</svg>'})();""",
 cfg=dict(type='دعوة حفل تخرّج',pre='بكل فخر، ندعوكم لمشاركتنا فرحة تخرّج',name='رهف',families='كلية الهندسة · دفعة 2027',
  date='2027-07-02T19:00',venue='قاعة الأمير للاحتفالات',address='عمّان، الجبيهة',mapQuery='الجبيهة عمان',cdLabel='باقي على الحفلة',quote='ومَن طلبَ العُلا سهرَ الليالي',quoteBy='الإمام الشافعي',demo=True,wa=''),
 post='window.INVITE.ornament=CAP;')



# ===== أعياد ميلاد إضافية =====
themes['birthday-gold']=dict(
 title='عيد ميلاد ذهبي', scheme='dark',
 search='نموذج دعوة عيد ميلاد إلكترونية فاخرة للكبار بالأسود والذهبي، فيها رقم العمر الكبير بإطار ذهبي ولمعات، وظرف أسود مختوم ينفتح عند الضغط، وعدّاد تنازلي وموقع الحفلة وتأكيد حضور.',
 fonts='family=Amiri:wght@400;700&family=Tajawal:wght@300;400;500;700',
 vars=v({'bg':'#121110','ink':'#f4ece0','soft':'#aaa092','accent':'#d4ad62','foil':'linear-gradient(135deg,#f7e2a6,#d4ad62 50%,#9c7631)','card':'#1b1917','line':'#35302a',
  'stage':'radial-gradient(ellipse at 50% 40%,#2b241b,#0c0b0a 75%)','env':'#1f1c19','env2':'#191714','env3':'#26221e','paper':'#121110','seal':'radial-gradient(circle at 40% 35%,#e8b9b0,#a8695f)','seal-ink':'#fff6ea',
  'f-title':'Amiri,serif','f-body':'Tajawal,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#f7e2a6,#d4ad62)','btn-ink':'#1a1408','r':'4px','r-btn':'4px','f-num':'Tajawal,sans-serif','names':'clamp(56px,16vw,86px)'}),
 extra='.fam{color:var(--ink);font-size:17px}',
 pre=r"""const AGE=C=>{const age=String(C.age||30).replace(/[^0-9]/g,'').slice(0,3)||'30';const sp=(x,y,r)=>`<g class="a-tw" style="animation-delay:-${(x%5)*.45}s"><path d="M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z" fill="url(#ag)"/></g>`;
return `<svg class="orn" viewBox="0 0 280 200"><defs><linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e2a6"/><stop offset=".5" stop-color="#d4ad62"/><stop offset="1" stop-color="#9c7631"/></linearGradient></defs><circle cx="140" cy="100" r="88" fill="none" stroke="url(#ag)" stroke-width="1.2"/><circle cx="140" cy="100" r="94" fill="none" stroke="url(#ag)" stroke-width=".5"/><text x="140" y="140" text-anchor="middle" font-family="Amiri,serif" font-weight="700" font-size="${age.length>2?84:118}" fill="none" stroke="url(#ag)" stroke-width="2">${age}</text>${sp(52,40,12)}${sp(232,52,9)}${sp(240,160,14)}${sp(40,150,8)}${sp(200,20,6)}</svg>`};""",
 cfg=dict(type='دعوة عيد ميلاد',pre='تدعوكم لسهرة احتفال بعيد ميلادها',name='سارة',families='تحتفل بعامها الثلاثين',
  date='2027-03-19T20:00',venue='روف توب السماء',address='عمّان، اللويبدة',mapQuery='اللويبدة عمان',cdLabel='باقي على السهرة',age='30',demo=True,wa=''),
 post='window.INVITE.ornament=AGE;')

themes['birthday-space']=dict(
 title='عيد ميلاد الفضاء', scheme='dark',
 search='نموذج دعوة عيد ميلاد إلكترونية للأطفال بطابع الفضاء، فيها صاروخ وكوكب بحلقة ونجوم على سماء زرقاء غامقة، وظرف أزرق مختوم ينفتح عند الضغط، واسم الطفل بخط عريض وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#14215a','ink':'#f3f5ff','soft':'#a9b3e0','accent':'#ffd23f','foil':'linear-gradient(135deg,#ffe066,#ff9f1c)','card':'#1c2b6e','line':'#2c3d85',
  'stage':'radial-gradient(circle at 70% 20%,#2b3f9a,#0e1847 70%)','env':'#2a3c96','env2':'#23338a','env3':'#3247a8','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffe066,#ff9f1c)','seal-ink':'#14215a','env-line':'#ffd23f',
  'f-title':'Lalezar,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'400','btn':'#ffd23f','btn-ink':'#14215a','r':'18px','f-num':'"Readex Pro",sans-serif','names':'clamp(60px,18vw,96px)'}),
 extra='body{background:radial-gradient(1.5px 1.5px at 12% 20%,#fff,transparent),radial-gradient(1px 1px at 80% 12%,#fff,transparent),radial-gradient(1.5px 1.5px at 60% 40%,#fff,transparent),radial-gradient(1px 1px at 30% 70%,#fff,transparent),radial-gradient(1.5px 1.5px at 90% 80%,#fff,transparent),#14215a}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const RKT=`<svg class="orn" viewBox="0 0 280 210"><g class="a-bob" style="animation-duration:5s"><circle cx="210" cy="70" r="34" fill="#ff7b54"/><circle cx="200" cy="60" r="8" fill="#e85d3a"/><circle cx="220" cy="84" r="5" fill="#e85d3a"/><ellipse cx="210" cy="72" rx="56" ry="12" fill="none" stroke="#ffd23f" stroke-width="4" transform="rotate(-18 210 72)"/></g>
<g class="a-fly"><g transform="translate(100 112) rotate(35)"><path d="M0 -70 C22 -46 24 -6 18 30 H-18 C-24 -6 -22 -46 0 -70Z" fill="#f3f5ff"/><path d="M-18 30 L-34 50 L-16 42Z M18 30 L34 50 L16 42Z" fill="#ff7b54"/><circle cy="-20" r="11" fill="#4ec9f0" stroke="#2c3d85" stroke-width="4"/><g class="a-flick" style="transform-origin:50% 0"><path d="M-12 30 Q0 72 12 30Z" fill="#ffd23f"/><path d="M-6 30 Q0 54 6 30Z" fill="#ff7b54"/></g></g></g>
<g fill="#ffd23f"><path class="a-tw" d="M40 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/><path class="a-tw" style="animation-delay:-.8s" d="M250 170 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/><path class="a-tw" style="animation-delay:-1.6s" d="M150 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g><g fill="#fff"><circle cx="30" cy="160" r="2"/><circle cx="170" cy="190" r="1.5"/><circle cx="260" cy="20" r="1.5"/></g></svg>`;""",
 cfg=dict(type='دعوة عيد ميلاد',pre='يدعوكم لرحلة إلى الفضاء في عيد ميلاده',name='آدم',families='يتمّ عامه الرابع',
  date='2027-05-07T16:30',venue='مدينة الألعاب الكبرى',address='عمّان، شارع المطار',mapQuery='شارع المطار عمان',cdLabel='باقي على الانطلاق',demo=True,wa=''),
 post='window.INVITE.ornament=RKT;')

themes['birthday-cake']=dict(
 title='عيد ميلاد الكيكة', scheme='light',
 search='نموذج دعوة عيد ميلاد إلكترونية ناعمة بألوان الباستيل الوردي والنعناعي، فيها كيكة بطبقات وشمعة ورشات ملوّنة، وظرف وردي مختوم ينفتح عند الضغط، واسم الطفل بخط عربي مرح وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Marhey:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#fdf6f8','ink':'#4a2f3c','soft':'#8f7381','accent':'#ef8fb0','foil':'linear-gradient(135deg,#f49cbb,#e0729a)','card':'#ffffff','line':'#f4dde6',
  'stage':'linear-gradient(160deg,#dff5ee,#fde1ea)','env':'#f6b8cc','env2':'#f9c9d8','env3':'#f3aac2','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#a8e6d6,#5fbfa5)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'Marhey,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'#4a2f3c','btn-ink':'#fff','r':'22px','f-num':'"Readex Pro",sans-serif','names':'clamp(58px,17vw,92px)'}),
 extra='body{background:linear-gradient(180deg,#e3f6f0 0,#fdf6f8 380px)}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const CAKE=(()=>{const sp=[[96,136,'#5fbfa5',30],[120,150,'#ffd166',-20],[150,140,'#5fbfa5',60],[176,152,'#ef8fb0',10],[190,134,'#ffd166',-40],[108,104,'#ef8fb0',45],[140,98,'#ffd166',0],[170,106,'#5fbfa5',-30]];
return `<svg class="orn" viewBox="0 0 280 210"><ellipse cx="140" cy="196" rx="96" ry="8" fill="#f4dde6"/><rect x="66" y="126" width="148" height="66" rx="14" fill="#f9c9d8"/><path d="M66 140 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 4 0 V136 a14 14 0 0 0 -14 -10 H80 a14 14 0 0 0 -14 10Z" fill="#fff"/><rect x="88" y="86" width="104" height="44" rx="12" fill="#bfece0"/><path d="M88 98 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q6 8 4 0 V94 a12 12 0 0 0 -12 -8 H100 a12 12 0 0 0 -12 8Z" fill="#fff"/>${sp.map(([x,y,c,a])=>`<rect x="${x}" y="${y}" width="9" height="3.5" rx="1.7" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<rect x="134" y="44" width="12" height="42" rx="4" fill="#ffd166"/><path d="M134 54 l12 -6 M134 66 l12 -6 M134 78 l12 -6" stroke="#ef8fb0" stroke-width="3"/><g class="a-flick"><path d="M140 14 C150 26 148 38 140 40 C132 38 130 26 140 14Z" fill="#ffb347"/><path d="M140 24 C145 31 144 37 140 38 C136 37 135 31 140 24Z" fill="#fff3c4"/></g><g fill="#ffd166"><path class="a-tw" d="M64 60 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z"/><path class="a-tw" style="animation-delay:-1s" d="M216 48 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/><path class="a-tw" style="animation-delay:-1.7s" d="M232 112 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g></svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='تدعوكم لمشاركتها أول شمعة',name='جود',families='عيد ميلادها الأول',
  date='2027-02-12T16:00',venue='كافيه وحديقة الياسمين',address='عمّان، عبدون',mapQuery='عبدون عمان',cdLabel='باقي على الحفلة',demo=True,wa=''),
 post='window.INVITE.ornament=CAKE;')

# ===== أعياد ميلاد بشخصيات وألعاب (رسومات أصلية) =====
themes['birthday-hero']=dict(
 title='عيد ميلاد البطل الخارق', scheme='dark',
 search='نموذج دعوة عيد ميلاد إلكترونية للأطفال بطابع الأبطال الخارقين، فيها بطل صغير طاير بعباية حمرا وشعار برق وانفجار كوميكس أصفر، وظرف مختوم ينفتح عند الضغط، واسم الطفل بخط عريض وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#1a2a78','ink':'#ffffff','soft':'#b8c3f0','accent':'#ffd23f','foil':'linear-gradient(135deg,#ffe066,#ffb703)','card':'#22359a','line':'#3448b0',
  'stage':'radial-gradient(circle at 50% 30%,#2f49c4,#101b57 75%)','env':'#e63946','env2':'#d62f3c','env3':'#f04452','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffe066,#ffb703)','seal-ink':'#1a2a78','env-line':'#ffd23f',
  'f-title':'Lalezar,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'400','btn':'#e63946','btn-ink':'#fff','r':'14px','f-num':'Lalezar,sans-serif','names':'clamp(62px,19vw,100px)'}),
 extra='body{background:radial-gradient(#ffffff14 1.2px,transparent 1.6px) 0 0/14px 14px,linear-gradient(180deg,#22389e 0,#1a2a78 420px)}.fam{color:var(--ink);font-size:17px}h1{text-shadow:3px 3px 0 #e63946}',
 pre=r"""const HERO=(()=>{const N=18,P=[];for(let i=0;i<N*2;i++){const r=i%2?62:98,a=Math.PI*i/N;P.push((140+r*Math.cos(a)).toFixed(1)+','+(108+r*0.78*Math.sin(a)).toFixed(1))}
return `<svg class="orn" viewBox="0 0 280 210"><polygon class="a-pulse" style="animation-duration:2.2s" points="${P.join(' ')}" fill="#ffd23f" stroke="#1a1206" stroke-width="3" stroke-linejoin="round"/><g stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"><path class="a-zoom" d="M30 150 h46"/><path class="a-zoom" style="animation-delay:-.2s" d="M18 168 h40"/><path class="a-zoom" style="animation-delay:-.4s" d="M40 186 h34"/></g>
<g class="a-fly"><g transform="rotate(-24 140 110)"><path d="M118 96 C88 92 60 110 40 140 C70 134 92 138 112 126 Z" fill="#e63946" stroke="#1a1206" stroke-width="3" stroke-linejoin="round"/><path d="M110 92 h66 a16 16 0 0 1 0 32 h-66 a16 16 0 0 1 0 -32Z" fill="#2f5bd3" stroke="#1a1206" stroke-width="3"/><path d="M96 98 h-30 a8 8 0 0 0 0 16 h30Z" fill="#2f5bd3" stroke="#1a1206" stroke-width="3"/><rect x="58" y="98" width="14" height="16" rx="5" fill="#e63946" stroke="#1a1206" stroke-width="3"/><path d="M176 98 h28 a8 8 0 0 1 0 16 h-28Z" fill="#2f5bd3" stroke="#1a1206" stroke-width="3"/><circle cx="212" cy="106" r="9" fill="#f2c29b" stroke="#1a1206" stroke-width="3"/><circle cx="196" cy="84" r="18" fill="#f2c29b" stroke="#1a1206" stroke-width="3"/><path d="M178 80 q18 -26 36 0 q-6 -6 -18 -5 q-12 -1 -18 5Z" fill="#3a2414"/><path d="M180 84 h32 v8 h-32Z" fill="#e63946" stroke="#1a1206" stroke-width="2"/><circle cx="190" cy="88" r="2.2" fill="#fff"/><circle cx="204" cy="88" r="2.2" fill="#fff"/><circle cx="144" cy="108" r="12" fill="#ffd23f" stroke="#1a1206" stroke-width="3"/><path d="M147 99 l-8 11 h6 l-3 8 l9 -12 h-6z" fill="#e63946"/></g></g>
<g fill="#fff"><path class="a-tw" d="M236 40 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z"/><path class="a-tw" style="animation-delay:-1.2s" d="M44 46 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/></g></svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='البطل الخارق بيدعوكم على عيد ميلاده',name='زين',families='يتمّ عامه الخامس',
  date='2027-04-16T16:30',venue='صالة الأبطال للألعاب',address='عمّان، خلدا',mapQuery='خلدا عمان',cdLabel='باقي على المهمة',demo=True,wa=''),
 post='window.INVITE.ornament=HERO;')

themes['birthday-pixel']=dict(
 title='عيد ميلاد عالم البكسل', scheme='light',
 search='نموذج دعوة عيد ميلاد إلكترونية للأطفال بطابع ألعاب المكعبات والبكسل، فيها مكعب عشب وتراب وشجرة وغيوم وقلوب مربعة على سماء زرقاء، وظرف مختوم ينفتح عند الضغط، واسم الطفل بخط عريض وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#e9f6ff','ink':'#2b2118','soft':'#6b5a48','accent':'#4caf2f','foil':'linear-gradient(180deg,#6fd13c 0 50%,#3f9a22 50%)','card':'#ffffff','line':'#cfe3c4',
  'stage':'linear-gradient(180deg,#7cc7ff 0 80%,#5fb83a 80% 85%,#8a5a35 85%)','env':'#8a5a35','env2':'#7a4e2d','env3':'#9c6a40','paper':'#fff','seal':'#5fb83a','seal-ink':'#fff','env-line':'#5fb83a',
  'f-title':'Lalezar,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'400','w-title':'400','btn':'#4caf2f','btn-ink':'#fff','r':'0px','f-num':'Lalezar,sans-serif','names':'clamp(62px,19vw,100px)'}),
 extra='body{background:linear-gradient(180deg,#8fd0ff 0,#e9f6ff 420px)}.fam{color:var(--ink);font-size:17px}h1{text-shadow:4px 4px 0 #2b211826}.cd div,.btn,button{box-shadow:4px 4px 0 #2b211833}',
 pre=r"""const PIX=(()=>{const S=7,px=(x,y,c,w=1,h=1)=>`<rect x="${x*S}" y="${y*S}" width="${w*S}" height="${h*S}" fill="${c}"/>`;let o='';
const cl=(x,y)=>px(x,y,'#fff',6,2)+px(x+1,y-1,'#fff',3,1)+px(x+7,y+1,'#fff',2,1);o+='<g class="a-drift">'+cl(2,3)+'</g><g class="a-drift" style="animation-delay:-3s;animation-duration:9s">'+cl(27,1)+'</g>';
o+='<g class="a-pulse" style="animation-duration:3s">'+px(31,8,'#ffd23f',4,4)+px(32,7,'#ffd23f',2,1)+px(32,12,'#ffd23f',2,1)+px(30,9,'#ffd23f',1,2)+px(35,9,'#ffd23f',1,2)+'</g>';
const G=['#5fb83a','#6fd13c','#4ea52e'],D=['#8a5a35','#9c6a40','#74492a','#a8784c'];
o+='<g class="a-bob" style="animation-duration:2.4s">';for(let i=0;i<10;i++)for(let j=0;j<3;j++)o+=px(15+i,13+j,G[(i*3+j*5)%3]);
for(let i=0;i<10;i++)for(let j=3;j<11;j++)o+=px(15+i,13+j,j==3&&(i%3==1)?G[1]:D[(i*7+j*3)%4]);
o+=px(15,24,'#00000022',10,0.3)+'</g>';
o+='<g class="a-sway" style="animation-duration:4s">'+px(5,18,'#7a4e2d',2,7)+px(2,12,'#3f9a22',8,6)+px(3,11,'#4caf2f',6,1)+px(3,13,'#2f7d18',2,2)+px(7,15,'#2f7d18',2,2)+'</g>';
const hrt=(x,y,c)=>px(x,y,c,2,1)+px(x+3,y,c,2,1)+px(x-1,y+1,c,7,2)+px(x,y+3,c,5,1)+px(x+1,y+4,c,3,1)+px(x+2,y+5,c,1,1);
o+='<g class="a-pulse">'+hrt(29,17,'#e63946')+'</g><g class="a-pulse" style="animation-delay:-.7s">'+hrt(32,23,'#ff6b8b')+'</g>';
o+=px(0,27,'#5fb83a',40,1)+px(0,28,'#8a5a35',40,2);
return `<svg class="orn" viewBox="0 0 280 210" shape-rendering="crispEdges">${o}</svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='بيدعوكم تبنوا معه أحلى يوم بعيد ميلاده',name='كرم',families='يتمّ عامه الثامن',
  date='2027-06-11T17:00',venue='بيت المكعبات للألعاب',address='عمّان، الصويفية',mapQuery='الصويفية عمان',cdLabel='باقي على اللعب',demo=True,wa=''),
 post='window.INVITE.ornament=PIX;')

themes['birthday-doodle']=dict(
 title='عيد ميلاد الشخابيط', scheme='light',
 search='نموذج دعوة عيد ميلاد إلكترونية للأطفال بطابع رسومات الأقلام الملوّنة على ورقة دفتر، فيها شمس وبالون ونجمة وقلب مرسومين بخط إيد، وظرف مختوم ينفتح عند الضغط، واسم الطفل بخط مرح وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Marhey:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#fffdf5','ink':'#2d3a6b','soft':'#6c769c','accent':'#ff6b4a','foil':'linear-gradient(135deg,#ff6b4a,#ff9f1c)','card':'#ffffff','line':'#e7e3d3',
  'stage':'repeating-linear-gradient(180deg,#fffdf5 0 30px,#cfe0f5 30px 31px)','env':'#ffd166','env2':'#ffc94a','env3':'#ffdb85','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ff8a6b,#ff6b4a)','seal-ink':'#fff','env-line':'#2d3a6b',
  'f-title':'Marhey,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'700','btn':'#2d3a6b','btn-ink':'#fff','r':'18px 6px 18px 6px','f-num':'Marhey,sans-serif','names':'clamp(58px,17vw,92px)'}),
 extra='body{background:linear-gradient(90deg,transparent 34px,#ff9d9d55 34px 36px,transparent 36px),repeating-linear-gradient(180deg,#fffdf5 0 30px,#dce7f5 30px 31px)}.fam{color:var(--ink);font-size:17px}.cd div{border:2px dashed #2d3a6b55}',
 pre=r"""const DOOD=`<svg class="orn" viewBox="0 0 280 210"><defs><filter id="cr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/></filter></defs><g filter="url(#cr)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="5">
<circle cx="56" cy="52" r="22" stroke="#ffb703"/><path d="M50 46 q2 -3 4 0 M60 46 q2 -3 4 0 M50 58 q7 6 14 0" stroke="#ffb703" stroke-width="3.5"/><g stroke="#ffb703" class="a-slow"><path d="M56 18 v-8"/><path d="M56 86 v8"/><path d="M22 52 h-8"/><path d="M90 52 h8"/><path d="M32 28 l-6 -6"/><path d="M80 76 l6 6"/><path d="M80 28 l6 -6"/><path d="M32 76 l-6 6"/></g>
<g class="a-sway" style="animation-duration:3s"><path d="M200 30 c-22 0 -30 22 -24 40 c5 14 16 22 24 26 c8 -4 19 -12 24 -26 c6 -18 -2 -40 -24 -40Z" stroke="#ff6b4a" fill="#ff6b4a33"/><path d="M200 96 l-5 7 h10z M200 103 c-6 14 10 22 0 36 c-8 12 4 20 -2 34" stroke="#2d3a6b" stroke-width="3"/></g>
<path class="a-sway" style="transform-origin:center;animation-duration:2s" d="M240 120 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" stroke="#3a86ff" fill="#3a86ff33"/>
<path class="a-pulse" d="M60 160 c-10 -14 -30 -4 -20 12 c6 10 20 18 20 18 s14 -8 20 -18 c10 -16 -10 -26 -20 -12Z" stroke="#ff4d8d" fill="#ff4d8d33"/>
<path d="M110 186 c10 -12 20 12 30 0 s20 12 30 0 s20 12 30 0" stroke="#2ec4b6"/><path d="M118 40 c4 -10 16 -10 16 0 s-12 10 -12 0 s8 -16 20 -8" stroke="#8338ec" stroke-width="4"/></g></svg>`;""",
 cfg=dict(type='دعوة عيد ميلاد',pre='رسمتلكم دعوة بإيدي على عيد ميلادي',name='ليان',families='عيد ميلادها السادس',
  date='2027-03-26T16:00',venue='مرسم ألوان للأطفال',address='عمّان، الجبيهة',mapQuery='الجبيهة عمان',cdLabel='باقي على الحفلة',demo=True,wa=''),
 post='window.INVITE.ornament=DOOD;')

themes['birthday-forest']=dict(
 title='عيد ميلاد غابة الفطر', scheme='dark',
 search='نموذج دعوة عيد ميلاد إلكترونية للأطفال بطابع غابة سحرية، فيها فطر بقبعات حمرا ونقط بيضا وعشب ويراعات مضيئة على خلفية خضرا غامقة، وظرف مختوم ينفتح عند الضغط، واسم الطفل بخط مرح وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lemonada:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#173628','ink':'#f4f1df','soft':'#aac2ac','accent':'#ffd166','foil':'linear-gradient(135deg,#ffe08a,#f4a259)','card':'#1f4533','line':'#2d5a43',
  'stage':'radial-gradient(circle at 50% 35%,#2a5a40,#0f261b 75%)','env':'#c8423b','env2':'#b5372f','env3':'#d6534b','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffe08a,#f4a259)','seal-ink':'#173628','env-line':'#fff',
  'f-title':'Lemonada,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'700','btn':'#ffd166','btn-ink':'#173628','r':'20px','f-num':'"Readex Pro",sans-serif','names':'clamp(52px,15vw,84px)'}),
 extra='body{background:radial-gradient(3px 3px at 15% 25%,#ffe58a,transparent),radial-gradient(2px 2px at 85% 15%,#ffe58a,transparent),radial-gradient(3px 3px at 70% 45%,#ffe58a99,transparent),radial-gradient(2px 2px at 25% 60%,#ffe58a,transparent),#173628}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const MUSH=(()=>{const m=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 q-2 -26 2 -34 h24 q4 8 2 34 q-14 6 -28 0Z" fill="#f4ecd8"/><path d="M-6 -12 a3 4 0 1 0 0.1 0 M6 -12 a3 4 0 1 0 0.1 0" fill="#3b2a1a"/><path d="M-48 -30 C-46 -70 46 -70 48 -30 C30 -22 -30 -22 -48 -30Z" fill="${c}"/><g fill="#fff"><circle cx="-24" cy="-44" r="7"/><circle cx="4" cy="-54" r="6"/><circle cx="28" cy="-40" r="7"/><circle cx="-4" cy="-34" r="4"/></g></g>`;
const gr=x=>`<path d="M${x} 196 q4 -16 2 -26 q6 10 4 26 q6 -14 10 -20 q-2 12 -2 20Z" fill="#3f8a4e"/>`;
const ff=(x,y,r)=>`<g class="a-blink" style="animation-delay:-${(x%7)*.3}s;animation-duration:${2+(y%5)*.3}s"><circle cx="${x}" cy="${y}" r="${r*3}" fill="#ffe58a" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffe58a"/></g>`;
return `<svg class="orn" viewBox="0 0 280 210"><ellipse cx="140" cy="198" rx="130" ry="10" fill="#0f261b"/><g class="a-squish">${m(150,194,1.25,'#d6453c')}</g><g class="a-squish" style="animation-delay:-1s">${m(72,196,.8,'#f4a259')}</g><g class="a-squish" style="animation-delay:-2s">${m(214,196,.65,'#d6453c')}</g>${[30,52,100,190,240,258].map(gr).join('')}${ff(40,60,3)}${ff(240,52,3.5)}${ff(110,30,2.5)}${ff(200,110,2.5)}${ff(30,130,2)}${ff(258,140,2)}</svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='تعالوا معنا على مغامرة بالغابة السحرية بعيد ميلاده',name='يوسف',families='يتمّ عامه الرابع',
  date='2027-05-21T16:30',venue='حديقة الغابة',address='عمّان، دابوق',mapQuery='دابوق عمان',cdLabel='باقي على المغامرة',demo=True,wa=''),
 post='window.INVITE.ornament=MUSH;')

themes['birthday-castle']=dict(
 title='عيد ميلاد قصر الأميرة', scheme='light',
 search='نموذج دعوة عيد ميلاد إلكترونية للبنات بطابع قصر الأميرة، فيها قصر وردي بأبراج وأعلام ونجوم ذهبية وتاج، وظرف ليلكي مختوم ينفتح عند الضغط، واسم الطفلة بخط عربي أنيق وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=El+Messiri:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#fbf3fb','ink':'#5b3566','soft':'#97789f','accent':'#d4a24c','foil':'linear-gradient(135deg,#e6c27a,#c48c3a,#f3dca0)','card':'#ffffff','line':'#efdcef',
  'stage':'linear-gradient(170deg,#f3e0fb,#fde6ef)','env':'#d9b8ec','env2':'#e4c8f2','env3':'#ceaae6','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#f3dca0,#c48c3a)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'"El Messiri",serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'700','btn':'#5b3566','btn-ink':'#fff','r':'22px','f-num':'"El Messiri",serif','names':'clamp(58px,17vw,92px)'}),
 extra='body{background:radial-gradient(2px 2px at 20% 18%,#d4a24c,transparent),radial-gradient(2px 2px at 78% 10%,#d4a24c,transparent),radial-gradient(1.5px 1.5px at 60% 30%,#d4a24c,transparent),linear-gradient(180deg,#f1def9 0,#fbf3fb 420px)}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const CASTLE=(()=>{const tw=(x,w,h,c)=>`<rect x="${x-w/2}" y="${196-h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x-w/2-6} ${196-h} L${x} ${196-h-w*1.2} L${x+w/2+6} ${196-h}Z" fill="#b57bd6"/><path d="M${x} ${196-h-w*1.2} v-16" stroke="#c48c3a" stroke-width="2"/><path d="M${x} ${196-h-w*1.2-16} l14 5 -14 5Z" fill="#ff8fb7" class="a-wave"/><rect x="${x-4}" y="${196-h+14}" width="8" height="12" rx="4" fill="#5b3566" opacity=".5"/>`;
const st=(x,y,s)=>`<g class="a-tw" style="animation-delay:-${(x%6)*.4}s"><path transform="translate(${x} ${y}) scale(${s})" d="M0 -8 l2.4 5.6 5.6 2.4 -5.6 2.4 -2.4 5.6 -2.4 -5.6 -5.6 -2.4 5.6 -2.4z" fill="#d4a24c"/></g>`;
return `<svg class="orn" viewBox="0 0 280 210"><ellipse cx="140" cy="198" rx="120" ry="7" fill="#efdcef"/>${tw(70,30,96,'#f6c6dc')}${tw(210,30,96,'#f6c6dc')}<rect x="88" y="104" width="104" height="92" fill="#fbd6e6"/><path d="M88 104 h104 v-8 h-10 v8 h-12 v-8 h-12 v8 h-12 v-8 h-12 v8 h-12 v-8 h-12 v8 h-12 v-8 h-10Z" fill="#f6c6dc"/>${tw(140,36,128,'#f8cfe2')}<path d="M124 196 v-30 a16 16 0 0 1 32 0 v30Z" fill="#b57bd6"/><circle cx="140" cy="140" r="9" fill="#fff" stroke="#c48c3a" stroke-width="2"/><path d="M134 142 l3 -6 3 4 3 -4 3 6Z" fill="#c48c3a"/>${st(30,40,1.4)}${st(250,60,1.2)}${st(250,150,.9)}${st(28,140,1)}${st(100,30,.8)}${st(186,24,.9)}</svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='الأميرة الصغيرة بتدعوكم على قصرها بعيد ميلادها',name='ميرا',families='عيد ميلادها الخامس',
  date='2027-04-30T16:00',venue='قاعة الحكايات',address='عمّان، أم أذينة',mapQuery='أم أذينة عمان',cdLabel='باقي على الحفلة',demo=True,wa=''),
 post='window.INVITE.ornament=CASTLE;')

themes['birthday-dino']=dict(
 title='عيد ميلاد الديناصورات', scheme='light',
 search='نموذج دعوة عيد ميلاد إلكترونية للأطفال بطابع الديناصورات، فيها ديناصور أخضر لطيف برقبة طويلة وبركان وبيضة وأوراق نخيل، وظرف مختوم ينفتح عند الضغط، واسم الطفل بخط عريض وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#f4f8e9','ink':'#2f3a1f','soft':'#6f7b58','accent':'#f2852d','foil':'linear-gradient(135deg,#7cc24f,#3f8f2a)','card':'#ffffff','line':'#dfe8c9',
  'stage':'linear-gradient(180deg,#fde8c4 0,#e9f3d4 70%,#cfe3a8 100%)','env':'#7cc24f','env2':'#6cb43f','env3':'#8ad05c','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffb15e,#f2852d)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'Lalezar,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'400','btn':'#f2852d','btn-ink':'#fff','r':'20px','f-num':'Lalezar,sans-serif','names':'clamp(62px,19vw,100px)'}),
 extra='body{background:linear-gradient(180deg,#fde8c4 0,#f4f8e9 420px)}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const DINO=(()=>{const lf=(x,y,a,s)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 C20 -14 50 -14 70 0 C50 -4 20 -4 0 0Z" fill="#3f8f2a"/>${[12,24,36,48,60].map(t=>`<path d="M${t} -3 l-6 -9 M${t} -3 l-4 8" stroke="#3f8f2a" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
return `<svg class="orn" viewBox="0 0 280 210"><path d="M18 120 L52 58 L66 66 L76 56 L110 120Z" fill="#b5835a"/><path d="M52 58 L60 70 L66 64 L72 70 L76 56 L66 50Z" fill="#f2852d"/><circle class="a-rise" cx="58" cy="44" r="7" fill="#d9d2c4"/><circle class="a-rise" style="animation-delay:-1.8s" cx="66" cy="44" r="9" fill="#e6e0d4"/>
<ellipse cx="140" cy="198" rx="120" ry="8" fill="#cfe3a8"/>
<path class="a-wag" d="M82 150 C58 156 36 148 20 134 C34 160 58 172 92 168Z" fill="#6cc04a"/>
${[96,116,160,176].map(x=>`<rect x="${x}" y="164" width="18" height="32" rx="8" fill="#5aae3c"/>`).join('')}
<ellipse cx="136" cy="150" rx="62" ry="36" fill="#6cc04a"/><ellipse cx="140" cy="164" rx="44" ry="16" fill="#b9e39a"/>
<g class="a-nod"><path d="M168 136 C180 112 186 84 196 62 L216 70 C206 94 198 122 192 150Z" fill="#6cc04a"/><ellipse cx="210" cy="60" rx="22" ry="15" fill="#6cc04a"/>
<circle cx="216" cy="55" r="3.5" fill="#2f3a1f"/><circle cx="217" cy="54" r="1.2" fill="#fff"/><path d="M212 67 q8 5 16 -2" stroke="#2f3a1f" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="222" cy="64" r="3" fill="#ff9fb0" opacity=".7"/><path d="M183 100 L190 87 L197 100Z M191 82 L198 69 L205 82Z" fill="#f2852d"/></g>
${[[92,124],[112,114],[134,110],[156,114],[176,122]].map(([x,y])=>`<path d="M${x-7} ${y+4} L${x} ${y-9} L${x+7} ${y+4}Z" fill="#f2852d"/>`).join('')}
<circle cx="118" cy="140" r="6" fill="#5aae3c"/><circle cx="146" cy="132" r="5" fill="#5aae3c"/><circle cx="160" cy="150" r="4" fill="#5aae3c"/>
<g class="a-sway" style="animation-duration:1.4s"><g transform="translate(244 176)"><path d="M-16 4 C-16 -20 -6 -30 0 -30 C6 -30 16 -20 16 4 C16 18 -16 18 -16 4Z" fill="#fff6e2"/><path d="M-16 -4 l7 -6 6 6 6 -6 6 6 7 -6" stroke="#d8c7a4" stroke-width="2" fill="none"/><circle cx="-6" cy="6" r="3" fill="#a6d98a"/><circle cx="6" cy="-14" r="2.5" fill="#a6d98a"/></g></g>
<circle class="a-pulse" style="animation-duration:3s" cx="250" cy="34" r="16" fill="#ffd166"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round"><path d="M250 8 v-6"/><path d="M226 34 h-6"/><path d="M232 16 l-4 -4"/><path d="M268 16 l4 -4"/></g></svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='تعالوا نستكشف عالم الديناصورات بعيد ميلاده',name='عمر',families='يتمّ عامه الخامس',
  date='2027-05-14T16:30',venue='حديقة المغامرات',address='عمّان، الجاردنز',mapQuery='الجاردنز عمان',cdLabel='باقي على المغامرة',demo=True,wa=''),
 post='window.INVITE.ornament=DINO;')

themes['birthday-cars']=dict(
 title='عيد ميلاد السيارات', scheme='dark',
 search='نموذج دعوة عيد ميلاد إلكترونية للأطفال بطابع سيارات السباق، فيها سيارة سباق زرقا وأعلام مربعات وحلبة بخطوط بيضا على خلفية إسفلت غامقة، وظرف مختوم ينفتح عند الضغط، واسم الطفل بخط عريض وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#23272f','ink':'#ffffff','soft':'#a9b0bd','accent':'#ffcc00','foil':'linear-gradient(135deg,#ffe14d,#ffb300)','card':'#2d323c','line':'#3c4250',
  'stage':'linear-gradient(180deg,#2c313b 0 78%,#fff 78% 79%,#3a3f4a 79%)','env':'#2f80ed','env2':'#2872d6','env3':'#3d8ef5','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffe14d,#ffb300)','seal-ink':'#23272f','env-line':'#fff',
  'f-title':'Lalezar,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'400','btn':'#ffcc00','btn-ink':'#23272f','r':'10px','f-num':'Lalezar,sans-serif','names':'clamp(62px,19vw,100px)'}),
 extra='body{background:repeating-linear-gradient(135deg,#ffffff06 0 14px,transparent 14px 28px),#23272f}.fam{color:var(--ink);font-size:17px}h1{font-style:italic}',
 pre=r"""const CAR=(()=>{const fl=(x,y,a)=>{let c='';for(let i=0;i<5;i++)for(let j=0;j<3;j++)c+=`<rect x="${i*8}" y="${j*8}" width="8" height="8" fill="${(i+j)%2?'#111':'#fff'}"/>`;return `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-3" y="0" width="3" height="70" fill="#c9ced8"/><g class="a-wave">${c}</g></g>`};
const wh=x=>`<circle cx="${x}" cy="156" r="19" fill="#111"/><g class="a-spin"><circle cx="${x}" cy="156" r="9" fill="#c9ced8"/><path d="M${x-9} 156 h18 M${x} 147 v18" stroke="#7d8594" stroke-width="2.5"/></g><circle cx="${x}" cy="156" r="3" fill="#111"/>`;
return `<svg class="orn" viewBox="0 0 280 210"><rect x="0" y="170" width="280" height="30" fill="#3a3f4a"/><g fill="#fff" class="a-road">${[0,1,2,3,4,5,6].map(i=>`<rect x="${i*52+6}" y="183" width="30" height="4" rx="2"/>`).join('')}</g>
${fl(46,20,-14)}${fl(226,24,10)}
<g class="a-cruise"><g stroke="#ffcc00" stroke-width="4" stroke-linecap="round"><path class="a-zoom" d="M8 118 h30"/><path class="a-zoom" style="animation-delay:-.2s" d="M2 134 h26"/><path class="a-zoom" style="animation-delay:-.4s" d="M14 150 h20"/></g><g class="a-bump">
<path d="M44 158 L50 132 C60 124 92 120 112 118 L142 98 C152 92 186 92 200 98 L224 118 C244 120 256 128 260 142 L260 158Z" fill="#2f80ed"/><path d="M118 118 L146 102 C154 98 170 98 176 102 L176 118Z M182 118 V102 C192 102 200 104 206 110 L214 118Z" fill="#bfe6ff"/>
<path d="M50 140 H258" stroke="#fff" stroke-width="6"/><path d="M50 148 H258" stroke="#ffcc00" stroke-width="3"/><circle cx="150" cy="132" r="13" fill="#fff"/><path d="M150 123 l2.6 5.6 6 .6 -4.6 4 1.4 6 -5.4 -3.2 -5.4 3.2 1.4 -6 -4.6 -4 6 -.6z" fill="#2f80ed"/><rect x="252" y="128" width="8" height="6" rx="2" fill="#ffcc00"/><path d="M44 130 h-10 v12 h10" fill="#1e5fb8"/>
${wh(92)}${wh(218)}</g></g></svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='جاهزين للانطلاق؟ بيدعوكم على سباق عيد ميلاده',name='سند',families='يتمّ عامه السادس',
  date='2027-06-04T17:00',venue='حلبة الكارتينج',address='عمّان، طريق المطار',mapQuery='كارتينج عمان',cdLabel='باقي على الانطلاق',demo=True,wa=''),
 post='window.INVITE.ornament=CAR;')

themes['birthday-mermaid']=dict(
 title='عيد ميلاد الحوريات', scheme='light',
 search='نموذج دعوة عيد ميلاد إلكترونية للبنات بطابع حوريات البحر، فيها حورية بذيل فيروزي قاعدة على صخرة تحت البحر مع فقاعات وصدف ونجمة بحر وأعشاب، وظرف مختوم ينفتح عند الضغط، واسم الطفلة بخط مرح وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lemonada:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#eefaf9','ink':'#1f4b5c','soft':'#5f8a98','accent':'#2ec4b6','foil':'linear-gradient(135deg,#7be0d6,#2ea8c4,#b28be6)','card':'#ffffff','line':'#cdeeee',
  'stage':'linear-gradient(180deg,#bff0ee,#7cc8e0 60%,#5aa7d6)','env':'#b9a3ec','env2':'#c7b4f1','env3':'#ab93e6','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffd6e6,#f497b9)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'Lemonada,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'700','btn':'#1f4b5c','btn-ink':'#fff','r':'22px','f-num':'"Readex Pro",sans-serif','names':'clamp(52px,15vw,84px)'}),
 extra='body{background:radial-gradient(circle at 12% 18%,transparent 5px,#ffffff99 6px,transparent 7px),radial-gradient(circle at 86% 28%,transparent 8px,#ffffff99 9px,transparent 10px),radial-gradient(circle at 70% 8%,transparent 4px,#ffffffaa 5px,transparent 6px),linear-gradient(180deg,#c6f1ef 0,#eefaf9 420px)}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const MER=(()=>{const bub=(x,y,r)=>`<g class="a-rise" style="animation-delay:-${(x%6)*.6}s;animation-duration:${3+(y%4)*.4}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff55" stroke="#fff" stroke-width="1.5"/><circle cx="${x-r/3}" cy="${y-r/3}" r="${r/4}" fill="#fff"/></g>`;
const sw=(x,c)=>`<path class="a-sway" style="animation-delay:-${(x%4)*.5}s" d="M${x} 200 C${x-10} 170 ${x+12} 150 ${x} 120 C${x+16} 146 ${x-4} 170 ${x+8} 200Z" fill="${c}"/>`;
return `<svg class="orn" viewBox="0 0 280 210"><defs><linearGradient id="tl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3fd1c2"/><stop offset="1" stop-color="#2a8fc0"/></linearGradient></defs>
${sw(22,'#4fb88a')}${sw(36,'#6fcf97')}${sw(250,'#4fb88a')}${sw(262,'#6fcf97')}
<path d="M70 200 C76 168 110 150 150 152 C192 154 214 174 218 200Z" fill="#9fb3c8"/><path d="M96 200 C100 180 126 168 150 170 C170 172 186 182 190 200Z" fill="#b8c9da"/>
<path d="M128 70 C108 74 104 110 112 134 L122 132 C118 110 120 86 134 78Z" fill="#7a4a2e"/>
<path d="M130 106 h22 l4 30 h-30z" fill="#f6c9a8"/><path d="M128 112 c4 -6 10 -6 12 0 c2 -6 8 -6 12 0 c0 6 -24 6 -24 0Z" fill="#f497b9"/>
<path d="M128 112 C116 124 112 136 118 146" stroke="#f6c9a8" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M154 112 C166 120 170 130 166 140" stroke="#f6c9a8" stroke-width="7" stroke-linecap="round" fill="none"/>
<circle cx="141" cy="88" r="17" fill="#f6c9a8"/><path d="M124 86 C124 64 158 62 160 84 C152 76 138 74 124 86Z" fill="#7a4a2e"/><path d="M158 82 C168 96 166 116 158 128 L152 122 C158 110 158 96 154 88Z" fill="#7a4a2e"/>
<circle cx="135" cy="90" r="2.4" fill="#1f4b5c"/><circle cx="147" cy="90" r="2.4" fill="#1f4b5c"/><path d="M137 97 q4 4 8 0" stroke="#1f4b5c" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="131" cy="95" r="3" fill="#f497b9" opacity=".6"/><circle cx="151" cy="95" r="3" fill="#f497b9" opacity=".6"/>
<path d="M156 70 l3 -6 3 6 3 -6 3 6 v4 h-12z" fill="#ffd166" transform="rotate(14 162 70)"/>
<g class="a-swish"><path d="M126 134 C120 158 136 170 166 170 C190 170 206 164 216 154 L222 150 C226 164 214 178 196 182 C168 190 130 186 122 160 C120 150 122 140 126 134Z M156 134 L126 134" fill="url(#tl)"/><path d="M126 134 h30 C162 150 180 158 216 154 C200 166 180 170 166 170 C136 170 120 158 126 134Z" fill="url(#tl)"/>
<path d="M214 156 C226 140 244 136 256 140 C246 148 238 156 234 164 C244 168 254 178 256 190 C242 186 228 176 220 166Z" fill="#b28be6"/>
<path d="M140 150 q6 6 12 0 M158 158 q6 6 12 0 M178 162 q6 6 12 0" stroke="#ffffff88" stroke-width="2" fill="none"/></g>
<path d="M60 186 l4 -10 4 10 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6z" fill="#ff9f6b"/><path d="M226 196 c0 -14 22 -14 22 0z" fill="#f7b9d0"/><path d="M237 196 v-12 M231 196 l3 -11 M243 196 l-3 -11" stroke="#e58fb0" stroke-width="1.5"/>
${bub(200,40,8)}${bub(214,70,5)}${bub(82,46,6)}${bub(70,80,4)}${bub(224,104,3.5)}</svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='الحورية الصغيرة بتدعوكم تحت البحر بعيد ميلادها',name='سلمى',families='عيد ميلادها السابع',
  date='2027-07-09T17:00',venue='نادي المسبح الأزرق',address='عمّان، مرج الحمام',mapQuery='مرج الحمام عمان',cdLabel='باقي على الحفلة',demo=True,wa=''),
 post='window.INVITE.ornament=MER;')

# ===== تخرّج إضافي =====
themes['grad-diploma']=dict(
 title='تخرّج الشهادة', scheme='light',
 search='نموذج دعوة حفل تخرّج إلكترونية أنيقة بالأبيض والكحلي والذهبي، فيها شهادة ملفوفة بشريطة وختم، وظرف كحلي مختوم ينفتح عند الضغط، واسم الخرّيج وتخصصه وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Amiri:wght@400;700&family=Alexandria:wght@300;400;600',
 vars=v({'bg':'#fbfbf9','ink':'#14234b','soft':'#66708a','accent':'#b8913f','foil':'linear-gradient(135deg,#14234b,#2e4a8f)','card':'#ffffff','line':'#e3e6ee',
  'stage':'linear-gradient(#eef1f7,#dfe4ef)','env':'#1d2f63','env2':'#18285a','env3':'#22376f','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#e6c57a,#a67f30)','seal-ink':'#14234b','env-line':'#b8913f',
  'f-title':'Amiri,serif','f-body':'Alexandria,Tahoma,sans-serif','w-body':'300','btn':'#14234b','btn-ink':'#fff','r':'6px','r-btn':'6px','f-num':'Alexandria,sans-serif','names':'clamp(58px,17vw,90px)'}),
 extra='.fam{color:var(--ink);font-size:16px}.date .day{color:#b8913f}',
 pre=r"""const DIP=`<svg class="orn" viewBox="0 0 280 180"><defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e9e3d3"/></linearGradient></defs><g transform="rotate(-12 140 90)"><rect x="40" y="68" width="200" height="44" fill="url(#dg)" stroke="#14234b" stroke-width="2"/><ellipse cx="40" cy="90" rx="10" ry="22" fill="#f3efe4" stroke="#14234b" stroke-width="2"/><ellipse cx="240" cy="90" rx="10" ry="22" fill="#e9e3d3" stroke="#14234b" stroke-width="2"/><ellipse cx="240" cy="90" rx="4" ry="10" fill="none" stroke="#14234b" stroke-width="1.5"/><path d="M70 82 H200 M70 92 H180 M70 102 H190" stroke="#c5cbd9" stroke-width="2"/><rect x="128" y="66" width="18" height="48" fill="#b8913f"/></g><path d="M150 112 l-22 46 14 -6 8 14 10 -40Z M162 112 l20 46 -14 -6 -8 14 -6 -40Z" fill="#a67f30"/><circle cx="156" cy="106" r="22" fill="#b8913f" stroke="#fff" stroke-width="3"/><circle cx="156" cy="106" r="14" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M150 106 l4 4 8 -9" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`;""",
 cfg=dict(type='دعوة حفل تخرّج',pre='بكل فخر واعتزاز، ندعوكم لمشاركتنا فرحة تخرّج',name='محمد',families='بكالوريوس إدارة أعمال · دفعة 2027',
  date='2027-06-18T19:00',venue='قاعة النخبة للاحتفالات',address='عمّان، الصويفية',mapQuery='الصويفية عمان',cdLabel='باقي على الحفلة',quote='«وَقُل رَّبِّ زِدْنِي عِلْمًا»',quoteBy='سورة طه',demo=True,wa=''),
 post='window.INVITE.ornament=DIP;')

themes['grad-tawjihi']=dict(
 title='نجاح التوجيهي', scheme='light',
 search='نموذج دعوة حفلة نجاح التوجيهي إلكترونية عصرية بالأزرق الكوبالتي والأصفر، فيها ثلاث قبعات تخرّج طائرة وقصاصات احتفال، وظرف أزرق مختوم ينفتح عند الضغط، واسم الناجح بخط عريض وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#ffffff','ink':'#0b1a4d','soft':'#5b6690','accent':'#1240e0','foil':'linear-gradient(135deg,#1240e0,#0b1a8d)','card':'#f2f5ff','line':'#dbe3ff',
  'stage':'linear-gradient(160deg,#1240e0,#0b2aa8)','env':'#ffd400','env2':'#ffe14d','env3':'#ffcb00','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#3d66ff,#0b2aa8)','seal-ink':'#ffd400','env-line':'#0b1a4d',
  'f-title':'Lalezar,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','w-title':'400','btn':'#1240e0','btn-ink':'#fff','r':'14px','f-num':'"Readex Pro",sans-serif','names':'clamp(62px,19vw,100px)'}),
 extra='.stage .to,.stage .hint{color:#dbe3ff}.stage .to b{color:#fff}header{background:#1240e0;margin-inline:calc(-1*clamp(20px,6vw,40px));padding-inline:20px;color:#fff}header .pre,header .fam{color:#dbe3ff}header h1 .foil{background:none;color:#ffd400;-webkit-text-fill-color:#ffd400}.fam{font-size:17px}',
 pre=r"""const CAPS=(()=>{const cap=(x,y,s,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 -26 L48 -6 L0 14 L-48 -6Z" fill="${c}"/><path d="M-26 4 V22 Q0 34 26 22 V4 L0 14Z" fill="${c}" opacity=".85"/><path d="M0 -6 L34 2 V26" fill="none" stroke="#ffd400" stroke-width="3"/><circle cx="34" cy="28" r="4" fill="#ffd400"/></g>`;
const cf=[[30,30,'#ffd400',20],[250,40,'#fff',-30],[60,150,'#fff',45],[240,150,'#ffd400',10],[150,20,'#ffd400',-50],[20,100,'#fff',60],[262,100,'#fff',-20],[180,190,'#ffd400',30]];
return `<svg class="orn" viewBox="0 0 280 210">${cf.map(([x,y,c,a])=>`<rect x="${x}" y="${y}" width="12" height="5" rx="2" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}${cap(80,80,.8,-20,'#0b1a4d')}${cap(200,70,.7,18,'#0b1a4d')}${cap(140,140,1.05,-6,'#0b1a4d')}</svg>`})();""",
 cfg=dict(type='دعوة حفلة نجاح',pre='الفرحة كبيرة، وبدنا نشارككم فيها',name='يزن',families='ناجح في التوجيهي · الفرع العلمي',
  date='2027-08-06T19:30',venue='صالة الفرح',address='إربد، شارع الجامعة',mapQuery='شارع الجامعة اربد',cdLabel='باقي على الحفلة',demo=True,wa=''),
 post='window.INVITE.ornament=CAPS;')

themes['grad-rose']=dict(
 title='تخرّج الذهب الوردي', scheme='dark',
 search='نموذج دعوة حفل تخرّج إلكترونية فخمة بالأسود والذهب الوردي، فيها قبعة تخرّج تزيّنها ورود، وظرف أسود بختم وردي ينفتح عند الضغط، واسم الخرّيجة بخط عربي أنيق وتخصصها وعدّاد تنازلي وموقع وتأكيد حضور.',
 fonts='family=Mirza:wght@500;700&family=Tajawal:wght@300;400;500;700',
 vars=v({'bg':'#141012','ink':'#f6e9e6','soft':'#b39d9a','accent':'#e0a493','foil':'linear-gradient(135deg,#f7d3c6,#e0a493 50%,#b0705f)','card':'#1e181a','line':'#3a2e30',
  'stage':'radial-gradient(ellipse at 50% 40%,#2e1f22,#0e0b0c 75%)','env':'#221b1d','env2':'#1c1618','env3':'#2a2124','paper':'#141012','seal':'radial-gradient(circle at 40% 35%,#f7d3c6,#c27f6c)','seal-ink':'#141012','env-line':'#e0a493',
  'f-title':'Mirza,serif','f-body':'Tajawal,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#f7d3c6,#e0a493)','btn-ink':'#1e1214','r':'10px','f-num':'Tajawal,sans-serif','names':'clamp(60px,18vw,94px)'}),
 extra='.fam{color:var(--ink);font-size:16px}',
 pre=r"""const ROSE=(()=>{const fl=(x,y,s)=>{let p='';for(let k=0;k<5;k++)p+=`<ellipse rx="${7*s}" ry="${11*s}" cy="${-8*s}" transform="rotate(${k*72})" fill="url(#rg)"/>`;return `<g transform="translate(${x} ${y})">${p}<circle r="${4*s}" fill="#141012"/><circle r="${2.5*s}" fill="#f7d3c6"/></g>`};
const lf=(x,y,a)=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="4" transform="rotate(${a} ${x} ${y})" fill="#8a9a7b"/>`;
return `<svg class="orn" viewBox="0 0 280 190"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7d3c6"/><stop offset="1" stop-color="#c27f6c"/></linearGradient></defs><path d="M140 40 L236 80 L140 120 L44 80Z" fill="#0e0b0c" stroke="url(#rg)" stroke-width="2"/><path d="M90 98 V134 Q140 158 190 134 V98 L140 120Z" fill="#0e0b0c" stroke="url(#rg)" stroke-width="2"/><circle cx="140" cy="80" r="5" fill="url(#rg)"/><path d="M140 80 L208 94 V132" fill="none" stroke="url(#rg)" stroke-width="2"/><path d="M202 132 h12 l3 20 h-18z" fill="url(#rg)"/>${lf(62,150,-30)}${lf(92,160,20)}${lf(52,124,-70)}${fl(70,138,1.3)}${fl(98,152,.9)}${fl(48,112,.8)}</svg>`})();""",
 cfg=dict(type='دعوة حفل تخرّج',pre='بكل حب وفخر، ندعوكم لمشاركتنا فرحة تخرّج',name='دانا',families='ماجستير صيدلة · دفعة 2027',
  date='2027-07-23T19:30',venue='مطعم وتراس الشرفة',address='عمّان، دير غبار',mapQuery='دير غبار عمان',cdLabel='باقي على الحفلة',quote='ومَن طلبَ العُلا سهرَ الليالي',quoteBy='الإمام الشافعي',demo=True,wa=''),
 post='window.INVITE.ornament=ROSE;')


# ليالي أندلسية — كحلي ليلي وفوانيس ذهبية بتتمرجح
def _lantern(x,y,s,chain,delay):
    return (f'<g transform="translate({x} {y}) scale({s})"><g class="lant" style="animation-delay:{delay}s">'
     f'<line x1="0" y1="{-chain}" x2="0" y2="0" stroke="#d9b062" stroke-width="1.2" stroke-dasharray="3 2"/>'
     '<circle r="34" cy="58" fill="url(#lg)" opacity=".55"/>'
     '<path d="M-5 0h10l3 8h-16z" fill="#e7c47a"/><path d="M-17 24Q0 0 17 24Z" fill="#c99a45" stroke="#f3d48c" stroke-width=".8"/>'
     '<path d="M-17 24H17L21 60L12 92H-12L-21 60Z" fill="url(#lb)" stroke="#f3d48c" stroke-width="1.3"/>'
     '<path d="M0 24V92M-19 60H19M-9 24L-12 92M9 24L12 92" stroke="#b98a3a" stroke-width=".9" fill="none"/>'
     '<path d="M-12 92H12L6 104H-6Z" fill="#c99a45"/><circle cy="110" r="3" fill="#f3d48c"/></g></g>')
_LDEF=('<defs><radialGradient id="lb" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff4cf"/><stop offset=".45" stop-color="#f4b955"/><stop offset="1" stop-color="#9a5a16"/></radialGradient>'
       '<radialGradient id="lg"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>'
       '<linearGradient id="ag" x2="0" y2="1"><stop offset="0" stop-color="#f7e2a6"/><stop offset="1" stop-color="#a67a2e"/></linearGradient></defs>')
_ARCH=('<svg class="orn" viewBox="0 0 260 250" style="width:min(64%,250px);overflow:visible">'+_LDEF+
 '<g fill="none" stroke="url(#ag)"><path d="M40 250V120C40 50 82 18 130 6C178 18 220 50 220 120V250" stroke-width="2"/>'
 '<path d="M54 250V124C54 64 90 34 130 22C170 34 206 64 206 124V250" stroke-width=".8"/>'
 '<path d="M40 150Q30 146 26 136M220 150Q230 146 234 136M130 6V-2" stroke-width="1.2"/></g>'
 '<g fill="#d9b062">'+''.join(f'<circle cx="{130+90*__import__("math").cos(a/10*3.1416+3.1416)}" cy="{124-104*__import__("math").sin(a/10*3.1416)}" r="1.8"/>' for a in range(1,10))+'</g>'
 +_lantern(130,60,.95,52,0)+_lantern(84,96,.62,40,.7)+_lantern(176,96,.62,40,1.3)+'</svg>')
_STAR="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cg fill='none' stroke='%23d9b062' stroke-opacity='.09' stroke-width='1'%3E%3Cpath d='M45 15l9 21 21 9-21 9-9 21-9-21-21-9 21-9z'/%3E%3Crect x='30' y='30' width='30' height='30' transform='rotate(45 45 45)'/%3E%3C/g%3E%3C/svg%3E\")"
_LSINGLE="url(\"data:image/svg+xml,"+__import__('urllib.parse').parse.quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -160 80 290">'+_LDEF+_lantern(0,0,1,160,0).replace('class="lant"','')+'</svg>')+"\")"
themes['andalus']=dict(
 title='دعوة ليالي أندلسية', scheme='dark',
 search='نموذج دعوة عرس إلكترونية بطابع أندلسي ليلي بالكحلي والذهبي، فيها قوس أندلسي وفوانيس ذهبية مضيئة بتتمرجح، وأسماء العروسين بخط الرقعة وعدّاد تنازلي وموقع القاعة وتأكيد حضور.',
 fonts='family=Aref+Ruqaa:wght@400;700&family=Tajawal:wght@300;400;500;700',
 vars=v({'bg':'#0a1530','ink':'#f4ead2','soft':'#a9b0c4','accent':'#d9b062','foil':'linear-gradient(135deg,#f7e2a6,#d0a24c 45%,#f3d48c 60%,#9a7330)','card':'#101e40','line':'#24345e',
  'stage':'radial-gradient(ellipse at 50% 38%,#1d2e5e,#070f25 75%)','env':'#14234a','env2':'#0f1c3d','env3':'#1a2b57','paper':'#0c1834','seal':'radial-gradient(circle at 40% 35%,#f3d48c,#a67a2e)','seal-ink':'#0a1530','env-line':'#d9b062',
  'f-title':'"Aref Ruqaa",serif','f-body':'Tajawal,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#f7e2a6,#d0a24c 50%,#9a7330)','btn-ink':'#0a1530','r':'8px','r-btn':'8px','f-num':'Tajawal,sans-serif'}),
 extra=('body{background:'+_STAR+',radial-gradient(ellipse at 50% 0,#1a2a58,#0a1530 60%) fixed}main{max-width:540px}'
  '.lant{transform-origin:0 -60px;animation:lsw 3.6s ease-in-out infinite alternate}@keyframes lsw{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}'
  '.stage::before,.stage::after{content:"";position:absolute;top:0;width:70px;height:250px;background:'+_LSINGLE+' center top/contain no-repeat;transform-origin:50% 0;animation:lsw 3.4s ease-in-out infinite alternate;filter:drop-shadow(0 0 18px #ffcf6a66)}'
  '.stage::before{inset-inline-start:10%}.stage::after{inset-inline-end:10%;height:200px;animation-delay:1.1s}'
  '@media (prefers-reduced-motion:reduce){.lant,.stage::before,.stage::after{animation:none}}'),
 pre='',
 cfg=dict(type='دعوة زفاف',pre='تحت ضوء الفوانيس، يتشرّفون بدعوتكم لحضور حفل زفاف',groom='طارق',bride='ياسمين',families='نجل السيد عادل الرفاعي · كريمة السيد ماهر العبادي',
  date='2027-08-20T20:00',venue='قصر الأندلس للمناسبات',address='عمّان، طريق المطار',mapQuery='طريق المطار عمان',quote='«وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا»',quoteBy='سورة الروم',demo=True,wa='',ornament=_ARCH),
 post='')

# مينيمال بأربع ألوان: خطوط رفيعة وغصن ورد مرسوم بخط واحد
def _minorn(c1,c2):
    leaf=lambda x,y,a,c:f'<ellipse cx="{x}" cy="{y}" rx="9" ry="3.4" transform="rotate({a} {x} {y})" fill="none" stroke="{c}" stroke-width="1"/>'
    br=lambda m:(f'<path d="M150 112 C{150+m*40} 104 {150+m*78} 80 {150+m*104} 46" fill="none" stroke="{c1}" stroke-width="1.1"/>'+
      ''.join(leaf(150+m*(18+i*17),110-i*12-(i*i*.6),m*(-20-i*8),c1) for i in range(5))+
      f'<g transform="translate({150+m*104} 46)"><circle r="8" fill="none" stroke="{c2}" stroke-width="1.1"/>'+''.join(f'<ellipse rx="5" ry="9" cy="-11" transform="rotate({k*72})" fill="none" stroke="{c2}" stroke-width="1"/>' for k in range(5))+'</g>')
    return (f'<svg class="orn" viewBox="0 0 300 130" style="width:min(70%,260px)">{br(1)}{br(-1)}'
            f'<path d="M120 122H180" stroke="{c1}" stroke-width=".8"/><circle cx="150" cy="112" r="3" fill="{c2}"/></svg>')
for key,(nm,col,ar,P) in {
  'min-navy':('كحلي ملكي','navy','كحلي ملكي وأبيض',dict(bg='#f6f7fb',ink='#16213f',soft='#6a7390',accent='#2e4374',fl='#7d98d4',env='#22325c',env2='#2b3d6b',env3='#1d2b50',line='#dfe3ee')),
  'min-brown':('بني دافئ','brown','بني دافئ وبيج',dict(bg='#f7f2ea',ink='#3a291d',soft='#86725f',accent='#8c5c3a',fl='#c49870',env='#8c6a4f',env2='#9b7a5e',env3='#7d5d44',line='#e9dfd0')),
  'min-lavender':('لافندر','lavender','بنفسجي لافندر ناعم',dict(bg='#f8f5fc',ink='#2f2542',soft='#7d7290',accent='#7a62ac',fl='#b7a2de',env='#b5a3d6',env2='#c3b4df',env3='#a893cc',line='#e8e1f2')),
  'min-sage':('أخضر ميرمية','sage','أخضر ميرمية هادئ',dict(bg='#f3f5ef',ink='#25301f',soft='#717d68',accent='#5f7a4f',fl='#9db58c',env='#8fa680',env2='#9db38e',env3='#819873',line='#dfe5d6'))}.items():
    themes[key]=dict(
     title=f'دعوة {nm}', scheme='light',
     search=f'نموذج دعوة عرس إلكترونية بسيطة وأنيقة (مينيمال) بلون {ar}، فيها غصن ورد مرسوم بخط رفيع، وأسماء العروسين بخط أميري وعدّاد تنازلي وموقع القاعة وتأكيد حضور.',
     fonts='family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;600',
     vars=v({'bg':P['bg'],'ink':P['ink'],'soft':P['soft'],'accent':P['accent'],'foil':f"linear-gradient(135deg,{P['accent']},{P['ink']})",'card':'#ffffff','line':P['line'],
      'stage':f"linear-gradient(170deg,{P['bg']},{P['line']})",'env':P['env'],'env2':P['env2'],'env3':P['env3'],'paper':'#ffffff','seal':f"radial-gradient(circle at 40% 35%,#ffffff,{P['line']})",'seal-ink':P['accent'],'env-line':'#ffffff99',
      'f-title':'Amiri,serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':P['accent'],'btn-ink':'#fff','r':'0px','r-btn':'0px','f-num':'"Readex Pro",sans-serif','names':'clamp(52px,15vw,80px)'}),
     extra='main{max-width:520px}h1 .and{font-family:"Readex Pro",sans-serif;font-weight:300;font-size:.4em}.cd div{background:transparent;border:1px solid var(--line)}',
     pre='',
     cfg=dict(type='دعوة زفاف',pre='بكل بساطة وكل الحب، ندعوكم لحضور حفل زفاف',groom='فراس',bride='لانا',families='نجل السيد نزار الحمود · كريمة السيد وليد الخليلي',
      date='2027-10-08T19:30',venue='حديقة البيت الأبيض',address='عمّان، الصويفية',mapQuery='الصويفية عمان',demo=True,wa='',ornament=_minorn(P['accent'],P['fl'])),
     post='')



# ===== تصاميم من صور الزبون/صاحب كرت (poster): الصورة بتتحرك، والأسماء والتاريخ بينكتبوا عليها =====
def _psize(slug):
    try:
        from PIL import Image
        im=Image.open(f'{ROOT}/assets/p/{slug}.webp');return im.size
    except Exception: return (800,1000)
GOLD='linear-gradient(180deg,#f8e6a8,#d9b062 55%,#b8893a)'
BROWN='linear-gradient(180deg,#a8743a,#6e431c)'
_P={
 'wed-lily':dict(occ='w',title='دعوة زفاف الزنبق',name='زنبق ورخام',scheme='light',
   pal=dict(bg='#f7f1e8',ink='#3a2a1a',soft='#8a7660',accent='#9a6a30',line='#eadfcd',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
   fonts='family=Amiri:wght@400;700&family=Cormorant+Garamond:ital,wght@0,600;1,500&family=Crimson+Pro:wght@500&family=Readex+Pro:wght@300;400;500;600',ft='Amiri,serif',
   search='دعوة عرس إلكترونية بخلفية رخام وقنطرة ذهبية وزهور الزنبق الأبيض وخواتم ذهب، فيها اسم العروسين بالعربي والإنجليزي والتاريخ والساعة والمكان، مع بتلات بتطير ولمعة على الخواتم.',
   cfg=dict(type='دعوة زفاف',groom='أحمد',bride='سارة',en='Ahmed & Sarah',date='2026-12-25T19:00',venue='فندق الرويال',address='عمّان',mapQuery='فندق الرويال عمان'),
   poster=dict(hide=['pre','h1'],fx='petals',fxn=12,fxc=['#fffdf7','#f8f1e2','#fff'],tw=[[160,912,24],[300,884,22,2],[470,60,16,1],[640,140,14,3],[700,1240,14,4]],
    slots=[dict(f='names',x=54.5,y=50,w=62,s=12,g=BROWN,font='Amiri,serif'),dict(f='en',x=54.5,y=58.2,w=52,s=6.4,wt='italic 500',c='#6b3a1c',font='"Cormorant Garamond",serif',ltr=1),
     dict(f='wdmy',x=56.5,y=64.8,w=42,s=4.5,wt=500,c='#3a2a1a',font='"Readex Pro",sans-serif'),dict(f='wdmyEn',x=57,y=69.1,w=42,s=4.4,wt=500,c='#3a2a1a',font='"Crimson Pro",serif',ltr=1),
     dict(f='time',x=56,y=74.6,w=36,s=4.6,wt=500,c='#3a2a1a',font='"Readex Pro",sans-serif'),dict(f='timeEn',x=53.5,y=78.5,w=30,s=4.4,wt=500,c='#3a2a1a',font='"Crimson Pro",serif',ltr=1),
     dict(f='venue',x=54,y=83.4,w=40,s=4.6,wt=500,c='#3a2a1a',font='"Readex Pro",sans-serif'),dict(f='address',x=54,y=87.6,w=40,s=3.9,wt=400,c='#5a4630',font='"Readex Pro",sans-serif')])),
 'save-date':dict(occ='w',title='احفظوا التاريخ',name='Save the Date',scheme='dark',
   pal=dict(bg='#0f2a20',ink='#f3ead2',soft='#b9c7b5',accent='#d9b062',line='#2c4a3c',env='#173a2c',env2='#1d4535',env3='#133126',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
   fonts='family=Amiri:wght@400;700&family=Cormorant+Garamond:wght@500;600&family=Crimson+Pro:wght@500&family=Readex+Pro:wght@300;400;600',ft='Amiri,serif',
   search='بطاقة احفظوا التاريخ Save the Date إلكترونية بلوح أخضر زمردي بإطار ذهبي وشموع بتلمع وخواتم ذهب، فيها اسم العروسين بالعربي والإنجليزي والتاريخ.',
   cfg=dict(type='احفظوا التاريخ',groom='خالد',bride='ريم',en='Khaled & Reem',date='2027-01-15T19:00',venue='',address=''),
   poster=dict(hide=['pre','h1'],fx='sparkle',fxn=14,fxc=['rgba(255,214,140,.9)','rgba(255,236,190,.8)'],glow=[[44,742,60],[684,296,56],[736,350,56],[660,130,46]],tw=[[300,820,24],[520,842,20,2],[830,420,16,1],[330,250,14,3]],
    slots=[dict(f='names',x=54.8,y=50.4,w=52,s=12.4,g=GOLD,font='Amiri,serif'),dict(f='en',x=54.8,y=58.1,w=44,s=6.6,wt=500,g=GOLD,font='"Cormorant Garamond",serif',ltr=1),
     dict(f='dmy',x=57.6,y=66.6,w=32,s=6,wt=500,g=GOLD,font='"Crimson Pro",serif',ltr=1)])),
 'baby-gold':dict(occ='nb',title='ألف مبروك المولود',name='Golden Crib',scheme='light',
   pal=dict(bg='#f8f2e8',ink='#4a3720',soft='#8b7558',accent='#b08a45',line='#ecdfc8',env='#efe2c9',env2='#f5ebd8',env3='#e7d6b6',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
   fonts='family=Aref+Ruqaa:wght@400;700&family=Readex+Pro:wght@300;400;600',ft='"Aref Ruqaa",serif',
   search='بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) متحركة بلون كريمي وذهبي، فيها سرير بيتهزهز ودبدوب وبالونات وغيوم وهلال ونجوم بتلمع، ولوحة مكتوب عليها ألف مبروك قدوم المولود الجديد واسم المولود.',
   cfg=dict(type='بطاقة تهنئة',name='آدم',pre='الحمد لله على السلامة، وألف مبروك قدوم',date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
   poster=dict(frames=9,fps=1.6,hide=['pre','h1'],tw=[[160,236,30],[764,362,30,2],[196,44,14,1],[740,110,40,3],[110,600,12,4]],
    slots=[dict(f='name',x=51,y=44.6,w=34,s=8.6,g=BROWN,font='"Aref Ruqaa",serif')])),
 'baby-bunny':dict(occ='nb',title='مبارك قدوم المولودة',name='Bunny Crown',scheme='light',
   pal=dict(bg='#fbf0f3',ink='#5a2238',soft='#9a6a7c',accent='#c25b82',line='#f2d9e2',env='#f4c9d7',env2='#f8d7e2',env3='#efbccd',seal='radial-gradient(circle at 40% 35%,#f8e3a3,#c9973f)'),
   fonts='family=Aref+Ruqaa:wght@400;700&family=Readex+Pro:wght@300;400;600',ft='"Aref Ruqaa",serif',
   search='بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال)ة بنت متحركة باللون الوردي، أرنب نايم ماسك قلب وتاج ذهبي ودائرة بتلمع وبيبين جواتها مبارك قدوم المولودة Welcome Baby Girl واسم البنت، مع ورد ونجوم وقلوب معلّقة.',
   cfg=dict(type='بطاقة تهنئة',name='جود',pre='الحمد لله على السلامة، وألف مبروك قدوم',date='2026-12-01T09:00',mode='birth',cdLabel='عمرها هلّق'),
   poster=dict(frames=9,mode='once',fps=1.5,hide=['pre','h1'],tw=[[676,204,26],[654,592,22,2],[580,100,30,1],[640,40,12,3],[30,350,12,4]],
    slots=[dict(f='name',x=62.6,y=66.3,w=27,s=6.6,g='linear-gradient(180deg,#b0406a,#7a1f44)',font='"Aref Ruqaa",serif',late=1)])),
 'baby-girl':dict(occ='nb',title='أهلاً بالمولودة',name='Welcome Baby Girl',scheme='light',
   pal=dict(bg='#fdf3f5',ink='#5a2238',soft='#9a6a7c',accent='#b4466e',line='#f5dde4',env='#f6cfdb',env2='#f9dce5',env3='#f1c1d0',seal='radial-gradient(circle at 40% 35%,#fff,#f3c6d4)'),
   fonts='family=Aref+Ruqaa:wght@400;700&family=Readex+Pro:wght@300;400;600',ft='"Aref Ruqaa",serif',
   search='بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال)ة بنت بالوردي، طوق ورد وفيونكة وردي وأرنب نايم وبوط صغير، مكتوب عليها أهلاً بالمولودة Welcome Baby Girl، مع بتلات ورد بتطير ونجوم بتلمع.',
   cfg=dict(type='بطاقة تهنئة',name='لين',pre='الحمد لله على السلامة، وألف مبروك قدوم',date='2026-12-01T09:00',mode='birth',cdLabel='عمرها هلّق'),
   poster=dict(fx='petals',fxn=12,fxc=['#f9c9d6','#f4b3c6','#fde3ea'],tw=[[660,96,24],[700,150,12,2],[560,120,10,1],[240,200,12,3]])),
 'baby-boy':dict(occ='nb',title='أهلاً بالمولود',name='Welcome Baby Boy',scheme='light',
   pal=dict(bg='#eef4fb',ink='#1c2f4f',soft='#5f7290',accent='#3d6aa8',line='#d8e4f2',env='#bcd2ec',env2='#cbdcf1',env3='#adc6e5',seal='radial-gradient(circle at 40% 35%,#fff,#bcd2ec)'),
   fonts='family=Aref+Ruqaa:wght@400;700&family=Readex+Pro:wght@300;400;600',ft='"Aref Ruqaa",serif',
   search='بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) ولد بالأزرق، غيمة مكتوب عليها أهلاً بالمولود Welcome Baby مع فيونكة زرقا ودبدوب وهلال بيضحك ونجوم معلّقة بتتمرجح وبتلمع.',
   cfg=dict(type='بطاقة تهنئة',name='آدم',pre='الحمد لله على السلامة، وألف مبروك قدوم',date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
   poster=dict(fx='sparkle',fxn=10,fxc=['rgba(255,236,170,.9)','rgba(255,255,255,.8)'],tw=[[226,276,30],[72,480,26,2],[664,208,20,1],[650,808,24,3]],
    bob=[[490,110,210,220,0,5,5,0,2],[70,280,320,120,3,3,4,1.2]])),
 'baby-sister':dict(occ='nb',title='مبارك المولود الجديد',name='Big Sister',scheme='light',video=1,
   pal=dict(bg='#f5efe6',ink='#2f3550',soft='#6f7390',accent='#4a64a8',line='#e6e0d4',env='#cfdaf0',env2='#dde5f5',env3='#c2cfe9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
   fonts='family=Aref+Ruqaa:wght@400;700&family=Noto+Naskh+Arabic:wght@600&family=Readex+Pro:wght@300;400;600',ft='"Aref Ruqaa",serif',
   search='بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) فيديو متحرك بصوت: أخت صغيرة لابسة فستان أبيض وفيونكة زرقا بتمشي بحديقة ورد لسرير أخوها المولود، على فستانها جملة بتنكتب باسمكم، وبالسما بيطلع مبارك واسم المولود.',
   cfg=dict(type='بطاقة تهنئة',name='المولود الجديد',pre='مبارك',en='أقبل أخي ورفيق دربي',date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
   poster=dict(hide=['pre','h1'],fps=24,
    slots=[dict(f='en',x=17.7,y=51.7,w=15.4,s=3.6,wt=600,c='#3a302b',font='"Noto Naskh Arabic",serif',st='white-space:normal;height:10.6cqw;line-height:1.3;display:flex;align-items:center;justify-content:center',
      kf=[[1, 128.5, 662.0, 1.0, 1.0, 1], [13, 134.5, 665.0, 1.018, 1.0, 1], [25, 137.0, 662.0, 0.973, 1.0, 1], [37, 147.5, 663.5, 1.018, 0.957, 1], [49, 191.0, 664.5, 1.044, 0.929, 1], [61, 208.5, 661.0, 1.035, 0.971, 1], [73, 212.5, 649.5, 0.929, 0.929, 1], [85, 227.5, 657.5, 0.929, 1.071, 1], [97, 242.5, 653.5, 0.664, 1.1, 1], [101, 243.5, 654.0, 0.558, 0.971, 0.89], [105, 224.0, 657.0, 0.425, 0.771, 0.44], [109, 220.0, 645.0, 0.212, 0.657, 0]]),
     dict(f='pre',x=48,y=10.5,w=72,s=15,c='#fffaf0',st='text-shadow:0 1px 1px rgba(60,45,90,.45),0 2px 8px rgba(60,45,100,.5),0 0 16px rgba(255,214,140,.75)',font='"Aref Ruqaa",serif',
      kf=[[98,365,152,.94,.94,0,0],[122,365,150,1,1,1,0],[168,362,150,1,1,1,0],[200,348,134,1,1,1,0],[240,346,126,1,1,1,0]]),
     dict(f='name',x=48,y=18.1,w=76,s=12.5,c='#fffaf0',st='text-shadow:0 1px 1px rgba(60,45,90,.45),0 2px 8px rgba(60,45,100,.5),0 0 16px rgba(255,214,140,.75)',font='"Aref Ruqaa",serif',
      kf=[[104,365,258,.94,.94,0,0],[128,365,256,1,1,1,0],[168,362,256,1,1,1,0],[200,348,240,1,1,1,0],[240,346,232,1,1,1,0]])])),
 'baby-brother':dict(occ='nb',title='أهلاً بالمولودة',name='Big Brother',scheme='light',video=1,
   pal=dict(bg='#f8efea',ink='#4a2f2a',soft='#8a6f68',accent='#b5707a',line='#efe0da',env='#f3d3d6',env2='#f7dfe1',env3='#edc4c9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
   fonts='family=Amiri:wght@700&family=Readex+Pro:wght@300;400;600',ft='Amiri,serif',
   search='بطاقة تهنئة بالمولودة (وبتتحول لدعوة استقبال) فيديو متحرك بصوت: أخ صغير لابس بدلة بيضا واقف جنب سرير أخته المولودة بحديقة ورد وبتلات بتطير، وبالسما بيطلع أهلاً واسم المولودة.',
   cfg=dict(type='بطاقة تهنئة',name='ميرا',pre='أهلاً',lines='أهلاً ميرا\nنوّرتِ دنيتنا\nالله يحفظك يا أختي',date='2026-12-01T09:00',mode='birth',cdLabel='عمرها هلّق'),
   poster=dict(hide=['pre','h1'],fps=30,
    slots=[dict(f='prename',seq=[14,14],x=58,y=13.2,w=80,s=18,c='#f9e6b6',font='Amiri,serif',st='text-shadow:0 1px 1px rgba(90,50,30,.5),0 2px 8px rgba(80,45,40,.45),0 0 16px rgba(255,214,140,.7)',
      kf=[[1,414,174,1,1,0],[12,414,174,1,1,0],[30,414,170,1,1,1],[450,414,170,1,1,1]])])),
 'birthday-princess':dict(occ='bg',title='دعوة عيد ميلاد الأميرة',name='Little Princess',scheme='light',
   pal=dict(bg='#f6f0fb',ink='#3e2452',soft='#7d6a90',accent='#8a4fb0',line='#e8dcf3',env='#d9c4ee',env2='#e4d3f3',env3='#ceb6e8',seal='radial-gradient(circle at 40% 35%,#ffe7a8,#d9a640)'),
   fonts='family=Lemonada:wght@500;700&family=Readex+Pro:wght@300;400;600',ft='Lemonada,sans-serif',
   search='دعوة عيد ميلاد بنت أميرة بالبنفسجي، بنت لابسة تاج وقلعة أميرات وهدايا وفراشة بتطير، مكتوب عليها دعوة عيد ميلاد Birthday Invitation، مع لمعات ونجوم.',
   cfg=dict(type='دعوة عيد ميلاد',name='لين',pre='تدعوكم لمشاركتها فرحة عيد ميلادها',families='تتمّ عامها الخامس',date='2027-04-23T17:00',venue='حديقة ومطعم الربيع',address='عمّان، خلدا',mapQuery='خلدا عمان',cdLabel='باقي على الحفلة'),
   poster=dict(fx='sparkle',fxn=14,fxc=['rgba(255,230,250,.9)','rgba(255,240,200,.9)'],tw=[[544,116,26],[104,236,20,2],[216,236,16,1],[440,12,16,3],[150,690,14,4],[540,700,14,5]],
    bob=[[440,450,130,120,4,7,3.2,0,4]])),
 'birthday-trex':dict(occ='bb',title='عيد ميلاد سعيد',name='Happy T-Rex',scheme='light',
   pal=dict(bg='#eef7ff',ink='#1f2a4a',soft='#5d6b8a',accent='#2f7d32',line='#d6e8f7',env='#9fd27a',env2='#b2dc90',env3='#8cc766',seal='radial-gradient(circle at 40% 35%,#ffe08a,#f2a41c)'),
   fonts='family=Lemonada:wght@500;700&family=Readex+Pro:wght@300;400;600',ft='Lemonada,sans-serif',
   search='دعوة عيد ميلاد ولد فيها ديناصور أخضر لابس طاقية حفلة وكيكة بشموع والعة، وبالونات بتطير وقصاصات ملونة، مكتوب عليها عيد ميلاد سعيد Happy Birthday.',
   cfg=dict(type='دعوة عيد ميلاد',name='كريم',pre='يدعوكم لمشاركته فرحة عيد ميلاده',families='يتمّ عامه الرابع',date='2027-04-23T17:00',venue='حديقة ومطعم الربيع',address='عمّان، خلدا',mapQuery='خلدا عمان',cdLabel='باقي على الحفلة'),
   poster=dict(fx='confetti',fxn=16,fxc=['#ff6f61','#ffd166','#06d6a0','#4d96ff','#c77dff'],glow=[[512,516,40],[552,492,40],[592,512,40]],tw=[[560,880,14],[300,100,12,2]],
    bob=[[0,180,150,190,2,6,3.6,0,2],[60,300,140,170,2,7,4.2,1.4,2]])),
}

# ===== فيديوهات أعراس من تصميم صاحب كرت: الفيديو بيخلص على كرت فاضي، وكلام الدعوة بينكتب عليه =====
# key, اسم, وصف, صناديق الكرت (فريم: x0,y0,x1,y1)، حواف جوّا الكرت (يمين/يسار، فوق، تحت)، ألوان
_WV=[
 ('wv-silk','Silk Ribbon','شريطة ستان ذهبية بتلف وبتعمل برواز حوالين الكرت',{216:(154,320,571,949),228:(160,330,564,941),240:(164,336,560,935)},(.13,.12,.1),'#4a3a2a','#8a5a2b'),
 ('wv-hourglass','Golden Hourglass','ساعة رملية ذهبية رملها بيطير وبيصير برواز للكرت',{216:(95,267,625,1040),228:(103,273,618,1030),240:(106,280,615,1025)},(.15,.15,.1),'#4a3a22','#9a7128'),
 ('wv-ripple','Water Ripple','موج على المي وبتلات ورد، والكرت بيطلع من النص',{216:(160,364,561,912),240:(159,363,561,913)},(.14,.12,.12),'#3e3a36','#8a6a30'),
 ('wv-hall','Grand Hall','أبواب قاعة بتنفتح على ثريات ونور وكرت بنص القاعة',{216:(128,280,598,925),240:(120,272,600,940)},(.14,.14,.13),'#4a3b2c','#9a7134'),
 ('wv-rings','Golden Rings','خط نور بيرسم خاتمين وبرواز ذهبي بسما الليل',{216:(97,261,630,1013),228:(96,256,633,1017),240:(94,256,635,1019)},(.15,.17,.1),'#3a2e2a','#9a7128'),
 ('wv-arch','Flower Arch','قوس ورد أبيض بحديقة وبتلات بتطير والكرت بيطلع',{216:(95,278,626,1003),240:(88,268,633,1012)},(.15,.15,.15),'#3a4030','#6d7a3c'),
 ('wv-seal','Ivory Seal','ظرف بختم شمع بينفتح ويطلع منه الكرت',{216:(106,280,615,999),228:(112,289,609,993),240:(114,293,606,990)},(.15,.13,.12),'#3a2e26','#7a5530'),
]
for key,name,desc,boxes,(mx,mt,mb),ink,acc in _WV:
    fx,fy=sorted(boxes.items())[-1][1][0:2],None
    F=sorted(boxes);x0,y0,x1,y1=boxes[F[-1]];W0=x1-x0;H0=y1-y0
    kf=[]
    for i,f in enumerate(F):
        a,b,c,d=boxes[f];cx=(a+c)/2;cy=b+(d-b)*(mt+(1-mt-mb)/2)
        kf.append([f,round(cx,1),round(cy,1),round((c-a)/W0,3),round((d-b)/H0,3),round(i/(len(F)-1),2)])
    w=W0*(1-2*mx)/720*100;h=H0*(1-mt-mb)/720*100
    _P[key]=dict(occ='w',title='دعوة زفاف',name=name,scheme='light',video=1,
      pal=dict(bg='#f6f0e8',ink=ink,soft='#857560',accent=acc,line='#e8dfd2',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Aref+Ruqaa:wght@700&family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;500;600',ft='"Aref Ruqaa",serif',
      search=f'دعوة زفاف إلكترونية فيديو بصوت: {desc}، وبآخر الفيديو بينكتب على الكرت اسم العروسين والتاريخ والساعة والمكان.',
      cfg=dict(type='دعوة زفاف',groom='أحمد',bride='سارة',pre='يتشرّفون بدعوتكم لحضور حفل زفاف',date='2027-06-25T20:00',venue='فندق الرويال',address='عمّان',mapQuery='فندق الرويال عمان'),
      poster=dict(hide=['pre','h1'],fps=30,slots=[dict(f='card',x=kf[-1][1]/7.2,y=kf[-1][2]/12.8,w=round(w,2),h=round(h,2),s=5.4,c=ink,nc=acc,font='"Readex Pro",sans-serif',nf='"Aref Ruqaa",serif',kf=kf)]))

# ===== فيديوهات أعراس بدون برواز: الكتابة بتطلع بهدوء على الخلفية نفسها =====
_WV2=[('wv-starry','Starry Balcony','أبواب زجاج معشّق بتنفتح على شرفة وسما نجوم وفراشات',7.2,(70,150,650,760),'#fdf7ea','#f3d58a','text-shadow:0 1px 2px #0b1430,0 0 12px #0b1430cc,0 0 24px #0b143099'),
 ('wv-roses','White Roses','ورد أبيض وبتلات بتنزل على ورق عاجي',2.5,(110,290,610,990),'#4a3a2a','#8a6a3a','text-shadow:0 0 10px #fffaf0'),
 ('wv-bottle','Love Bottle','قنينة ورد على البحيرة بتنفتح وبيطلع منها قلب فراشات',7.0,(140,250,580,930),'#5a3440','#b0506a','text-shadow:0 0 8px #fff8f4,0 0 16px #fff8f4cc')]
for key,name,desc,on,(x0,y0,x1,y1),ink,acc,st in _WV2:
    cx,cy=(x0+x1)/2,(y0+y1)/2;f0=round(on*24)
    _P[key]=dict(occ='w',title='دعوة زفاف',name=name,scheme='light',video=1,
      pal=dict(bg='#f6f0e8',ink='#3a2e26',soft='#857560',accent='#8a6a3a',line='#e8dfd2',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Aref+Ruqaa:wght@700&family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;500;600',ft='"Aref Ruqaa",serif',
      search=f'دعوة زفاف إلكترونية فيديو بصوت: {desc}، وبآخر الفيديو بتطلع أسماء العروسين والتاريخ والساعة والمكان.',
      cfg=dict(type='دعوة زفاف',groom='أحمد',bride='سارة',pre='يتشرّفون بدعوتكم لحضور حفل زفاف',date='2027-06-25T20:00',venue='فندق الرويال',address='عمّان',mapQuery='فندق الرويال عمان'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[dict(f='card',x=round(cx/7.2,2),y=round(cy/12.8,2),w=round((x1-x0)/7.2,2),h=round((y1-y0)/7.2,2),s=5.6,c=ink,nc=acc,st=st,font='"Readex Pro",sans-serif',nf='"Aref Ruqaa",serif',
        kf=[[f0,cx,cy,.96,.96,0,8],[f0+20,cx,cy,1,1,1,0],[9999,cx,cy,1,1,1,0]])]))

# ===== أعراس: كرت مطبوع بالإيد (الكتابة بتلحق حركة الكرت)، وفيديوهات بلوحة كتابة شفافة تحت =====
_PANEL='background:#fffaf2d6;border-radius:18px;padding:.7em .5em;box-sizing:border-box;box-shadow:0 10px 30px #0003;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)'
def _fade(f0,cx,cy):return [[f0,cx,cy,.96,.96,0,8],[f0+20,cx,cy,1,1,1,0],[9999,cx,cy,1,1,1,0]]
_WV3=[('wv-invite','Garden Arch Card','كرت دعوة كحلي بقوس ذهبي وزنابق بين إيدين، والكتابة عليه',
   dict(f='card',x=60,y=33.2,w=39.6,h=52.8,s=4.5,c='#f1e8d6',nc='#ecd29c',st='text-shadow:0 1px 2px #0009',kf=json.load(open(f'{ROOT}/tools/wv-invite-kf.json')))),
 ('wv-peony','Golden Peony','وردة فاوانيا بتتفتح وبقلبها قلب ذهبي وفراشة ذهبية بتنزل عليها',
   dict(f='card',x=50,y=83,w=84,h=46,s=5.0,c='#3a2e26',nc='#9a6a2a',st=_PANEL,kf=_fade(204,360,1062))),
 ('wv-vows','Sunset Vows','عروسين تحت قوس ورد وخواتم ذهبية والغروب على المدينة',
   dict(f='card',x=50,y=83,w=84,h=46,s=5.0,c='#3a2e26',nc='#a0566a',st=_PANEL,kf=_fade(60,360,1062)))]
for key,name,desc,slot in _WV3:
    slot=dict(slot,font='"Readex Pro",sans-serif',nf='"Aref Ruqaa",serif')
    _P[key]=dict(occ='w',title='دعوة زفاف',name=name,scheme='light',video=1,
      pal=dict(bg='#f6f0e8',ink='#3a2e26',soft='#857560',accent='#8a6a3a',line='#e8dfd2',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Aref+Ruqaa:wght@700&family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;500;600',ft='"Aref Ruqaa",serif',
      search=f'دعوة زفاف إلكترونية فيديو بصوت: {desc}، وبتطلع أسماء العروسين والتاريخ والساعة والمكان.',
      cfg=dict(type='دعوة زفاف',groom='أحمد',bride='سارة',pre='يتشرّفون بدعوتكم لحضور حفل زفاف',date='2027-06-25T20:00',venue='فندق الرويال',address='عمّان',mapQuery='فندق الرويال عمان'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[slot]))

# ===== أعراس 20 ثانية (فيديوهات صاحب كرت، الكتابة الغلط انمسحت من كل فريم): الكارت بيطلع على السطح وبيلحق حركته (tools/wv-new-kf.json) =====
_nk=json.load(open(f'{ROOT}/tools/wv-new-kf.json'))
_WV4=[# key, اسم, وصف, عرض%, طول cqw, حجم الخط, لون, لون الأسماء, ستايل
 ('wv-lemon','Lemon Doors','بواب خشب بيضا بين الليمون والياسمين بتنفتح على بحر وغروب وكرت بلمعة بتكتب',45,72,5.0,'#5a4318','#9a6e22','text-shadow:0 0 8px #fffaf0'),
 ('wv-globe','Jasmine Globe','كرة زجاج فيها شجرة ياسمين بأضواء على قاعدة ذهبية وبيطلع كرت بلمعة بتكتب',45,59,4.8,'#5a4318','#9a6e22','text-shadow:0 0 8px #fffaf0'),
 ('wv-origami','Origami Doves','حمام أوريغامي ذهبي بيطير وبيتجمّع ليصير كرت أنيق بلمعة بتكتب',57,88,5.9,'#5a4318','#9a6e22','text-shadow:0 0 8px #fffaf0'),
 ('wv-arches','Peach Arches','ممر أقواس بلون الخوخ والكاميرا بتمشي فيه لحد الحيط الأبيض',70,80,5.6,'#5e4030','#a0603a','text-shadow:0 0 10px #fff,0 0 18px #fffc'),
 ('wv-pampas','Pampas Lace','كرت دانتيل وردي بين عشب البامباس والورد المجفف',40,35,4.0,'#5e3c30','#9a5646','text-shadow:0 0 6px #fffaf6'),
 ('wv-crystal','Crystal Courtyard','بلوك كريستال بيقرّب بساحة رخام وأقواس وبركة مي',56,70,5.0,'#5a4318','#9a6e22','text-shadow:0 1px 0 #fff9,0 0 10px #fffc'),
 ('wv-velvet','Emerald Velvet','علبة مخمل خضرا بختم شمع وقلب، بتنفتح ويطلع منها لوح أكريليك',38,48,4.0,'#1f4636','#9a7128','text-shadow:0 0 8px #fff8'),
 ('wv-marble','Marble Arch Card','قوس رخام والكاميرا بتفوت لكرت بختم شمع وشريطة ستان',52,54,5.0,'#5e4232','#a0703a','text-shadow:0 0 8px #fff6ef'),
 ('wv-moonbox','Moonlit Box','علبة كحلي بهلال بتنفتح على كرت بقوس ذهبي وأوركيد أبيض ولمعة بتكتب',55,82,5.4,'#5a4318','#9a6e22','text-shadow:0 0 8px #fffaf0'),
 ('wv-blossom','Blossom Envelope','ظرف بشرايط ستان بينفتح على كرت بقوس ورد ناعم ولمعة بتكتب',60,76,5.4,'#6a3f36','#b06a58','text-shadow:0 0 8px #fffaf4'),
 ('wv-goldframe','Golden Frame','ظرف بختم شمع بينفتح ويطلع برواز ذهبي فخم بين الورد ولمعة بتكتب',52,68,5.2,'#5a4318','#9a6e22','text-shadow:0 0 8px #fffaf0'),
 ('wv-garden','Garden Gazebo','ستارة وردي بقوس ورد بتنفتح على حديقة وبحيرة وكوخ ورد وفراشات',84,62,5.6,'#4a2438','#8a3a5e','text-shadow:0 0 6px #fff,0 0 14px #fffc,0 0 26px #fff9'),
 ('wv-henna','Henna Lantern','فانوس ذهبي بليلة حنّاء بيضوي وبتنفتح أبوابه ولمعة بتلف حواليه',30,44,3.6,'#5a3010','#8a3c10','text-shadow:0 0 6px #fff6d8'),
 ('wv-palace','Palace Arch','قوس قصر ذهبي وفوانيس معلقة وورد وبتلات بتنزل',58,90,5.6,'#5a4318','#9a6e22','text-shadow:0 0 8px #fffaf0')]
for key,name,desc,w,h,fs,ink,acc,st in _WV4:
    kf=_nk[key];k0=kf[-1]
    _P[key]=dict(occ='w',title='دعوة زفاف',name=name,scheme='light',video=1,
      pal=dict(bg='#f6f0e8',ink='#3a2e26',soft='#857560',accent=acc,line='#e8dfd2',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Aref+Ruqaa:wght@700&family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;500;600',ft='"Aref Ruqaa",serif',
      search=f'دعوة زفاف إلكترونية فيديو{" 20 ثانية" if len(kf)>200 else ""} بصوت: {desc}، وبآخر الفيديو بتطلع أسماء العروسين والتاريخ والساعة والمكان.',
      cfg=dict(type='دعوة زفاف',groom='أحمد',bride='سارة',pre='يتشرّفون بدعوتكم لحضور حفلة الحنّاء' if key=='wv-henna' else 'يتشرّفون بدعوتكم لحضور حفل زفاف',date='2027-06-25T20:00',venue='فندق الرويال',address='عمّان',mapQuery='فندق الرويال عمان'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[dict(f='card',x=round(k0[1]/7.2,2),y=round(k0[2]/12.8,2),w=w,h=h,s=fs,c=ink,nc=acc,st=st,font='"Readex Pro",sans-serif',nf='"Aref Ruqaa",serif',kf=kf)]))

# ===== 11 فيديو أعراس 20 ثانية (أغلبهم بالعرض 1280×720): الفيديو زي ما هو، وبآخره الكرت بيطلع بهدوء =====
# key, اسم, وصف, عرض×طول, فريم البداية, مركز x,y وعرض وطول منطقة الكتابة (بكسل من الفيديو), حجم الخط, لون, لون الأسماء, ستايل, العريس, العروس
_wk=json.load(open(f'{ROOT}/tools/wv5-kf.json'))
_LG='text-shadow:0 0 8px #fffaf0,0 0 2px #fffaf0,0 0 18px #fffaf0cc'
_DK='text-shadow:0 1px 3px #000,0 0 12px #000c'
_WV5=[
 ('wv-sunrose','Sunset Roses','قوس ورد أبيض ووردي على غروب الشمس وورق ورد بينزل بهدوء',(720,1280),30,(360,600,560,560),5.2,'#fff4e6','#ffd3a6','background:#1b120b80;border-radius:28px;padding:.8em .5em;box-sizing:border-box;box-shadow:0 12px 40px #0006;text-shadow:0 1px 4px #0008','عامر','غنى'),
 ('wv-smoke','Candle Smoke','شمعتين على رخام أبيض بتنطفي وبيطلع دخان ناعم بيختفي على الرخام',(720,1280),140,(360,620,560,760),5.0,'#4a3a22','#8a6424',_LG,'أنور','رؤى'),
 ('wv-table','Golden Table','طاولة عرس بشموع وكريستال والكاميرا بتقرّب على كرت على حامل ذهبي',(720,1280),150,(342,686,400,600),4.9,'#4a3a22','#8a6424',_LG,'بلال','سوار'),
 ('wv-balloon','Sky Balloon','منطاد أبيض بنقشات ذهبية بين الغيوم الوردية وبيطلع كرت زجاج',(720,1280),156,(362,680,340,590),4.7,'#4a3a22','#8a6424',_LG,'عزّام','ريناد'),
 ('wv-dove','Silk Dove','حمامة بيضا بتحمل شريطة حرير ذهبية بسما الغروب',(720,1280),168,(360,420,560,620),5.0,'#4a3a22','#8a6424',_LG,'قصي','لمار'),
 ('wv-navyenv','Navy Envelope','ظرف ذهبي بختم شمع على مخمل كحلي بينفتح وبيطلع منه كرت بزخرفة ذهبية',(720,1280),186,(367,750,400,440),4.4,'#4a3a22','#8a6424',_LG,'كنان','هالة'),
 ('wv-forestenv','Forest Envelope','ظرف أخضر بختم شمع بين الشموع على طاولة خشب بينفتح على كرت بزخرفة ذهبية',(720,1280),186,(368,750,400,440),4.4,'#4a3a22','#8a6424',_LG,'مجد','دينا'),
 ('wv-chandelier','Chandelier Glow','ثريا كريستال بتلمع وبتنزل منها لمعات ذهبية على خلفية شمبانيا',(1280,720),173,(640,425,760,430),4.2,'#4a3a22','#8a6424',_LG,'مازن','ملك'),
 ('wv-thread','Golden Thread','خيط نور ذهبي بيرسم خاتم وقلوب وبيصير برواز فخم بسما الليل',(1280,720),206,(645,368,500,310),3.4,'#f6ecd0','#f0c878',_DK,'أنس','روان'),
 ('wv-horizon','Pink Horizon','موج البحر وقت الغروب، وبيطلع برواز ذهبي رفيع',(1280,720),211,(640,365,860,500),4.0,'#fffaf2','#fff0c4','text-shadow:0 1px 3px #4a2a30,0 0 12px #4a2a30cc,0 0 24px #4a2a3088','ليث','نغم'),
 ('wv-halos','Twin Halos','دايرتين نور ذهبي بيلتفّوا ببعض بسما كحلي وبيصيروا برواز',(1280,720),230,(640,362,880,500),4.0,'#f6ecd0','#f0c878',_DK,'باسل','شهد'),
 ('wv-bower','Rose Bower','قوس ورد أبيض والكاميرا بتفوت منه على غروب ولمعات',(1280,720),182,(640,365,860,500),4.0,'#4a3a22','#8a5a2a',_LG,'قيس','ميار'),
 ('wv-petalseal','Petal Seal','ظرف بختم شمع ذهبي بينفتح وبتطير منه بتلات ورد على ورق عاجي',(1280,720),173,(640,368,860,500),4.0,'#4a3a22','#8a6424',_LG,'رامي','ديما'),
 ('wv-burgundy','Burgundy Bloom','ستان خمري وخط عربي ذهبي، وبعدين برواز ورد أبيض وذهب',(1280,720),182,(640,408,620,268),3.4,'#4a3a22','#8a6424',_LG,'عدي','بتول'),
 ('wv-candle','Candlelight Card','إيد بتفتح ظرف عاجي جنب الشموع والورد الأبيض وبيطلع الكرت',(720,1280),182,(345,660,470,620),5.4,'#4a3a22','#8a6424',_LG,'مهند','رنا'),
 ('wv-inlaid','Inlaid Box','علبة خشب مطعّمة بتنفتح ويطلع منها كرت بينفتح بين الشموع',(1280,720),0,(653,373,520,318),3.4,'#4a3a22','#8a6424',_LG,'بشار','تالا'),
 ('wv-parchment','Royal Parchment','لفّة ورق بنقشة ذهبية بتنفرد على مخمل خمري جنب الشموع',(1280,720),0,(680,400,700,262),3.0,'#4a3018','#8a5a1a','text-shadow:0 0 6px #fbf3e0,0 0 2px #fbf3e0','أيمن','هبة'),
 ('wv-petalpath','Petal Path','خاتمين ذهب على ممر حجر بين الياسمين وبتلات بتنزل',(1280,720),96,(640,212,800,370),3.8,'#4a3a22','#8a6424','text-shadow:0 0 6px #fffaf0,0 0 14px #fffaf0,0 0 26px #fffaf0cc','سيف','غدير'),
 ('wv-raindrops','Golden Raindrops','قطرات مطر على شبّاك قصر مضوّي، والأضواء بتصير لمعات ذهبية',(1280,720),300,(640,360,600,470),3.3,'#3e2f1c','#8a5a20','background:#fffaf2c4;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 0 30px 18px #fffaf299','نادر','ريتاج'),
 ('wv-moongate','Moon Gate','قاعة رخام بتنفتح بوابتها على حديقة بضو القمر ونجوم بتلمع',(1280,720),336,(640,250,760,330),3.6,'#f6ecd0','#f0c878',_DK,'عمّار','دانة'),
 ('wv-whitecandles','White Candles','شموع بيضا على طاولة رخام وظل ورق شجر بيتحرك على الحيط',(1280,720),300,(640,360,760,440),4.0,'#4a3a22','#8a6424',_LG,'شادي','سجى'),
 ('wv-aquarelle','Aquarelle Roses','ورد مائي وردي وورق ذهب بيرسم برواز على ورق أبيض',(1280,720),220,(640,368,560,380),3.6,'#4a3a22','#9a5a5a',_LG,'وائل','جنان'),
 ('wv-pearls','Pearl Lagoon','لؤلؤ وأصداف على مي هادية وبتلات ورد بتنزل، وبعدين برواز ورد وردي',(720,1280),288,(360,640,440,620),5.0,'#4a3a22','#9a5a5a',_LG,'مؤمن','رغد'),
 ('wv-teacup','Rose Tea','فنجان شاي مذهّب بين الورد ببخار ناعم، وبعدين برواز ورد وردي',(720,1280),312,(360,640,440,620),5.0,'#4a3a22','#9a5a5a',_LG,'يامن','سما'),
 ('wv-irongate','Rose Gates','بوابة حديد مزخرفة بالورد بتنفتح على قصر وحديقة، وبعدين برواز ورد',(720,1280),300,(360,640,440,620),5.0,'#4a3a22','#9a5a5a',_LG,'أوس','تولين'),
 ('wv-butterflies','Golden Butterflies','فراشات ذهبية بتطير بسما غامقة وبترسم برواز ذهبي',(720,1280),288,(360,640,460,680),5.2,'#4a3a22','#8a6424',_LG,'حسام','ملاك'),
 ('wv-staircase','Grand Staircase','درج قصر بإضاءة دافية والكاميرا بتطلع لبرواز ذهبي منقوش',(1280,720),340,(640,365,500,320),3.0,'#4a3a22','#8a6424',_LG,'نبيل','لجين')]
_NOSND={'wv-sunrose','wv-pearls','wv-teacup','wv-irongate','wv-butterflies','wv-staircase'}  # فيديوهات بدون صوت
for key,name,desc,(vw,vh),f0,(cx,cy,bw,bh),fs,ink,acc,st,gr,br in _WV5:
    kf=_wk.get(key) or [[f0,cx,cy,.96,.96,0,8],[f0+20,cx,cy,1,1,1,0],[9999,cx,cy,1,1,1,0]]
    _P[key]=dict(occ='w',title='دعوة زفاف',name=name,scheme='light',video=1,vw=vw,vh=vh,
      pal=dict(bg='#f6f0e8',ink='#3a2e26',soft='#857560',accent=acc if acc not in ('#f0c878','#fff0c4','#ffd3a6') else ('#a0584e' if acc=='#ffd3a6' else '#8a6424'),line='#e8dfd2',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Aref+Ruqaa:wght@700&family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;500;600',ft='"Aref Ruqaa",serif',
      search=f'دعوة زفاف إلكترونية فيديو 20 ثانية{"" if key in _NOSND else " بصوت"}: {desc}، وبآخر الفيديو بتطلع أسماء العروسين والتاريخ والساعة والمكان.',
      cfg=dict(type='دعوة زفاف',groom=gr,bride=br,pre='يتشرّفون بدعوتكم لحضور حفل زفاف',date='2027-06-25T20:00',venue='فندق الرويال',address='عمّان',mapQuery='فندق الرويال عمان'),
      poster=dict(hide=['pre','h1'],fps=24,**({'nosnd':1} if key in _NOSND else {}),slots=[dict(f='card',x=round(kf[-1][1]/vw*100,2),y=round(kf[-1][2]/vh*100,2),w=round(bw/vw*100,2),h=round(bh/vw*100,2),s=fs,c=ink,nc=acc,st=st,font='"Readex Pro",sans-serif',nf='"Aref Ruqaa",serif',kf=kf)]))

# ===== عقد قران (15 فيديو بطابع أردني، 15 ثانية): الكرت بآخر الفيديو بتتقلّب عليه صفحات: الأسماء، الآية والكلام، والموعد والمكان =====
_AQMSG="""بسم الله الرحمن الرحيم
﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً﴾
[الروم: 21]

الحمد لله الذي بنعمته تتم الصالحات، وبفضله تكتمل الأمنيات.

في هذا اليوم الجميل، أُعلن بداية فصل جديد من حياتي، وأسأل الله أن يجعل هذا العقد ميثاق محبة ومودة ورحمة، وأن يبارك لنا ويجمع بيننا على خير.

اللهم اجعله عقداً تنعقد به سعادتنا، وتدوم به مودتنا، وتُكلّل به أيامنا بالخير والبركة. 🤍"""
_GLOW='text-shadow:0 0 8px #fffaf0,0 0 2px #fffaf0'
_AQ=[# key, اسم, وصف, مركز x,y وعرض وطول منطقة الكتابة (بكسل من 720×1280), لون, لون الأسماء, ستايل
 ('aq-castle','Desert Castle','قصر صحراوي بين الكثبان والكاميرا بتفوت من قوسه لكرت',360,660,440,700,'#4a3a22','#8a6424',_GLOW),
 ('aq-theatre','Roman Theatre','مدرّج روماني والكاميرا بتطلع لبوابة أثرية فيها كرت',360,697,292,440,'#4a3a22','#8a6424',_GLOW),
 ('aq-ajloun','Ajloun Castle','قلعة على تلّة زيتون والكاميرا بتفوت من بوابتها لباب حجر بقوس',362,730,410,560,'#4a3a22','#8a5a20',_GLOW),
 ('aq-jerash','Jerash Arch','قوس أثري وورق زيتون بيطير والكاميرا بتمشي لكرت بقلب القوس',365,660,340,540,'#4a3a22','#8a6424',_GLOW),
 ('aq-petra','Petra Treasury','ممر السيق بشموع والكاميرا بتطلع على الخزنة',363,770,236,600,'#fff6e6','#ffe2a8','background:radial-gradient(ellipse at 50% 50%,#2a160a66,#2a160a22 60%,transparent 78%);padding:.5em .2em;box-sizing:border-box;text-shadow:0 1px 3px #2a160a,0 0 10px #2a160acc,0 0 22px #2a160a99',188),
 ('aq-columns','Column Sunset','أعمدة أثرية مع الغروب وأضواء بتلف وكرت بورق زيتون',362,610,380,520,'#4a3a22','#7a6a30',_GLOW),
 ('aq-lanterns','Lantern Arches','ممر أقواس حجر بالليل بفوانيس والكاميرا بتمشي لكرت',365,640,350,520,'#3e2f1c','#7a5420','text-shadow:0 0 6px #f6ecd8'),
 ('aq-golden','Golden Arches','أقواس على الغروب بتتحوّل لكرت بإطار ذهبي ولمعات',362,625,400,640,'#4a3a22','#8a6424',_GLOW),
 ('aq-petranight','Petra by Night','الخزنة بالليل وشموع على الأرض وكرت أنيق',355,630,405,610,'#4a3a22','#8a6424',_GLOW),
 ('aq-olive','Olive Ruins','أعمدة وزيتون وظل والكاميرا بتنزل لكرت على الرمل',400,815,410,370,'#4a3a22','#7a6a30',_GLOW),
 ('aq-hills','Olive Hills','تلال زيتون خضرا والكرت بيطير بلمعة ذهبية',365,560,400,470,'#4a3a22','#8a6424',_GLOW),
 ('aq-jasmine','Jasmine Lanterns','فوانيس وياسمين بيتناثر على كرت على الطاولة',362,665,380,520,'#4a3a22','#8a6424',_GLOW),
 ('aq-shemagh','Shemagh Red','نقشة الشماغ الأحمر بتنفتح على كرت أبيض',370,640,430,740,'#3a2a2a','#9a2a2a','text-shadow:0 0 6px #fff'),
 ('aq-deadsea','Dead Sea Sunset','غروب على البحر وكرت شفاف بورق زيتون',362,640,370,600,'#3a2e26','#7a5a2a','text-shadow:0 0 6px #fff,0 0 14px #fffc'),
 ('aq-mosaic','Mosaic Arch','بلاط فسيفساء بلون الفيروز والذهب حوالين كرت بقوس',362,665,355,660,'#3a3226','#1f6a6a',_GLOW),
 ('aq-tatreez','Tatreez Frame','خيوط حمرا وذهبية بتنسج تطريز أردني حوالين الكرت',360,650,460,640,'#4a2626','#9a2a2a','background:#f8f4ee;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 0 24px 18px #f8f4ee'),
 ('aq-skylanterns','Column Lanterns','أعمدة أثرية وفوانيس بتطير بالسما وشريطة ذهب بترسم إطار الكرت',360,640,420,560,'#4a3a22','#8a6424','background:#f6e9cb;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 0 20px 14px #f6e9cb'),
 ('aq-balcony','Stone Balcony','شرفة حجر بورد جهنمي على جبال عمّان وكرت بالإيد',400,800,500,600,'#3a2e26','#8a5a2a','background:#fffaf2eb;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 10px 30px #0004'),
 ('aq-wadirum','Wadi Rum Night','ليلة بوادي رم بدلّة قهوة وفانوس وخواتم على مخمل',480,920,470,400,'#3a2a1e','#8a5a20','background:#fbf2e0f0;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 8px 26px #0006'),
 ('aq-scroll','Olive Scroll','لفّة ورق بشريطة بين الزيتون والياسمين بتنفتح وبتنختم بالشمع',370,545,500,600,'#3a3226','#6a5a22','text-shadow:0 0 6px #fbf6ec,0 0 14px #fbf6ec',360),
 ('aq-emerald','Emerald Frame','مخمل أخضر وشرايط ذهب بترسم برواز للكرت',360,680,440,800,'#f3e6c0','#e8c66a','background:#123f2b;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 0 22px 16px #123f2b',84),
 ('aq-crescent','Golden Crescent','فوانيس فوق البحر بالليل وهلال ذهبي من نور',425,530,320,380,'#f6ecd0','#f0c878','background:#0d1838e0;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 0 26px 14px #0d1838c0',204),
 ('aq-courtyard','Andalus Courtyard','بواب منقوشة بتنفتح على ساحة ورد وخواتم على مخدة مخمل',355,480,380,560,'#3a2e22','#8a6424',_GLOW,280),
 # دفعة 31 ثانية (فيديوهات أفقية انعملت طولية وانبطأت): f0 + أسماء مختلفة لكل تصميم
 ('aq-curtain','Golden Curtain','ستارة ذهبية بتنفتح على نور دافي وكرت بإطار ناعم',360,650,520,760,'#4a3a22','#8a6424','background:#fffaf2d9;border:1.5px solid #c9a06a;border-radius:18px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 10px 30px #0003',180,dict(groom='نزار',bride='جنى',dur=31)),
 ('aq-petals','White Petals','ورد أبيض على ميّ هادية وكرت أبيض بنص الموج',367,632,380,580,'#3a3a36','#9a7a3a','',36,dict(groom='فارس',bride='لمى',dur=31)),
 ('aq-book','Vintage Book','كتاب قديم بنقشات ورد بينفتح على صفحة بيضا',358,657,560,470,'#3a2e22','#7a5a2a','',156,dict(groom='زيد',bride='هيا',dur=31)),
 ('aq-heaven','Heaven Arch','قوس رخام بين الغيوم ونور ناعم بينزل عليه',360,705,300,440,'#4a3e2e','#a07a34','background:#fffcf6b3;border-radius:150px 150px 14px 14px;padding:2.2em .4em .6em;box-sizing:border-box;box-shadow:0 0 24px 10px #fffcf680',48,dict(groom='غيث',bride='تيا',dur=31)),
 ('aq-garden','Garden Gate','بوابة ذهبية بتنفتح على حديقة ورد وفراشات ونافورة',360,700,500,700,'#3a2e22','#8a6424','background:#fffaf2d9;border:1.5px solid #c9a06a;border-radius:18px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 10px 30px #0003',204,dict(groom='وسيم',bride='رزان',dur=31)),
 ('aq-fireworks','Golden Fireworks','ألعاب نارية ذهبية بسما الليل فوق النخيل',360,690,500,720,'#f6ecd0','#f0c878','background:#0b143066;border-radius:22px;padding:.6em .5em;box-sizing:border-box;box-shadow:0 0 30px 16px #0b143055;text-shadow:0 0 8px #0b1430,0 0 3px #0b1430',30,dict(groom='معاذ',bride='سدين',dur=31))]
for key,name,desc,cx,cy,bw,bh,ink,acc,st,*_o in _AQ:
    f0=_o[0] if _o else 300;ov=dict(_o[1]) if len(_o)>1 else {};dur=ov.pop('dur',15)
    _P[key]=dict(occ='w',title='دعوة عقد قران',name=name,scheme='light',video=1,
      pal=dict(bg='#f6f0e8',ink='#3a2e26',soft='#857560',accent=(acc if sum(int(acc[k:k+2],16)*w for k,w in ((1,.299),(3,.587),(5,.114)))<150 else '#9a5a2a'),line='#e8dfd2',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Aref+Ruqaa:wght@700&family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;500;600',ft='"Aref Ruqaa",serif',
      search=f'دعوة عقد قران إلكترونية فيديو {dur} ثانية بصوت: {desc}، وعلى الكرت بتطلع أسماء العروسين وآية ﴿ومن آياته﴾ وكلام العقد والموعد والمكان.',
      cfg={**dict(type='عقد قران',groom='أحمد',bride='سارة',pre='عقد قران',msg=_AQMSG,date='2027-06-25T20:00',venue='فندق الرويال',address='عمّان',mapQuery='فندق الرويال عمان'),**ov},
      poster=dict(hide=['pre','h1'],fps=24,slots=[dict(f='card',pg=1,x=round(cx/7.2,2),y=round(cy/12.8,2),w=round(bw/7.2,2),h=round(bh/7.2,2),s=4.8,c=ink,nc=acc,st=st,font='"Readex Pro",sans-serif',nf='"Aref Ruqaa",serif',
        kf=[[f0-15,cx,cy,.97,.97,0,6],[f0,cx,cy,1,1,1,0],[9999,cx,cy,1,1,1,0]])]))

# ===== حفلة حنّاء (9 فيديوهات، 15 ثانية): نفس نظام عقد القران، الكرت بآخر الفيديو بتتقلّب عليه الصفحات =====
_HNMSG="""بقلوب ملؤها الفرح
نتشرّف بدعوتكم لمشاركتنا ليلة الحنّاء

ليلة الزغاريد والطرب والفرح
قبل يوم العمر 🤍

حضوركم بيكمّل فرحتنا"""
_HN=[('hn-velvet','Green Velvet','مخمل أخضر بتطريز ذهبي وكرت بإطار ناعم',368,640,430,560,'#4a3a22','#2f6a3a',_GLOW),
 ('hn-swirl','Henna Swirl','دوّامة خضرا وذهبية بتنفتح على كرت أبيض',366,650,360,480,'#3a3226','#2f6a3a',_GLOW),
 ('hn-hands','Henna Hands','إيد محنّاية بباقة ياسمين وشموع وكرت',380,590,350,490,'#4a3426','#9a4a2a',_GLOW),
 ('hn-tray','Henna Tray','صينية الحنّاء بشموع وورد أحمر وكرت عليها',366,658,400,580,'#4a3426','#9a2a2a',_GLOW),
 ('hn-lace','Golden Lace','نقشة حنّاء ذهبية بترسم إطار على ستان',362,700,320,560,'#4a3a22','#9a6424',_GLOW),
 ('hn-rose','White Rose','وردة بيضا بتتفتّح وبقلبها كرت',371,660,380,340,'#3a3226','#8a6424',_GLOW),
 ('hn-bottle','Sea Bottle','قنينة على البحر بتطلع منها رسالة',350,680,430,640,'#4a3426','#8a5424',_GLOW),
 ('hn-rings','Rings & Roses','خواتم وورد جوري وياسمين تحت كرت',400,400,440,480,'#4a3a2a','#9a6a3a',_GLOW),
 ('hn-tatreez','Tatreez Henna','خيوط حمرا وذهبية بتنسج تطريز حوالين الكرت',370,690,400,680,'#4a2626','#9a2a2a',_GLOW)]
for key,name,desc,cx,cy,bw,bh,ink,acc,st in _HN:
    f0=300
    _P[key]=dict(occ='w',title='دعوة حفلة حنّاء',name=name,scheme='light',video=1,
      pal=dict(bg='#f6f0e8',ink='#3a2e26',soft='#857560',accent=acc,line='#e8dfd2',env='#e9dcc6',env2='#f1e6d3',env3='#e2d3b9',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Aref+Ruqaa:wght@700&family=Amiri:wght@400;700&family=Readex+Pro:wght@300;400;500;600',ft='"Aref Ruqaa",serif',
      search=f'دعوة حفلة حنّاء إلكترونية فيديو 15 ثانية بصوت: {desc}، وعلى الكرت بتطلع أسماء العروسين وكلام ليلة الحنّاء والموعد والمكان.',
      cfg=dict(type='حفلة حنّاء',groom='أحمد',bride='سارة',pre='حفلة حنّاء',msg=_HNMSG,date='2027-06-23T20:00',venue='قاعة الياسمين',address='عمّان',mapQuery='عمان'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[dict(f='card',pg=1,x=round(cx/7.2,2),y=round(cy/12.8,2),w=round(bw/7.2,2),h=round(bh/7.2,2),s=4.8,c=ink,nc=acc,st=st,font='"Readex Pro",sans-serif',nf='"Aref Ruqaa",serif',
        kf=[[f0-15,cx,cy,.97,.97,0,6],[f0,cx,cy,1,1,1,0],[9999,cx,cy,1,1,1,0]])]))

# ===== فيديوهات أعياد ميلاد من تصميم صاحب كرت: بآخرها بتطلع الجملة واسم صاحب العيد =====
_BV=[('bday-dino','Dino Party','bb','كريم','يتمّ عامه الرابع','ديناصور صغير بيجيب بالونات قوس قزح وبتنفتح الستارة على كيكة ملونة وقصاصات بتطير',362,363,(228,318),'#c2416b'),
 ('bday-friends','Party Friends','bg','لين','تتمّ عامها الخامس','أرنب وقطة ودبدوب بيحضّروا حفلة ببالونات وكيكة قوس قزح وقصاصات ملونة',338,364,(222,310),'#d0457a'),
 ('bday-bear','Teddy Cake','bb','آدم','يتمّ عامه الأول','دبدوب لطيف بيحمل كيكة بشمعة وبالونات ملونة وقصاصات',302,366,(280,385),'#2f6fc0')]
for key,name,occ,nm,fam,desc,on,cx,(py,ny),acc in _BV:
    pop=lambda f0,y:[[f0-1,cx,y,.6,.6,0],[f0+5,cx,y,1.08,1.08,1],[f0+9,cx,y,1,1,1],[800,cx,y,1,1,1]]
    _P[key]=dict(occ=occ,title='دعوة عيد ميلاد',name=name,scheme='light',video=1,
      pal=dict(bg='#f8f1e9',ink='#4a2a26',soft='#8a6f68',accent=acc,line='#efe2d6',env='#f6d7c3',env2='#f9e2d2',env3='#f1c9b0',seal='radial-gradient(circle at 40% 35%,#ffe08a,#f2a41c)'),
      fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',ft='Lalezar,sans-serif',
      search=f'دعوة عيد ميلاد إلكترونية فيديو بصوت: {desc}، وبآخر الفيديو بيطلع كل عام وانت بخير واسم صاحب العيد.',
      cfg=dict(type='دعوة عيد ميلاد',name=nm,pre='كل عام وانت بخير!',families=fam,date='2027-04-23T17:00',venue='حديقة ومطعم الربيع',address='عمّان، خلدا',mapQuery='خلدا عمان',cdLabel='باقي على الحفلة'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[
        dict(f='pre',x=cx/7.2,y=py/12.8,w=86,s=11.5,wt=400,c='#4a2a26',font='Lalezar,sans-serif',st='text-shadow:0 2px 0 #fff8,0 0 14px #fff9',kf=pop(on,py)),
        dict(f='name',x=cx/7.2,y=ny/12.8,w=80,s=15,wt=400,c=acc,font='Lalezar,sans-serif',st='text-shadow:0 2px 0 #fff,0 0 16px #fffa',kf=pop(on+8,ny))]))

# ===== فيديوهات مواليد (بموسيقى هادية من كرت بدل الصوت الأصلي) =====
_NV=[('baby-stars','Starry Crib','نوّرت دنيتنا','سرير بين الغيوم ونجوم ذهبية بتضوي حواليه',343,365,(205,292),'#ffffff','#ffe9a8','text-shadow:0 0 3px #4b3a8a,0 2px 0 #4b3a8a,0 0 14px #2d2466aa'),
 ('baby-gift','Teddy Gift','أهلاً بأجمل هدية','دبدوب بيفتح هدية بتطلع منها بالونات ونجوم',343,352,(405,500),'#5a2a45','#d0457a','text-shadow:0 2px 0 #fff8,0 0 14px #fff9'),
 ('baby-nursery','Dream Nursery','أهلاً وسهلاً','غرفة مولود ببالونات ودبدوب ومكعبات وفقاعات بتطير',120,360,(215,320),'#6a2f4d','#c2457a','text-shadow:0 2px 0 #fff,0 0 10px #fff,0 0 22px #fffc'),
 ('baby-owl','Owl Garden','تبارك الرحمن','سرير من القش بحديقة ورد مع بومة وأرنوب',120,360,(225,330),'#5b3a2a','#b5577a','text-shadow:0 2px 0 #fff,0 0 10px #fff,0 0 22px #fffc'),
 ('baby-smile','Smiling Baby','أهلاً وسهلاً','مولود نايم بسلة جنب غيمة مبارك قدوم المولود، وبيصحى وبيضحك',156,360,(120,215),'#1f3d78','#2b5aa8','text-shadow:0 2px 0 #fff,0 0 10px #fff,0 0 22px #fffc')]
for key,name,pre,desc,on,cx,(py,ny),c1,c2,sh in _NV:
    pop=lambda f0,y:[[f0-1,cx,y,.6,.6,0],[f0+5,cx,y,1.08,1.08,1],[f0+9,cx,y,1,1,1],[800,cx,y,1,1,1]]
    _P[key]=dict(occ='nb',title='مبارك المولود',name=name,scheme='light',video=1,
      pal=dict(bg='#f7f0f4',ink='#4a2f48',soft='#86708a',accent='#b0568a',line='#eedfe9',env='#ecd3e2',env2='#f2dfea',env3='#e5c4d8',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',ft='Lalezar,sans-serif',
      search=f'بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) فيديو بموسيقى هادية: {desc}، وبآخر الفيديو بيطلع {pre} واسم المولود.',
      cfg=dict(type='بطاقة تهنئة',name='آدم',pre=pre,date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[
        dict(f='pre',x=cx/7.2,y=py/12.8,w=86,s=11,wt=400,c=c1,font='Lalezar,sans-serif',st=sh,kf=pop(on,py)),
        dict(f='name',x=cx/7.2,y=ny/12.8,w=80,s=14,wt=400,c=c2,font='Lalezar,sans-serif',st=sh,kf=pop(on+8,ny))]))
# ===== baby-basket: فيديو من صورة (الكاميرا بتتحرك)، الكتابة على الغيمة بتلحق الكاميرا (kf من tools/baby-basket-kf.json) =====
_bk=json.load(open(f'{ROOT}/tools/baby-basket-kf.json'))
_P['baby-basket']=dict(occ='nb',title='مبارك المولود',name='Blue Basket',scheme='light',video=1,
  pal=dict(bg='#eef2f8',ink='#23407a',soft='#6f7d96',accent='#3b62a8',line='#dbe3ef',env='#d5deec',env2='#e3e9f3',env3='#c9d4e7',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
  fonts='family=Aref+Ruqaa:wght@700&family=Readex+Pro:wght@300;400;600',ft='"Aref Ruqaa",serif',
  search='بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) فيديو بموسيقى هادية: مولود نايم بسلة جنب هلال ونجوم بتلمع، والكاميرا بتبعد وبيطلع على الغيمة مبارك قدوم واسم المولود.',
  cfg=dict(type='بطاقة تهنئة',name='آدم',pre='مبارك قدوم',date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
  poster=dict(hide=['pre','h1'],fps=24,slots=[
    dict(f='pre',x=_bk['pre'][0][1]/7.2,y=_bk['pre'][0][2]/12.8,w=60,s=10.2,wt=700,c='#23407a',font='"Aref Ruqaa",serif',st='white-space:nowrap',kf=_bk['pre']),
    dict(f='name',x=_bk['name'][0][1]/7.2,y=_bk['name'][0][2]/12.8,w=60,s=16.6,wt=700,c='#23407a',font='"Aref Ruqaa",serif',st='white-space:nowrap',kf=_bk['name'])]))
# ===== مواليد بآية: بتطلع الآية أول (5 ثواني)، وبعدها اسم المولود =====
_AV=[('baby-castle','Castle Dream','جوري','﴿رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً﴾','سرير وردي بتاج قدّام قصر وغيوم، وبتنفتح دايرة ذهبية فيها مجرّة وكواكب',
   425,(245,375),'#7a2f55','#b8336e','text-shadow:0 0 4px #fff,0 0 12px #fff,0 0 24px #fffd',
   dict(bg='#f8eff3',ink='#5a2f45',soft='#8a6f7d',accent='#b8336e',line='#f0dfe7',env='#efd3e0',env2='#f5e2eb',env3='#e8c5d6')),
 ('baby-galaxy','Galaxy Carriage','تيم','﴿الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا﴾','عربية مولود ذهبية بين الغيوم، ودايرة نجوم بتلف حوالين مجرّة وفراشات بتطير',
   400,(245,370),'#ffffff','#ffe2a0','text-shadow:0 0 4px #1d1850,0 2px 0 #1d1850,0 0 16px #1d1850cc',
   dict(bg='#eef0f8',ink='#26305e',soft='#6f7596',accent='#4a55a8',line='#dde0ef',env='#d5d9ec',env2='#e3e6f3',env3='#c9cde7'))]
for key,name,kid,verse,desc,cx,(vy,ny),c1,c2,sh,pal in _AV:
    pal=dict(pal,seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)')
    _P[key]=dict(occ='nb',title='مبارك المولود',name=name,scheme='light',video=1,pal=pal,
      fonts='family=Amiri:wght@700&family=Aref+Ruqaa:wght@700&family=Readex+Pro:wght@300;400;600',ft='"Aref Ruqaa",serif',
      search=f'بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) فيديو بصوت: {desc}، وبتطلع آية {verse} وبعدها اسم المولود.',
      cfg=dict(type='بطاقة تهنئة',name=kid,pre='مبارك',date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[
        dict(f='verse',t=verse,x=cx/7.2,y=vy/12.8,w=66 if key=='baby-castle' else 78,s=6.4,wt=700,c=c1,font='Amiri,serif',st=sh+';line-height:1.7',
             kf=[[109,cx,vy,1,1,0,8],[133,cx,vy,1,1,1,0],[800,cx,vy,1,1,1,0]]),
        dict(f='name',x=cx/7.2,y=ny/12.8,w=78,s=17,wt=700,c=c2,font='"Aref Ruqaa",serif',st=sh,
             kf=[[169,cx,ny,.6,.6,0],[175,cx,ny,1.08,1.08,1],[179,cx,ny,1,1,1],[800,cx,ny,1,1,1]])]))
# ===== مواليد: أمير وأميرة على حصان قدّام قصر (فيديو 10 ثواني بصوته الأصلي)، الجملة والاسم بيطلعوا بالسما فوق =====
_PV=[('baby-prince','Little Prince Castle','سند','أهلاً بالأمير','أمير صغير بتاج على حصان أبيض قدّام قصر وشلال وبالونات','#1f3566','#2b56b0'),
 ('baby-princess','Little Princess Castle','ليان','أهلاً بالأميرة','أميرة صغيرة بفستان أحمر وفيونكة على حصان أبيض قدّام قصر وردي وشلال','#7a1f35','#b0244a')]
for key,name,kid,pre,desc,c1,c2 in _PV:
    sh='text-shadow:0 0 4px #fff,0 2px 0 #fff,0 0 14px #fff,0 0 28px #fffd;white-space:nowrap'
    pop=lambda f0,y:[[f0-1,360,y,.6,.6,0],[f0+5,360,y,1.08,1.08,1],[f0+9,360,y,1,1,1],[800,360,y,1,1,1]]
    _P[key]=dict(occ='nb',title='مبارك المولود',name=name,scheme='light',video=1,
      pal=dict(bg='#f7f0f4',ink='#4a2f48',soft='#86708a',accent=c2,line='#eedfe9',env='#ecd3e2',env2='#f2dfea',env3='#e5c4d8',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',ft='Lalezar,sans-serif',
      search=f'بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) فيديو بصوت: {desc}، وبآخر الفيديو بيطلع {pre} واسم المولود.',
      cfg=dict(type='بطاقة تهنئة',name=kid,pre=pre,date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[
        dict(f='pre',x=50,y=130/12.8,w=86,s=11,wt=400,c=c1,font='Lalezar,sans-serif',st=sh,kf=pop(120,130)),
        dict(f='name',x=50,y=235/12.8,w=80,s=15,wt=400,c=c2,font='Lalezar,sans-serif',st=sh,kf=pop(128,235))]))
# ===== فيديوهات 20 ثانية (غابة، بطاريق، قمر، غابة عرضي): كل فيديو إله نسخة عيد ميلاد ونسخة مولود =====
# الكتابة بتلحق الإطار الكريمي (kf من tools/lv-kf.json، محسوبة من قياس الإطار بكل فريم)
_lk=json.load(open(f'{ROOT}/tools/lv-kf.json'))
_LV=[# فيديو، رقم kf، عرض×طول، حجم السطر الأول، حجم الاسم، لون 1، لون 2، اسم التصميم، وصف
 ('lv-jungle','1',(720,1280),8.3,14,'#3f2a12','#b4561c','Jungle Friends','فيل وأسد وزرافة وحمار وحشي جنب شلال بغابة فيها فوانيس، وإطار كريمي بفيونكة'),
 ('lv-penguin','2',(720,1280),6.4,10.5,'#1f3566','#2f6fc0','Snow Penguins','بطاريق بشالات جنب بيت ثلج، والإطار بيختفي وبيطلع الشفق القطبي وبيرجع إطار غيمة'),
 ('lv-moon','3',(720,1280),8.3,14,'#25306b','#3b5bb5','Moon Dream','فيل صغير نايم على هلال ذهبي، والنجوم بتتجمع وبتصير إطار بفيونكة'),
 ('lv-forest','4',(1280,720),5,7.4,'#4a2e18','#2f6fc0','Forest Friends','غزال وأرنب وثعلب وبومة بغابة فيها فوانيس وفراشات (فيديو بالعرض)')]
_LVB={'lv-jungle':('bv-jungle','ريان','كل عام وانت بخير!','يتمّ عامه الثالث','bb'),'lv-penguin':('bv-penguin','سيلا','كل عام وانتِ بخير!','تتمّ عامها الثاني','bg'),
      'lv-moon':('bv-moon','إياد','كل عام وانت بخير!','يتمّ عامه الأول','bb'),'lv-forest':('bv-forest','نايا','كل عام وانتِ بخير!','تتمّ عامها الرابع','bg')}
_LVN={'lv-jungle':('nv-jungle','حمزة','أهلاً وسهلاً'),'lv-penguin':('nv-penguin','لانا','نوّرتِ الدنيا'),'lv-moon':('nv-moon','مالك','تبارك الرحمن'),'lv-forest':('nv-forest','تالين','ألف مبروك')}
for vk,ki,(vw,vh),s1,s2,c1,c2,name,desc in _LV:
    sh='text-shadow:0 2px 0 #fff,0 0 10px #fff,0 0 22px #fffc;white-space:nowrap'
    kp,kn=_lk[ki]['pre'],_lk[ki]['name']
    def slots():return [dict(f='pre',x=kp[-1][1]/vw*100,y=kp[-1][2]/vh*100,w=80,s=s1,wt=400,c=c1,font='Lalezar,sans-serif',st=sh,kf=kp),
                        dict(f='name',x=kn[-1][1]/vw*100,y=kn[-1][2]/vh*100,w=80,s=s2,wt=400,c=c2,font='Lalezar,sans-serif',st=sh,kf=kn)]
    bk,bn,bpre,bfam,bocc=_LVB[vk]
    _P[bk]=dict(occ=bocc,title='دعوة عيد ميلاد',name=name,scheme='light',video=1,vsrc=vk,vw=vw,vh=vh,
      pal=dict(bg='#f8f1e9',ink='#4a2a26',soft='#8a6f68',accent=c2,line='#efe2d6',env='#f6d7c3',env2='#f9e2d2',env3='#f1c9b0',seal='radial-gradient(circle at 40% 35%,#ffe08a,#f2a41c)'),
      fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',ft='Lalezar,sans-serif',
      search=f'دعوة عيد ميلاد إلكترونية فيديو بصوت 20 ثانية: {desc}، وبيطلع على الإطار كل عام وانت بخير واسم صاحب العيد.',
      cfg=dict(type='دعوة عيد ميلاد',name=bn,pre=bpre,families=bfam,date='2027-05-14T17:00',venue='حديقة ومطعم الربيع',address='عمّان، خلدا',mapQuery='خلدا عمان',cdLabel='باقي على الحفلة'),
      poster=dict(hide=['pre','h1'],fps=24,slots=slots()))
    nk,nn,npre=_LVN[vk]
    _P[nk]=dict(occ='nb',title='مبارك المولود',name=name,scheme='light',video=1,vsrc=vk,vw=vw,vh=vh,
      pal=dict(bg='#f3f1f7',ink='#3a3550',soft='#7a7590',accent=c2,line='#e4e0ee',env='#dcd6ea',env2='#e7e2f1',env3='#cfc7e3',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',ft='Lalezar,sans-serif',
      search=f'بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) فيديو بصوت 20 ثانية: {desc}، وبيطلع على الإطار {npre} واسم المولود.',
      cfg=dict(type='بطاقة تهنئة',name=nn,pre=npre,date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
      poster=dict(hide=['pre','h1'],fps=24,slots=slots()))
# ===== مواليد 20 ثانية بالطول (تنين، قمر، مهد بالغيوم، صدفة ولؤلؤة): بداية بطيئة وبعدها ثبات على آخر مشهد مع زوم خفيف =====
# الكتابة الإنجليزية الأصلية ضلّت، والجملة والاسم بيطلعوا بمكان فاضي (kf من tools/nb4-kf.json)
_nk=json.load(open(f'{ROOT}/tools/nb4-kf.json'))
_NB4=[('baby-dragon','Little Dragon','يزن','ألف مبروك','#fff3d6','#ffe08a','0 0 6px #6a4a10,0 2px 3px #3a2a0a,0 0 18px #c98f2a','تنين صغير لطيف بغابة سحرية وخشخيشة فضية بتلمع وكلمة Congratulations'),
 ('baby-newstar','New Star Moon','كرم','نوّرت دنيتنا','#fff1c9','#ffd98a','0 0 6px #5a3a10,0 2px 3px #2a1f40,0 0 18px #d9a54a','بيبي نايم على هلال بين الغيوم والنجوم وجملة A New Star Is Born'),
 ('baby-cradle','Cloud Cradle','جود','أهلاً بالصغيرة','#5a2a52','#7a2f6a','0 0 4px #fff,0 0 10px #fff,0 0 22px #fffc','مهد كريستال فوق الغيوم وحوله يراعات بتلمع وجملة Welcome Little One'),
 ('baby-pearl','Pearl Shell','ليا','أهلاً وسهلاً','#0b3a52','#0a4f6e','0 0 4px #fff,0 0 10px #ffffffdd,0 0 22px #e6fcffcc','صدفة بتنفتح عن لؤلؤة تحت البحر وقناديل بتلمع وجملة New Baby Joy')]
for key,name,kid,pre,c1,c2,glow,desc in _NB4:
    sh=f'text-shadow:{glow};white-space:nowrap'
    kp,kn=_nk[key]['pre'],_nk[key]['name']
    s1,s2={'baby-pearl':(6.2,10.5)}.get(key,(7.2,12.5))
    _P[key]=dict(occ='nb',title='مبارك المولود',name=name,scheme='light',video=1,
      pal=dict(bg='#f3f1f7',ink='#3a3550',soft='#7a7590',accent='#6a5aa8',line='#e4e0ee',env='#dcd6ea',env2='#e7e2f1',env3='#cfc7e3',seal='radial-gradient(circle at 40% 35%,#f3d996,#b8893a)'),
      fonts='family=Lalezar&family=Readex+Pro:wght@300;400;600',ft='Lalezar,sans-serif',
      search=f'بطاقة تهنئة بالمولود (وبتتحول لدعوة استقبال) فيديو بموسيقى 20 ثانية: {desc}، وبآخر الفيديو بيطلع {pre} واسم المولود.',
      cfg=dict(type='بطاقة تهنئة',name=kid,pre=pre,date='2026-12-01T09:00',mode='birth',cdLabel='عمره هلّق'),
      poster=dict(hide=['pre','h1'],fps=24,slots=[
        dict(f='pre',x=kp[-1][1]/7.2,y=kp[-1][2]/12.8,w=84,s=s1,wt=400,c=c1,font='Lalezar,sans-serif',st=sh,kf=kp),
        dict(f='name',x=kn[-1][1]/7.2,y=kn[-1][2]/12.8,w=84,s=s2,wt=400,c=c2,font='Lalezar,sans-serif',st=sh,kf=kn)]))
_crop={}
for key,P in _P.items():
    W,H=_psize(key);pal=P['pal']
    pst=dict(P['poster'])
    if P.get('video'):
        _vk=P.get('vsrc',key)  # فيديو مشترك بين أكثر من تصميم
        _vh=hashlib.md5(open(f'{ROOT}/assets/p/{_vk}.mp4','rb').read()).hexdigest()[:6]
        pst.update(video=f'../assets/p/{_vk}.mp4?v={_vh}',img=f'../assets/p/{_vk}.jpg?v={_vh}',w=P.get('vw',720),h=P.get('vh',1280))
    else: pst.update(src=f'../assets/p/{key}.webp?v=2',w=W,h=H//pst.get('frames',1))
    cfg=dict(P['cfg']);cfg.update(poster=pst,frame=False,demo=True,wa='');cfg.setdefault('mapQuery',cfg.get('address',''))
    if P['occ']=='nb':cfg.setdefault('families','')
    themes[key]=dict(title=P['title'],scheme=P['scheme'],search=P['search'],fonts=P['fonts'],
     vars=v({'bg':pal['bg'],'ink':pal['ink'],'soft':pal['soft'],'accent':pal['accent'],'foil':f"linear-gradient(135deg,{pal['accent']},{pal['ink']})",'card':'#ffffff' if P['scheme']=='light' else '#ffffff0d','line':pal['line'],
      'stage':f"linear-gradient(170deg,{pal['bg']},{pal['line']})",'env':pal['env'],'env2':pal['env2'],'env3':pal['env3'],'paper':'#ffffff','seal':pal['seal'],'seal-ink':'#fff','env-line':'#ffffff88',
      'f-title':P['ft'],'f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':pal['accent'],'btn-ink':'#fff','r':'16px','f-num':'"Readex Pro",sans-serif','names':'clamp(48px,14vw,76px)'}),
     extra='main{max-width:520px}header{padding-top:18px}',pre='',cfg=cfg,post='')

# ستارة المسرح الملكية: ستارة مخمل عنابي بتنرفع على قاعة بنجفة، وبعدها دعوة عنابي وذهبي
themes['royal-curtain']=dict(
 title='دعوة الستارة الملكية', scheme='dark',
 search='نموذج دعوة عرس إلكترونية فاخرة تبدأ بستارة مسرح مخمل عنابي بتنرفع عند الضغط على قاعة ذهبية فيها نجفة كريستال، وبعدها أسماء العرسان بالذهبي على خلفية عنابي، مع برنامج الحفل وتأكيد حضور وتهنئة صوتية.',
 fonts='family=Aref+Ruqaa:wght@400;700&family=Tajawal:wght@300;400;500;700',
 vars=v({'bg':'#1a0a0e','ink':'#f6e9d6','soft':'#c8ab9a','accent':'#d8b25a','foil':'linear-gradient(135deg,#fbe7a6,#d8b25a 45%,#f6d98c 60%,#9a6f22)','card':'#24101599','line':'#4a2a2e',
  'stage':'radial-gradient(ellipse at 50% 35%,#3a1218,#12060a 72%)','env':'#2a0f15','env2':'#22090f','env3':'#330f18','paper':'#1c0a0f','seal':'radial-gradient(circle at 40% 35%,#f1d58a,#9a6f22)','seal-ink':'#3a1a0a',
  'f-title':'"Aref Ruqaa",serif','f-body':'Tajawal,Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#fbe7a6,#d8b25a 50%,#9a6f22)','btn-ink':'#2a0f06','r':'6px','r-btn':'999px','f-num':'Tajawal,sans-serif','names':'clamp(52px,15vw,80px)'}),
 extra='body{background:radial-gradient(ellipse at 50% 0,#4a1520,#1a0a0e 55%) fixed}main{max-width:540px}',
 pre="const ORN=`<svg class=\"orn\" viewBox=\"0 0 240 150\" style=\"width:min(70%,260px)\"><defs><linearGradient id=\"rg\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fbe7a6\"/><stop offset=\"1\" stop-color=\"#9a6f22\"/></linearGradient></defs><g fill=\"none\" stroke=\"url(#rg)\" stroke-width=\"1.2\" stroke-linecap=\"round\"><path d=\"M120 0v30\"/><ellipse cx=\"120\" cy=\"38\" rx=\"22\" ry=\"8\"/><path d=\"M62 62q58 40 116 0M76 80q44 28 88 0M92 98q28 16 56 0\"/><path d=\"M62 62v14M90 70v16M120 72v18M150 70v16M178 62v14M76 80v12M164 80v12M104 92v12M136 92v12\"/><path d=\"M8 140q40-26 80-8M232 140q-40-26-80-8\"/></g><g fill=\"#fff3c8\">${[[62,78],[90,88],[120,92],[150,88],[178,78],[76,94],[164,94],[104,106],[136,106]].map(([x,y])=>`<circle cx=\"${x}\" cy=\"${y}\" r=\"2.6\"/>`).join('')}</g></svg>`;",
 cfg=dict(type='دعوة زفاف',pre='بكل الحب، يتشرّفون بدعوتكم لمشاركتهم ليلة العمر',groom='ماهر',bride='لارا',families='',
  date='2027-06-25T20:00',venue='قاعة الأوبرا الكبرى',address='عمّان، عبدون',mapQuery='عبدون عمان',curtain=True,
  program='7:30 استقبال الضيوف\n8:30 الزفة\n9:30 العشاء\n10:30 السهرة\n11:30 قالب الكيك',demo=True,wa=''),
 post='window.INVITE.ornament=ORN;')

# ختم البسملة: ظرف عاجي منقوش بختم "بسم الله" وبيطلع منه نور ذهبي لما ينفتح
themes['bismillah-seal']=dict(
 title='دعوة ختم البسملة', scheme='light',
 search='نموذج دعوة عرس إلكترونية عاجية بظرف أبيض منقوش، مختوم بختم شمع ذهبي مكتوب عليه بسم الله، وبيطلع منه نور ذهبي لما ينفتح، وبعدها آية وأسماء العرسان بخط عربي أنيق وبرنامج الحفل وتأكيد حضور.',
 fonts='family=Aref+Ruqaa:wght@400;700&family=Amiri:wght@400;700&family=Alexandria:wght@300;400;600',
 vars=v({'bg':'#fbf8f2','ink':'#2a2118','soft':'#857662','accent':'#b08a4a','foil':'linear-gradient(135deg,#8f6a30,#d4b06a 50%,#8f6a30)','card':'#ffffff','line':'#ece2d0',
  'stage':'radial-gradient(ellipse at 50% 40%,#fffaf0,#efe4d0 75%)','env':'#efe6d6','env2':'#f7f1e6','env3':'#f2ead9','paper':'#fffdf8','seal':'radial-gradient(circle at 40% 35%,#f4e6c0,#c9a45c 55%,#8f6a30)','seal-ink':'#5a3e12','env-line':'#d4b06a',
  'f-title':'Amiri,serif','f-body':'Alexandria,Tahoma,sans-serif','w-body':'300','btn':'#2a2118','btn-ink':'#fbf8f2','r':'6px','r-btn':'999px','f-num':'Alexandria,sans-serif','names':'clamp(52px,15vw,82px)'}),
 extra='.e-seal{width:80px!important;height:80px!important}.e-seal span{font:700 16px/1.2 "Aref Ruqaa",serif!important;text-align:center}.e-front,.e-flap,.e-back{background-image:url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2760%27%20height=%2760%27%20viewBox=%270%200%2060%2060%27%3E%3Cg%20fill=%27none%27%20stroke-linecap=%27round%27%3E%3Cg%20stroke=%27%23ffffff%27%20stroke-width=%271.3%27%20opacity=%27.9%27%3E%3Cpath%20d=%27M30%2014c4%206%204%2012%200%2016-4-4-4-10%200-16zM30%2030c6-4%2012-4%2016%200-4%204-10%204-16%200zM30%2030c-6-4-12-4-16%200%204%204%2010%204%2016%200zM30%2030c4%206%204%2012%200%2016-4-4-4-10%200-16z%27/%3E%3Ccircle%20cx=%2730%27%20cy=%2730%27%20r=%272%27/%3E%3Cpath%20d=%27M0%200c6%202%208%206%208%2010M60%2060c-6-2-8-6-8-10M60%200c-6%202-8%206-8%2010M0%2060c6-2%208-6%208-10%27/%3E%3C/g%3E%3Cg%20stroke=%27%23c9b48c%27%20stroke-width=%27.7%27%20opacity=%27.55%27%20transform=%27translate(.8%20.8)%27%3E%3Cpath%20d=%27M30%2014c4%206%204%2012%200%2016-4-4-4-10%200-16zM30%2030c6-4%2012-4%2016%200-4%204-10%204-16%200zM30%2030c-6-4-12-4-16%200%204%204%2010%204%2016%200zM30%2030c4%206%204%2012%200%2016-4-4-4-10%200-16z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");background-size:46px 46px}.e-seal::before{content:"";position:absolute;inset:-6px;border-radius:50%;background:radial-gradient(circle,#0000 60%,#c9a45c55 61%,#0000 72%)}.e-glow{mix-blend-mode:normal!important;background:radial-gradient(ellipse at 50% 62%,#fffdf2 0,#fff3c4dd 14%,#f6d88a88 30%,#f3d27a00 60%)!important;transition:opacity .6s .2s,transform 1.4s .2s!important}h1 .and{font-family:Alexandria,sans-serif;font-weight:300}',
 pre="const ORN=`<svg class=\"orn\" viewBox=\"0 0 240 120\" style=\"width:min(64%,240px)\"><g fill=\"none\" stroke=\"#b08a4a\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M40 118V70q0-44 80-64 80 20 80 64v48\"/><path d=\"M54 118V74q0-34 66-52 66 18 66 52v44\" stroke-width=\".6\"/></g><text x=\"120\" y=\"82\" text-anchor=\"middle\" font-family=\"Aref Ruqaa,serif\" font-size=\"21\" fill=\"#8f6a30\">بسم الله الرحمن الرحيم</text></svg>`;",
 cfg=dict(type='دعوة زفاف',pre='بكل الحب والتقدير، يتشرّفون بدعوتكم لحضور حفل زفاف',groom='هاشم',bride='رنيم',families='',
  date='2027-07-16T19:30',venue='فندق الياسمين، القاعة الكبرى',address='عمّان، الدوار السابع',mapQuery='الدوار السابع عمان',seal='بسم الله',glow=True,
  quote='«وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً»',quoteBy='سورة الروم',
  program='7:00 استقبال الضيوف\n7:30 كتب الكتاب\n8:30 العشاء\n9:30 السهرة',demo=True,wa=''),
 post='window.INVITE.ornament=ORN;')

# صباح الضباب: مباركة بالمولود، غابة ضبابية بالزيتي والكريمي، اسم المولود بينرسم خط خط، وحمامة بيضا بتطير، وأدعية
themes['baby-mist']=dict(
 title='بطاقة صباح الضباب', scheme='light',
 search='بطاقة مباركة بالمولود إلكترونية متحركة: غابة ضبابية بألوان زيتية وكريمية، اسم المولود بينرسم قدامك بخط عربي، حمامة بيضا بتطير بين الشجر، وأدعية الحمد والبركة.',
 fonts='family=Aref+Ruqaa:wght@400;700&family=Cormorant+Garamond:wght@500;600&family=Readex+Pro:wght@300;400;500',
 vars=v({'bg':'#f1f0e6','ink':'#3f4634','soft':'#7c8370','accent':'#8a9470','foil':'linear-gradient(135deg,#7d8a62,#b9c39a 50%,#7d8a62)','card':'#fbfaf4','line':'#dfe2d2',
  'stage':'radial-gradient(ellipse at 50% 35%,#f6f5ec,#dfe3d1 75%)','env':'#e6e8da','env2':'#eff0e6','env3':'#e2e5d4','paper':'#fcfbf6','seal':'radial-gradient(circle at 40% 35%,#c8d0ad,#7d8a62)','seal-ink':'#fff','env-line':'#a9b28c',
  'f-title':'"Aref Ruqaa",serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'#5f6a4a','btn-ink':'#fbfaf4','r':'10px','r-btn':'999px','f-num':'"Readex Pro",sans-serif','names':'clamp(52px,15vw,80px)'}),
 extra='''main{max-width:520px}header>.rv:first-child{margin:0 -20px}header .pre,header h1,header .fam{display:none}
.mist{position:relative;width:100%;aspect-ratio:9/15;overflow:hidden;border-radius:0 0 28px 28px}
.mist svg{display:block;width:100%;height:100%}
.mist .fog{animation:mfog 14s ease-in-out infinite alternate}.mist .fog2{animation:mfog 18s ease-in-out -6s infinite alternate-reverse}
@keyframes mfog{from{transform:translateX(-40px)}to{transform:translateX(40px)}}
.mist .ray{animation:mray 6s ease-in-out infinite alternate;transform-origin:180px 0}
@keyframes mray{from{opacity:.25}to{opacity:.6}}
.mist .nm{fill:transparent;stroke:#6f7b55;stroke-width:1.1;stroke-dasharray:900;stroke-dashoffset:900;animation:mdraw 4.2s .9s cubic-bezier(.45,0,.25,1) forwards,mfill 1.6s 4.4s ease forwards}
@keyframes mdraw{to{stroke-dashoffset:0}}@keyframes mfill{to{fill:#6f7b55;stroke-width:.4}}
.mist .wb{opacity:0;animation:mfade 1.4s 3.6s ease forwards}.mist .sb{opacity:0;animation:mfade 1.4s 4.8s ease forwards}
.mist .d1{opacity:0;animation:mfade 1.6s 6s ease forwards}.mist .d2{opacity:0;animation:mfade 1.6s 7.4s ease forwards}
@keyframes mfade{to{opacity:1}}
.mist .dove{animation:mfly 11s 1.2s linear infinite;offset-path:path('M -40 330 C 60 280, 120 360, 200 300 S 330 220, 420 250');offset-rotate:0deg;opacity:0}
@keyframes mfly{0%{offset-distance:0%;opacity:0}6%{opacity:1}90%{opacity:1}100%{offset-distance:100%;opacity:0}}
.mist .wing{transform-box:fill-box;transform-origin:50% 100%;animation:mflap .5s ease-in-out infinite alternate}.mist .wing.b{animation-delay:-.25s}
@keyframes mflap{from{transform:scaleY(1)}to{transform:scaleY(-.55)}}
.mist .bird{animation:mbird 16s linear infinite}.mist .bird.b2{animation-duration:21s;animation-delay:-8s}
@keyframes mbird{from{transform:translateX(-60px)}to{transform:translateX(420px)}}
body:not(.shown) .mist *{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){.mist .nm{stroke-dashoffset:0;fill:#6f7b55}.mist .wb,.mist .sb,.mist .d1,.mist .d2{opacity:1}}''',
 pre=r"""const MIST=C=>{const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(11);
 // طبقات الشجر: كل طبقة أفتح وأضبب من اللي قدّامها
 const layer=(n,y0,h,col,op,blur,w0)=>{let s='';for(let i=0;i<n;i++){const x=i*(380/n)-10+rnd()*20,tw=w0*(.6+rnd()*.7),th=h*(.75+rnd()*.35),ty=y0-th;
  s+=`<path d="M${x} ${y0} C ${x-2} ${y0-th*.5}, ${x+3} ${y0-th*.8}, ${x+1} ${ty}" stroke="${col}" stroke-width="${tw}" fill="none" stroke-linecap="round"/>`;
  for(let k=0;k<5;k++){const cx=x+(rnd()-.5)*44,cy=ty+rnd()*th*.45,r=14+rnd()*26;s+=`<ellipse cx="${cx}" cy="${cy}" rx="${r*1.15}" ry="${r}" fill="${col}"/>`}}
  return `<g opacity="${op}" filter="url(#b${blur})">${s}</g>`};
 const nm=String(C.name||'').trim()||'جاد',L=nm.length,fs=Math.max(58,Math.min(112,520/Math.max(L,2.6)));
 const dove=`<g class="dove"><g transform="scale(1.35) translate(-24 -14)" filter="url(#ds)"><path class="wing b" d="M24 18 C 18 4, 8 -6, -4 -8 C 2 -2, 6 6, 10 12 C 4 8, -2 8, -8 10 C 0 14, 10 16, 24 18Z" fill="#e4e8dc"/><path d="M6 20 C 14 14, 30 12, 40 14 C 46 12, 50 12, 52 15 C 50 17, 47 18, 44 19 C 38 24, 24 27, 12 25 C 6 26, 0 28, -10 31 C -5 27, 0 23, 6 20Z" fill="#fff"/><circle cx="48.4" cy="14.6" r=".9" fill="#7a7f70"/><path d="M52 15 L56.5 15.9 L52 16.8Z" fill="#d6b27c"/><path class="wing" d="M28 18 C 26 2, 18 -10, 4 -16 C 10 -8, 12 0, 14 6 C 8 2, 2 2, -4 4 C 4 10, 16 14, 28 18Z" fill="#fff"/><path d="M12 7 C 16 9, 20 12, 24 15 M8 3 C 12 5, 16 8, 20 12" stroke="#e1e5d8" stroke-width=".6" fill="none"/></g></g>`;
 const bird=(y,c)=>`<g class="bird ${c}"><path d="M0 ${y} q4 -4 8 0 q4 -4 8 0" stroke="#8a9470" stroke-width="1.2" fill="none" opacity=".7"/></g>`;
 return `<div class="mist" aria-hidden="true"><svg viewBox="0 0 360 600" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="sk" x2="0" y2="1"><stop offset="0" stop-color="#f7f6ee"/><stop offset=".55" stop-color="#e4e8d6"/><stop offset="1" stop-color="#eef0e4"/></linearGradient>
 <filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b3"><feGaussianBlur stdDeviation="3"/></filter><filter id="b1"><feGaussianBlur stdDeviation="1.2"/></filter><filter id="b0"><feGaussianBlur stdDeviation=".3"/></filter><filter id="ds" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#5f6a4a" flood-opacity=".25"/></filter>
 <radialGradient id="glow" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="#fffef6" stop-opacity=".95"/><stop offset="1" stop-color="#fffef6" stop-opacity="0"/></radialGradient>
 <linearGradient id="fg" x2="0" y2="1"><stop offset="0" stop-color="#fbfbf4" stop-opacity="0"/><stop offset=".5" stop-color="#fbfbf4" stop-opacity=".85"/><stop offset="1" stop-color="#fbfbf4" stop-opacity="0"/></linearGradient></defs>
 <rect width="360" height="600" fill="url(#sk)"/>
 <g class="ray" style="display:none"><path d="M150 0 L210 0 L300 600 L40 600Z" fill="#fffdf2" opacity=".35" filter="url(#b6)"/></g>
 <image href="bg.webp?v=1" x="0" y="0" width="360" height="600" preserveAspectRatio="xMidYMid slice"/>
 <ellipse cx="180" cy="290" rx="200" ry="150" fill="url(#glow)" opacity=".8"/>
 <g class="fog"><rect x="-60" y="380" width="480" height="120" fill="url(#fg)"/></g>
 <g class="fog2"><rect x="-60" y="470" width="480" height="140" fill="url(#fg)"/></g>
 ${bird(70,'')}${bird(96,'b2')}
 <text class="d1" x="180" y="66" text-anchor="middle" font-family="Aref Ruqaa,serif" font-size="17" fill="#6f7b55">الحمد لله الذي أعطى وأبهج، وأتمّ ويسّر</text>
 <text class="wb" x="180" y="176" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="15" letter-spacing="5" fill="#8a9470">WELCOME BABY</text>
 <text class="nm" x="180" y="${262+fs*.35}" text-anchor="middle" font-family="Aref Ruqaa,serif" font-weight="700" font-size="${fs}">${C.esc?C.esc(nm):nm.replace(/[<>&]/g,'')}</text>
 ${C.families?`<text class="sb" x="180" y="${300+fs*.55}" text-anchor="middle" font-family="Readex Pro,sans-serif" font-size="14" fill="#7c8370">${String(C.families).replace(/[<>&]/g,'')}</text>`:''}
 ${dove}
 <text class="d2" x="180" y="556" text-anchor="middle" font-family="Aref Ruqaa,serif" font-size="16" fill="#6f7b55">اللهم بارك لنا فيما وهبتنا، واجعله من الصالحين</text>
 </svg></div>`};""",
 cfg=dict(type='مباركة مولود',name='جاد',families='ابن نائل وشام',pre='أهلاً بالصغير',date='2026-12-20T09:00',mode='birth',cdLabel='عمره',bornLabel='تاريخ الولادة',demo=True,wa=''),
 post='window.INVITE.ornament=MIST;')

for k,t in themes.items():
    if k.startswith('birthday'):t['cfg'].setdefault('music','bday')
    if k.startswith('birthday') or k.startswith('baby-'):t['cfg'].setdefault('hideVenue',True);t['cfg'].setdefault('hideRsvp',True)
    os.makedirs(f'{ROOT}/{k}',exist_ok=True)
    og=f'{ROOT}/{k}/og.jpg'
    ogv=hashlib.md5(open(og,'rb').read()).hexdigest()[:8] if os.path.exists(og) else '0'
    birth=t['cfg'].get('mode')=='birth'
    html=PAGE.format(ver=VER,slug=k,ogv=ogv,ogt='خبر حلو 🤍' if birth else 'دعوتك وصلت 💌',ogd='اضغط لتشوف المولود الجديد وتبارك' if birth else 'اضغط لفتح الدعوة وتأكيد الحضور',title=t['title'],search=t['search'],fonts=t['fonts'],scheme=t['scheme'],vars=t['vars'],extra=t['extra'],pre=t['pre'],
        cfg=json.dumps(t['cfg'],ensure_ascii=False,indent=1),post=t['post'])
    open(f'{ROOT}/{k}/index.html','w',encoding='utf-8').write(html)
print('written',list(themes))

# صفحات الأدوات: رقم نسخة لكل ملف مشترك عشان الجوالات ما تضل على القديم
import re
def _v(f): return hashlib.md5(open(os.path.join(ROOT,'assets',f),'rb').read()).hexdigest()[:8]
for page in ('make','send','guests','try','door','lab/lantern','lab/door','lab/scratch','lab/ticket','lab/story','lab/candles','lab/gift','lab/cap','lab/scroll','lab/baby'):
    fp=os.path.join(ROOT,page,'index.html')
    if not os.path.exists(fp): continue
    s=open(fp,encoding='utf-8').read()
    s2=re.sub(r'assets/(api|link|lab|music)\.js(\?v=[^"]*)?"',lambda m:f'assets/{m.group(1)}.js?v={_v(m.group(1)+".js")}"',s)
    if s2!=s: open(fp,'w',encoding='utf-8').write(s2)

# ===== إحصائيات الزوار (Cloudflare Web Analytics): بتنحط بكل الصفحات العامة، ومش بصفحات صاحب كرت =====
_CFA="<!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{\"token\": \"3378d0f63f22458c93b6e294b2dc0340\"}'></script><!-- End Cloudflare Web Analytics -->"
_SKIP=('make','guests','send','tools','concepts','reveal/make','brand','reels','business/make','studio','o')
for dp,dn,fn in os.walk(ROOT):
    dn[:]=[d for d in dn if not d.startswith('.')]
    rel=os.path.relpath(dp,ROOT).replace(os.sep,'/')
    if 'index.html' not in fn or any(rel==x or rel.startswith(x+'/') for x in _SKIP): continue
    fp=os.path.join(dp,'index.html');s=open(fp,encoding='utf-8').read()
    if 'cloudflareinsights' in s or '</body>' not in s: continue
    i=s.rfind('</body>');open(fp,'w',encoding='utf-8').write(s[:i]+_CFA+'\n'+s[i:])
# أيقونة كرت (favicon) لكل الصفحات
_ICO='<link rel="icon" href="/brand/favicon-48.png"><link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">'
for dp,dn,fn in os.walk(ROOT):
    dn[:]=[d for d in dn if not d.startswith('.')]
    rel=os.path.relpath(dp,ROOT).replace(os.sep,'/')
    if 'index.html' not in fn or any(rel==x or rel.startswith(x+'/') for x in ('tools','concepts','brand','reels')): continue
    fp=os.path.join(dp,'index.html');s=open(fp,encoding='utf-8').read()
    if 'rel="icon"' in s or '</head>' not in s: continue
    i=s.find('</head>');open(fp,'w',encoding='utf-8').write(s[:i]+_ICO+s[i:])
