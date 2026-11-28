var WA_NUMBER="201282083162"; /* TODO: ضع رقم الواتساب بصيغة دولية بدون + (201XXXXXXXXX) */
var P=[
{id:1,n:"دراع زين برو PS5",c:"ps",pl:"PLAYSTATION 5",d:"تاتش باد وهزاز دقيق وبطارية 12 ساعة.",p:2850,o:3300,r:"4.9",rv:143,b:"الأكثر مبيعًا",i:"img/11-p1.webp",
 hl:["هزاز دقيق وزناد تكيفي لإحساس واقعي","تاتش باد ومايك مدمج للدردشة","بطارية تكمل حتى 12 ساعة لعب","شحن كامل في ساعتين عبر USB-C"],
 sp:[["التوافق","PlayStation 5 و PC"],["الاتصال","بلوتوث + USB-C"],["البطارية","حتى 12 ساعة"],["وقت الشحن","ساعتان"],["الوزن","280 جم"],["الضمان","سنة"]]},
{id:2,n:"دراع زين إكس لاسلكي",c:"xbox",pl:"XBOX / PC",d:"بلوتوث وUSB ومسكة مضادة للانزلاق.",p:2400,o:2750,r:"4.8",rv:98,b:"جديد",i:"img/12-p2.webp",
 hl:["مسكة مضادة للانزلاق للعب الطويل","اتصال بلوتوث أو سلك USB","يشتغل مع إكس بوكس وPC وأندرويد","أزرار هادية وسريعة الاستجابة"],
 sp:[["التوافق","Xbox و PC و أندرويد"],["الاتصال","بلوتوث + USB"],["البطارية","حتى 30 ساعة (بطاريات AA)"],["الوزن","270 جم"],["الضمان","سنة"]]},
{id:3,n:"دراع زين لايت",c:"pc",pl:"PC + موبايل",d:"خفيف ومريح، يشتغل على PC وأندرويد.",p:950,o:1150,r:"4.6",rv:61,b:"",i:"img/13-p3.webp",
 hl:["خفيف وسهل الحمل","يشتغل على PC وأندرويد","اتصال لاسلكي ثابت","سعر اقتصادي لأول دراع"],
 sp:[["التوافق","PC و أندرويد"],["الاتصال","بلوتوث 5.0"],["البطارية","حتى 10 ساعات"],["الوزن","190 جم"],["الضمان","6 شهور"]]},
{id:4,n:"دراع زين كلاسيك RGB",c:"pc",pl:"PS4 / PC",d:"سلكي بإضاءة RGB وتصميم شفاف.",p:1350,o:1600,r:"4.7",rv:77,b:"",i:"img/14-p4.webp",
 hl:["إضاءة RGB بألوان متعددة","سلك طويل 2 متر","تصميم شفاف مميز","من غير تأخير في الاستجابة"],
 sp:[["التوافق","PS4 و PC"],["الاتصال","سلكي USB"],["طول السلك","2 متر"],["الإضاءة","RGB"],["الوزن","250 جم"],["الضمان","سنة"]]},
{id:5,n:"دراع زين إيليت",c:"xbox",pl:"كل الأجهزة",d:"4 بادلز خلفية وأزرار ماكرو للمحترفين.",p:4200,o:4800,r:"5.0",rv:52,b:"إصدار محدود",i:"img/15-p5.webp",
 hl:["4 بادلز خلفية قابلة للبرمجة","أزرار ماكرو وحساسية معدلة","شنطة حمل مرفقة","للمحترفين في المسابقات"],
 sp:[["التوافق","Xbox و PC و أندرويد"],["الاتصال","بلوتوث + USB-C"],["البطارية","حتى 40 ساعة"],["الإضافات","4 بادلز + شنطة"],["الوزن","340 جم"],["الضمان","سنتان"]]},
{id:6,n:"شاحن مزدوج مع قاعدة",c:"acc",pl:"إكسسوار",d:"يشحن دراعين مرة واحدة مع مؤشر شحن.",p:420,o:520,r:"4.8",rv:120,b:"",i:"img/16-p6.webp",
 hl:["يشحن دراعين في نفس الوقت","مؤشر ضوئي لحالة الشحن","قاعدة ثابتة بتحمي الدراع","حماية من زيادة الشحن"],
 sp:[["التوافق","PS5 و Xbox حسب الموديل"],["عدد الدراعات","2"],["المدخل","USB-C"],["الضمان","6 شهور"]]}];
var CN={ps:"بلايستيشن",xbox:"إكس بوكس",pc:"PC وموبايل",acc:"إكسسوارات"};
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return n.toLocaleString("en-US")+" ج.م"};
var cart={};try{cart=JSON.parse(localStorage.getItem("zp_cart")||"{}")}catch(e){}
function save(){try{localStorage.setItem("zp_cart",JSON.stringify(cart))}catch(e){}}
function wa(t){return"https://wa.me/"+WA_NUMBER+(t?"?text="+encodeURIComponent(t):"")}
function byId(id){return P.find(function(p){return p.id==id})}
/* drawer */
var dr=document.createElement("div");
dr.innerHTML='<div class="ov" id="ov"></div><aside class="drawer" id="drawer" aria-label="السلة"><h3>سلتك <button id="closeCart" aria-label="إغلاق">×</button></h3><div id="cartView"><div id="items"></div><div class="tot"><span>الإجمالي</span><span id="total">0 ج.م</span></div><button class="btn" id="send">راجع الطلب وأكّده</button></div><div id="confirmView" hidden><p class="cf-hint">راجع طلبك وبياناتك قبل الإرسال — بعد التأكيد هيتفتح واتساب بنفس التفاصيل.</p><div id="cfItems"></div><div class="tot"><span>الإجمالي</span><span id="cfTotal">0 ج.م</span></div><label class="cf-f">رقم التواصل<input id="cfPhone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"></label><span class="cf-err" id="cfErrPhone"></span><label class="cf-f">العنوان بالتفصيل<input id="cfAddr" autocomplete="street-address" placeholder="المحافظة، الشارع، العمارة، الدور، الشقة"></label><span class="cf-err" id="cfErrAddr"></span><button class="btn" id="cfSend">تأكيد الطلب على واتساب</button><button class="btn dk" id="cfBack">رجوع للسلة</button></div></aside>';
while(dr.firstChild)document.body.appendChild(dr.firstChild);
function drawCart(bump){
 var ids=Object.keys(cart).filter(function(i){return byId(i)}),sum=0,n=0;
 $("#items").innerHTML=ids.length?ids.map(function(id){var x=byId(id),q=cart[id];sum+=x.p*q;n+=q;
  return'<div class="it"><img src="'+x.i+'" alt=""><div><b>'+x.n+'</b>'+fmt(x.p)+'</div><div class="qty"><button data-q="'+id+'" data-d="1" aria-label="زيادة">+</button><span>'+q+'</span><button data-q="'+id+'" data-d="-1" aria-label="نقص">−</button></div></div>'}).join(""):'<div class="empty">السلة فاضية</div>';
 $("#cnt").textContent=n;$("#total").textContent=fmt(sum);
 $("#send").disabled=!ids.length;
 if(bump){var b=$("#openCart");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}
}
function openD(v){$("#drawer").classList.toggle("on",v);$("#ov").classList.toggle("on",v);if(!v)showCartView()}
function addCart(id,q){cart[id]=(cart[id]||0)+(q||1);save();drawCart(true);openD(true)}
var qty=1;
document.addEventListener("click",function(e){
 var t=e.target.closest("[data-add],[data-q],[data-wa],[data-order],#openCart,#closeCart,#ov");if(!t)return;
 if(t.dataset.add){addCart(t.dataset.add,t.dataset.pq?qty:1)}
 else if(t.dataset.order){e.preventDefault();var oid=t.dataset.order;cart[oid]=(cart[oid]||0)+qty;save();drawCart();openD(true);showConfirm()}
 else if(t.dataset.q){var id=t.dataset.q;cart[id]+=+t.dataset.d;if(cart[id]<1)delete cart[id];save();drawCart()}
 else if(t.hasAttribute("data-wa")){e.preventDefault();location.href=wa(t.dataset.msg||"السلام عليكم، عايز أستفسر عن دراعات زين باد")}
 else if(t.id==="openCart")openD(true);else openD(false);
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")openD(false)});
/* order confirmation step */
function showCartView(){$("#confirmView").hidden=true;$("#cartView").hidden=false}
function showConfirm(){
 var ids=Object.keys(cart).filter(function(i){return byId(i)});if(!ids.length)return;
 var sum=0;
 $("#cfItems").innerHTML=ids.map(function(id){var x=byId(id),q=cart[id];sum+=x.p*q;return'<div class="cf-line"><span>'+x.n+' × '+q+'</span><b>'+fmt(x.p*q)+'</b></div>'}).join("");
 $("#cfTotal").textContent=fmt(sum);
 $("#cfErrPhone").textContent="";$("#cfErrAddr").textContent="";
 $("#cartView").hidden=true;$("#confirmView").hidden=false;
}
$("#send").addEventListener("click",showConfirm);
$("#cfBack").addEventListener("click",showCartView);
$("#cfSend").addEventListener("click",function(){
 var phone=$("#cfPhone").value.replace(/[\s-]/g,""),addr=$("#cfAddr").value.trim(),ok=true;
 $("#cfErrPhone").textContent="";$("#cfErrAddr").textContent="";
 if(!/^01[0125][0-9]{8}$/.test(phone)){$("#cfErrPhone").textContent="رقم مصري غير صحيح (01xxxxxxxxx)";ok=false}
 if(addr.length<8){$("#cfErrAddr").textContent="اكتب العنوان بالتفصيل";ok=false}
 if(!ok)return;
 var ids=Object.keys(cart).filter(function(i){return byId(i)}),sum=0;
 var lines=ids.map(function(id){var x=byId(id),q=cart[id];sum+=x.p*q;return"• "+x.n+" × "+q+" = "+fmt(x.p*q)});
 location.href=wa("السلام عليكم، عايز أطلب من زين باد:\n"+lines.join("\n")+"\nالإجمالي: "+fmt(sum)+"\nرقم التواصل: "+phone+"\nالعنوان: "+addr);
});
/* reveal with stagger */
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1,rootMargin:"0px 0px -40px 0px"}):null;
function reveal(){$$(".rv:not(.in)").forEach(function(el,i){if(!el.style.getPropertyValue("--d"))el.style.setProperty("--d",(i%4)*90+"ms");io?io.observe(el):el.classList.add("in")})}
var hd=$("header");function onS(){hd.classList.toggle("sc",scrollY>20)}addEventListener("scroll",onS,{passive:true});onS();
drawCart();
/* ---------- home ---------- */
if($("#grid")){
 var S={c:"all",pr:"all",s:"def",q:""};
 var PR={all:[0,1e9],u1:[0,999],m:[1000,3000],h:[3001,1e9]};
 function list(){
  var r=P.filter(function(x){var pr=PR[S.pr];return(S.c==="all"||x.c===S.c)&&x.p>=pr[0]&&x.p<=pr[1]&&(!S.q||(x.n+x.pl+x.d).indexOf(S.q)>-1)});
  if(S.s==="lo")r.sort(function(a,b){return a.p-b.p});if(S.s==="hi")r.sort(function(a,b){return b.p-a.p});if(S.s==="rt")r.sort(function(a,b){return b.r-a.r});
  return r}
 function card(x,i){var off=Math.round((1-x.p/x.o)*100),u="product.html?id="+x.id;
  return'<article class="card in-a" style="animation-delay:'+i*60+'ms"><a class="ph" href="'+u+'" aria-label="'+x.n+'"><img loading="lazy" width="640" height="640" src="'+x.i+'" alt="'+x.n+'">'+(x.b?'<span class="badge">'+x.b+'</span>':'')+'<span class="off">-'+off+'%</span></a><div class="bd"><span class="plat">'+x.pl+'</span><h3><a href="'+u+'">'+x.n+'</a></h3><p>'+x.d+'</p><div class="rate"><b>★★★★★</b> '+x.r+' · '+x.rv+' تقييم</div><div class="price"><b>'+fmt(x.p)+'</b><s>'+fmt(x.o)+'</s></div><div class="acts"><button class="btn" data-add="'+x.id+'">أضف للسلة</button><a class="btn lk" href="'+u+'">التفاصيل</a></div></div></article>'}
 function render(anim){
  var r=list(),g=$("#grid");
  function put(){g.innerHTML=r.length?r.map(card).join(""):'<div class="none"><b>مفيش نتائج بالفلتر ده</b>جرّب نوع أو سعر تاني.</div>';
   $("#cntRes").textContent=r.length+" منتج";g.classList.remove("swap")}
  if(anim&&!matchMedia("(prefers-reduced-motion:reduce)").matches){g.classList.add("swap");setTimeout(put,200)}else put();
  $("#reset").style.display=(S.c!=="all"||S.pr!=="all"||S.q||S.s!=="def")?"":"none"}
 function setOn(box,k){$$("#"+box+" button").forEach(function(b){b.classList.toggle("on",b.dataset[k]===S[k==="f"?"c":k])})}
 $("#fc").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;S.c=b.dataset.f;$$("#fc button").forEach(function(x){x.classList.toggle("on",x===b)});render(1)});
 $("#fp").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;S.pr=b.dataset.p;$$("#fp button").forEach(function(x){x.classList.toggle("on",x===b)});render(1)});
 $("#sort").addEventListener("change",function(){S.s=this.value;render(1)});
 var tm;$("#q").addEventListener("input",function(){var v=this.value.trim();clearTimeout(tm);tm=setTimeout(function(){S.q=v;render(1)},250)});
 $("#reset").addEventListener("click",function(){S={c:"all",pr:"all",s:"def",q:""};$("#sort").value="def";$("#q").value="";$$("#fc button,#fp button").forEach(function(b){b.classList.toggle("on",b.dataset.f==="all"||b.dataset.p==="all")});render(1)});
 render(0);
 /* count-up stats */
 $$("[data-count]").forEach(function(el){var end=+el.dataset.count,dec=+(el.dataset.dec||0),pre=el.dataset.pre||"",t0=null;
  function step(t){t0=t0||t;var k=Math.min((t-t0)/1400,1),v=end*(1-Math.pow(1-k,3));el.textContent=pre+v.toFixed(dec);if(k<1)requestAnimationFrame(step)}
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)el.textContent=pre+end.toFixed(dec);else requestAnimationFrame(step)});
 /* hero parallax */
 var st=$(".stage img");if(st&&!matchMedia("(prefers-reduced-motion:reduce)").matches){addEventListener("scroll",function(){if(scrollY<900)st.style.translate="0 "+(scrollY*.06)+"px"},{passive:true})}
}
/* ---------- product page ---------- */
if($("#pp")){
 document.body.classList.add("pp-page");
 var id=new URLSearchParams(location.search).get("id"),x=byId(id);
 if(!x){$("#pp").innerHTML='<div class="none" style="grid-column:1/-1"><b>المنتج مش موجود</b><a class="btn" href="index.html#products">شوف كل الدراعات</a></div>'}
 else{
  document.title=x.n+" | زين باد";
  var off=Math.round((1-x.p/x.o)*100);
  var views=[["1","50% 50%"],["1.9","25% 30%"],["1.9","75% 72%"]];
  $("#crumb").innerHTML='<a href="index.html">الرئيسية</a>›<a href="index.html#products">المنتجات</a>›<a href="index.html#products">'+CN[x.c]+'</a>›<span>'+x.n+'</span>';
  $("#pp").innerHTML='<div class="gal"><div class="main" id="main"><img id="mi" src="'+x.i+'" alt="'+x.n+'" width="900" height="900" fetchpriority="high"></div><div class="th">'+views.map(function(v,i){return'<button data-v="'+i+'" class="'+(i?"":"on")+'" aria-label="صورة '+(i+1)+'"><img src="'+x.i+'" alt="" style="transform:scale('+v[0]+');transform-origin:'+v[1]+'"></button>'}).join("")+'</div></div>'+
  '<div class="info"><span class="plat">'+x.pl+'</span>'+(x.b?' <span class="badge" style="position:static;display:inline-block">'+x.b+'</span>':'')+'<h1>'+x.n+'</h1><div class="rate"><b>★★★★★</b> '+x.r+' · '+x.rv+' تقييم</div><div class="pr"><b>'+fmt(x.p)+'</b><s>'+fmt(x.o)+'</s><em>وفّر '+off+'%</em></div><p class="ds">'+x.d+'</p><ul class="hl">'+x.hl.map(function(h){return"<li>"+h+"</li>"}).join("")+'</ul>'+
  '<div class="buy"><div class="qb"><button id="qm" aria-label="نقص">−</button><span id="qv">1</span><button id="qp" aria-label="زيادة">+</button></div><button class="btn" data-add="'+x.id+'" data-pq="1">أضف للسلة</button><a class="btn ghost" href="#" data-order="'+x.id+'">اطلب على واتساب</a></div>'+
  '<div class="mini"><div><svg class="i" viewBox="0 0 24 24"><path d="M1 6h13v10H1zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg> شحن 2 إلى 4 أيام</div><div><svg class="i" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg> دفع عند الاستلام</div><div><svg class="i" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg> ضمان حقيقي</div><div><svg class="i" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg> استبدال 14 يوم</div></div></div>';
  $("#specs").innerHTML=x.sp.map(function(s){return"<tr><td>"+s[0]+"</td><td>"+s[1]+"</td></tr>"}).join("");
  $("#rel").innerHTML=P.filter(function(y){return y.id!=x.id}).slice(0,3).map(function(y){return'<a class="card rv" href="product.html?id='+y.id+'"><div class="ph"><img loading="lazy" width="640" height="640" src="'+y.i+'" alt="'+y.n+'"></div><div class="bd"><span class="plat">'+y.pl+'</span><h3>'+y.n+'</h3><div class="price"><b>'+fmt(y.p)+'</b><s>'+fmt(y.o)+'</s></div></div></a>'}).join("");
  $("#bb").innerHTML='<div><small>السعر</small><br><b>'+fmt(x.p)+'</b></div><button class="btn" data-add="'+x.id+'" data-pq="1">أضف للسلة</button>';
  var ld=document.createElement("script");ld.type="application/ld+json";ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Product",name:x.n,description:x.d,image:location.origin+location.pathname.replace(/[^\/]*$/,"")+x.i,brand:{"@type":"Brand",name:"زين باد"},aggregateRating:{"@type":"AggregateRating",ratingValue:x.r,reviewCount:x.rv},offers:{"@type":"Offer",priceCurrency:"EGP",price:x.p,availability:"https://schema.org/InStock"}});document.head.appendChild(ld);
  var mi=$("#mi"),mn=$("#main");
  $$(".th button").forEach(function(b){b.addEventListener("click",function(){$$(".th button").forEach(function(z){z.classList.toggle("on",z===b)});var v=views[b.dataset.v];mn.classList.add("fade");setTimeout(function(){mi.style.transformOrigin=v[1];mi.style.transform="scale("+v[0]+")";mn.classList.remove("fade")},180)})});
  var zoom=false;mn.addEventListener("click",function(){zoom=!zoom;mi.style.transform=zoom?"scale(1.8)":"scale(1)";mn.style.cursor=zoom?"zoom-out":"zoom-in"});
  mn.addEventListener("mousemove",function(e){if(!zoom)return;var r=mn.getBoundingClientRect();mi.style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%"});
  $("#qp").onclick=function(){qty=Math.min(qty+1,9);$("#qv").textContent=qty};$("#qm").onclick=function(){qty=Math.max(qty-1,1);$("#qv").textContent=qty};
  var bb=$("#bb");function bs(){bb.classList.toggle("on",scrollY>420)}addEventListener("scroll",bs,{passive:true});
 }
}
reveal();
