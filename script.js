const products=[
{id:'noir',name:'Noir Édition',tag:'THE NIGHT TREASURE',price:2499,size:'50 ml',family:'warm',mood:'The art of intrigue',notes:'Saffron · Rose · Smoked woods',desc:'A magnetic blend of luminous spice, velvet rose and deep woods. Made for evenings that become stories.',tone:'noir'},
{id:'rose',name:'Rose After Hours',tag:'A ROMANTIC REBELLION',price:1899,size:'50 ml',family:'floral',mood:'Soft, never ordinary',notes:'Blackcurrant · Damask rose · Musk',desc:'A midnight rose softened by luminous fruit and a sensual musk finish. A little romance, with an edge.',tone:'rose'},
{id:'amber',name:'Amber Velvet',tag:'WARMTH, REIMAGINED',price:2199,size:'50 ml',family:'warm',mood:'Your warmest memory',notes:'Bergamot · Amber · Vanilla',desc:'Golden amber meets creamy vanilla and a whisper of spice. Comforting, elegant and quietly addictive.',tone:'amber'},
{id:'velvet',name:'Velvet Dawn',tag:'THE FIRST LIGHT',price:1699,size:'50 ml',family:'fresh',mood:'A fresh beginning',notes:'Citrus · Neroli · White musk',desc:'A clean, uplifting composition with sparkling citrus and soft white musk. The feeling of a new day.',tone:'velvet'},
{id:'oud',name:'Oud Nocturne',tag:'DARKER BY NATURE',price:2899,size:'50 ml',family:'warm',mood:'Deeply distinctive',notes:'Cardamom · Oud · Tonka',desc:'Smouldering oud and cardamom wrapped in smooth tonka. Rich, layered and confidently understated.',tone:'oud'},
{id:'bloom',name:'Petal Theory',tag:'A STUDY IN BLOOM',price:1799,size:'50 ml',family:'floral',mood:'A softer statement',notes:'Peony · Jasmine · Cedar',desc:'Airy petals meet delicate jasmine and grounding cedar for an effortless floral signature.',tone:'bloom'}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
let cart=JSON.parse(localStorage.getItem('mm_cart_v2')||'[]'),wishlist=JSON.parse(localStorage.getItem('mm_wishlist')||'[]'),activeFilter='all',currentProduct=products[0];
function persist(){localStorage.setItem('mm_cart_v2',JSON.stringify(cart));localStorage.setItem('mm_wishlist',JSON.stringify(wishlist));updateBag()}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2400)}
function bottle(tone='noir',small=false){return `<div class="product-visual ${tone} ${small?'small':''}"><div class="visual-glow"></div><div class="mini-bottle"><div class="mini-cap"></div><div class="mini-neck"></div><div class="mini-body"><div class="mini-label"><small>MERIDIAN MYSTICS</small><b>${tone==='rose'?'ROSE':tone==='amber'?'AMBER':tone==='velvet'?'VELVET':tone==='oud'?'OUD':tone==='bloom'?'PETAL':'NOIR'}<br>${tone==='noir'?'ÉDITION':'COLLECTION'}</b><i>EAU DE PARFUM</i></div></div></div><span class="visual-spark">✦</span></div>`}
function productCard(p){return `<article class="product-card reveal"><button class="wish ${wishlist.includes(p.id)?'saved':''}" data-wish="${p.id}" aria-label="Save ${p.name}">${wishlist.includes(p.id)?'♥':'♡'}</button><button class="product-open" data-product="${p.id}">${bottle(p.tone)}<span class="card-view">DISCOVER ↗</span></button><div class="card-info"><div><span class="card-tag">${p.tag}</span><h3><button data-product="${p.id}">${p.name}</button></h3><p>${p.notes}</p></div><b>${money(p.price)}</b></div><button class="quick-add" data-add="${p.id}">ADD TO BAG <span>+</span></button></article>`}
function renderProducts(){const featured=products.slice(0,3);$('#featured-grid').innerHTML=featured.map(productCard).join('');let list=products.filter(p=>activeFilter==='all'||p.family===activeFilter);const sort=$('#sort-select')?.value;if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);$('#collection-grid').innerHTML=list.map(productCard).join('');reveal()}
function reveal(){const els=$$('.reveal:not(.seen)');if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('seen'));return}const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('seen');io.unobserve(en.target)}}),{threshold:.08});els.forEach(e=>io.observe(e))}
function go(page){$$('.page').forEach(p=>p.classList.toggle('active',p.dataset.view===page));$$('[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===page));$('#main-nav').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});if(page==='checkout')renderCheckout();if(page==='product'){}history.replaceState(null,'','#'+page);setTimeout(reveal,80)}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;currentProduct=p;$('#product-detail').innerHTML=`<div class="detail-art">${bottle(p.tone)}</div><div class="detail-copy"><p class="eyebrow">${p.tag}</p><h1>${p.name.split(' ').slice(0,-1).join(' ')} <em>${p.name.split(' ').slice(-1)}</em></h1><div class="detail-rating">★★★★★ <span>4.9 · Fragrance favourite</span></div><strong class="detail-price">${money(p.price)}</strong><span class="detail-size">EAU DE PARFUM · ${p.size}</span><p>${p.desc}</p><div class="notes-box"><span>SCENT NOTES</span><b>${p.notes}</b></div><div class="detail-actions"><button class="primary-btn" data-add="${p.id}">ADD TO BAG — ${money(p.price)} <span>+</span></button><button class="wish-large" data-wish="${p.id}">${wishlist.includes(p.id)?'♥ SAVED':'♡ SAVE'}</button></div><p class="shipping-line">✦ Complimentary shipping on orders above ₹1,499</p><button class="back-link" data-go="collection">← BACK TO COLLECTION</button></div>`;go('product')}
function add(id){const p=products.find(x=>x.id===id);if(!p)return;const row=cart.find(x=>x.id===id);if(row)row.qty++;else cart.push({id:p.id,qty:1});persist();toast(`${p.name} added to your bag`)}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];persist();renderProducts();if($('#page-product').classList.contains('active'))openProduct(id);toast(wishlist.includes(id)?'Saved to your wishlist':'Removed from wishlist')}
function subtotal(){return cart.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0)}
function updateBag(){const count=cart.reduce((s,x)=>s+x.qty,0);$('#bag-count').textContent=count;$('#drawer-count').textContent=`(${count})`;$('#bag-subtotal').textContent=money(subtotal());$('#shipping-message').textContent=subtotal()>=1499?'Your order qualifies for complimentary shipping.':'Add '+money(1499-subtotal())+' more for complimentary shipping.';$('#bag-items').innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="bag-row">${bottle(p.tone,true)}<div class="bag-row-info"><b>${p.name}</b><small>${p.size} · ${money(p.price)}</small><div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button><button class="remove" data-remove="${p.id}">REMOVE</button></div></div><strong>${money(p.price*x.qty)}</strong></div>`}).join(''):'<div class="empty-bag"><span>✧</span><h3>Your bag is waiting.</h3><p>Find a fragrance that feels like you.</p><button class="outline-btn" data-go="collection">EXPLORE SCENTS</button></div>'}
function drawer(open){$('#bag-drawer').classList.toggle('open',open);$('#drawer-backdrop').classList.toggle('show',open);document.body.classList.toggle('locked',open)}
function renderCheckout(){if(!cart.length){toast('Your bag is empty');go('collection');return}$('#checkout-items').innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="summary-product"><span>${p.name} × ${x.qty}</span><b>${money(p.price*x.qty)}</b></div>`}).join('');const sub=subtotal(),ship=sub>=1499?0:99;$('#checkout-subtotal').textContent=money(sub);$('#checkout-shipping').textContent=ship?money(ship):'COMPLIMENTARY';$('#checkout-total').textContent=money(sub+ship)}
function orderSubmit(e){e.preventDefault();if(!cart.length){go('collection');return}const form=new FormData(e.target),sub=subtotal(),shipping=sub>=1499?0:99,order='MM'+Date.now().toString().slice(-8);const details={name:form.get('name'),email:form.get('email'),phone:form.get('phone'),address:form.get('address'),city:form.get('city'),state:form.get('state'),pincode:form.get('pincode'),payment:form.get('payment'),total:sub+shipping};localStorage.setItem('mm_last_order',JSON.stringify({order,details,items:cart}));$('#order-number').textContent=`ORDER REFERENCE · ${order}`;$('#success-details').innerHTML=`<p>${details.name}<br>${details.address}, ${details.city}, ${details.state} — ${details.pincode}</p><p>${details.payment} · ${money(details.total)}</p>`;cart=[];persist();e.target.reset();go('success')}
function runLensSpray(){
 const canvas=$('#spray-lens'),ctx=canvas?.getContext('2d');if(!canvas||!ctx)return;
 let w=0,h=0,dpr=1,frame=0,start=performance.now(),drops=[],trails=[],mist=[];
 const resize=()=>{dpr=Math.min(window.devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0)};
 resize();window.addEventListener('resize',resize,{passive:true});
 const ox=w*.5,oy=h*.43;
 // A brief fine spray, followed by larger, transparent water beads on the lens.
 for(let i=0;i<230;i++){
   const a=Math.random()*Math.PI*2,speed=1+Math.random()*7;
   drops.push({x:ox+(Math.random()-.5)*10,y:oy+(Math.random()-.5)*10,
    vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-1.1,
    r:1.8+Math.pow(Math.random(),1.7)*6.5,settleX:Math.random()*w,settleY:Math.random()*h,
    seed:Math.random()*10,delay:Math.random()*.9});
 }
 for(let i=0;i<26;i++)mist.push({x:Math.random()*w,y:Math.random()*h,r:.35+Math.random()*.65,a:.025+Math.random()*.045});
 // A few gravity-pulled rivulets make the moisture read as liquid water, not particles.
 for(let i=0;i<19;i++)trails.push({x:Math.random()*w,y:Math.random()*h*.8,len:18+Math.random()*85,alpha:.08+Math.random()*.12,width:.7+Math.random()*1.4,speed:.12+Math.random()*.3});
 const bead=(x,y,r,alpha)=>{
   if(r<.5)return;
   // Dark refractive rim, transparent body, and a bright upper-left specular highlight.
   const g=ctx.createRadialGradient(x-r*.32,y-r*.42,r*.03,x,y,r*1.12);
   g.addColorStop(0,`rgba(255,255,255,${alpha*.38})`);
   g.addColorStop(.16,`rgba(255,247,243,${alpha*.22})`);
   g.addColorStop(.52,`rgba(220,166,159,${alpha*.10})`);
   g.addColorStop(.78,`rgba(30,0,8,${alpha*.23})`);
   g.addColorStop(.94,`rgba(255,235,228,${alpha*.34})`);
   g.addColorStop(1,'rgba(255,255,255,0)');
   ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,r,r*.88,0,0,Math.PI*2);ctx.fill();
   ctx.strokeStyle=`rgba(255,239,232,${alpha*.52})`;ctx.lineWidth=Math.max(.6,r*.09);
   ctx.beginPath();ctx.arc(x-r*.03,y-r*.02,r*.83,Math.PI*1.08,Math.PI*1.82);ctx.stroke();
   ctx.fillStyle=`rgba(255,255,255,${alpha*.78})`;ctx.beginPath();
   ctx.ellipse(x-r*.28,y-r*.34,Math.max(.7,r*.16),Math.max(1,r*.23),-.55,0,Math.PI*2);ctx.fill();
   ctx.fillStyle=`rgba(255,255,255,${alpha*.28})`;ctx.beginPath();
   ctx.ellipse(x+r*.28,y+r*.3,Math.max(.5,r*.09),Math.max(.8,r*.16),.5,0,Math.PI*2);ctx.fill();
 };
 function draw(now){
   const t=(now-start)/1000;ctx.clearRect(0,0,w,h);
   const fade=Math.min(1,t/.35)*Math.max(0,1-Math.max(0,t-4.9)/1.35);
   // A restrained, short-lived atomized cloud — not a field of white specks.
   if(t<1.45){const cloud=ctx.createRadialGradient(ox,oy,0,ox,oy,Math.max(w,h)*.55);cloud.addColorStop(0,`rgba(255,220,214,${.11*(1-t/1.45)})`);cloud.addColorStop(1,'rgba(255,220,214,0)');ctx.fillStyle=cloud;ctx.fillRect(0,0,w,h)}
   for(const p of mist){ctx.fillStyle=`rgba(255,231,225,${p.a*fade})`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}
   for(const p of drops){
     const age=t-p.delay;if(age<0)continue;
     if(age<.9){p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy=p.vy*.975+.055}
     else {p.x+=(p.settleX-p.x)*.018;p.y+=(p.settleY-p.y)*.018}
     const appear=Math.min(1,age/.22),settled=Math.max(0,1-Math.max(0,t-4.8)/1.45);
     if(p.x>-20&&p.x<w+20&&p.y>-20&&p.y<h+20)bead(p.x,p.y,p.r,appear*settled*.9);
   }
   // Thin, uneven rivulets catch the light and slowly run down the glass.
   for(const p of trails){
     const a=fade*p.alpha*(.7+.3*Math.sin(t*2+p.x));
     if(a<=.002)continue;
     const y=((p.y+t*p.speed*32)%(h+p.len))-p.len;
     const g=ctx.createLinearGradient(p.x,y,p.x+p.width,y+p.len);
     g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.35,`rgba(255,239,232,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');
     ctx.strokeStyle=g;ctx.lineWidth=p.width;ctx.beginPath();ctx.moveTo(p.x,y);ctx.bezierCurveTo(p.x-1,y+p.len*.35,p.x+2,y+p.len*.7,p.x+p.width,y+p.len);ctx.stroke();
   }
   if(t<6.2)frame=requestAnimationFrame(draw);else{ctx.clearRect(0,0,w,h);window.removeEventListener('resize',resize)}
 }
 cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);
}
function intro(){const el=$('#intro');if(sessionStorage.getItem('mm_intro_seen')){el.classList.add('gone');return}document.body.classList.add('intro-active');setTimeout(()=>{el.classList.add('spraying');runLensSpray()},450);setTimeout(()=>finishIntro(),6500)}
function finishIntro(){const el=$('#intro');if(el.classList.contains('gone'))return;el.classList.add('leaving');document.body.classList.remove('intro-active');sessionStorage.setItem('mm_intro_seen','1');setTimeout(()=>el.classList.add('gone'),1800)}
// Global interactions
document.addEventListener('click',e=>{const goBtn=e.target.closest('[data-go],[data-page]');if(goBtn){e.preventDefault();go(goBtn.dataset.go||goBtn.dataset.page);return}const prod=e.target.closest('[data-product]');if(prod){openProduct(prod.dataset.product);return}const addBtn=e.target.closest('[data-add]');if(addBtn){add(addBtn.dataset.add);return}const wish=e.target.closest('[data-wish]');if(wish){toggleWish(wish.dataset.wish);return}const qty=e.target.closest('[data-qty]');if(qty){const row=cart.find(x=>x.id===qty.dataset.qty);row.qty+=Number(qty.dataset.delta);if(row.qty<=0)cart=cart.filter(x=>x!==row);persist();return}const rem=e.target.closest('[data-remove]');if(rem){cart=cart.filter(x=>x.id!==rem.dataset.remove);persist();return}if(e.target.closest('[data-close-modal]'))$('#quick-modal').classList.remove('open')});
$('#bag-open').onclick=()=>drawer(true);$('#bag-close').onclick=$('#continue-shopping').onclick=()=>drawer(false);$('#drawer-backdrop').onclick=()=>drawer(false);$('#checkout-btn').onclick=()=>{drawer(false);if(cart.length)go('checkout');else toast('Your bag is empty')};$('#filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;$$('.filter').forEach(x=>x.classList.toggle('active',x===b));renderProducts()};$('#sort-select').onchange=renderProducts;$('#menu-toggle').onclick=()=>$('#main-nav').classList.toggle('open');$('#search-toggle').onclick=()=>{$('#search-panel').classList.toggle('open');$('#search-input').focus()};$('#search-close').onclick=()=>$('#search-panel').classList.remove('open');$('#search-input').oninput=e=>{const q=e.target.value.toLowerCase();const matches=products.filter(p=>(p.name+p.notes+p.desc).toLowerCase().includes(q));$('#search-results').innerHTML=q?matches.map(p=>`<button data-product="${p.id}">${p.name}<span>${money(p.price)}</span></button>`).join(''):'<small>Try “amber”, “rose” or “musk”.</small>'};$('#checkout-form').onsubmit=orderSubmit;$('#contact-form').onsubmit=e=>{e.preventDefault();e.target.reset();$('#contact-feedback').textContent='Thank you — your message has been received in this demo.'};$('#newsletter-form').onsubmit=e=>{e.preventDefault();e.target.reset();$('#newsletter-feedback').textContent='You’re on the list. Stay curious.'};$('#skip-intro').onclick=finishIntro;renderProducts();updateBag();intro();reveal();
