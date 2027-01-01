# صفحات جوجل (SEO): صفحة لكل نوع دعوة فيها كلام وتصاميم، و sitemap.xml و robots.txt
# التشغيل: python3 tools/seo.py (بعد ما ينضاف تصميم جديد أو صفحة جديدة)
import json,os,subprocess,html,datetime,urllib.parse
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT)
SITE='https://kart-zm.com';WA='962793300700'
JS=r"""const fs=require('fs'),vm=require('vm');const ctx={window:{},document:{readyState:'complete'},addEventListener(){},innerWidth:1200,IntersectionObserver:function(){},ResizeObserver:function(){}};
vm.runInNewContext(fs.readFileSync('assets/home-data.js','utf8'),ctx);console.log(JSON.stringify(ctx.window.KD.cats))"""
CATS={c['id']:c for c in json.loads(subprocess.check_output(['node','-e',JS]))}
E=html.escape
def thumb(x):
    if os.path.exists(f"{x['d']}/thumb.jpg"):return f"/{x['d']}/thumb.jpg"
    if x.get('img'):return '/'+x['img']
    return None
def did(x):return 'story:'+urllib.parse.parse_qs(x['href'].split('?')[1])['d'][0] if x['d']=='story' else x['d']
def card(x,kind):
    t=thumb(x)
    if not t:return ''
    msg=f"مرحبا، بدي أطلب هاد التصميم: {x['n']} ({kind})"
    return (f'<div class="c"><a href="/{E(x["href"])}"><img src="{E(t)}" alt="{E(kind)} إلكترونية: {E(x["n"])}" loading="lazy" width="300" height="400"></a>'
            f'<b>{E(x["n"])}</b><a class="o" href="https://wa.me/{WA}?text={urllib.parse.quote(msg)}" target="_blank" rel="noopener">اطلب التصميم</a>'
            f'<button type="button" class="kp" data-kpay data-sec="دعوات" data-w="{E(kind)}: {E(x["n"])}">💳 ادفع بكليك</button></div>')
P=[
 dict(slug='wedding-invitations',cat='weddings',kind='دعوة زفاف',
  title='دعوة زفاف إلكترونية بالأردن · دعوات عرس وخطوبة وعقد قران · كرت',
  desc='دعوة عرس إلكترونية فخمة بتنبعت عالواتساب: فيديو بموسيقى، تأكيد حضور، عدّاد للموعد، وخريطة القاعة. تصاميم للزفاف والخطوبة وعقد القران والحنّاء من كرت بعمّان.',
  h1='دعوة زفاف إلكترونية',
  intro=['دعوة عرسكم برابط واحد بتبعتوه عالواتساب لكل الضيوف. الضيف بيفتح الرابط، وبتنفتح الدعوة بحركة أو فيديو بموسيقى، وبيلاقي أسماء العروسين والتاريخ والساعة والقاعة والخريطة.',
         'عنا تصاميم لكل مناسبة: <b>دعوة زفاف</b>، <b>دعوة خطوبة</b>، <b>دعوة عقد قران</b> بطابع أردني، و<b>دعوة حنّاء</b>. وكل الضيوف بيأكدوا حضورهم من الدعوة نفسها، وبتوصلكم صفحة فيها مين جاي وعدد الأشخاص.'],
  groups=[('فيديوهات زفاف بموسيقى',lambda x:x['d'].startswith('wv-') and x['d']!='wv-henna'),('دعوات عقد قران',lambda x:x['d'].startswith('aq-')),('دعوات حنّاء',lambda x:x['d'].startswith('hn-') or x['d']=='wv-henna'),('دعوات زفاف وخطوبة',lambda x:True)],
  faq=[('كيف بتوصل الدعوة للضيوف؟','بنعطيكم رابط واحد بتبعتوه عالواتساب أو الانستغرام أو بأي مكان، وكل ضيف بيفتحه من جواله بدون أي تطبيق.'),
       ('بقدر أعرف مين جاي؟','آه، كل ضيف بيأكد حضوره أو اعتذاره بكبسة، وبتوصلكم صفحة خاصة فيها الأسماء وعدد الأشخاص وبتتحدّث لحالها.'),
       ('في دعوة عقد قران أو حنّاء؟','آه، في تصاميم خاصة لعقد القران بآية وكلام، ودعوات حنّاء، ودعوات خطوبة.'),
       ('كم بدها الدعوة وقت لتجهز؟','غالباً بنفس اليوم، بعد ما توصلنا الأسماء والتاريخ والقاعة، والتعديلات مجانية.')]),
 dict(slug='birthday-invitations',cat='birthdays',kind='دعوة عيد ميلاد',
  title='دعوة عيد ميلاد إلكترونية للأطفال والكبار · كرت',
  desc='دعوة عيد ميلاد إلكترونية بتنبعت عالواتساب: تصاميم ملونة للأطفال وفخمة للكبار، فيديو وحركة، تأكيد حضور وعدّاد لموعد الحفلة. من كرت بالأردن.',
  h1='دعوة عيد ميلاد إلكترونية',
  intro=['دعوة عيد ميلاد بتفرّح من أول ما تنفتح: ديناصورات، أميرات، فضاء، غابة سحرية، أو تصميم أنيق للكبار. بنكتب اسم صاحب العيد وعمره والموعد والمكان.',
         'بتبعتوا الرابط عالواتساب، وكل ضيف بيأكد حضوره من الدعوة، وبتعرفوا عدد الجايين قبل الحفلة.'],
  groups=[('تصاميم أعياد الميلاد',lambda x:True)],
  faq=[('في تصاميم للأطفال؟','آه، في تصاميم كثيرة للأولاد والبنات، وفيديوهات بشخصيات وألوان مرحة.'),('بقدر أحط صورة أو اسم الطفل؟','بنكتب الاسم والعمر والموعد والمكان على التصميم.'),('كيف بوصلها للضيوف؟','برابط واحد عالواتساب، وبتنفتح على أي جوال.')]),
 dict(slug='baby-announcement',cat='newborn',kind='بطاقة مولود',
  title='بطاقة تهنئة مولود إلكترونية · مبارك المولود · كرت',
  desc='بطاقة مولود إلكترونية بتبشّر فيها الأهل والأصحاب: اسم المولود وتاريخ الولادة بتصميم ناعم أو فيديو، وبتنبعت عالواتساب. تصاميم للبنات والأولاد من كرت.',
  h1='بطاقة مولود إلكترونية',
  intro=['بشّروا الكل بقدوم المولود ببطاقة ناعمة: اسم المولود، تاريخ الولادة، وجملة حلوة. في تصاميم للبنات والأولاد، وفيديوهات سينمائية بموسيقى هادية.',
         'البطاقة رابط بتبعتوه عالواتساب أو بتحطوه ستوري، وبتنفتح على أي جوال.'],
  groups=[('تصاميم المواليد',lambda x:True)],
  faq=[('شو بنكتب عالبطاقة؟','اسم المولود وتاريخ الولادة، وإذا بدكم اسم الأهل وجملة تهنئة.'),('في فيديو للمولود؟','آه، في فيديوهات بموسيقى بيطلع فيها اسم المولود بآخرها.'),('بقدر أحطها ستوري؟','آه، في تصاميم طولية جاهزة للستوري.')]),
 dict(slug='graduation-invitations',cat='grad',kind='دعوة تخرّج',
  title='دعوة حفلة تخرّج إلكترونية · توجيهي وجامعة · كرت',
  desc='دعوة تخرّج إلكترونية لحفلة التوجيهي أو الجامعة: تصاميم تفاعلية بتنفتح بحركة، تأكيد حضور وعدّاد للموعد، وبتنبعت عالواتساب. من كرت.',
  h1='دعوة تخرّج إلكترونية',
  intro=['احتفلوا بالتخرّج بدعوة بتنفتح بحركة: شهادة بتنفرد أو طاقية بتطير. بنكتب اسم الخريج والموعد والمكان.','الرابط بينبعت عالواتساب، وكل ضيف بيأكد حضوره من الدعوة.'],
  groups=[('تصاميم التخرّج',lambda x:True)],
  faq=[('بتنفع للتوجيهي والجامعة؟','آه، التصاميم بتنفع لحفلات التوجيهي والجامعة والدبلوم.'),('كيف بتوصل للضيوف؟','برابط واحد عالواتساب، وبتنفتح على أي جوال.')]),
]
OTHER=[('/wedding-invitations/','دعوات زفاف'),('/birthday-invitations/','أعياد ميلاد'),('/baby-announcement/','بطاقات مواليد'),('/graduation-invitations/','دعوات تخرّج'),('/menu/','منيو QR للمطاعم'),('/business/','Business Card'),('/qatra/','Qatra لمحلات المي')]
CSS="""*{box-sizing:border-box}html,body{margin:0;overflow-x:clip}body{background:#f8f3ec;color:#231d2b;font:400 16.5px/1.85 Tajawal,sans-serif}
a{color:inherit}nav{display:flex;justify-content:space-between;align-items:center;padding:12px max(5vw,16px);background:#0c0a14;color:#fff}
.lg{font:700 30px/1 "Aref Ruqaa",serif;text-decoration:none;display:inline-flex;gap:8px;align-items:center;color:#e8c46a}.lg img{width:38px;height:38px;border-radius:50%}
.b{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 22px;border-radius:14px;background:linear-gradient(135deg,#d9b264,#b0832f 45%,#d6ae5c 60%,#8c6420);color:#1a1206;font:800 15px Tajawal;text-decoration:none}
main{max-width:1080px;margin:auto;padding:28px max(5vw,16px) 60px}h1{font:700 42px/1.3 "Aref Ruqaa",serif;margin:8px 0 10px;color:#8c6420}h2{font:800 24px/1.4 Tajawal;margin:34px 0 14px}
.in p{margin:0 0 10px;color:#4a4257}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.c{background:#fff;border:1px solid #e9e0d4;border-radius:16px;overflow:hidden;text-align:center;padding-bottom:10px}.c img{width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;display:block}
.c b{display:block;font-size:14px;margin:8px 6px 6px}.c .kp{display:block;margin:6px auto 0;border:0;background:none;color:#8c6420;font:700 12px Tajawal;cursor:pointer;text-decoration:underline dotted #c9a76a;text-underline-offset:3px}.c .o{display:inline-block;font:700 13px Tajawal;color:#8c6420;text-decoration:none;border:1px solid #e3cfa0;border-radius:10px;padding:3px 12px}
details{background:#fff;border:1px solid #e9e0d4;border-radius:14px;margin-bottom:8px;padding:12px 16px}summary{font-weight:700;cursor:pointer}
.st{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}.st div{background:#fff;border:1px solid #e9e0d4;border-radius:16px;padding:16px}.st b{color:#b0832f;font-size:22px}
.lk{display:flex;flex-wrap:wrap;gap:8px}.lk a{background:#fff;border:1px solid #e9e0d4;border-radius:12px;padding:6px 14px;text-decoration:none;font-weight:700;font-size:14px}
.cta{margin-top:36px;text-align:center;background:#0c0a14;color:#fff;border-radius:22px;padding:28px 18px}.cta p{color:#cfc6da}
footer{text-align:center;color:#7a7186;font-size:14px;padding:20px}"""
CF="""<!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "3378d0f63f22458c93b6e294b2dc0340"}'></script><!-- End Cloudflare Web Analytics -->"""
def page(p):
    c=CATS[p['cat']];items=list(c['items']);used=set();body=''
    for gt,fn in p['groups']:
        L=[x for x in items if did(x) not in used and fn(x)];cards=''.join(card(x,p['kind']) for x in L)
        for x in L:used.add(did(x))
        if cards:body+=f'<h2>{E(gt)}</h2><div class="g">{cards}</div>'
    url=f"{SITE}/{p['slug']}/"
    ld=[{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in p['faq']]},
        {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"كرت","item":SITE+"/"},{"@type":"ListItem","position":2,"name":p['h1'],"item":url}]}]
    faq=''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q,a in p['faq'])
    lk=''.join(f'<a href="{h}">{E(t)}</a>' for h,t in OTHER if h!=f"/{p['slug']}/")
    wa=f"https://wa.me/{WA}?text={urllib.parse.quote('مرحبا، بدي '+p['kind']+' إلكترونية')}"
    h=f"""<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(p['title'])}</title><meta name="description" content="{E(p['desc'])}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="كرت"><meta property="og:title" content="{E(p['title'])}"><meta property="og:description" content="{E(p['desc'])}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/brand/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/brand/favicon-48.png"><link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Tajawal:wght@400;700;800&display=swap" rel="stylesheet">
<style>{CSS}</style>
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script></head><body>
<nav><a class="lg" href="/"><img src="/brand/favicon-48.png" alt="كرت">كرت</a><a class="b" href="{wa}" target="_blank" rel="noopener">اطلب عالواتساب</a></nav>
<main><h1>{E(p['h1'])}</h1><div class="in">{''.join(f'<p>{t}</p>' for t in p['intro'])}</div>
<h2>كيف بتشتغل؟</h2><div class="st"><div><b>1</b><p>اختاروا التصميم اللي عجبكم من تحت، وجرّبوه ببلاش.</p></div><div><b>2</b><p>ابعتولنا الأسماء والتاريخ والمكان عالواتساب.</p></div><div><b>3</b><p>بنجهّز الدعوة وبنبعتلكم الرابط، وإنتو بتبعتوه للضيوف.</p></div></div>
{body}
<h2>أسئلة بتتكرر</h2>{faq}
<div class="cta"><h2 style="margin-top:0">جاهزين نجهّز دعوتكم؟</h2><p>ابعتولنا نوع المناسبة والتصميم اللي عجبكم.</p><a class="b" href="{wa}" target="_blank" rel="noopener">راسلنا على واتساب 0793300700</a></div>
<h2>كمان من كرت</h2><div class="lk"><a href="/">كل التصاميم</a>{lk}</div></main>
<footer>كرت · دعوات إلكترونية من عمّان، الأردن · <a href="https://instagram.com/kart.zm">@kart.zm</a></footer>
{CF}
<script src="/assets/pay.js?v=1" defer></script>
</body></html>"""
    os.makedirs(p['slug'],exist_ok=True);open(f"{p['slug']}/index.html",'w').write(h)
for p in P:page(p)
# sitemap: الصفحات العامة بس (صفحات التصاميم نفسها بتنبعت للضيوف وعنوانها واحد، فما بتنحط)
today=datetime.date.today().isoformat()
U=[('/',1.0),('/wedding-invitations/',.9),('/birthday-invitations/',.8),('/baby-announcement/',.8),('/graduation-invitations/',.7),('/menu/',.9),('/business/',.8),('/qatra/',.8),('/try/',.6),('/planners/',.6)]
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod><priority>{pr}</priority></url>\n' for u,pr in U)+'</urlset>\n')
open('robots.txt','w').write(f"""User-agent: *
Allow: /
Disallow: /o/
Disallow: /make/
Disallow: /studio/
Disallow: /pay/
Disallow: /server/
Disallow: /m/edit/
Disallow: /m/kitchen/
Disallow: /m/drafts/
Disallow: /menu/make/
Disallow: /menu/qr/

Sitemap: {SITE}/sitemap.xml
""")
print('ok',[p['slug'] for p in P])
