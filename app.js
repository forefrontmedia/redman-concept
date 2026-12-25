const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const nav=$("nav"),menu=$("#menu");menu.onclick=()=>{const o=nav.classList.toggle("open");menu.setAttribute("aria-expanded",o);menu.textContent=o?"Close":"Menu"};
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&nav.classList.contains("open")){menu.click();menu.focus()}});
const hv=$(".reel video"),pb=$("#pause");if(hv){const say=()=>{pb.setAttribute("aria-label",hv.paused?"Play video":"Pause video");pb.classList.toggle("off",hv.paused)};hv.onplay=hv.onpause=say;pb.onclick=()=>hv.paused?hv.play():hv.pause();if(matchMedia("(prefers-reduced-motion:reduce)").matches){hv.autoplay=false;hv.pause()}else hv.play().catch(say);say()}
// photos and videos open in one full-screen viewer
let set=[],at=0;const box=$("#box");
// drop the old video fully, so it stops downloading before the next one starts
const clear=()=>{all("#media video").forEach(v=>{v.pause();v.removeAttribute("src");v.load()});$("#media").innerHTML=""};
const show=()=>{const s=set[at],m=$("#media");clear();const e=document.createElement(s.v?"video":"img");if(s.v){e.src=s.v;e.poster=s.p;e.controls=e.playsInline=e.autoplay=true}else{e.src=s.src;e.alt=s.alt}m.append(e);all(".pv,.nx",box).forEach(x=>x.hidden=set.length<2);if(!box.open)box.showModal();if(s.v){e.play().catch(()=>{});setTimeout(()=>{if(e.isConnected&&!e.readyState){e.load();e.play().catch(()=>{})}},4000)}};
const go=n=>{at=(at+n+set.length)%set.length;show()};
const shut=()=>{clear();if(box.open)box.close()};box.addEventListener("cancel",e=>{e.preventDefault();shut()});
$(".x",box).onclick=shut;$(".pv",box).onclick=()=>go(-1);$(".nx",box).onclick=()=>go(1);
box.onclick=e=>{if(e.target==box||e.target.id=="media")shut()};
box.addEventListener("keydown",e=>{if(set.length>1&&e.key=="ArrowRight")go(1);if(set.length>1&&e.key=="ArrowLeft")go(-1)});
let tx=null;box.addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true});box.addEventListener("touchend",e=>{if(tx===null||set.length<2)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>50)go(d<0?1:-1)});
document.addEventListener("click",e=>{const f=e.target.closest(".film"),w=e.target.closest(".pics button");
if(f){set=[{v:f.dataset.v,p:$("img",f).src}];at=0;show()}
if(w){const L=all("[data-full]",w.closest(".pics"));set=L.map(b=>({src:b.dataset.full,alt:$("img",b).alt}));at=L.indexOf(w);show()}});
all(".chips button").forEach(b=>b.onclick=()=>{const [a,z]=b.dataset.h.split("-").map(Number);all(".chips button").forEach(x=>x.setAttribute("aria-pressed",x==b));all("#sauces article").forEach(x=>x.hidden=+x.dataset.heat<a||+x.dataset.heat>z)});
all("form").forEach(f=>f.onsubmit=e=>{e.preventDefault();f.reset();$(".sent",f).textContent=f.dataset.msg});
// cart, kept in this browser only
let bag=[];try{bag=JSON.parse(localStorage.getItem("trm-cart"))||[]}catch(e){}
const cart=$("#cart"),usd=n=>"$"+n.toFixed(2).replace(".00","");
const draw=()=>{try{localStorage.setItem("trm-cart",JSON.stringify(bag))}catch(e){}
$("#count").textContent=bag.reduce((a,l)=>a+l.q,0);$("#empty").hidden=$("#check").hidden=true;$("#empty").hidden=bag.length>0;$("#check").hidden=$("#total").hidden=!bag.length;$("#total").textContent="Total "+usd(bag.reduce((a,l)=>a+l.q*l.p,0));
const L=$("#lines");L.innerHTML="";bag.forEach((l,i)=>{const li=document.createElement("li"),n=document.createElement("span"),q=document.createElement("div");n.textContent=l.n+", "+usd(l.p);q.className="qty";[["\u2212",-1,"Remove one "],["+",1,"Add one "]].forEach(([t,d,s],k)=>{const b=document.createElement("button");b.textContent=t;b.setAttribute("aria-label",s+l.n);b.onclick=()=>{l.q+=d;if(l.q<1)bag.splice(i,1);draw()};q.append(b);if(!k){const c=document.createElement("span");c.textContent=l.q;q.append(c)}});li.append(n,q);L.append(li)})};draw();
const openCart=()=>{$("#note").textContent="";if(!cart.open)cart.showModal()};
all(".add").forEach(b=>b.onclick=()=>{const s=$("select",b.closest(".row")||document.createElement("i"));let p=+b.dataset.p,n=b.dataset.n;if(s){if(s.hasAttribute("data-price"))p=+s.value;else n+=" ("+s.value+")"}const l=bag.find(x=>x.n==n&&x.p==p);l?l.q++:bag.push({n,p,q:1});draw();openCart()});
$("#cartb").onclick=openCart;$(".cx").onclick=()=>cart.close();cart.onclick=e=>{if(e.target==cart)cart.close()};
$("#check").onclick=()=>$("#note").textContent="This is a concept, so checkout is off. On the live site this goes to payment.";

// heat bar: marks the sauce on screen, steps milder or hotter
const hb=$("#hb");if(hb){const S=all("a",hb).map(a=>({a,el:$(a.hash)})),W=$("#heat"),hm=$("#hm"),hh=$("#hh");let cur=[0],lock=-1,lt=0;
const tick=()=>{const m=innerHeight*.5,r=W.getBoundingClientRect();hb.classList.toggle("on",r.top<m&&r.bottom>m);
const hit=S.map((s,i)=>{const b=s.el.getBoundingClientRect();return b.top<=m&&b.bottom>m?i:-1}).filter(i=>i>=0);if(lock>=0)cur=[lock];else if(hit.length)cur=hit;
S.forEach((s,i)=>{const on=cur.includes(i);s.a.classList.toggle("on",on);on?s.a.setAttribute("aria-current","true"):s.a.removeAttribute("aria-current")});
hm.disabled=cur[0]==0;hh.disabled=cur[cur.length-1]==S.length-1};
let raf=0;addEventListener("scroll",()=>{raf||(raf=requestAnimationFrame(()=>{raf=0;tick()}))},{passive:true});addEventListener("resize",tick);tick();
const free=()=>{if(lock>=0){lock=-1;clearTimeout(lt);tick()}};addEventListener("scrollend",free);
const jump=i=>{const e=S[i].el;lock=i;clearTimeout(lt);lt=setTimeout(free,2600);e.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:e.offsetHeight<innerHeight*.9?"center":"start"});tick()};
hm.onclick=()=>jump(cur[0]-1);hh.onclick=()=>jump(cur[cur.length-1]+1)}
