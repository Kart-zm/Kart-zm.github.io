/* كرت — الاتصال بالخادم (Google Apps Script). رابط الخادم بينحط هون بعد التركيب */
const KART_SERVER='https://script.google.com/macros/s/AKfycbzrRzqBkYVlzG5VuhTdCD1019H7z1tkOYnTe3VVK-y-ZuraCFyC8dmQH8nzeQKhzD_0dA/exec';
// localStorage 'kart-api' للتجربة بس
window.KART_API=localStorage.getItem('kart-api')||KART_SERVER;
window.kartCall=async(o)=>{
 if(!KART_API)throw new Error('الخادم مش مركّب لسا');
 // text/plain عشان المتصفح ما يبعث طلب استئذان (CORS) قبل الطلب
 const r=await fetch(KART_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o),redirect:'follow'});
 const j=await r.json();if(!j.ok)throw new Error(j.err||'خطأ');return j};
window.kartImg=(id,w=1200)=>`https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${w}`;
window.kartFile=id=>`https://drive.google.com/uc?export=download&id=${encodeURIComponent(id)}`;
// صورة من الجوال ← JPEG مضغوطة (base64)
window.kartShrink=(file,max=1400,q=.85)=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',q).split(',')[1])};
 im.onerror=()=>no(new Error('الصورة ما انفتحت'));im.src=u});
window.kartB64=file=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(file)});
