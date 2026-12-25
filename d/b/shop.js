// cart (kept in this browser only), forms and the photo and video viewer. Shared by every page.
(()=>{const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
all("form[data-msg]").forEach(f=>f.onsubmit=e=>{e.preventDefault();f.reset();$(".sent",f).textContent=f.dataset.msg});
const cart=$("#cart");if(cart){let bag=[];try{bag=JSON.parse(localStorage.getItem("trm-cart"))||[]}catch(e){}
const usd=n=>"$"+n.toFixed(2).replace(".00","");
const draw=()=>{try{localStorage.setItem("trm-cart",JSON.stringify(bag))}catch(e){}
all("#count").forEach(c=>c.textContent=bag.reduce((a,l)=>a+l.q,0));$("#empty").hidden=bag.length>0;$("#check").hidden=$("#total").hidden=!bag.length;$("#total").textContent="Total "+usd(bag.reduce((a,l)=>a+l.q*l.p,0));
const L=$("#lines");L.innerHTML="";bag.forEach((l,i)=>{const li=document.createElement("li"),n=document.createElement("span"),q=document.createElement("div");n.textContent=l.n+", "+usd(l.p);q.className="qty";[["\u2212",-1,"Remove one "],["+",1,"Add one "]].forEach(([t,d,s],k)=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.setAttribute("aria-label",s+l.n);b.onclick=()=>{l.q+=d;if(l.q<1)bag.splice(i,1);draw()};q.append(b);if(!k){const c=document.createElement("span");c.textContent=l.q;q.append(c)}});li.append(n,q);L.append(li)})};draw();
const openCart=()=>{$("#note").textContent="";if(!cart.open)cart.showModal()};
// .add buttons: data-n name, data-p price. A <select> in the same .row adds the size to the name, or sets the price when it has data-price.
all(".add").forEach(b=>b.onclick=()=>{const s=$("select",b.closest(".row")||document.createElement("i"));let p=+b.dataset.p,n=b.dataset.n;if(s){if(s.hasAttribute("data-price"))p=+s.value;else n+=" ("+s.value+")"}const l=bag.find(x=>x.n==n&&x.p==p);l?l.q++:bag.push({n,p,q:1});draw();openCart()});
all("#cartb").forEach(b=>b.onclick=openCart);$(".cx",cart).onclick=()=>cart.close();cart.onclick=e=>{if(e.target==cart)cart.close()};
$("#check").onclick=()=>$("#note").textContent="This is a concept, so checkout is off. On the live site this goes to payment."}
// viewer: any element with data-v (video file) or data-full (large photo) opens in #box. Elements sharing a data-set value page through together.
const box=$("#box");if(box){let set=[],at=0;
const clear=()=>{all("#media video").forEach(v=>{v.pause();v.removeAttribute("src");v.load()});$("#media").innerHTML=""};
const show=()=>{const s=set[at],m=$("#media");clear();const e=document.createElement(s.v?"video":"img");if(s.v){e.src=s.v;if(s.p)e.poster=s.p;e.controls=e.playsInline=e.autoplay=true}else{e.src=s.src;e.alt=s.alt||""}m.append(e);all(".pv,.nx",box).forEach(x=>x.hidden=set.length<2);if(!box.open)box.showModal();if(s.v){e.play().catch(()=>{});setTimeout(()=>{if(e.isConnected&&!e.readyState){e.load();e.play().catch(()=>{})}},4000)}};
const go=n=>{at=(at+n+set.length)%set.length;show()};const shut=()=>{clear();if(box.open)box.close()};
box.addEventListener("cancel",e=>{e.preventDefault();shut()});$(".x",box).onclick=shut;$(".pv",box).onclick=()=>go(-1);$(".nx",box).onclick=()=>go(1);
box.onclick=e=>{if(e.target==box||e.target.id=="media")shut()};
box.addEventListener("keydown",e=>{if(set.length>1&&e.key=="ArrowRight")go(1);if(set.length>1&&e.key=="ArrowLeft")go(-1)});
let tx=null;box.addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true});box.addEventListener("touchend",e=>{if(tx===null||set.length<2)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)go(d<0?1:-1)});
const item=b=>b.dataset.v?{v:b.dataset.v,p:b.dataset.poster||($("img",b)||{}).src}:{src:b.dataset.full,alt:($("img",b)||{}).alt};
document.addEventListener("click",e=>{const b=e.target.closest("[data-v],[data-full]");if(!b||box.contains(b))return;e.preventDefault();const g=b.dataset.set?all('[data-set="'+b.dataset.set+'"]'):[b];set=g.map(item);at=g.indexOf(b);show()})}
})();
