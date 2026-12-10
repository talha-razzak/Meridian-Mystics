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
let currentUser=JSON.parse(localStorage.getItem('mm_user')||sessionStorage.getItem('mm_user')||'null');
let registeredUsers=JSON.parse(localStorage.getItem('mm_users')||'[]');
let orderHistory=JSON.parse(localStorage.getItem('mm_orders')||'[]');
let fulfillTimers=[],pendingCheckoutAuth=false,lastDisplayedOrder=JSON.parse(localStorage.getItem('mm_last_order')||'null');
function persist(){localStorage.setItem('mm_cart_v2',JSON.stringify(cart));localStorage.setItem('mm_wishlist',JSON.stringify(wishlist));updateBag()}
function saveUserSession(user,remember=true){
 currentUser=user;
 localStorage.removeItem('mm_user');
 sessionStorage.removeItem('mm_user');
 if(user){
  (remember?localStorage:sessionStorage).setItem('mm_user',JSON.stringify(user));
 }
 updateAccountUI();
}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2400)}
function bottleFigure(tone='noir'){return `<div class="mini-bottle ${tone}"><div class="mini-cap"></div><div class="mini-neck"></div><div class="mini-body"><div class="mini-label"><small>MERIDIAN MYSTICS</small><b>${tone==='rose'?'ROSE':tone==='amber'?'AMBER':tone==='velvet'?'VELVET':tone==='oud'?'OUD':tone==='bloom'?'PETAL':'NOIR'}<br>${tone==='noir'?'ÉDITION':'COLLECTION'}</b><i>EAU DE PARFUM</i></div></div></div>`}
function bottle(tone='noir',small=false){return `<div class="product-visual ${tone} ${small?'small':''}"><div class="visual-glow"></div>${bottleFigure(tone)}<span class="visual-spark">✦</span></div>`}
function productCard(p){return `<article class="product-card reveal"><button class="wish ${wishlist.includes(p.id)?'saved':''}" data-wish="${p.id}" aria-label="Save ${p.name}">${wishlist.includes(p.id)?'♥':'♡'}</button><button class="product-open" data-product="${p.id}">${bottle(p.tone)}<span class="card-view">DISCOVER ↗</span></button><div class="card-info"><div><span class="card-tag">${p.tag}</span><h3><button data-product="${p.id}">${p.name}</button></h3><p>${p.notes}</p></div><b>${money(p.price)}</b></div><button class="quick-add" data-add="${p.id}">ADD TO BAG <span>+</span></button></article>`}
function renderProducts(){const featured=products.slice(0,3);$('#featured-grid').innerHTML=featured.map(productCard).join('');let list=products.filter(p=>activeFilter==='all'||p.family===activeFilter);const sort=$('#sort-select')?.value;if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);$('#collection-grid').innerHTML=list.map(productCard).join('');reveal()}
function reveal(){const els=$$('.reveal:not(.seen)');if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('seen'));return}const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('seen');io.unobserve(en.target)}}),{threshold:.08});els.forEach(e=>io.observe(e))}
function go(page){$$('.page').forEach(p=>p.classList.toggle('active',p.dataset.view===page));$$('[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===page));$('#main-nav').classList.remove('open');window.scrollTo({top:0,behavior:'smooth'});if(page==='checkout')renderCheckout();if(page==='login')updateAccountUI();if(page==='success'&&lastDisplayedOrder&&!$('#order-number').textContent)hydrateSuccess(lastDisplayedOrder,false);history.replaceState(null,'','#'+page);setTimeout(reveal,80)}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;currentProduct=p;$('#product-detail').innerHTML=`<div class="detail-art">${bottle(p.tone)}</div><div class="detail-copy"><p class="eyebrow">${p.tag}</p><h1>${p.name.split(' ').slice(0,-1).join(' ')} <em>${p.name.split(' ').slice(-1)}</em></h1><div class="detail-rating">★★★★★ <span>4.9 · Fragrance favourite</span></div><strong class="detail-price">${money(p.price)}</strong><span class="detail-size">EAU DE PARFUM · ${p.size}</span><p>${p.desc}</p><div class="notes-box"><span>SCENT NOTES</span><b>${p.notes}</b></div><div class="detail-actions"><button class="primary-btn" data-add="${p.id}">ADD TO BAG — ${money(p.price)} <span>+</span></button><button class="wish-large" data-wish="${p.id}">${wishlist.includes(p.id)?'♥ SAVED':'♡ SAVE'}</button></div><p class="shipping-line">✦ Complimentary shipping on orders above ₹1,499</p><button class="back-link" data-go="collection">← BACK TO COLLECTION</button></div>`;go('product')}
function add(id){const p=products.find(x=>x.id===id);if(!p)return;const row=cart.find(x=>x.id===id);if(row)row.qty++;else cart.push({id:p.id,qty:1});persist();toast(`${p.name} added to your bag`)}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];persist();renderProducts();updateAccountUI();if($('#page-product').classList.contains('active'))openProduct(id);toast(wishlist.includes(id)?'Saved to your wishlist':'Removed from wishlist')}
function subtotal(){return cart.reduce((s,x)=>s+(products.find(p=>p.id===x.id)?.price||0)*x.qty,0)}
function updateBag(){const count=cart.reduce((s,x)=>s+x.qty,0);$('#bag-count').textContent=count;$('#drawer-count').textContent=`(${count})`;$('#bag-subtotal').textContent=money(subtotal());$('#shipping-message').textContent=subtotal()>=1499?'Your order qualifies for complimentary shipping.':'Add '+money(1499-subtotal())+' more for complimentary shipping.';$('#bag-items').innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="bag-row">${bottle(p.tone,true)}<div class="bag-row-info"><b>${p.name}</b><small>${p.size} · ${money(p.price)}</small><div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button><button class="remove" data-remove="${p.id}">REMOVE</button></div></div><strong>${money(p.price*x.qty)}</strong></div>`}).join(''):'<div class="empty-bag"><span>✧</span><h3>Your bag is waiting.</h3><p>Find a fragrance that feels like you.</p><button class="outline-btn" data-go="collection">EXPLORE SCENTS</button></div>'}
function drawer(open){$('#bag-drawer').classList.toggle('open',open);$('#drawer-backdrop').classList.toggle('show',open);document.body.classList.toggle('locked',open)}
function updateAccountUI(){
 const btn=$('#account-btn');
 if(btn){
  if(currentUser){
   const first=currentUser.name.trim().split(/\s+/)[0]||'MEMBER';
   btn.textContent=`✦ ${first.toUpperCase()}`;
   btn.classList.add('signed-in');
  }else{
   btn.textContent='SIGN IN';
   btn.classList.remove('signed-in');
  }
 }
 const guest=$('#login-guest-view'),member=$('#login-member-view');
 if(!guest||!member)return;
 if(currentUser){
  guest.hidden=true;member.hidden=false;
  $('#login-title').innerHTML=`Welcome, <em>${currentUser.name.split(/\s+/)[0]}.</em>`;
  $('#login-subtitle').textContent='Your fragrance wardrobe, keepsake orders and wishlist in one place.';
  $('#member-greeting').innerHTML=`Signed in as <em>${currentUser.name}</em>`;
  $('#member-meta').textContent=`${currentUser.email} · Signature mood: ${currentUser.mood||'Warm & Amber'}`;
  const ordersEl=$('#member-orders');
  const myOrders=orderHistory.filter(o=>!o.userEmail||o.userEmail===currentUser.email);
  ordersEl.innerHTML=myOrders.length?myOrders.map(o=>{
   const itemSummary=o.items.map(i=>`${products.find(p=>p.id===i.id)?.name||i.id} × ${i.qty}`).join(', ');
   return `<div class="member-order-row"><div><b>${o.order}</b><small>${itemSummary}</small><small>${o.details.city}, ${o.details.state} · ${o.details.payment}</small></div><div class="member-order-meta"><strong>${money(o.details.total)}</strong><button class="mini-link-btn" type="button" data-replay-order="${o.order}">WATCH DISPATCH ✦</button></div></div>`;
  }).join(''):'<div class="member-empty">No keepsake orders yet. Explore our signature scents to begin your story.</div>';
  const wishProds=wishlist.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  $('#member-wish-count').textContent=wishProds.length;
  $('#member-wishlist').innerHTML=wishProds.length?wishProds.map(p=>`<div class="member-wish-row"><div><b>${p.name}</b><small>${p.notes} · ${money(p.price)}</small></div><button class="mini-link-btn" type="button" data-product="${p.id}">VIEW ↗</button></div>`).join(''):'<div class="member-empty">Tap the heart on any fragrance to save it here.</div>';
 }else{
  guest.hidden=false;member.hidden=true;
  $('#login-title').innerHTML='Enter your <em>world.</em>';
  $('#login-subtitle').textContent='Sign in for faster checkout, saved favourites and order keepsakes.';
 }
}
function switchAuthTab(tab){
 $$('.auth-tab').forEach(b=>b.classList.toggle('active',b.dataset.authTab===tab));
 $('#signin-form').classList.toggle('active',tab==='signin');
 $('#register-form').classList.toggle('active',tab==='register');
 $('#signin-feedback').textContent='';
 $('#register-feedback').textContent='';
}
function signinSubmit(e){
 e.preventDefault();
 const fd=new FormData(e.target);
 const email=String(fd.get('email')||'').trim().toLowerCase();
 const password=String(fd.get('password')||'');
 const remember=Boolean(fd.get('remember'));
 const found=registeredUsers.find(u=>u.email.toLowerCase()===email);
 if(!found){
  $('#signin-feedback').textContent='No account found for this email yet. Switch to Create Account to join.';
  return;
 }
 if(found.password!==password){
  $('#signin-feedback').textContent='Incorrect password. Please try again.';
  return;
 }
 $('#signin-feedback').textContent='';
 e.target.reset();
 saveUserSession({name:found.name,email:found.email,mood:found.mood},remember);
 toast(`Welcome back, ${found.name.split(/\s+/)[0]}`);
 if(pendingCheckoutAuth){pendingCheckoutAuth=false;go('checkout');}
}
function registerSubmit(e){
 e.preventDefault();
 const fd=new FormData(e.target);
 const name=String(fd.get('name')||'').trim();
 const email=String(fd.get('email')||'').trim().toLowerCase();
 const password=String(fd.get('password')||'');
 const mood=String(fd.get('mood')||'Warm & Amber');
 if(registeredUsers.some(u=>u.email.toLowerCase()===email)){
  $('#register-feedback').textContent='An account with this email already exists. Please sign in.';
  return;
 }
 const newUser={name,email,password,mood};
 registeredUsers.push(newUser);
 localStorage.setItem('mm_users',JSON.stringify(registeredUsers));
 $('#register-feedback').textContent='';
 e.target.reset();
 saveUserSession({name,email,mood},true);
 toast(`Welcome to Meridian Mystics, ${name.split(/\s+/)[0]}`);
 if(pendingCheckoutAuth){pendingCheckoutAuth=false;go('checkout');}
}
function renderCheckout(){
 if(!cart.length){toast('Your bag is empty');go('collection');return}
 $('#checkout-items').innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="summary-product"><span>${p.name} × ${x.qty}</span><b>${money(p.price*x.qty)}</b></div>`}).join('');
 const sub=subtotal(),ship=sub>=1499?0:99;
 $('#checkout-subtotal').textContent=money(sub);
 $('#checkout-shipping').textContent=ship?money(ship):'COMPLIMENTARY';
 $('#checkout-total').textContent=money(sub+ship);
 const form=$('#checkout-form');
 if(currentUser&&form){
  if(!form.elements.name.value)form.elements.name.value=currentUser.name;
  if(!form.elements.email.value)form.elements.email.value=currentUser.email;
 }
 const bar=$('#checkout-auth-bar');
 if(bar){
  bar.innerHTML=currentUser
   ?`Signed in as <b>${currentUser.name}</b> (${currentUser.email})`
   :`Have an account? <button type="button" id="checkout-signin-link">SIGN IN FOR FASTER CHECKOUT ↗</button>`;
  const link=$('#checkout-signin-link');
  if(link)link.onclick=()=>{pendingCheckoutAuth=true;switchAuthTab('signin');go('login');};
 }
}
function clearFulfillTimers(){
 fulfillTimers.forEach(clearTimeout);
 fulfillTimers=[];
}
function setFulfillStep(activeStep){
 $$('#fulfill-steps span').forEach(el=>{
  const s=Number(el.dataset.step);
  el.classList.toggle('done',s<activeStep);
  el.classList.toggle('active',s===activeStep);
 });
}
function hydrateSuccess(record,animate=true){
 lastDisplayedOrder=record;
 const {order,details,items}=record;
 $('#order-number').textContent=`ORDER REFERENCE · ${order}`;
 $('#success-details').innerHTML=`<p>${details.name}<br>${details.address}, ${details.city}, ${details.state} — ${details.pincode}</p><p>${details.payment} · ${money(details.total)}</p>`;
 const dest=$('#dispatch-dest');
 if(dest)dest.textContent=(details.city||'YOUR DOOR').toUpperCase();
 const primary=products.find(p=>p.id===items?.[0]?.id)||products[0];
 const totalCount=(items||[]).reduce((s,i)=>s+i.qty,0);
 const packItem=$('#pack-item');
 if(packItem){
  packItem.innerHTML=bottleFigure(primary.tone)+(totalCount>1?`<span class="pack-item-badge">×${totalCount}</span>`:'');
 }
 if(animate)playFulfillmentAnimation(details.city);
 else{
  clearFulfillTimers();
  const stage=$('#fulfill-stage'),summary=$('#success-summary');
  stage?.classList.remove('phase-boxing','phase-closing','phase-dispatching');
  stage?.classList.add('phase-done');
  $('#fulfill-status-text').textContent=`04 · DISPATCHED TO ${(details.city||'YOUR DOOR').toUpperCase()}`;
  setFulfillStep(4);
  summary?.classList.add('ready');
 }
}
function playFulfillmentAnimation(city='YOUR DOOR'){
 clearFulfillTimers();
 const stage=$('#fulfill-stage'),summary=$('#success-summary'),status=$('#fulfill-status-text');
 if(!stage||!summary)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 stage.classList.remove('phase-boxing','phase-closing','phase-dispatching','phase-done');
 summary.classList.remove('ready');
 if(reduced){
  stage.classList.add('phase-done');
  status.textContent=`04 · DISPATCHED TO ${(city||'YOUR DOOR').toUpperCase()}`;
  setFulfillStep(4);
  summary.classList.add('ready');
  return;
 }
 void stage.offsetWidth;
 status.textContent='01 · PREPARING YOUR FRAGRANCE';
 setFulfillStep(1);
 fulfillTimers.push(setTimeout(()=>{
  stage.classList.add('phase-boxing');
  status.textContent='02 · PLACING IN KEEPSAKE BOX';
  setFulfillStep(2);
 },650));
 fulfillTimers.push(setTimeout(()=>{
  stage.classList.add('phase-closing');
  status.textContent='03 · SEALED WITH INTENTION';
  setFulfillStep(3);
 },2200));
 fulfillTimers.push(setTimeout(()=>{
  stage.classList.add('phase-dispatching');
  status.textContent=`04 · DISPATCHED TO ${(city||'YOUR DOOR').toUpperCase()}`;
  setFulfillStep(4);
 },3650));
 fulfillTimers.push(setTimeout(()=>{
  stage.classList.add('phase-done');
  summary.classList.add('ready');
  status.textContent=`04 · ON ITS WAY TO ${(city||'YOUR DOOR').toUpperCase()}`;
 },5650));
}
function orderSubmit(e){
 e.preventDefault();
 if(!cart.length){go('collection');return}
 const form=new FormData(e.target),sub=subtotal(),shipping=sub>=1499?0:99,order='MM'+Date.now().toString().slice(-8);
 const orderedItems=cart.map(x=>({...x}));
 const details={name:form.get('name'),email:form.get('email'),phone:form.get('phone'),address:form.get('address'),city:form.get('city'),state:form.get('state'),pincode:form.get('pincode'),payment:form.get('payment'),total:sub+shipping};
 const record={order,details,items:orderedItems,userEmail:currentUser?.email||null,createdAt:new Date().toISOString()};
 localStorage.setItem('mm_last_order',JSON.stringify(record));
 orderHistory.unshift(record);
 orderHistory=orderHistory.slice(0,20);
 localStorage.setItem('mm_orders',JSON.stringify(orderHistory));
 cart=[];persist();e.target.reset();
 hydrateSuccess(record,true);
 go('success');
}
let sprayFrame=0,sprayCleanup=null,introTimers=[];
function clearIntroRun(){
 introTimers.forEach(clearTimeout);
 introTimers=[];
 cancelAnimationFrame(sprayFrame);
 if(sprayCleanup){sprayCleanup();sprayCleanup=null;}
}
function runLensSpray(originX,originY){
 const canvas=$('#spray-lens'),ctx=canvas?.getContext('2d');
 if(!canvas||!ctx)return;
 let w=0,h=0,dpr=1,start=performance.now();
 const drops=[],plumes=[],streaks=[],drips=[];
 const resize=()=>{
  dpr=Math.min(window.devicePixelRatio||1,2);
  w=innerWidth;h=innerHeight;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  canvas.style.width=w+'px';canvas.style.height=h+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
 };
 resize();
 window.addEventListener('resize',resize,{passive:true});
 sprayCleanup=()=>{ctx.clearRect(0,0,w,h);window.removeEventListener('resize',resize);};

 const ox=originX??w*.5,oy=originY??h*.36;
 const diag=Math.hypot(w,h);

 // 1. Pressurized spray rays shooting straight from the nozzle toward the screen
 for(let i=0;i<60;i++){
  const angle=Math.random()*Math.PI*2;
  const speed=diag*(.42+Math.random()*.78);
  streaks.push({angle,speed,len:32+Math.random()*105,alpha:.16+Math.random()*.28,width:.7+Math.random()*1.6,delay:Math.random()*.18});
 }

 // 2. Volumetric aerosol mist clouds billowing across the viewport
 for(let i=0;i<46;i++){
  const angle=Math.random()*Math.PI*2;
  const dist=(.05+Math.pow(Math.random(),.75)*.58)*Math.max(w,h);
  plumes.push({
   tx:ox+Math.cos(angle)*dist,
   ty:oy+Math.sin(angle)*dist*(h/Math.max(w,1)*.9+.25),
   maxR:80+Math.random()*220,
   alpha:.08+Math.random()*.12,
   warmth:Math.random(),
   delay:Math.random()*.3
  });
 }

 // 3. Perfume droplets hitting and clinging to the lens
 for(let i=0;i<300;i++){
  const angle=Math.random()*Math.PI*2;
  const spread=Math.pow(Math.random(),.68);
  const tx=Math.min(w-6,Math.max(6,ox+Math.cos(angle)*spread*(w*.62)));
  const ty=Math.min(h-6,Math.max(6,oy+Math.sin(angle)*spread*(h*.66)+h*.04));
  const tier=Math.random();
  const r=tier<.56?(.9+Math.random()*1.5):tier<.90?(2.5+Math.random()*3.5):(6.2+Math.random()*5.6);
  const flight=.12+Math.random()*.32;
  drops.push({
   tx,ty,r,flight,
   delay:.05+Math.random()*.38,
   squashX:.94+Math.random()*.22,
   squashY:.84+Math.random()*.18,
   alpha:tier<.56?(.52+.35*Math.random()):(.8+.2*Math.random())
  });
 }

 // 4. Gravity-pulled rivulets sliding down the misted glass
 for(let i=0;i<16;i++){
  const startX=w*(.14+Math.random()*.72);
  const startY=h*(.15+Math.random()*.42);
  drips.push({
   x:startX,y:startY,
   r:3.2+Math.random()*3.3,
   speed:20+Math.random()*34,
   startT:1.35+Math.random()*1.1,
   wobble:Math.random()*Math.PI*2,
   alpha:.58+Math.random()*.3
  });
 }

 const drawBead=(x,y,r,sx,sy,alpha)=>{
  if(r<.45||alpha<=.01)return;
  const rx=r*sx,ry=r*sy;
  const g=ctx.createRadialGradient(x-rx*.28,y-ry*.34,r*.04,x,y,r*1.12);
  g.addColorStop(0,`rgba(255,252,248,${alpha*.54})`);
  g.addColorStop(.22,`rgba(255,232,222,${alpha*.26})`);
  g.addColorStop(.58,`rgba(195,110,115,${alpha*.12})`);
  g.addColorStop(.82,`rgba(26,0,6,${alpha*.38})`);
  g.addColorStop(.95,`rgba(255,228,205,${alpha*.46})`);
  g.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=g;
  ctx.beginPath();
  ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
  ctx.fill();

  ctx.strokeStyle=`rgba(255,244,234,${alpha*.64})`;
  ctx.lineWidth=Math.max(.55,r*.09);
  ctx.beginPath();
  ctx.ellipse(x-rx*.03,y-ry*.03,rx*.84,ry*.84,0,Math.PI*1.06,Math.PI*1.86);
  ctx.stroke();

  ctx.fillStyle=`rgba(255,255,255,${alpha*.9})`;
  ctx.beginPath();
  ctx.ellipse(x-rx*.3,y-ry*.34,Math.max(.55,rx*.18),Math.max(.75,ry*.24),-.5,0,Math.PI*2);
  ctx.fill();

  if(r>2.2){
   ctx.fillStyle=`rgba(255,218,175,${alpha*.36})`;
   ctx.beginPath();
   ctx.ellipse(x+rx*.24,y+ry*.32,Math.max(.45,rx*.14),Math.max(.55,ry*.16),.4,0,Math.PI*2);
   ctx.fill();
  }
 };

 function draw(now){
  const t=(now-start)/1000;
  ctx.clearRect(0,0,w,h);

  // Hold droplets on the blurred screen until t = 3.70s, then fade them completely out by t = 5.45s
  const evapRaw=Math.max(0,Math.min(1,1-(t-3.70)/1.75));
  const evap=evapRaw*evapRaw*(3-2*evapRaw);
  if(evap<=0){
   if(sprayCleanup){sprayCleanup();sprayCleanup=null;}
   return;
  }

  // Soft golden-rose nozzle flash & mist bloom
  if(t<1.05){
   const burst=(1-t/1.05);
   const bloom=ctx.createRadialGradient(ox,oy,0,ox,oy,Math.max(w,h)*.5*(.22+t*1.05));
   bloom.addColorStop(0,`rgba(255,242,226,${.38*burst})`);
   bloom.addColorStop(.35,`rgba(240,165,155,${.2*burst})`);
   bloom.addColorStop(1,'rgba(240,165,155,0)');
   ctx.fillStyle=bloom;
   ctx.fillRect(0,0,w,h);
  }

  // High-speed directional spray streaks
  if(t<.72){
   for(const s of streaks){
    const age=t-s.delay;
    if(age<0||age>.46)continue;
    const p=age/.46;
    const d1=s.speed*age;
    const d0=Math.max(0,d1-s.len*(1-p*.4));
    const x0=ox+Math.cos(s.angle)*d0,y0=oy+Math.sin(s.angle)*d0;
    const x1=ox+Math.cos(s.angle)*d1,y1=oy+Math.sin(s.angle)*d1;
    const g=ctx.createLinearGradient(x0,y0,x1,y1);
    g.addColorStop(0,'rgba(255,245,238,0)');
    g.addColorStop(1,`rgba(255,240,230,${s.alpha*(1-p)})`);
    ctx.strokeStyle=g;ctx.lineWidth=s.width;
    ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
   }
  }

  // Volumetric mist puffs hanging in front of the lens
  for(const p of plumes){
   const age=t-p.delay;
   if(age<0)continue;
   const expand=Math.min(1,age/.75);
   const ease=1-Math.pow(1-expand,3);
   const cx=ox+(p.tx-ox)*ease;
   const cy=oy+(p.ty-oy)*ease;
   const cr=14+p.maxR*ease;
   const mistFade=Math.max(0,1-Math.max(0,age-1.4)/2.8)*evap;
   const a=p.alpha*mistFade;
   if(a<=.002)continue;
   const g=ctx.createRadialGradient(cx,cy,0,cx,cy,cr);
   const tint=p.warmth>.5?'255,234,220':'245,195,188';
   g.addColorStop(0,`rgba(${tint},${a})`);
   g.addColorStop(.5,`rgba(${tint},${a*.42})`);
   g.addColorStop(1,`rgba(${tint},0)`);
   ctx.fillStyle=g;
   ctx.beginPath();ctx.arc(cx,cy,cr,0,Math.PI*2);ctx.fill();
  }

  // Liquid droplets flying onto the glass and clinging with subtle surface tension
  const evapScale=.74+.26*evap;
  for(const d of drops){
   const age=t-d.delay;
   if(age<0)continue;
   const prog=Math.min(1,age/d.flight);
   const ease=1-Math.pow(1-prog,2.6);
   const x=ox+(d.tx-ox)*ease;
   const y=oy+(d.ty-oy)*ease;
   const postImpact=Math.max(0,age-d.flight);
   const impactPop=postImpact<.18?(1+.24*Math.sin((postImpact/.18)*Math.PI)):1;
   const r=d.r*(.35+.65*ease)*impactPop*evapScale;
   const a=d.alpha*Math.min(1,age/.1)*evap;
   drawBead(x,y,r,d.squashX,d.squashY,a);
  }

  // Gravity rivulets running down the wet glass
  for(const dr of drips){
   const age=t-dr.startT;
   if(age<0)continue;
   const dist=dr.speed*age+7*age*age;
   const cy=dr.y+dist;
   if(cy-60>h)continue;
   const cx=dr.x+Math.sin(age*2.1+dr.wobble)*3.5;
   const tailLen=Math.min(82,dist*.85);
   const a=dr.alpha*Math.min(1,age/.3)*evap;
   if(tailLen>3){
    const tg=ctx.createLinearGradient(cx,cy-tailLen,cx,cy);
    tg.addColorStop(0,'rgba(255,240,232,0)');
    tg.addColorStop(.65,`rgba(255,232,222,${a*.22})`);
    tg.addColorStop(1,`rgba(255,244,236,${a*.45})`);
    ctx.strokeStyle=tg;ctx.lineWidth=dr.r*.52;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(dr.x,Math.max(dr.y,cy-tailLen));ctx.quadraticCurveTo(cx-2,cy-tailLen*.45,cx,cy);ctx.stroke();
   }
   drawBead(cx,cy,dr.r*evapScale,.9,1.15,a);
  }

  if(t<5.55){
   sprayFrame=requestAnimationFrame(draw);
  }else{
   if(sprayCleanup){sprayCleanup();sprayCleanup=null;}
  }
 }
 cancelAnimationFrame(sprayFrame);
 sprayFrame=requestAnimationFrame(draw);
}

function startIntroSequence(){
 const el=$('#intro'),bottle=$('#intro-bottle'),nozzle=$('#intro-nozzle');
 if(!el)return;
 clearIntroRun();
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){
  el.classList.add('gone');
  document.body.classList.remove('intro-active','intro-revealing');
  return;
 }
 el.classList.remove('gone','poised','spraying','blurred','fading','revealing');
 bottle?.classList.remove('pressing','flash');
 document.body.classList.remove('intro-revealing');
 document.body.classList.add('intro-active');

 // 1. Bottle glides forward slightly and holds poised
 introTimers.push(setTimeout(()=>el.classList.add('poised'),750));
 // 2. Actuator presses & perfume sprays directly at the screen
 introTimers.push(setTimeout(()=>{
  bottle?.classList.add('pressing','flash');
  el.classList.add('spraying');
  const rect=nozzle?.getBoundingClientRect();
  const ox=rect&&rect.width?(rect.left+rect.width/2):innerWidth*.5;
  const oy=rect&&rect.height?(rect.top+rect.height/2):innerHeight*.36;
  runLensSpray(ox,oy);
 },1250));
 introTimers.push(setTimeout(()=>bottle?.classList.remove('pressing'),1480));
 // 3. Screen blurs behind the mist and droplets while site stays hidden
 introTimers.push(setTimeout(()=>el.classList.add('blurred'),1550));
 // 4. Bottle silhouette fades away completely while droplets glisten and evaporate (by ~6.70s)
 introTimers.push(setTimeout(()=>el.classList.add('fading'),4650));
 // 5. Only AFTER drops have completely faded (6.75s), reveal the landing page
 introTimers.push(setTimeout(()=>{
  el.classList.add('revealing');
  document.body.classList.add('intro-revealing');
 },6750));
 // 6. Finish cleanly once reveal transition settles
 introTimers.push(setTimeout(()=>finishIntro(false),8250));
}

function intro(){
 const el=$('#intro');
 if(!el)return;
 const hash=location.hash.replace('#','');
 if(hash&&hash!=='home'){
  el.classList.add('gone');
  return;
 }
 startIntroSequence();
}

function finishIntro(immediate=false){
 const el=$('#intro');
 if(!el)return;
 clearIntroRun();
 if(immediate){
  document.body.classList.remove('intro-active','intro-revealing');
  el.classList.remove('poised','spraying','blurred','fading','revealing');
  el.classList.add('gone');
  return;
 }
 el.classList.add('gone');
 introTimers.push(setTimeout(()=>{
  document.body.classList.remove('intro-active','intro-revealing');
  el.classList.remove('poised','spraying','blurred','fading','revealing');
 },700));
}

function replayIntro(){
 if(!$('#page-home').classList.contains('active'))go('home');
 window.scrollTo({top:0,behavior:'instant'});
 startIntroSequence();
}
// Global interactions
document.addEventListener('click',e=>{
 const authTab=e.target.closest('[data-auth-tab]');if(authTab){switchAuthTab(authTab.dataset.authTab);return}
 const pwToggle=e.target.closest('[data-toggle-pw]');if(pwToggle){const input=pwToggle.previousElementSibling;if(input){const show=input.type==='password';input.type=show?'text':'password';pwToggle.textContent=show?'HIDE':'SHOW';}return}
 const replayOrd=e.target.closest('[data-replay-order]');if(replayOrd){const found=orderHistory.find(o=>o.order===replayOrd.dataset.replayOrder);if(found){hydrateSuccess(found,true);go('success');}return}
 const goBtn=e.target.closest('[data-go],[data-page]');if(goBtn){e.preventDefault();go(goBtn.dataset.go||goBtn.dataset.page);return}
 const prod=e.target.closest('[data-product]');if(prod){openProduct(prod.dataset.product);return}
 const addBtn=e.target.closest('[data-add]');if(addBtn){add(addBtn.dataset.add);return}
 const wish=e.target.closest('[data-wish]');if(wish){toggleWish(wish.dataset.wish);return}
 const qty=e.target.closest('[data-qty]');if(qty){const row=cart.find(x=>x.id===qty.dataset.qty);row.qty+=Number(qty.dataset.delta);if(row.qty<=0)cart=cart.filter(x=>x!==row);persist();return}
 const rem=e.target.closest('[data-remove]');if(rem){cart=cart.filter(x=>x.id!==rem.dataset.remove);persist();return}
 if(e.target.closest('[data-close-modal]'))$('#quick-modal').classList.remove('open');
});
$('#bag-open').onclick=()=>drawer(true);$('#bag-close').onclick=$('#continue-shopping').onclick=()=>drawer(false);$('#drawer-backdrop').onclick=()=>drawer(false);$('#checkout-btn').onclick=()=>{drawer(false);if(cart.length)go('checkout');else toast('Your bag is empty')};$('#filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;$$('.filter').forEach(x=>x.classList.toggle('active',x===b));renderProducts()};$('#sort-select').onchange=renderProducts;$('#menu-toggle').onclick=()=>$('#main-nav').classList.toggle('open');$('#search-toggle').onclick=()=>{$('#search-panel').classList.toggle('open');$('#search-input').focus()};$('#search-close').onclick=()=>$('#search-panel').classList.remove('open');$('#search-input').oninput=e=>{const q=e.target.value.toLowerCase();const matches=products.filter(p=>(p.name+p.notes+p.desc).toLowerCase().includes(q));$('#search-results').innerHTML=q?matches.map(p=>`<button data-product="${p.id}">${p.name}<span>${money(p.price)}</span></button>`).join(''):'<small>Try “amber”, “rose” or “musk”.</small>'};$('#checkout-form').onsubmit=orderSubmit;$('#signin-form').onsubmit=signinSubmit;$('#register-form').onsubmit=registerSubmit;$('#signout-btn').onclick=()=>{saveUserSession(null);toast('You have signed out')};$('#forgot-pw-btn').onclick=()=>{$('#signin-feedback').textContent='Password reset is simulated in this demo — create a new account anytime.'};$('#replay-fulfill').onclick=()=>{if(lastDisplayedOrder)playFulfillmentAnimation(lastDisplayedOrder.details?.city)};$('#contact-form').onsubmit=e=>{e.preventDefault();e.target.reset();$('#contact-feedback').textContent='Thank you — your message has been received in this demo.'};$('#newsletter-form').onsubmit=e=>{e.preventDefault();e.target.reset();$('#newsletter-feedback').textContent='You’re on the list. Stay curious.'};$('#skip-intro').onclick=()=>finishIntro(true);if($('#replay-intro'))$('#replay-intro').onclick=replayIntro;
renderProducts();updateBag();updateAccountUI();
const initialHash=location.hash.replace('#','');
if(initialHash&&initialHash!=='home'&&$(`#page-${initialHash}`))go(initialHash);
intro();reveal();
