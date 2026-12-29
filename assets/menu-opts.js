/* كرت · منيو: تحويل الخيارات والإضافات وأكواد الخصم بين نص بسيط (لصفحات التعديل) وبيانات المنيو.
   الخيارات، كل مجموعة بسطر:   الحجم: صغير، وسط +0.5، كبير +1
   سطر بيبلّش بـ * = بيختار أكثر من وحدة (إضافات):   * إضافات: جبنة +0.5، بيض +0.25
   سطر بيبلّش بـ ? = اختياري (مش لازم يختار):   ? السكر: بدون، وسط، زيادة
   الأكواد، كل كود بسطر:   WELCOME 10%   أو   EID 2   أو   BIG 15% 20   (الرقم الثالث = أقل طلب) */
window.KOPTS={
 parse(t){return String(t||'').split(/\n+/).map(l=>l.trim()).filter(Boolean).map(l=>{let multi=false,req=true;
  for(;;){if(l[0]==='*'){multi=true;l=l.slice(1).trim()}else if(l[0]==='?'){req=false;l=l.slice(1).trim()}else break}
  const i=l.search(/[:：]/);const ar=i>0?l.slice(0,i).trim():(multi?'إضافات':'اختار');const rest=i>0?l.slice(i+1):l;
  const ch=rest.split(/[،,|]/).map(x=>x.trim()).filter(Boolean).map(x=>{const m=x.match(/^(.*?)\s*\+\s*([\d.٠-٩]+)\s*$/);
   const n=s=>+String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));return m?{ar:m[1].trim(),p:n(m[2])}:{ar:x}});
  const g={ar,ch};if(multi)g.multi=true;if(!req&&!multi)g.req=false;return g}).filter(g=>g.ch.length)},
 text(o){return (o||[]).map(g=>(g.multi?'* ':g.req===false?'? ':'')+(g.ar||g.en||'')+': '+(g.ch||[]).map(c=>(c.ar||c.en||'')+(+c.p?' +'+c.p:'')).join('، ')).join('\n')},
 parseCodes(t){return String(t||'').split(/\n+/).map(l=>l.trim().split(/\s+/)).filter(a=>a[0]&&a[1]).map(([c,v,min])=>{const o={c:c.toUpperCase()};
  if(/%$/.test(v))o.pct=Math.min(100,+v.slice(0,-1)||0);else o.amt=+v||0;if(+min)o.min=+min;return o}).filter(o=>o.pct||o.amt)},
 codesText(a){return (a||[]).map(o=>o.c+' '+(o.pct?o.pct+'%':o.amt)+(o.min?' '+o.min:'')).join('\n')},
 // لصق منيو كامل كنص: سطر عنوان القسم بيخلص بـ :  وكل صنف "الاسم  السعر"
 parseBulk(t){const cats=[];let cur=null;String(t||'').split(/\n/).map(l=>l.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim()).forEach(l=>{if(!l)return;
  const m=l.match(/^(.*?)[\s.\-–—:…]*(\d+(?:[.,]\d+)?)\s*(?:د\.?أ|دينار|دنانير|jd|JD)?\s*$/);
  if(m&&m[1].trim()){if(!cur){cur={ar:'',items:[]};cats.push(cur)}cur.items.push({ar:m[1].replace(/[\s.\-–—:…]+$/,'').trim(),p:m[2].replace(',','.')})}
  else{cur={ar:l.replace(/[:：]\s*$/,'').trim(),items:[]};cats.push(cur)}});return cats.filter(c=>c.items.length||c.ar)}};
