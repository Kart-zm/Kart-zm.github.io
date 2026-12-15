/* كرت — بيانات الصفحة الرئيسية: التصاميم (بكل قسم) والأسعار والخطوات ورقم الواتساب.
 * تصميم جديد؟ زيده بالقائمة تبعت قسمه: [المجلد، الاسم، الوصف، رابط المعاينة، 1 إذا تفاعلي VIP] */
window.KD=(()=>{
 const R='',WA='962793300700';
 const designs=[['ivory','Ivory','أبيض وذهب الشمبانيا'],['olive','Olive','أخضر زيتون وذهبي'],['noir','Royal','أسود وذهبي'],['midnight','Midnight','كحلي وفضي لؤلؤي'],['blush','Blush','دافئ وعصري'],['lab/door','Damascene Door','يُطرق وينفتح','#open',1],['lab/scratch','Scratch & Reveal','للخطوبة وحفظ الموعد','#open',1],['lab/ticket','Boarding Pass','تذكرة طيارة للعرس','#open',1],['lab/story','Story','قصتكم شاشة ورا شاشة','#open',1]];
 const designs2=[['birthday-cake','Cake','باستيل ناعم'],['birthday','Balloons','مرح وملوّن'],['birthday-gold','Gold','للكبار، أسود وذهبي'],['birthday-space','Space','للأولاد، صاروخ ونجوم'],['birthday-hero','Super Hero','بطل طاير بعباية حمرا'],['birthday-pixel','Pixel World','مكعبات وبكسل للاعبين'],['birthday-doodle','Doodles','شخابيط أقلام ملوّنة'],['birthday-forest','Mushroom Forest','غابة سحرية ويراعات'],['birthday-castle','Princess Castle','قصر وردي للأميرات'],['birthday-dino','Dinosaurs','ديناصور وبركان ومغامرة'],['birthday-cars','Race Cars','سيارة سباق وأعلام'],['birthday-mermaid','Mermaid','حورية تحت البحر'],['lab/candles','Make a Wish','طفّوا الشموع وتمنّوا','#open',1],['lab/gift','Surprise Gift','افتحوا الهدية','#open',1]];
 const designs3=[['grad-tawjihi','Tawjihi','أزرق وأصفر'],['graduation','Burgundy','عنابي وذهبي'],['grad-rose','Rose Gold','أسود وذهبي وردي'],['grad-diploma','Diploma','أبيض وكحلي'],['lab/cap','Cap Toss','ارموا الطاقية لفوق','#open',1],['lab/scroll','The Scroll','افتحوا الشهادة','#open',1]];
 const designs5=[['moon','Moon','للولد · كحلي وذهبي'],['clouds','Clouds','للولد · أزرق سماوي'],['blossom','Blossom','للبنت · وردي وذهبي'],['butterfly','Butterfly','للبنت · ليلكي ووردي'],['royal','Little Prince','للولد · تاج ذهبي'],['stork','Stork','للولد · اللقلق والبشارة'],['teddy','Teddy','للولد · دبدوب وبالونات'],['pearl','Pearl','للبنت · لؤلؤة البحر'],['bunny','Bunny','للبنت · أرنوبة وأزهار'],['rainbow','Rainbow','للبنت · قوس قزح وقلوب'],['sleepy','Sleepy Cloud','للولد · دبدوب نايم عالغيمة'],['hello','Hello World','للولد · مع الوزن والطول'],['balloon','Air Balloon','للبنت · منطاد وغيوم'],['cradle','Cradle','للبنت · مهد وتعليقة'],['meadow','Meadow','سينمائي للولد · مرج وخروف'],['rum','Wadi Rum','سينمائي للولد · صحرا وجمل'],['sea','Sea Breeze','سينمائي للولد · بحر ومركب'],['roses','Rose Garden','سينمائية للبنت · ورد وأرنوب'],['lavender','Lavender','سينمائية للبنت · لافندر ومناطيد'],['sakura','Sakura','سينمائية للبنت · شجرة كرز'],['olive','Olive Grove','سينمائي للولد · زيتون وجدي'],['forest','Pine Forest','سينمائي للولد · جبال وغزال'],['night','Starry Night','سينمائي للولد · قمر ونجوم'],['tulips','Tulip Field','سينمائية للبنت · توليب وطاحونة'],['swing','Garden Swing','سينمائية للبنت · مرجوحة بالحديقة'],['lanterns','Lantern Night','سينمائية للبنت · فوانيس طايرة']];
 const steps=[['١','اختاروا التصميم','وأرسلوا لنا الأسماء والتاريخ والقاعة على واتساب.'],['٢','نصمّم كرتكم','نجهّز الدعوة بتفاصيلكم ونرسل لكم الرابط للمراجعة.'],['٣','نعدّل حتى ترضوا','أي تعديل تطلبونه ننفّذه دون تكلفة إضافية.'],['٤','أرسلوها لضيوفكم','رابط واحد لكل المجموعات، والردود تصلكم مباشرة.']];
 const plans=[
  ['الأساسية',10,['تصميم من اختياركم','الأسماء والتاريخ والقاعة','عدّاد تنازلي وموقع على الخريطة','تأكيد حضور، وصفحة خاصة فيها مين جاي ومين معتذر وعدد الأشخاص','رابط واحد بتبعثه لكل معازيمك بكبسة'],0],
  ['المميزة',15,['كل ما في الأساسية','صورة العرسان أو صاحب المناسبة','موسيقى ترافق الدعوة (لحن كرت أو أغنيتكم)','آية أو بيت شعر من اختياركم','دعوة باسم الشخص لكبار الضيوف (حتى 80 اسم)'],1],
  ['الملكية',25,['كل ما في المميزة','دعوة باسم كل ضيف بدون حد','ألبوم بيرفع فيه المعازيم صورهم من الحفلة'],0],
  ['التفاعلية',35,['تصميم تفاعلي من اختياركم (VIP)','نصوص وقصة خاصة فيكم','كل ما في الملكية'],2]];
 const plans2=[
  ['أعياد الميلاد',10,['تصميم من تصاميم أعياد الميلاد','الاسم والعمر والتاريخ والمكان','صورة صاحب المناسبة','موسيقى ترافق الدعوة','عدّاد تنازلي وموقع على الخريطة','تأكيد حضور، وصفحة فيها مين جاي ومين معتذر','رابط واحد بتبعثه لكل المعازيم'],0],
  ['التخرّج والتوجيهي',10,['تصميم من تصاميم التخرّج والتوجيهي','الاسم والتخصص والتاريخ والمكان','صورة صاحب المناسبة','موسيقى ترافق الدعوة','عدّاد تنازلي وموقع على الخريطة','تأكيد حضور، وصفحة فيها مين جاي ومين معتذر','رابط واحد بتبعثه لكل المعازيم'],0],
  ['فيديو مولود',10,['فيديو ستوري جاهز مع موسيقى','اسم المولود ويوم ولادته ودعاء، ووزنه وطوله إذا بدكم','26 تصميم للولد والبنت، منهم 12 سينمائية','بتنشروه على الواتساب والإنستغرام'],2],
  ['كشف جنس المولود',10,['الأهل والضيوف بيتوقّعوا ولد ولا بنت','بيفجّروا البالون وبيطلع الجواب بالألوان والقصاصات','اسم المولود ورسالة منكم','دعوة لحفلة الكشف مع العدّاد والموقع (اختياري)'],2],
  ['فيديو المولود + صورة',15,['كل ما في فيديو المولود','صورة بنفس التصميم للبروفايل والحالة'],0]];
 // كل تصميم: d=المجلد، n=الاسم، s=الوصف، h=رابط المعاينة، v=تفاعلي VIP، href=لما تكبس عليه
 const mk=([d,n,s,h='#open',v])=>({d,n,s,src:R+d+'/'+h,href:R+d+'/',v:!!v});
 const cats=[
  {id:'weddings',e:'💍',t:'أعراس وخطوبات',sub:'كل دعوة بتوصل ضيوفكم بظرف مختوم بينفتح بلمسة.',items:designs.map(mk)},
  {id:'birthdays',e:'🎂',t:'أعياد ميلاد',sub:'من أول شمعة لعيد الميلاد الثلاثين، لكل عمر تصميمه.',items:designs2.map(mk)},
  {id:'grad',e:'🎓',t:'تخرّج',sub:'التوجيهي والجامعة والماجستير، فرحة النجاح بدعوة تليق فيها.',items:designs3.map(mk)},
  {id:'newborn',e:'👶',t:'مولود',sub:'دعوة استقبال تفاعلية VIP، وفيديو ستوري جاهز باسم المولود ويوم ولادته ودعاء.',items:[mk(['lab/baby','Hello Baby','اللقلق بيوصّل اللفّة وبتنفتح','#open',1])].concat(designs5.map(([k,n,s])=>({d:'story',n,s,src:R+'story/?d='+k+'&embed=1',href:R+'story/?view=1&d='+k,v:false})))},
  {id:'reveal',e:'🎈',t:'كشف جنس',sub:'ولد ولا بنت؟ الضيوف بيتوقّعوا وبيفجّروا البالون.',items:[{d:'reveal',n:'Gender Reveal',s:'ولد ولا بنت؟',src:R+'reveal/?embed=1',href:R+'reveal/',v:false}]}];
 const wa=(t='مرحبا، بدي أطلب دعوة من كرت')=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
 // تلفون فيه التصميم الحقيقي (iframe بعرض 400 بيتصغّر على قد الإطار)
 // كل تصميم معلّق مثل لوحة بمعرض: برواز ذهبي، كرتونة عاجية جوّاته بزخرفة بالزوايا، والتلفون بالنص، وتحته لوحة نحاس فيها الاسم
 const phone=(x,cls='')=>`<a class="kph ${cls}${x.v?' vip':''}" href="${x.href}" target="_blank" rel="noopener"><span class="fm"><span class="mat"><i class="cn"></i><i class="cn"></i><i class="cn"></i><i class="cn"></i><div class="kfr">${x.v?'<span class="kvip">VIP</span>':''}<div><iframe data-src="${x.src}" title="${x.n}" tabindex="-1"></iframe></div></div></span></span><span class="plq"><b>${x.n}</b><small>${x.s}</small></span>${x.v?'<em>تفاعلية · 35 دينار</em>':''}</a>`;
 const ro=new ResizeObserver(es=>es.forEach(e=>{const f=e.target.firstChild;if(f)f.style.transform=`scale(${e.target.clientWidth/400})`}));
 // التصاميم الحية بتنحمّل لما تقرب عالشاشة وبتنشال لما تبعد، عشان متصفح الإنستغرام ما يمتلي ذاكرة ويعمل reload
 const io=new IntersectionObserver(es=>es.forEach(e=>{const f=e.target;if(e.isIntersecting){if(!f.dataset.on){f.dataset.on=1;f.src=f.dataset.src}}else if(f.dataset.on){delete f.dataset.on;f.src='about:blank'}}),{rootMargin:'150px 0px'});
 const mount=root=>root.querySelectorAll('.kfr>div').forEach(b=>{ro.observe(b);const f=b.querySelector('iframe');if(f&&!f.dataset.ob){f.dataset.ob=1;io.observe(f)}});
 return {WA,wa,cats,steps,plans,plans2,phone,mount};
})();
