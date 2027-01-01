# صفحات معاينة لزر "اطلب التصميم" (o/<id>/): الواتساب بيعرض صورة التصميم فوق الرسالة (زي الـ share)
# صاحب كرت لما يكبس الرابط بيفوت عالتصميم بصفحة التجهيز (studio)، والباقي بيروحوا لصفحة التصميم العادية
# التشغيل: python3 tools/order_pages.py (بعد ما ينضاف تصميم جديد أو business card)
import json,os,re,subprocess,html
from PIL import Image,ImageDraw,ImageFilter
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT)
JS=r"""const fs=require('fs'),vm=require('vm');const ctx={window:{},document:{readyState:'complete'},addEventListener(){},innerWidth:1200,IntersectionObserver:function(){},ResizeObserver:function(){}};
let src=fs.readFileSync('assets/home-data.js','utf8');const H=vm.runInNewContext(src.replace(/^\s*(const|var|let)\s+(\w+)\s*=/m,'$2='),ctx)||ctx;
const g=Object.values(ctx).find(v=>v&&v.cats)||H;const out=[];
g.cats.forEach(c=>c.items.forEach(x=>{const did=x.d==='story'?'story:'+new URLSearchParams(x.href.split('?')[1]).get('d'):x.d;out.push({did,n:x.n,c:c.t,img:x.img||'',href:x.href||'',src:x.src||''})}));
const b=fs.readFileSync('assets/bc.js','utf8');const w={};vm.runInNewContext(b,{window:w,document:{}});
console.log(JSON.stringify({items:out,bc:w.KBC.KEYS.map(k=>({k,n:w.KBC.NAMES[k],ar:w.KBC.AR_NAMES[k]}))}))"""
D=json.loads(subprocess.check_output(['node','-e',JS]))
slug=lambda s:re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
OWN="""(()=>{const s=localStorage.getItem('kart-owner');return s==='019f0fe834acfbf9c51738bad0cfaa23e58855c2230e5567d0ae73116a1f3301'||s==='cc8a50ec50a1fb907bdbcd4b5506eace2b27a9e53e2d48aa20a18f1b3af43fa0'||(s==='pw'&&localStorage.getItem('kart-pass'))})()"""
def og(src,out):
    im=Image.open(src).convert('RGB');W,H=1200,630
    sc=max(W/im.width,H/im.height);bg=im.resize((int(im.width*sc)+1,int(im.height*sc)+1)).crop((0,0,W,H)).filter(ImageFilter.GaussianBlur(36))
    bg=Image.blend(bg,Image.new('RGB',(W,H),(25,20,18)),.3)
    h=586;w=round(im.width*h/im.height)
    if w>1100:w=1100;h=round(im.height*w/im.width)
    f=im.resize((w,h),Image.LANCZOS);x0,y0=(W-w)//2,(H-h)//2
    m=Image.new('L',(w,h),0);ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),18,fill=255)
    sh=Image.new('L',(W,H),0);ImageDraw.Draw(sh).rounded_rectangle((x0,y0+10,x0+w,y0+h+10),18,fill=140);sh=sh.filter(ImageFilter.GaussianBlur(16))
    bg.paste((0,0,0),(0,0),sh);bg.paste(f,(x0,y0),m);os.makedirs(os.path.dirname(out),exist_ok=True);bg.save(out,quality=78,optimize=True)
def page(sl,title,desc,own,pub,src):
    d=f'o/{sl}';og(src,d+'/og.jpg');v=int(os.path.getmtime(d+'/og.jpg'))%100000
    t=html.escape(title);ds=html.escape(desc)
    open(d+'/index.html','w').write(f"""<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t} — كرت</title><meta name="robots" content="noindex"><meta property="og:type" content="website"><meta property="og:site_name" content="كرت Kart">
<meta property="og:title" content="{t}"><meta property="og:description" content="{ds}"><meta property="og:image" content="https://kart-zm.com/{d}/og.jpg?v={v}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script>location.replace({OWN}?{json.dumps(own)}:{json.dumps(pub)})</script></head><body></body></html>""")
n=0
for x in D['items']:
    sl=slug(x['did']);src=x['img'].split('?')[0] if x['img'] else x['did']+'/pv.jpg'
    if not os.path.exists(src):print('no image',x['did'],src);continue
    pub='/'+(x['href'] or x['src']).lstrip('/') if (x['href'] or x['src']) else '/'
    page(sl,x['n'],x['c']+' · كرت',f"/studio/?d={x['did']}",pub,src);n+=1
for b in D['bc']:
    page(f"bc-{b['k']}",f"Business Card · {b['n']}","كرت · Business Card",f"/business/make/?s={b['k']}",'/business/',f"assets/bc/s{b['k']}.jpg");n+=1
print(n,'pages')
