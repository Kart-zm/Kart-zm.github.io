/* كرت — أدوات مشتركة لصفحة تجهيز الدعوة وصفحة الإرسال */
window.KART=(()=>{
 const DESIGNS=[
  ['noir','Royal','w'],['wv-lemon','Lemon Doors','w'],['wv-globe','Jasmine Globe','w'],['wv-origami','Origami Doves','w'],['wv-moonbox','Moonlit Box','w'],['wv-blossom','Blossom Envelope','w'],['wv-goldframe','Golden Frame','w'],['wv-garden','Garden Gazebo','w'],['wv-henna','Henna Lantern','w'],['wv-palace','Palace Arch','w'],['wv-arches','Peach Arches','w'],['wv-pampas','Pampas Lace','w'],['wv-crystal','Crystal Courtyard','w'],['wv-velvet','Emerald Velvet','w'],['wv-marble','Marble Arch Card','w'],['wv-silk','Silk Ribbon','w'],['wv-hourglass','Golden Hourglass','w'],['wv-ripple','Water Ripple','w'],['wv-hall','Grand Hall','w'],['wv-rings','Golden Rings','w'],['wv-arch','Flower Arch','w'],['wv-seal','Ivory Seal','w'],['wv-starry','Starry Balcony','w'],['wv-roses','White Roses','w'],['wv-bottle','Love Bottle','w'],['wv-invite','Garden Arch Card','w'],['wv-peony','Golden Peony','w'],['wv-vows','Sunset Vows','w'],['wed-lily','Lily & Marble','w'],['save-date','Save the Date','w'],['andalus','Andalusia','w'],['min-navy','Minimal Navy','w'],['min-brown','Minimal Mocha','w'],['min-lavender','Minimal Lavender','w'],['min-sage','Minimal Sage','w'],['ivory','Ivory','w'],['olive','Olive','w'],['midnight','Midnight','e'],['blush','Blush','w'],
  ['bday-dino','Dino Party','bb','كل عام وانت بخير!'],['bday-friends','Party Friends','bg','كل عام وانت بخير!'],['bday-bear','Teddy Cake','bb','كل عام وانت بخير!'],['bv-jungle','Jungle Friends','bb','كل عام وانت بخير!'],['bv-penguin','Snow Penguins','bg','كل عام وانتِ بخير!'],['bv-moon','Moon Dream','bb','كل عام وانت بخير!'],['bv-forest','Forest Friends','bg','كل عام وانتِ بخير!'],['nv-jungle','Jungle Friends','bn','أهلاً وسهلاً'],['nv-penguin','Snow Penguins','bn','نوّرتِ الدنيا'],['nv-moon','Moon Dream','bn','تبارك الرحمن'],['baby-dragon','Little Dragon','bn','ألف مبروك'],['baby-newstar','New Star Moon','bn','نوّرت دنيتنا'],['baby-cradle','Cloud Cradle','bn','أهلاً بالصغيرة'],['baby-pearl','Pearl Shell','bn','أهلاً وسهلاً'],['nv-forest','Forest Friends','bn','ألف مبروك'],['birthday-princess','Little Princess','bg'],['birthday-trex','Happy T-Rex','bb'],['birthday-cake','Cake','bg'],['birthday','Balloons','bg'],['birthday-gold','Gold (رقم العمر)','bg'],['birthday-space','Space','bb'],
  ['birthday-hero','Super Hero','bb'],['birthday-pixel','Pixel World','bb'],['birthday-doodle','Doodles','bg'],['birthday-forest','Mushroom Forest','bb'],['birthday-castle','Princess Castle','bg'],
  ['birthday-dino','Dinosaurs','bb'],['birthday-cars','Race Cars','bb'],['birthday-mermaid','Mermaid','bg'],
  ['baby-gold','Golden Crib','bn'],['baby-bunny','Bunny Crown','bn'],['baby-girl','Welcome Baby Girl','bn'],['baby-boy','Welcome Baby Boy','bn'],['baby-stars','Starry Crib','bn','نوّرت دنيتنا'],['baby-nursery','Dream Nursery','bn','أهلاً وسهلاً'],['baby-owl','Owl Garden','bn','تبارك الرحمن'],['baby-smile','Smiling Baby','bn','أهلاً وسهلاً'],['baby-basket','Blue Basket','bn','مبارك قدوم'],['baby-castle','Castle Dream','bn','مبارك'],['baby-galaxy','Galaxy Carriage','bn','مبارك'],['baby-prince','Little Prince Castle','bn','أهلاً بالأمير'],['baby-princess','Little Princess Castle','bn','أهلاً بالأميرة'],['baby-gift','Teddy Gift','bn','أهلاً بأجمل هدية'],['baby-sister','Big Sister','bn','مبارك'],['baby-brother','Big Brother','bn','أهلاً'],
  ['grad-tawjihi','Tawjihi','t'],['graduation','Burgundy','g'],['grad-rose','Rose Gold','g'],['grad-diploma','Diploma','g'],
  // التفاعلية (lab/): العنصر الرابع = الجملة الافتتاحية الخاصة بالتصميم
  ['lab/door','Damascus Door','w','على صوت النافورة وريحة الياسمين، ندعوكم لحضور حفل زفاف'],['lab/scratch','Scratch & Reveal','e','عندنا خبر حلو، وبدنا تكونوا أول الناس'],
  ['lab/ticket','Boarding Pass','w','تذكرتك جاهزة لأجمل رحلة'],['lab/story','Story','w','يتشرّفون بدعوتكم لحضور حفل زفافهم'],
  ['lab/candles','Make a Wish','bg','شمعة جديدة وفرحة جديدة، تعالوا نحتفل مع'],['lab/gift','Surprise Gift','bb','أحلى هدية إنكم تكونوا معنا بعيد ميلاد'],
  ['lab/cap','Cap Toss','g','رمينا الطاقية لفوق، وبدنا نحتفل فيكم بتخرّج'],['lab/scroll','The Scroll','g','بكل فخر واعتزاز، ندعوكم لمشاركتنا فرحة تخرّج'],
  ['lab/baby','Hello Baby','bn']];
 const GROUPS=[['أعراس وخطوبات',['wv-lemon','wv-globe','wv-origami','wv-moonbox','wv-blossom','wv-goldframe','wv-garden','wv-henna','wv-palace','wv-arches','wv-pampas','wv-crystal','wv-velvet','wv-marble','wv-silk','wv-hourglass','wv-ripple','wv-hall','wv-rings','wv-arch','wv-seal','wv-starry','wv-roses','wv-bottle','wv-invite','wv-peony','wv-vows','wed-lily','save-date','noir','ivory','olive','midnight','blush','andalus','min-navy','min-brown','min-lavender','min-sage','lab/door','lab/scratch','lab/ticket','lab/story']],['أعياد ميلاد',['bday-dino','bday-friends','bday-bear','bv-jungle','bv-penguin','bv-moon','bv-forest','birthday-princess','birthday-trex','birthday-cake','birthday','birthday-gold','birthday-space','birthday-hero','birthday-pixel','birthday-doodle','birthday-forest','birthday-castle','birthday-dino','birthday-cars','birthday-mermaid','lab/candles','lab/gift']],['تخرّج',['grad-tawjihi','graduation','grad-rose','grad-diploma','lab/cap','lab/scroll']],['New Born',['baby-dragon','baby-newstar','baby-cradle','baby-pearl','baby-brother','baby-stars','baby-gift','baby-nursery','baby-owl','baby-smile','baby-basket','baby-castle','baby-galaxy','baby-prince','baby-princess','nv-jungle','nv-penguin','nv-moon','nv-forest','baby-sister','baby-gold','baby-bunny','baby-girl','baby-boy','lab/baby']]];
 // المناسبة: [الاسم، نوع الدعوة، الجملة الافتتاحية، نص العدّاد، شخص واحد؟]
 const OCC={
  w:['زفاف','دعوة زفاف','يتشرّفون بدعوتكم لحضور حفل الزفاف','باقي على الفرح',0],
  e:['خطوبة','دعوة خطوبة','يسعدنا دعوتكم لمشاركتنا فرحة الخطوبة','باقي على الخطوبة',0],
  kk:['كتب كتاب','دعوة كتب كتاب','يسعدنا دعوتكم لحضور عقد القران','باقي على كتب الكتاب',0],
  h:['حنّة','دعوة حنّة','يسعدنا دعوتكم لحضور ليلة الحنّة','باقي على الحنّة',0],
  bg:['عيد ميلاد بنت','دعوة عيد ميلاد','تدعوكم لمشاركتها فرحة عيد ميلادها','باقي على الحفلة',1],
  bb:['عيد ميلاد ولد','دعوة عيد ميلاد','يدعوكم لمشاركته فرحة عيد ميلاده','باقي على الحفلة',1],
  g:['تخرّج','دعوة حفل تخرّج','بكل فخر، ندعوكم لمشاركتنا فرحة تخرّج','باقي على الحفلة',1],
  t:['نجاح التوجيهي','دعوة حفلة نجاح','الفرحة كبيرة، وبدنا نشارككم فيها','باقي على الحفلة',1],
  nb:['🎉 دعوة لحفلة استقبال المولود','دعوة استقبال مولود','بكل فرح وامتنان لله، ندعوكم لمشاركتنا فرحة قدوم','باقي على الاستقبال',1],
  bn:['💌 بطاقة تهنئة بالمولود (بدون حفلة)','بطاقة تهنئة','الحمد لله على السلامة، وألف مبروك قدوم','عمره هلّق',1,'birth']};
 const b64=u=>{let s='';for(const c of u)s+=String.fromCharCode(c);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
 const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const pack=async o=>{const j=new TextEncoder().encode(JSON.stringify(o));
  if(window.CompressionStream){const z=new Uint8Array(await new Response(new Blob([j]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());return 'z'+b64(z)}
  return 'j'+b64(j)};
 const unpack=async s=>{let u=unb64(s.slice(1));if(s[0]==='z')u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());return JSON.parse(new TextDecoder().decode(u))};
 const phone=p=>{let d=String(p||'').replace(/[^0-9]/g,'');if(d.startsWith('00'))d=d.slice(2);if(d.length===10&&d.startsWith('07'))d='962'+d.slice(1);if(d.length===9&&d.startsWith('7'))d='962'+d;return d};
 // رابط خادم كرت على Cloudflare (معاينة الواتساب بالأسماء). فاضي = روابط الدعوات على kart-zm.com
 const SHARE='https://kart.kart-zm.workers.dev';
 const root=SHARE?SHARE.replace(/\/?$/,'/'):new URL('../',location.href).href;
 const invite=(s,i,to)=>`${root}${s}/?i=${i}${to?'&to='+encodeURIComponent(to):''}`;
 const sendPage=(s,i)=>`${root}send/?s=${encodeURIComponent(s)}&i=${i}`;
 const who=o=>o.n?o.n:[o.g,o.b].filter(Boolean).join(' و ');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const copy=async(t,btn)=>{try{await navigator.clipboard.writeText(t);if(btn){const o=btn.textContent;btn.textContent='انتسخ ✓';setTimeout(()=>btn.textContent=o,1500)}return true}catch(e){return false}};
 return{DESIGNS,GROUPS,OCC,pack,unpack,phone,root,SHARE,invite,sendPage,who,esc,copy};
})();
