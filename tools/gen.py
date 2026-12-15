import json, os, hashlib
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# رقم نسخة من محتوى الملفات المشتركة: لما يتغيروا، الجوالات بتجيب النسخة الجديدة بدل القديمة
VER=hashlib.md5(b''.join(open(os.path.join(ROOT,'assets',f),'rb').read() for f in ('invite.css','invite.js','api.js'))).hexdigest()[:8]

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
<meta property="og:image" content="https://kart-zm.github.io/{slug}/og.jpg?v={ogv}">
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
let s='<svg class="orn" viewBox="0 0 280 220">'+b(92,78,40,'#ffb3a8','#ff6f61','b1')+b(190,70,44,'#9fe3d8','#2a9d8f','b2')+b(142,52,36,'#ffe19a','#f4a23f','b3');
const cf=[[30,40,'#ff6f61',20],[250,30,'#2a9d8f',-30],[40,150,'#f4a23f',45],[245,140,'#ff6f61',10],[70,200,'#2a9d8f',-15],[215,205,'#f4a23f',35],[20,95,'#9b8cd9',60],[262,90,'#9b8cd9',-50]];
s+=cf.map(([x,y,c,a])=>`<rect x="${x}" y="${y}" width="10" height="5" rx="2" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('');return s+'</svg>'})();""",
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
 pre=r"""const AGE=C=>{const age=String(C.age||30).replace(/[^0-9]/g,'').slice(0,3)||'30';const sp=(x,y,r)=>`<path d="M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z" fill="url(#ag)"/>`;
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
 pre=r"""const RKT=`<svg class="orn" viewBox="0 0 280 210"><circle cx="210" cy="70" r="34" fill="#ff7b54"/><circle cx="200" cy="60" r="8" fill="#e85d3a"/><circle cx="220" cy="84" r="5" fill="#e85d3a"/><ellipse cx="210" cy="72" rx="56" ry="12" fill="none" stroke="#ffd23f" stroke-width="4" transform="rotate(-18 210 72)"/>
<g transform="translate(100 112) rotate(35)"><path d="M0 -70 C22 -46 24 -6 18 30 H-18 C-24 -6 -22 -46 0 -70Z" fill="#f3f5ff"/><path d="M-18 30 L-34 50 L-16 42Z M18 30 L34 50 L16 42Z" fill="#ff7b54"/><circle cy="-20" r="11" fill="#4ec9f0" stroke="#2c3d85" stroke-width="4"/><path d="M-12 30 Q0 72 12 30Z" fill="#ffd23f"/><path d="M-6 30 Q0 54 6 30Z" fill="#ff7b54"/></g>
<g fill="#ffd23f"><path d="M40 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/><path d="M250 170 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/><path d="M150 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g><g fill="#fff"><circle cx="30" cy="160" r="2"/><circle cx="170" cy="190" r="1.5"/><circle cx="260" cy="20" r="1.5"/></g></svg>`;""",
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
return `<svg class="orn" viewBox="0 0 280 210"><ellipse cx="140" cy="196" rx="96" ry="8" fill="#f4dde6"/><rect x="66" y="126" width="148" height="66" rx="14" fill="#f9c9d8"/><path d="M66 140 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 24 0 q12 14 4 0 V136 a14 14 0 0 0 -14 -10 H80 a14 14 0 0 0 -14 10Z" fill="#fff"/><rect x="88" y="86" width="104" height="44" rx="12" fill="#bfece0"/><path d="M88 98 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q10 12 20 0 q6 8 4 0 V94 a12 12 0 0 0 -12 -8 H100 a12 12 0 0 0 -12 8Z" fill="#fff"/>${sp.map(([x,y,c,a])=>`<rect x="${x}" y="${y}" width="9" height="3.5" rx="1.7" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<rect x="134" y="44" width="12" height="42" rx="4" fill="#ffd166"/><path d="M134 54 l12 -6 M134 66 l12 -6 M134 78 l12 -6" stroke="#ef8fb0" stroke-width="3"/><path d="M140 14 C150 26 148 38 140 40 C132 38 130 26 140 14Z" fill="#ffb347"/><path d="M140 24 C145 31 144 37 140 38 C136 37 135 31 140 24Z" fill="#fff3c4"/></svg>`})();""",
 cfg=dict(type='دعوة عيد ميلاد',pre='تدعوكم لمشاركتها أول شمعة',name='جود',families='عيد ميلادها الأول',
  date='2027-02-12T16:00',venue='كافيه وحديقة الياسمين',address='عمّان، عبدون',mapQuery='عبدون عمان',cdLabel='باقي على الحفلة',demo=True,wa=''),
 post='window.INVITE.ornament=CAKE;')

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

# ===== إعلان مولود =====
BABY_BOY=dict(mode='birth',type='أهلاً بالأمير الصغير',pre='بكل حب وامتنان لله، نعلن قدوم ابننا',hint='اضغط لتفتح الخبر الحلو',bornLabel='شرّف الدنيا',
  cdLabel='عمره هلّق',congratsTitle='باركولنا',weight='3.4',length='51',quote='ربّ هب لي من لدنك ذريةً طيبة',quoteBy='سورة آل عمران',demo=True,wa='')
BABY_GIRL=dict(BABY_BOY,type='أهلاً بالأميرة الصغيرة',pre='بكل حب وامتنان لله، نعلن قدوم ابنتنا',bornLabel='شرّفت الدنيا',cdLabel='عمرها هلّق',weight='3.1',length='49',
  quote='اللهم اجعلها قرّة عين لوالديها، وأنبتها نباتاً حسناً',quoteBy='')

themes['baby-moon']=dict(
 title='مولود القمر', scheme='dark',
 search='نموذج إعلان مولود جديد إلكتروني لولد بالكحلي والذهبي، فيه قمر نائم ونجوم معلقة وغيمة، وظرف كحلي مختوم ينفتح عند الضغط، واسم المولود وتاريخ ولادته ووزنه وطوله وعدّاد عمره ورسالة تهنئة على الواتساب.',
 fonts='family=Lemonada:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#0f1a31','ink':'#eef2ff','soft':'#a5b0cc','accent':'#e9c97a','foil':'linear-gradient(135deg,#fff3c9,#e9c97a 50%,#c39a45)','card':'#16233f','line':'#283a62',
  'stage':'radial-gradient(ellipse at 50% 35%,#1f3360,#0b1426 72%)','env':'#1b2b50','env2':'#172544','env3':'#22355f','paper':'#f6f1e3','seal':'radial-gradient(circle at 40% 35%,#f3dc98,#b98d3c)','seal-ink':'#1b2b50',
  'f-title':'Lemonada,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#fff3c9,#e9c97a 50%,#c39a45)','btn-ink':'#14213d','r':'16px','f-num':'"Readex Pro",sans-serif','names':'clamp(56px,16vw,86px)'}),
 extra='html{background:#0f1a31}body{background:radial-gradient(ellipse at 50% 0,#1f3360,#0f1a31 55%) fixed}.fam{color:var(--ink)}blockquote{font-family:"Readex Pro",sans-serif;font-weight:400}',
 pre=r"""const MOON=(()=>{const star=(x,y,r)=>{let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,R=i%2?r*.45:r;p+=(i?'L':'M')+(x+R*Math.cos(a)).toFixed(1)+' '+(y+R*Math.sin(a)).toFixed(1)}return p+'Z'};
const hang=[[58,64,11],[206,44,9],[234,96,7],[30,30,6]];
return `<svg class="orn" viewBox="0 0 260 210"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c9"/><stop offset=".6" stop-color="#e9c97a"/><stop offset="1" stop-color="#c39a45"/></linearGradient></defs>
${hang.map(([x,y,r])=>`<line x1="${x}" y1="0" x2="${x}" y2="${y-r}" stroke="#e9c97a" stroke-width="1" opacity=".55"/><path d="${star(x,y,r)}" fill="url(#mg)"/>`).join('')}
${[[100,20],[180,16],[246,150],[16,120],[80,190]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".7"/>`).join('')}
<path d="M150 30 A62 62 0 0 0 150 154 A74 74 0 0 1 150 30Z" fill="url(#mg)"/>
<path d="M103 84 q8 7 16 0" fill="none" stroke="#8a6a2c" stroke-width="2.4" stroke-linecap="round"/><circle cx="104" cy="98" r="5" fill="#f2a3a3" opacity=".55"/>
<path d="M158 176 a15 15 0 0 1 27 -9 a20 20 0 0 1 37 6 a13 13 0 0 1 -2 26 h-60 a12 12 0 0 1 -2 -23z" fill="#dfe7fb"/><path d="M162 192 h58" stroke="#b9c6e8" stroke-width="2" stroke-linecap="round" opacity=".7"/>
<text x="212" y="140" fill="#e9c97a" font-family="Readex Pro" font-size="13" opacity=".8">z</text><text x="224" y="126" fill="#e9c97a" font-family="Readex Pro" font-size="10" opacity=".6">z</text></svg>`})();""",
 cfg=dict(BABY_BOY,name='آدم',families='ابن أحمد وسارة',date='2026-12-10T04:25'),
 post='window.INVITE.ornament=MOON;')

themes['baby-clouds']=dict(
 title='مولود الغيوم', scheme='light',
 search='نموذج إعلان مولود جديد إلكتروني لولد بالأزرق السماوي، فيه منطاد هوائي بين الغيوم، وظرف أزرق مختوم ينفتح عند الضغط، واسم المولود بخط مرح وتاريخ ولادته ووزنه وطوله وعدّاد عمره ورسالة تهنئة على الواتساب.',
 fonts='family=Marhey:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#f4f9ff','ink':'#22405f','soft':'#6f88a3','accent':'#5aa2e6','foil':'linear-gradient(135deg,#7cc0f5,#3f86d4)','card':'#ffffff','line':'#d9e8f7',
  'stage':'linear-gradient(180deg,#cfe7fb,#f4f9ff)','env':'#a9d3f5','env2':'#bfdef8','env3':'#94c6f0','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffe3a1,#f5b94a)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'Marhey,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'#22405f','btn-ink':'#fff','r':'22px','f-num':'"Readex Pro",sans-serif','names':'clamp(60px,18vw,96px)'}),
 extra='body{background:linear-gradient(180deg,#d6ebfc 0,#f4f9ff 420px)}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const BALLOON=(()=>{const cloud=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 30 a16 16 0 0 1 28 -12 a22 22 0 0 1 40 4 a15 15 0 0 1 4 30 h-66 a12 12 0 0 1 -6 -22z" fill="${c}"/>`;
return `<svg class="orn" viewBox="0 0 280 220">${cloud(6,128,1.1,'#ffffff')}${cloud(184,96,.95,'#ffffff')}${cloud(196,170,.7,'#e6f2fd')}${cloud(30,40,.55,'#e6f2fd')}
<path d="M140 18 C88 18 72 70 92 106 C104 126 124 138 130 152 H150 C156 138 176 126 188 106 C208 70 192 18 140 18Z" fill="#7cc0f5"/>
<path d="M140 18 C118 26 110 78 124 116 L130 152 H150 L156 116 C170 78 162 26 140 18Z" fill="#fff"/>
<path d="M140 18 C132 30 130 80 134 118 L136 152 H144 L146 118 C150 80 148 30 140 18Z" fill="#ffd27a"/>
<path d="M92 106 C104 126 124 138 130 152 H150 C156 138 176 126 188 106" fill="none" stroke="#3f86d4" stroke-width="2" opacity=".35"/>
<path d="M131 152 L128 170 M149 152 L152 170" stroke="#9a7b5a" stroke-width="1.6"/><rect x="124" y="168" width="32" height="22" rx="5" fill="#d9a877"/><path d="M124 176 h32" stroke="#b9875a" stroke-width="2"/>
<path d="M210 60 q6 -5 12 0 q6 -5 12 0" fill="none" stroke="#6f88a3" stroke-width="1.6" stroke-linecap="round"/><path d="M46 96 q5 -4 10 0 q5 -4 10 0" fill="none" stroke="#6f88a3" stroke-width="1.4" stroke-linecap="round"/></svg>`})();""",
 cfg=dict(BABY_BOY,name='كرم',families='ابن خالد ودانة',date='2026-12-08T11:40',quote='',quoteBy=''),
 post='window.INVITE.ornament=BALLOON;')

themes['baby-blossom']=dict(
 title='مولودة الورد', scheme='light',
 search='نموذج إعلان مولودة جديدة إلكتروني لبنت بالوردي الناعم والذهبي، فيه إكليل ورود وأوراق خضراء، وظرف وردي مختوم ينفتح عند الضغط، واسم المولودة بخط أنيق وتاريخ ولادتها ووزنها وطولها وعدّاد عمرها ورسالة تهنئة على الواتساب.',
 fonts='family=El+Messiri:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#fff8f6','ink':'#5a3943','soft':'#9a7880','accent':'#d98aa1','foil':'linear-gradient(135deg,#f0b3c4,#d07d97 55%,#c99a63)','card':'#ffffff','line':'#f4dfe3',
  'stage':'radial-gradient(ellipse at 50% 40%,#fde9ee,#f6d5dd 75%)','env':'#f3c3cf','env2':'#f7d2db','env3':'#eeb3c3','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#f1d9a8,#c99a63)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'"El Messiri",serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#e7a2b6,#c97591)','btn-ink':'#fff','r':'18px','f-num':'"Readex Pro",sans-serif','names':'clamp(60px,18vw,96px)'}),
 extra='body{background:linear-gradient(180deg,#fde9ee 0,#fff8f6 420px)}.fam{color:var(--ink)}',
 pre=r"""const WREATH=(()=>{let s='';const R=78;
for(let i=0;i<28;i++){const a=i/28*Math.PI*2,x=R*Math.cos(a),y=R*Math.sin(a),d=a*180/Math.PI+90+(i%2?28:-28);s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="4.6" fill="${i%2?'#a9cfa6':'#8dbb8f'}" transform="rotate(${d.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}
const fl=(x,y,r,c)=>{let p='';for(let k=0;k<5;k++){const a=k/5*Math.PI*2;p+=`<circle cx="${(x+r*Math.cos(a)).toFixed(1)}" cy="${(y+r*Math.sin(a)).toFixed(1)}" r="${r*.85}" fill="${c}"/>`}return p+`<circle cx="${x}" cy="${y}" r="${r*.6}" fill="#f6d68f"/>`};
[[0,1],[45,.8],[90,1.15],[135,.8],[180,1],[225,.8],[270,1.15],[315,.8]].forEach(([deg,k],j)=>{const a=deg*Math.PI/180;s+=fl(R*Math.cos(a),R*Math.sin(a),7*k,j%2?'#f7c6d3':'#e895ad')});
for(let i=0;i<16;i++){const a=(i+.5)/16*Math.PI*2,r=R+(i%2?13:-13);s+=`<circle cx="${(r*Math.cos(a)).toFixed(1)}" cy="${(r*Math.sin(a)).toFixed(1)}" r="2" fill="#fff" stroke="#efc7d1" stroke-width=".8"/>`}
return `<svg class="orn" viewBox="-110 -110 220 220" style="width:min(58%,220px)">${s}<defs><linearGradient id="cg" x2="0" y2="1"><stop offset="0" stop-color="#f6dca2"/><stop offset="1" stop-color="#c99a63"/></linearGradient></defs><path d="M-26 10 L-30 -16 L-14 -2 L0 -24 L14 -2 L30 -16 L26 10Z" fill="url(#cg)"/><rect x="-27" y="10" width="54" height="8" rx="3" fill="url(#cg)"/><circle cx="0" cy="-26" r="4" fill="#e895ad"/><circle cx="-30" cy="-18" r="3" fill="#e895ad"/><circle cx="30" cy="-18" r="3" fill="#e895ad"/><circle cx="0" cy="4" r="3.2" fill="#fff"/></svg>`})();""",
 cfg=dict(BABY_GIRL,name='ليا',families='بنت محمد ورنا',date='2026-12-11T19:05'),
 post='window.INVITE.ornament=WREATH;')

themes['baby-butterfly']=dict(
 title='مولودة الفراشات', scheme='light',
 search='نموذج إعلان مولودة جديدة إلكتروني لبنت بالليلكي والوردي، فيه فراشات ولمعات، وظرف ليلكي مختوم ينفتح عند الضغط، واسم المولودة بخط مرح وتاريخ ولادتها ووزنها وطولها وعدّاد عمرها ورسالة تهنئة على الواتساب.',
 fonts='family=Marhey:wght@500;700&family=Readex+Pro:wght@300;400;600',
 vars=v({'bg':'#faf6fe','ink':'#47375f','soft':'#8a7aa3','accent':'#b08ae0','foil':'linear-gradient(135deg,#c9a6f2,#a77ee0 50%,#ef9fc4)','card':'#ffffff','line':'#ebe0f7',
  'stage':'linear-gradient(160deg,#efe4fc,#fde6f1)','env':'#d8c2f5','env2':'#e3d2f8','env3':'#ccb1f0','paper':'#fff','seal':'radial-gradient(circle at 40% 35%,#ffc1dc,#ec7fb0)','seal-ink':'#fff','env-line':'#fff',
  'f-title':'Marhey,sans-serif','f-body':'"Readex Pro",Tahoma,sans-serif','w-body':'300','btn':'linear-gradient(135deg,#b88ee6,#e88cb8)','btn-ink':'#fff','r':'22px','f-num':'"Readex Pro",sans-serif','names':'clamp(60px,18vw,96px)'}),
 extra='body{background:linear-gradient(180deg,#f1e6fd 0,#faf6fe 420px)}.fam{color:var(--ink);font-size:17px}',
 pre=r"""const BFLY=(()=>{const wing=`<path d="M0 0 C-30 -52 -84 -50 -74 -8 C-68 16 -32 14 0 2Z" fill="url(#w1)"/><path d="M0 4 C-26 14 -50 40 -34 56 C-20 68 -4 40 0 8Z" fill="url(#w2)"/><circle cx="-46" cy="-14" r="7" fill="#fff" opacity=".55"/><circle cx="-22" cy="34" r="4.5" fill="#fff" opacity=".5"/>`;
const bf=(x,y,s,r)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${wing}<g transform="scale(-1 1)">${wing}</g><rect x="-3" y="-20" width="6" height="58" rx="3" fill="#5b4778"/><path d="M-1 -18 q-8 -18 -18 -22 M1 -18 q8 -18 18 -22" fill="none" stroke="#5b4778" stroke-width="1.6" stroke-linecap="round"/></g>`;
const sp=(x,y,r)=>`<path d="M${x} ${y-r} Q${x} ${y} ${x+r} ${y} Q${x} ${y} ${x} ${y+r} Q${x} ${y} ${x-r} ${y} Q${x} ${y} ${x} ${y-r}Z" fill="#f3b6d2"/>`;
return `<svg class="orn" viewBox="0 0 280 200"><defs><linearGradient id="w1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a6f2"/><stop offset="1" stop-color="#a77ee0"/></linearGradient><linearGradient id="w2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6b3d2"/><stop offset="1" stop-color="#e88cb8"/></linearGradient></defs>
${bf(140,92,1.05,0)}${bf(46,48,.42,-24)}${bf(236,150,.36,22)}${sp(232,40,8)}${sp(40,150,6)}${sp(200,22,4)}${sp(78,176,4)}
<path d="M64 70 q20 40 52 30" fill="none" stroke="#c9a6f2" stroke-width="1.4" stroke-dasharray="3 5" opacity=".8"/></svg>`})();""",
 cfg=dict(BABY_GIRL,name='جوري',families='بنت يزن ولانا',date='2026-12-09T08:15',quote='',quoteBy=''),
 post='window.INVITE.ornament=BFLY;')


for k,t in themes.items():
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
for page in ('make','send','guests'):
    fp=os.path.join(ROOT,page,'index.html')
    if not os.path.exists(fp): continue
    s=open(fp,encoding='utf-8').read()
    s2=re.sub(r'assets/(api|link)\.js(\?v=[^"]*)?"',lambda m:f'assets/{m.group(1)}.js?v={_v(m.group(1)+".js")}"',s)
    if s2!=s: open(fp,'w',encoding='utf-8').write(s2)
