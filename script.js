const products=[
{id:'noir',name:'Noir Édition',tag:'THE NIGHT TREASURE',price:2499,size:'50 ml',family:'warm',occasion:'evening',intensityBand:'bold',badge:'SIGNATURE',mood:'The art of intrigue',moodKey:'evening',notes:'Saffron · Rose · Smoked woods',top:'Kashmiri Saffron · Pink Pepper',heart:'Velvet Damask Rose · Incense',base:'Smoked Agarwood · Dark Amber',longevity:'10+ hrs',sillage:'Enveloping',intensity:90,desc:'A magnetic blend of luminous spice, velvet rose and deep woods. Made for evenings that become stories.',tone:'noir'},
{id:'rose',name:'Rose After Hours',tag:'A ROMANTIC REBELLION',price:1899,size:'50 ml',family:'floral',occasion:'evening',intensityBand:'balanced',badge:'BESTSELLER',mood:'Soft, never ordinary',moodKey:'romance',notes:'Blackcurrant · Damask rose · Musk',top:'Blackcurrant · Crushed Bergamot',heart:'Midnight Damask Rose · Peony',base:'Skin Musk · Soft Patchouli',longevity:'8–9 hrs',sillage:'Moderate',intensity:78,desc:'A midnight rose softened by luminous fruit and a sensual musk finish. A little romance, with an edge.',tone:'rose'},
{id:'amber',name:'Amber Velvet',tag:'WARMTH, REIMAGINED',price:2199,size:'50 ml',family:'warm',occasion:'signature',intensityBand:'balanced',badge:'BESTSELLER',mood:'Your warmest memory',moodKey:'warmth',notes:'Bergamot · Amber · Vanilla',top:'Sicilian Bergamot · Cardamom',heart:'Golden Labdanum · Benzoin',base:'Madagascar Vanilla · Sandalwood',longevity:'9–10 hrs',sillage:'Warm Trail',intensity:84,desc:'Golden amber meets creamy vanilla and a whisper of spice. Comforting, elegant and quietly addictive.',tone:'amber'},
{id:'velvet',name:'Velvet Dawn',tag:'THE FIRST LIGHT',price:1699,size:'50 ml',family:'fresh',occasion:'daytime',intensityBand:'airy',badge:'DAYLIGHT',mood:'A fresh beginning',moodKey:'daylight',notes:'Citrus · Neroli · White musk',top:'Yuzu · Mandarin Blossom',heart:'Tunisian Neroli · White Tea',base:'Clean White Musk · Cedar',longevity:'7–8 hrs',sillage:'Airy & Crisp',intensity:68,desc:'A clean, uplifting composition with sparkling citrus and soft white musk. The feeling of a new day.',tone:'velvet'},
{id:'oud',name:'Oud Nocturne',tag:'DARKER BY NATURE',price:2899,size:'50 ml',family:'woody',occasion:'evening',intensityBand:'bold',badge:'EXTRAIT',mood:'Deeply distinctive',moodKey:'evening',notes:'Cardamom · Oud · Tonka',top:'Black Cardamom · Nutmeg',heart:'Aged Oud · Leather Accord',base:'Roasted Tonka · Vetiver',longevity:'12+ hrs',sillage:'Bold',intensity:95,desc:'Smouldering oud and cardamom wrapped in smooth tonka. Rich, layered and confidently understated.',tone:'oud'},
{id:'bloom',name:'Petal Theory',tag:'A STUDY IN BLOOM',price:1799,size:'50 ml',family:'floral',occasion:'daytime',intensityBand:'airy',badge:'INTIMATE',mood:'A softer statement',moodKey:'romance',notes:'Peony · Jasmine · Cedar',top:'Pear Blossom · Dewy Pear',heart:'White Peony · Night Jasmine',base:'Blonde Cedar · Cashmere Musk',longevity:'8 hrs',sillage:'Intimate',intensity:72,desc:'Airy petals meet delicate jasmine and grounding cedar for an effortless floral signature.',tone:'bloom'},
{id:'saffron',name:'Saffron Dusk',tag:'SPICED GOLDEN HOUR',price:2399,size:'50 ml',family:'warm',occasion:'evening',intensityBand:'bold',badge:'NEW',mood:'Molten twilight warmth',moodKey:'warmth',notes:'Red Saffron · Honey · Labdanum',top:'Kashmiri Saffron · Bitter Almond',heart:'Wild Honey · Golden Osmanthus',base:'Labdanum · Smoked Cedar',longevity:'10 hrs',sillage:'Warm Trail',intensity:88,desc:'Sun-warmed saffron steeped in wild blossom honey and resinous amber. Luminous as dusk settles.',tone:'saffron'},
{id:'neroli',name:'Neroli Meridian',tag:'COASTAL CLARITY',price:1649,size:'50 ml',family:'fresh',occasion:'daytime',intensityBand:'airy',badge:'LIMITED',mood:'Sunlit sea breeze',moodKey:'daylight',notes:'Bergamot · Sea Salt · Vetiver',top:'Calabrian Bergamot · Crushed Mint',heart:'Sea Salt · Orange Blossom',base:'Haitian Vetiver · White Cedar',longevity:'7–8 hrs',sillage:'Crisp & Luminous',intensity:65,desc:'Cool coastal mineral air laced with bitter orange blossom and crisp vetiver.',tone:'neroli'},
{id:'cedar',name:'Cedar Reverie',tag:'SILENT ARCHITECTURE',price:2299,size:'50 ml',family:'woody',occasion:'signature',intensityBand:'balanced',badge:'ATELIER',mood:'Grounded composure',moodKey:'evening',notes:'Atlas Cedar · Fig Leaf · Sandalwood',top:'Green Fig Leaf · Black Pepper',heart:'Atlas Cedar · Smoked Iris',base:'Mysore Sandalwood · Ambergris',longevity:'9+ hrs',sillage:'Tailored',intensity:83,desc:'Dry, sculptural cedarwood softened by green fig leaf and creamy sandalwood for effortless poise.',tone:'cedar'},
{id:'coffret',name:'Discovery Coffret',tag:'5 × 2 ML TRIAL SET',price:699,size:'2 ml × 5',family:'warm',occasion:'signature',intensityBand:'balanced',badge:'DISCOVERY',mood:'Experience five signatures',moodKey:'warmth',notes:'Noir · Amber · Rose · Velvet · Oud',top:'Citrus · Kashmiri Saffron · Bergamot',heart:'Damask Rose · Neroli · Labdanum',base:'Smoked Oud · Vanilla · White Musk',longevity:'8–12 hrs',sillage:'Curated Wardrobe',intensity:82,desc:'Five 2 ml glass atomizers of our signature extraits so you can wear each fragrance across days before choosing your full bottle.',tone:'coffret'},
{id:'trial',name:'Atelier Trial Drop',tag:'2 ML SAMPLE VIAL',price:10,size:'2 ml',family:'warm',occasion:'daytime',intensityBand:'airy',badge:'₹10 TRIAL',mood:'A first whisper',moodKey:'warmth',notes:'Bergamot · Amber · White Musk',top:'Calabrian Bergamot · Pink Pepper',heart:'Golden Amber · Iris',base:'Clean White Musk · Cedar',longevity:'6–8 hrs',sillage:'Intimate',intensity:62,desc:'A 2 ml atelier sample vial crafted so you can experience Meridian Mystics on your skin for ₹10 with complimentary shipping.',tone:'trial'}
];
const FAMILY_LABELS={warm:'WARM & AMBER',floral:'FLORAL',fresh:'FRESH',woody:'WOODY & OUD'};
const OCCASION_LABELS={evening:'Evening & Noir',signature:'All-Day Signature',daytime:'Daytime & Crisp'};
const INTENSITY_LABELS={bold:'Bold Extrait (10+ hrs)',balanced:'Balanced (8–10 hrs)',airy:'Airy & Light (6–8 hrs)'};
const PRICE_LABELS={under2000:'Under ₹2,000','2000-2500':'₹2,000 – ₹2,500',above2500:'₹2,500 & Above'};
const SIZE_MULT={'2 ml':1,'2 ml × 5':1,'30 ml':.72,'50 ml':1,'100 ml':1.55};
const PROMO_CODES={NEWYEAR20:{rate:.20,label:'New Year Sale 20%'},WELCOME10:{rate:.10,label:'Welcome 10%'}};
const UPI_VPA='fitjersey.in@ptyes';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
const unitPrice=(p,size='50 ml')=>Math.round(p.price*(SIZE_MULT[size]||1));
const shippingFee=(itemsList,afterDisc)=>afterDisc>=1499||(itemsList.length>0&&itemsList.every(x=>x.id==='trial'))?0:99;
let cart=JSON.parse(localStorage.getItem('mm_cart_v2')||'[]'),wishlist=JSON.parse(localStorage.getItem('mm_wishlist')||'[]'),activeFilter='all',collectionQuery='',activeOccasion='all',activeIntensity='all',activePrice='all',currentProduct=products[0],selectedSize='50 ml';
let activePromo=(localStorage.getItem('mm_promo')||'').toUpperCase();
if(!PROMO_CODES[activePromo])activePromo='';
let currentUser=null;
let accessToken=null,refreshInFlight=null,authConfig={google_configured:false,google_client_id:''},gisInitialized=false,welcomeGoogleClaim=false;
const API_BASE=(location.protocol.startsWith('http')&&!['4173','5173','3000'].includes(location.port))?'':`http://${location.hostname||'127.0.0.1'}:8000`;
localStorage.removeItem('mm_user');sessionStorage.removeItem('mm_user');localStorage.removeItem('mm_users');
let orderHistory=JSON.parse(localStorage.getItem('mm_orders')||'[]');
let fulfillTimers=[],pendingCheckoutAuth=false,lastDisplayedOrder=JSON.parse(localStorage.getItem('mm_last_order')||'null'),welcomeTimer=0;
function getCookie(name){
 const m=document.cookie.match(new RegExp('(?:^|; )'+name.replace(/([.$?*|{}()[\]\\/+^])/g,'\\$1')+'=([^;]*)'));
 return m?decodeURIComponent(m[1]):'';
}
function mapApiUser(u){
 if(!u)return null;
 return {
  id:u.id,
  email:u.email,
  google_sub:u.google_sub,
  name:u.full_name||u.email.split('@')[0],
  avatar_url:u.avatar_url||'',
  mood:u.signature_mood||'Warm & Amber',
  email_verified:Boolean(u.email_verified)
 };
}
function setAuthSession(user,token=null){
 currentUser=mapApiUser(user);
 if(token!==undefined)accessToken=token;
 updateAccountUI();
 if(currentUser&&accessToken)syncStoreData();
}
async function syncStoreData(){
 if(!accessToken)return;
 try{
  const [wishRes,ordRes]=await Promise.all([
   apiFetch('/api/store/wishlist/'),
   apiFetch('/api/store/orders/')
  ]);
  if(wishRes.ok){
   const wd=await wishRes.json();
   if(Array.isArray(wd.items)){
    wishlist=wd.items;
    localStorage.setItem('mm_wishlist',JSON.stringify(wishlist));
    renderProducts();
    updateAccountUI();
   }
  }
  if(ordRes.ok){
   const od=await ordRes.json();
   if(Array.isArray(od.orders)){
    orderHistory=od.orders.map(o=>({...o,userEmail:currentUser?.email||null}));
    localStorage.setItem('mm_orders',JSON.stringify(orderHistory));
    updateAccountUI();
   }
  }
 }catch{}
}
async function ensureCsrfCookie(){
 if(getCookie('csrftoken'))return;
 try{await fetch(`${API_BASE}/api/auth/csrf/`,{credentials:'include'});}catch{}
}
async function refreshAccessToken(){
 if(refreshInFlight)return refreshInFlight;
 refreshInFlight=(async()=>{
  try{
   await ensureCsrfCookie();
   const csrf=getCookie('csrftoken');
   const headers={'Content-Type':'application/json'};
   if(csrf)headers['X-CSRFToken']=csrf;
   const res=await fetch(`${API_BASE}/api/auth/token/refresh/`,{
    method:'POST',
    credentials:'include',
    headers,
    body:'{}'
   });
   if(!res.ok){
    accessToken=null;
    if(currentUser){currentUser=null;updateAccountUI();}
    return null;
   }
   const data=await res.json();
   accessToken=data.access||null;
   return accessToken;
  }catch{
   return null;
  }finally{
   refreshInFlight=null;
  }
 })();
 return refreshInFlight;
}
async function apiFetch(path,options={}){
 const {retry=true,...fetchOpts}=options;
 const method=(fetchOpts.method||'GET').toUpperCase();
 const headers=new Headers(fetchOpts.headers||{});
 if(fetchOpts.body&&!headers.has('Content-Type'))headers.set('Content-Type','application/json');
 if(accessToken&&!headers.has('Authorization'))headers.set('Authorization',`Bearer ${accessToken}`);
 if(!['GET','HEAD','OPTIONS','TRACE'].includes(method)){
  await ensureCsrfCookie();
  const csrf=getCookie('csrftoken');
  if(csrf)headers.set('X-CSRFToken',csrf);
 }
 const res=await fetch(`${API_BASE}${path}`,{
  ...fetchOpts,
  method,
  headers,
  credentials:'include'
 });
 if(res.status===401&&retry&&path!=='/api/auth/token/refresh/'&&path!=='/api/auth/google/'){
  const newToken=await refreshAccessToken();
  if(newToken){
   return apiFetch(path,{...options,retry:false});
  }
 }
 return res;
}
function persist(){localStorage.setItem('mm_cart_v2',JSON.stringify(cart));localStorage.setItem('mm_wishlist',JSON.stringify(wishlist));updateBag()}
function applyPromoCode(raw,silent=false){
 const code=String(raw||'').trim().toUpperCase();
 if(!code){
  activePromo='';localStorage.removeItem('mm_promo');
  updateBag();if($('#page-checkout').classList.contains('active'))renderCheckout();
  return true;
 }
 if(!PROMO_CODES[code]){
  if(!silent)toast('Try code NEWYEAR20 (20% off) or WELCOME10 (10% off)');
  return false;
 }
 activePromo=code;
 localStorage.setItem('mm_promo',code);
 updateBag();
 if($('#page-checkout').classList.contains('active'))renderCheckout();
 if(!silent)toast(`${code} applied — ${PROMO_CODES[code].label} off!`);
 return true;
}
function discountAmount(sub){
 const p=PROMO_CODES[activePromo];
 return p?Math.round(sub*p.rate):0;
}
function setAuthFeedback(msg,isError=false){
 const el=$('#google-auth-feedback');
 if(!el)return;
 el.textContent=msg||'';
 el.style.color=isError?'#ff8f95':'var(--gold)';
}
function setAuthLoading(loading){
 const loader=$('#google-auth-loading'),slot=$('#google-signin-btn');
 if(loader)loader.hidden=!loading;
 if(slot)slot.style.opacity=loading?'.45':'1';
 if(slot)slot.style.pointerEvents=loading?'none':'auto';
}
async function handleGoogleCredentialResponse(response){
 const idToken=response?.credential;
 if(!idToken){
  setAuthFeedback('Google Sign-In was cancelled or returned no credential.',true);
  return;
 }
 setAuthFeedback('');
 setAuthLoading(true);
 try{
  const res=await apiFetch('/api/auth/google/',{
   method:'POST',
   body:JSON.stringify({id_token:idToken})
  });
  const data=await res.json().catch(()=>({}));
  if(!res.ok){
   setAuthFeedback(data.detail||'Unable to complete Google Sign-In. Please try again.',true);
   toast(data.detail||'Google Sign-In failed');
   return;
  }
  setAuthSession(data.user,data.access);
  if(welcomeGoogleClaim){
   welcomeGoogleClaim=false;
   localStorage.setItem('mm_welcome_done','1');
   applyPromoCode('WELCOME10',true);
   closeWelcomeModal(false);
   toast(`Welcome, ${currentUser.name.split(/\s+/)[0]}! WELCOME10 (10% off) applied.`);
  }else{
   toast(data.created?`Welcome to Meridian Mystics, ${currentUser.name.split(/\s+/)[0]}`:`Welcome back, ${currentUser.name.split(/\s+/)[0]}`);
  }
  if(pendingCheckoutAuth){pendingCheckoutAuth=false;go('checkout');}
 }catch{
  setAuthFeedback('Could not reach the Meridian authentication server. Ensure Django is running.',true);
  toast('Authentication server unavailable');
 }finally{
  setAuthLoading(false);
 }
}
function renderGoogleButtons(){
 const slot=$('#google-signin-btn'),welcomeSlot=$('#welcome-google-btn'),notice=$('#google-config-notice');
 const welcomeGo=$('#welcome-go-login');
 if(!authConfig.google_configured||!authConfig.google_client_id){
  if(notice)notice.hidden=false;
  if(slot)slot.innerHTML='';
  if(welcomeSlot)welcomeSlot.innerHTML='';
  if(welcomeGo)welcomeGo.hidden=false;
  return;
 }
 if(notice)notice.hidden=true;
 if(typeof window.google==='undefined'||!window.google?.accounts?.id)return;
 if(!gisInitialized){
  window.google.accounts.id.initialize({
   client_id:authConfig.google_client_id,
   callback:handleGoogleCredentialResponse,
   cancel_on_tap_outside:true,
   ux_mode:'popup'
  });
  gisInitialized=true;
 }
 if(slot){
  slot.innerHTML='';
  window.google.accounts.id.renderButton(slot,{
   theme:'filled_black',
   size:'large',
   shape:'pill',
   text:'continue_with',
   width:280
  });
 }
 if(welcomeSlot){
  welcomeSlot.innerHTML='';
  window.google.accounts.id.renderButton(welcomeSlot,{
   theme:'filled_black',
   size:'large',
   shape:'pill',
   text:'signin_with',
   width:260
  });
  if(welcomeGo)welcomeGo.hidden=true;
 }
}
async function initGoogleAuth(){
 try{
  const cfgRes=await fetch(`${API_BASE}/api/auth/config/`,{credentials:'include'});
  if(cfgRes.ok)authConfig=await cfgRes.json();
 }catch{}
 renderGoogleButtons();
 if(!gisInitialized&&authConfig.google_configured){
  let tries=0;
  const poll=setInterval(()=>{
   tries++;
   if(window.google?.accounts?.id||tries>25){
    clearInterval(poll);
    renderGoogleButtons();
   }
  },200);
 }
 // Restore active session cleanly via /api/auth/session/ (200 OK even for guests)
 try{
  const sessRes=await fetch(`${API_BASE}/api/auth/session/`,{credentials:'include'});
  if(sessRes.ok){
   const sess=await sessRes.json();
   if(sess.authenticated&&sess.access&&sess.user){
    setAuthSession(sess.user,sess.access);
   }
  }
 }catch{}
}
async function logoutUser(){
 try{
  if(accessToken){
   await apiFetch('/api/auth/logout/',{method:'POST',body:'{}'});
  }
 }catch{}
 if(window.google?.accounts?.id)window.google.accounts.id.disableAutoSelect?.();
 accessToken=null;
 currentUser=null;
 updateAccountUI();
 toast('You have signed out');
}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2400)}
const BOTTLE_LABELS={rose:['ROSE','COLLECTION'],amber:['AMBER','COLLECTION'],velvet:['VELVET','COLLECTION'],oud:['OUD','COLLECTION'],bloom:['PETAL','COLLECTION'],saffron:['SAFFRON','COLLECTION'],neroli:['NEROLI','COLLECTION'],cedar:['CEDAR','COLLECTION'],coffret:['DISCOVERY','COFFRET'],trial:['TRIAL','DROP'],noir:['NOIR','ÉDITION']};
function bottleFigure(tone='noir'){const [a,b]=BOTTLE_LABELS[tone]||BOTTLE_LABELS.noir;return `<div class="mini-bottle ${tone}"><div class="mini-cap"></div><div class="mini-neck"></div><div class="mini-body"><div class="mini-label"><small>MERIDIAN MYSTICS</small><b>${a}<br>${b}</b><i>EAU DE PARFUM</i></div></div></div>`}
function bottle(tone='noir',small=false){return `<div class="product-visual ${tone} ${small?'small':''}"><div class="visual-glow"></div>${bottleFigure(tone)}<span class="visual-spark">✦</span></div>`}
function productCard(p){
 const stock=typeof p.stock_qty==='number'?p.stock_qty:50;
 const stockTag=stock===0?'<span class="stock-pill out">OUT OF STOCK</span>':stock<=5?`<span class="stock-pill">ONLY ${stock} LEFT</span>`:'';
 return `<article class="product-card reveal"><button class="quick-view-btn" type="button" data-quick="${p.id}">QUICK VIEW</button><button class="wish ${wishlist.includes(p.id)?'saved':''}" data-wish="${p.id}" aria-label="Save ${p.name}">${wishlist.includes(p.id)?'♥':'♡'}</button><button class="product-open" data-product="${p.id}">${bottle(p.tone)}<span class="card-badge">${p.badge}</span><span class="card-view">DISCOVER ↗</span></button><div class="card-info"><div><span class="card-tag">${p.tag}${stockTag}</span><h3><button data-product="${p.id}">${p.name}</button></h3><p>${p.notes}</p><div class="card-meta-line">${FAMILY_LABELS[p.family]||''} · ${p.longevity}</div></div><b>${money(p.price)}</b></div><button class="quick-add" data-add="${p.id}" ${stock===0?'disabled':''}>${stock===0?'OUT OF STOCK':'ADD TO BAG <span>+</span>'}</button></article>`;
}
function resetCollectionFilters(){
 activeFilter='all';collectionQuery='';activeOccasion='all';activeIntensity='all';activePrice='all';
 if($('#collection-search'))$('#collection-search').value='';
 if($('#collection-search-clear'))$('#collection-search-clear').hidden=true;
 if($('#filter-occasion'))$('#filter-occasion').value='all';
 if($('#filter-intensity'))$('#filter-intensity').value='all';
 if($('#filter-price'))$('#filter-price').value='all';
 $$('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter==='all'));
 renderProducts();
}
function renderProducts(){
 const featured=products.slice(0,3);
 $('#featured-grid').innerHTML=featured.map(productCard).join('');
 $$('[data-count]').forEach(el=>{
  const key=el.dataset.count;
  const n=key==='all'?products.length:products.filter(p=>p.family===key).length;
  el.textContent=`(${n})`;
 });
 const q=collectionQuery.trim().toLowerCase();
 let list=products.filter(p=>{
  if(activeFilter!=='all'&&p.family!==activeFilter)return false;
  if(activeOccasion!=='all'&&p.occasion!==activeOccasion)return false;
  if(activeIntensity!=='all'&&p.intensityBand!==activeIntensity)return false;
  if(activePrice==='under2000'&&p.price>=2000)return false;
  if(activePrice==='2000-2500'&&(p.price<2000||p.price>2500))return false;
  if(activePrice==='above2500'&&p.price<=2500)return false;
  if(q){
   const hay=`${p.name} ${p.tag} ${p.notes} ${p.top} ${p.heart} ${p.base} ${p.mood} ${p.desc} ${FAMILY_LABELS[p.family]||''}`.toLowerCase();
   if(!hay.includes(q))return false;
  }
  return true;
 });
 const sort=$('#sort-select')?.value;
 if(sort==='low')list.sort((a,b)=>a.price-b.price);
 else if(sort==='high')list.sort((a,b)=>b.price-a.price);
 else if(sort==='intensity')list.sort((a,b)=>b.intensity-a.intensity);
 else if(sort==='az')list.sort((a,b)=>a.name.localeCompare(b.name));
 const grid=$('#collection-grid');
 if(grid){
  grid.innerHTML=list.length
   ?list.map(productCard).join('')
   :`<div class="collection-empty"><span>✧</span><h3>No fragrances match those filters.</h3><p>Try clearing one of your refinements or exploring all small-batch scents.</p><button type="button" class="outline-btn" data-reset-filters>RESET ALL FILTERS</button></div>`;
 }
 const countEl=$('#collection-count');
 if(countEl)countEl.textContent=`Showing ${list.length} of ${products.length} fragrances`;
 const chips=[];
 if(activeFilter!=='all')chips.push({type:'family',label:FAMILY_LABELS[activeFilter]});
 if(activeOccasion!=='all')chips.push({type:'occasion',label:OCCASION_LABELS[activeOccasion]});
 if(activeIntensity!=='all')chips.push({type:'intensity',label:INTENSITY_LABELS[activeIntensity]});
 if(activePrice!=='all')chips.push({type:'price',label:PRICE_LABELS[activePrice]});
 if(q)chips.push({type:'query',label:`“${collectionQuery.trim()}”`});
 const chipsEl=$('#active-filter-chips');
 if(chipsEl)chipsEl.innerHTML=chips.map(c=>`<button type="button" class="active-chip" data-clear-chip="${c.type}">${c.label} <span>×</span></button>`).join('');
 const resetBtn=$('#reset-filters-btn');
 if(resetBtn)resetBtn.hidden=chips.length===0;
 reveal();
}
let finderAnimTimer=0,currentMoodKey='evening';
function syncFinderGlider(){
 const glider=$('#finder-glider'),wrap=$('#finder-pills');
 const active=wrap?.querySelector('.finder-pill.active');
 if(!glider||!wrap||!active||!active.offsetWidth){if(glider)glider.style.opacity='0';return;}
 glider.style.opacity='1';
 glider.style.left=active.offsetLeft+'px';
 glider.style.top=active.offsetTop+'px';
 glider.style.width=active.offsetWidth+'px';
 glider.style.height=active.offsetHeight+'px';
}
function renderFinder(moodKey='evening',animate=false){
 currentMoodKey=moodKey;
 $$('#finder-pills .finder-pill').forEach(b=>b.classList.toggle('active',b.dataset.mood===moodKey));
 syncFinderGlider();
 const section=$('#scent-finder');
 if(section)section.dataset.activeMood=moodKey;
 const match=products.find(p=>p.moodKey===moodKey)||products[0];
 const box=$('#finder-result');if(!box)return;
 const markup=`<div class="finder-art"><div class="finder-halo"></div><span class="finder-spark-a">✦</span>${bottleFigure(match.tone)}<span class="finder-spark-b">✧</span></div><div class="finder-copy"><p class="eyebrow">RECOMMENDED FOR YOUR MOOD · ${match.tag}</p><h3>${match.name}</h3><p>${match.desc}</p><div class="finder-note-chips"><span><b>TOP</b>${match.top}</span><span><b>HEART</b>${match.heart}</span><span><b>BASE</b>${match.base}</span></div><div class="finder-stats"><span>LONGEVITY <b>${match.longevity}</b></span><span>SILLAGE <b>${match.sillage}</b></span><span>CONCENTRATION <b>22% EXTRAIT</b></span></div><div class="finder-actions"><button class="primary-btn" data-add="${match.id}">ADD TO BAG — ${money(match.price)} <span>+</span></button><button class="outline-btn" data-product="${match.id}">EXPLORE NOTES ↗</button></div></div>`;
 clearTimeout(finderAnimTimer);
 if(!animate){
  box.innerHTML=markup;
  return;
 }
 box.classList.remove('entering');
 box.classList.add('switching');
 finderAnimTimer=setTimeout(()=>{
  box.innerHTML=markup;
  box.classList.remove('switching');
  void box.offsetWidth;
  box.classList.add('entering');
 },210);
}
function openQuickModal(id){
 const p=products.find(x=>x.id===id);if(!p)return;
 $('#modal-content').innerHTML=`<div class="quick-layout"><div>${bottle(p.tone)}</div><div class="quick-copy"><p class="eyebrow">${p.tag}</p><h2>${p.name}</h2><strong class="detail-price">${money(p.price)}</strong><p>${p.desc}</p><div class="pyramid-grid"><div><small>TOP</small><b>${p.top}</b></div><div><small>HEART</small><b>${p.heart}</b></div><div><small>BASE</small><b>${p.base}</b></div></div><div class="detail-actions"><button class="primary-btn" data-add="${p.id}">ADD TO BAG <span>+</span></button><button class="outline-btn" data-product="${p.id}">FULL DETAILS ↗</button></div></div></div>`;
 $('#quick-modal').classList.add('open');
}
function reveal(){const els=$$('.reveal:not(.seen)');if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('seen'));return}const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('seen');io.unobserve(en.target)}}),{threshold:.05});els.forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.top<innerHeight+40&&r.bottom>-20){e.classList.add('seen');}else{io.observe(e);}})}
let currentPage='home',lastPageBeforeProduct='collection',lastScrollBeforeProduct=0,pageTransTimer=0,cartPopupTimer=0;
const PAGE_LABELS={home:'HOME',collection:'COLLECTION',story:'OUR STORY',contact:'CONTACT',login:'ACCOUNT',checkout:'CHECKOUT',success:'ORDER'};
function syncNavIndicator(link){
 const ind=$('#nav-indicator'),nav=$('#main-nav');
 if(!ind||!nav)return;
 const target=link||nav.querySelector('a.active');
 if(!target||!target.offsetWidth){ind.classList.remove('visible');return;}
 ind.style.left=target.offsetLeft+'px';
 ind.style.width=target.offsetWidth+'px';
 ind.classList.add('visible');
}
function go(page,instantScroll=false,fromPopState=false,restoreY=null){
 if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur?.();
 $('#quick-modal')?.classList.remove('open');
 $('#search-panel')?.classList.remove('open');
 $('#main-nav').classList.remove('open');
 clearTimeout(pageTransTimer);
 const prev=$('.page.active');
 const next=$(`#page-${page}`);
 if(!next)return;
 const shimmer=$('#nav-shimmer');
 if(shimmer){shimmer.classList.remove('run');void shimmer.offsetWidth;shimmer.classList.add('run');}
 if(page==='product'&&currentPage&&currentPage!=='product'){
  lastPageBeforeProduct=currentPage;
  lastScrollBeforeProduct=scrollY;
 }
 currentPage=page;
 $$('[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===page));
 syncNavIndicator();
 const activateNext=()=>{
  $$('.page').forEach(p=>p.classList.remove('active','leaving'));
  next.classList.add('active');
  if(restoreY!==null){
   requestAnimationFrame(()=>window.scrollTo({top:restoreY,behavior:'smooth'}));
  }else{
   window.scrollTo({top:0,behavior:instantScroll?'instant':'smooth'});
  }
  if(page==='home')requestAnimationFrame(()=>syncFinderGlider());
  if(page==='checkout')renderCheckout();
  if(page==='login')updateAccountUI();
  if(page==='success'&&lastDisplayedOrder&&!$('#order-number').textContent)hydrateSuccess(lastDisplayedOrder,false);
  setTimeout(reveal,80);
 };
 if(prev&&prev!==next&&!instantScroll){
  prev.classList.add('leaving');
  prev.classList.remove('active');
  pageTransTimer=setTimeout(activateNext,190);
 }else{
  activateNext();
 }
 if(!fromPopState){
  const targetPath=page==='home'?'/':page==='product'&&currentProduct?`/product/${currentProduct.id}`:`/${page}`;
  if(location.pathname!==targetPath)history.pushState({page,productId:currentProduct?.id||null},'',targetPath);
 }
}
function injectProductJsonLd(p,price){
 const old=document.getElementById('ld-product-schema');
 if(old)old.remove();
 if(!p)return;
 const s=document.createElement('script');
 s.id='ld-product-schema';
 s.type='application/ld+json';
 s.textContent=JSON.stringify({
  '@context':'https://schema.org/',
  '@type':'Product',
  name:p.name,
  description:p.desc,
  brand:{'@type':'Brand',name:'Meridian Mystics'},
  offers:{'@type':'Offer',priceCurrency:'INR',price:String(price),availability:(typeof p.stock_qty==='number'&&p.stock_qty===0)?'https://schema.org/OutOfStock':'https://schema.org/InStock'}
 });
 document.head.appendChild(s);
}
function goBackFromProduct(){
 const target=lastPageBeforeProduct||'collection';
 const y=lastScrollBeforeProduct||0;
 go(target,false,false,y);
}
function openProduct(id,size=null){
 const p=products.find(x=>x.id===id);if(!p)return;
 if(currentPage&&currentPage!=='product'){
  lastPageBeforeProduct=currentPage;
  lastScrollBeforeProduct=scrollY;
 }
 const activeSize=size||p.size||'50 ml';
 const sizeChoices=p.id==='coffret'?['2 ml × 5']:p.id==='trial'?['2 ml']:['30 ml','50 ml','100 ml'];
 currentProduct=p;selectedSize=activeSize;
 const price=unitPrice(p,activeSize);
 const related=products.filter(x=>x.id!==p.id&&x.id!=='coffret').slice(0,3);
 const backLabel=PAGE_LABELS[lastPageBeforeProduct]||'COLLECTION';
 $('#product-detail').innerHTML=`<div class="product-back-bar"><button type="button" class="product-back-btn" data-back-product>← BACK TO ${backLabel}</button></div><div class="detail-art"><div id="detail-gallery-stage">${bottle(p.tone)}</div><div class="detail-gallery-tabs"><button type="button" class="detail-gallery-tab active" data-gallery="bottle">FLACON</button><button type="button" class="detail-gallery-tab" data-gallery="box">KEEPSAKE BOX</button></div></div><div class="detail-copy"><p class="eyebrow">${p.tag}${typeof p.stock_qty==='number'&&p.stock_qty<=5?`<span class="stock-pill ${p.stock_qty===0?'out':''}">${p.stock_qty===0?'OUT OF STOCK':`ONLY ${p.stock_qty} LEFT`}</span>`:''}</p><h1>${p.name.split(' ').slice(0,-1).join(' ')} <em>${p.name.split(' ').slice(-1)}</em></h1><div class="detail-rating" id="detail-rating-line">★★★★★ <span>4.9 · Verified collectors</span></div><strong class="detail-price" id="detail-price">${money(price)}</strong><span class="detail-size">EAU DE PARFUM · ${activeSize}</span><div class="size-row">${sizeChoices.map(s=>`<button type="button" class="size-pill ${s===activeSize?'active':''}" data-pick-size="${s}">${s}</button>`).join('')}</div><p>${p.desc}</p><div class="pyramid-grid"><div><small>TOP NOTES</small><b>${p.top}</b></div><div><small>HEART NOTES</small><b>${p.heart}</b></div><div><small>BASE NOTES</small><b>${p.base}</b></div></div><div class="drydown-timeline"><div class="drydown-head"><span>SCENT EVOLUTION TIMELINE</span><span>${p.longevity}</span></div><div class="drydown-steps"><div class="drydown-step"><small>0–15 MIN · OPENING</small><b>First Impression</b><span>${p.top}</span></div><div class="drydown-step"><small>30–90 MIN · HEART</small><b>The Unfolding</b><span>${p.heart}</span></div><div class="drydown-step"><small>4–12 HRS · DRY-DOWN</small><b>Lasting Memory</b><span>${p.base}</span></div></div></div><div class="meters"><div class="meter-row"><span>LONGEVITY</span><div class="meter-bar"><i style="width:${p.intensity}%"></i></div><b>${p.longevity}</b></div><div class="meter-row"><span>SILLAGE</span><div class="meter-bar"><i style="width:${Math.min(100,p.intensity-6)}%"></i></div><b>${p.sillage}</b></div></div><div class="detail-actions"><button class="primary-btn" id="detail-add-btn" data-add="${p.id}" data-size="${activeSize}" ${p.stock_qty===0?'disabled':''}>${p.stock_qty===0?'OUT OF STOCK':`ADD TO BAG — ${money(price)} <span>+</span>`}</button><button class="wish-large" data-wish="${p.id}">${wishlist.includes(p.id)?'♥ SAVED':'♡ SAVE'}</button></div><p class="shipping-line">✦ Complimentary shipping on orders above ₹1,499 · Code NEWYEAR20 for 20% off</p><button class="back-link" type="button" data-back-product>← BACK TO ${backLabel}</button></div><div class="reviews-section" id="product-reviews-box"><div class="reviews-head"><div><p class="eyebrow">COLLECTOR IMPRESSIONS</p><h2>Verified <em>reviews.</em></h2></div><span id="reviews-summary-badge" class="carousel-counter">LOADING…</span></div><div class="reviews-layout"><div class="reviews-list" id="reviews-list"></div><form class="review-form-card" id="product-review-form"><h3>Share your impression</h3><select name="rating"><option value="5">★★★★★ — 5 / 5</option><option value="4">★★★★☆ — 4 / 5</option><option value="3">★★★☆☆ — 3 / 5</option></select><select name="longevity_note"><option value="10+ hrs">Lasted 10+ hrs</option><option value="8–10 hrs">Lasted 8–10 hrs</option><option value="6–8 hrs">Lasted 6–8 hrs</option></select><textarea name="comment" required minlength="6" maxlength="600" rows="3" placeholder="How did the dry-down feel on your skin?"></textarea><button type="submit" class="outline-btn">POST VERIFIED REVIEW ↗</button><p class="form-note" id="review-feedback"></p></form></div></div><div class="related-section" style="grid-column:1/-1"><h2>You may also <em>adore.</em></h2><div class="product-grid">${related.map(productCard).join('')}</div></div>`;
 injectProductJsonLd(p,price);
 loadProductReviews(p.id);
 go('product');
}
async function loadProductReviews(productId){
 const listEl=$('#reviews-list'),badgeEl=$('#reviews-summary-badge'),ratingLine=$('#detail-rating-line');
 if(!listEl)return;
 try{
  const res=await fetch(`${API_BASE}/api/store/reviews/?product_id=${encodeURIComponent(productId)}`);
  if(!res.ok)throw new Error('err');
  const data=await res.json();
  if(badgeEl)badgeEl.textContent=`${data.average_rating} ★ · ${data.count} ${data.count===1?'REVIEW':'REVIEWS'}`;
  if(ratingLine)ratingLine.innerHTML=`★★★★★ <span>${data.average_rating} · ${data.count?`${data.count} verified reviews`:'Verified collectors'}</span>`;
  listEl.innerHTML=data.reviews.length
   ?data.reviews.map(r=>`<article class="review-item"><div class="review-item-top"><span>${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span><small>${r.longevity_note}</small></div><p>“${r.comment}”</p><small>${r.author.toUpperCase()}${r.verified_buyer?'<span class="verified-buyer-badge">✓ VERIFIED BUYER</span>':' · MEMBER'}</small></article>`).join('')
   :'<div class="member-empty">No member reviews for this fragrance yet. Sign in to share the first impression.</div>';
 }catch{
  if(badgeEl)badgeEl.textContent='4.9 ★';
  listEl.innerHTML='<div class="member-empty">Reviews load when connected to the Meridian server.</div>';
 }
}
function showCartPopup(p,size){
 const pop=$('#cart-popup');
 if(!pop)return;
 $('#cart-popup-bottle').innerHTML=bottleFigure(p.tone);
 $('#cart-popup-name').textContent=p.name;
 $('#cart-popup-meta').textContent=`${size} · ${money(unitPrice(p,size))}`;
 const count=cart.reduce((s,x)=>s+x.qty,0),sub=subtotal(),afterDisc=Math.max(0,sub-discountAmount(sub));
 $('#cart-popup-bag').textContent=`Bag: ${count} ${count===1?'item':'items'} · ${money(afterDisc)}`;
 pop.classList.remove('show');
 void pop.offsetWidth;
 pop.classList.add('show');
 clearTimeout(cartPopupTimer);
 cartPopupTimer=setTimeout(()=>pop.classList.remove('show'),4200);
}
function add(id,size='50 ml',triggerBtn=null){
 const p=products.find(x=>x.id===id);if(!p)return;
 if(typeof p.stock_qty==='number'&&p.stock_qty<=0){toast('This fragrance is currently out of stock');return;}
 const row=cart.find(x=>x.id===id&&(x.size||'50 ml')===size);
 if(typeof p.stock_qty==='number'&&row&&row.qty>=p.stock_qty){toast(`Only ${p.stock_qty} available in stock`);return;}
 if(row)row.qty++;else cart.push({id:p.id,qty:1,size});
 persist();
 const bagBtn=$('#bag-open');
 if(bagBtn){bagBtn.classList.remove('bump');void bagBtn.offsetWidth;bagBtn.classList.add('bump');}
 if(triggerBtn){
  if(!triggerBtn.dataset.origHtml)triggerBtn.dataset.origHtml=triggerBtn.innerHTML;
  triggerBtn.classList.add('added');
  triggerBtn.innerHTML='✓ ADDED TO BAG';
  clearTimeout(triggerBtn._addedTimer);
  triggerBtn._addedTimer=setTimeout(()=>{
   triggerBtn.classList.remove('added');
   if(triggerBtn.dataset.origHtml)triggerBtn.innerHTML=triggerBtn.dataset.origHtml;
  },1200);
 }
 showCartPopup(p,size);
}
async function toggleWish(id){
 wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];
 persist();renderProducts();updateAccountUI();
 if($('#page-product').classList.contains('active'))openProduct(id,selectedSize);
 if(accessToken){
  try{
   const res=await apiFetch('/api/store/wishlist/toggle/',{method:'POST',body:JSON.stringify({product_id:id})});
   if(res.ok){
    const d=await res.json();
    if(Array.isArray(d.items)){wishlist=d.items;persist();renderProducts();updateAccountUI();}
   }
  }catch{}
 }
 toast(wishlist.includes(id)?'Saved to your wishlist':'Removed from wishlist');
}
function subtotal(){return cart.reduce((s,x)=>{const p=products.find(y=>y.id===x.id);return s+(p?unitPrice(p,x.size||'50 ml'):0)*x.qty},0)}
function updateBag(){
 const count=cart.reduce((s,x)=>s+x.qty,0),sub=subtotal(),disc=discountAmount(sub),afterDisc=Math.max(0,sub-disc);
 $('#bag-count').textContent=count;$('#drawer-count').textContent=`(${count})`;
 $('#bag-open')?.classList.toggle('has-items',count>0);
 $('#bag-subtotal').textContent=money(sub);
 const discRow=$('#bag-discount-row');
 if(discRow){
  discRow.hidden=disc<=0;
  if(disc>0){
   $('#bag-discount-label').textContent=`(${activePromo})`;
   $('#bag-discount').textContent=`-${money(disc)}`;
  }
 }
 if($('#bag-promo-input')&&activePromo&&!$('#bag-promo-input').value)$('#bag-promo-input').value=activePromo;
 const fill=$('#shipping-meter-fill');
 if(fill)fill.style.width=Math.min(100,(afterDisc/1499)*100)+'%';
 $('#shipping-message').textContent=afterDisc>=1499?'Your order qualifies for complimentary shipping.':'Add '+money(1499-afterDisc)+' more for complimentary shipping.';
 $('#bag-items').innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);const sz=x.size||'50 ml';const up=unitPrice(p,sz);return `<div class="bag-row">${bottle(p.tone,true)}<div class="bag-row-info"><b>${p.name}</b><small>${sz} · ${money(up)}</small><div class="qty-control"><button data-qty="${p.id}" data-size="${sz}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-size="${sz}" data-delta="1">+</button><button class="remove" data-remove="${p.id}" data-size="${sz}">REMOVE</button></div></div><strong>${money(up*x.qty)}</strong></div>`}).join(''):'<div class="empty-bag"><span>✧</span><h3>Your bag is waiting.</h3><p>Find a fragrance that feels like you.</p><button class="outline-btn" data-go="collection">EXPLORE SCENTS</button></div>';
}
function drawer(open){if(open)$('#cart-popup')?.classList.remove('show');$('#bag-drawer').classList.toggle('open',open);$('#drawer-backdrop').classList.toggle('show',open);document.body.classList.toggle('locked',open)}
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
  const avatar=$('#member-avatar');
  if(avatar){
   if(currentUser.avatar_url){avatar.src=currentUser.avatar_url;avatar.alt=currentUser.name;avatar.hidden=false;}
   else{avatar.hidden=true;}
  }
  const moodSel=$('#member-mood-select');
  if(moodSel)moodSel.value=currentUser.mood||'Warm & Amber';
  const ordersEl=$('#member-orders');
  const myOrders=orderHistory.filter(o=>!o.userEmail||o.userEmail===currentUser.email);
  ordersEl.innerHTML=myOrders.length?myOrders.map(o=>{
   const itemSummary=o.items.map(i=>`${products.find(p=>p.id===i.id)?.name||i.product_name||i.id} × ${i.qty}`).join(', ');
   const st=String(o.status||'dispatched').toUpperCase();
   const canCancel=o.status==='pending_payment'||o.status==='dispatched';
   const canReturn=o.status!=='cancelled'&&!o.return_requested;
   return `<div class="member-order-row"><div><b>${o.order} · ${st}</b><small>${itemSummary}</small><small>${o.details.city}, ${o.details.state} · ${o.details.payment}${o.upi_utr?` (UTR ${o.upi_utr})`:''}</small>${o.return_requested?'<small style="color:var(--gold)">Return requested</small>':''}</div><div class="member-order-meta"><strong>${money(o.details.total)}</strong><div class="order-row-actions"><button class="order-mini-btn" type="button" data-invoice-order="${o.order}">GST INVOICE ⤓</button>${canCancel?`<button class="order-mini-btn danger" type="button" data-cancel-order="${o.order}">CANCEL</button>`:''}${canReturn?`<button class="order-mini-btn" type="button" data-return-order="${o.order}">RETURN</button>`:''}<button class="mini-link-btn" type="button" data-replay-order="${o.order}">DISPATCH ✦</button></div></div></div>`;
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
 $('#signin-form')?.classList.toggle('active',tab==='signin');
 $('#register-form')?.classList.toggle('active',tab==='register');
 if($('#signin-feedback'))$('#signin-feedback').textContent='';
 if($('#register-feedback'))$('#register-feedback').textContent='';
}
async function signinSubmit(e){
 e.preventDefault();
 const fd=new FormData(e.target);
 const email=String(fd.get('email')||'').trim().toLowerCase();
 const password=String(fd.get('password')||'');
 const fb=$('#signin-feedback');
 if(fb)fb.textContent='';
 try{
  const res=await apiFetch('/api/auth/login/',{method:'POST',body:JSON.stringify({email,password})});
  const data=await res.json().catch(()=>({}));
  if(!res.ok){
   if(fb)fb.textContent=data.detail||'Unable to sign in.';
   return;
  }
  e.target.reset();
  setAuthSession(data.user,data.access);
  toast(`Welcome back, ${currentUser.name.split(/\s+/)[0]}`);
  if(pendingCheckoutAuth){pendingCheckoutAuth=false;go('checkout');}
 }catch{
  if(fb)fb.textContent='Could not reach the authentication server.';
 }
}
async function registerSubmit(e){
 e.preventDefault();
 const fd=new FormData(e.target);
 const full_name=String(fd.get('name')||'').trim();
 const email=String(fd.get('email')||'').trim().toLowerCase();
 const password=String(fd.get('password')||'');
 const signature_mood=String(fd.get('mood')||'Warm & Amber');
 const fb=$('#register-feedback');
 if(fb)fb.textContent='';
 try{
  const res=await apiFetch('/api/auth/register/',{
   method:'POST',
   body:JSON.stringify({full_name,email,password,signature_mood})
  });
  const data=await res.json().catch(()=>({}));
  if(!res.ok){
   if(fb)fb.textContent=data.detail||Object.values(data).flat()[0]||'Unable to create account.';
   return;
  }
  e.target.reset();
  setAuthSession(data.user,data.access);
  toast(`Welcome to Meridian Mystics, ${currentUser.name.split(/\s+/)[0]}`);
  if(pendingCheckoutAuth){pendingCheckoutAuth=false;go('checkout');}
 }catch{
  if(fb)fb.textContent='Could not reach the authentication server.';
 }
}
async function welcomeSignupSubmit(e){
 e.preventDefault();
 const fd=new FormData(e.target);
 const full_name=String(fd.get('name')||'').trim();
 const email=String(fd.get('email')||'').trim().toLowerCase();
 const password=String(fd.get('password')||'');
 const fb=$('#welcome-feedback');
 if(fb)fb.textContent='';
 try{
  const res=await apiFetch('/api/auth/register/',{
   method:'POST',
   body:JSON.stringify({full_name,email,password,signature_mood:'Warm & Amber'})
  });
  const data=await res.json().catch(()=>({}));
  if(!res.ok){
   if(fb)fb.textContent=data.detail||Object.values(data).flat()[0]||'Unable to create account.';
   return;
  }
  localStorage.setItem('mm_welcome_done','1');
  applyPromoCode('WELCOME10',true);
  e.target.reset();
  setAuthSession(data.user,data.access);
  closeWelcomeModal(false);
  toast(`Welcome, ${currentUser.name.split(/\s+/)[0]}! WELCOME10 (10% off) is applied.`);
 }catch{
  if(fb)fb.textContent='Could not reach the authentication server.';
 }
}
function renderCheckout(){
 if(!cart.length){toast('Your bag is empty');go('collection');return}
 if(!currentUser){pendingCheckoutAuth=true;toast('Please sign in to proceed to checkout');go('login',true);return}
 $('#checkout-items').innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);const sz=x.size||'50 ml';return `<div class="summary-product"><span>${p.name} (${sz}) × ${x.qty}</span><b>${money(unitPrice(p,sz)*x.qty)}</b></div>`}).join('');
 const sub=subtotal(),disc=discountAmount(sub),afterDisc=Math.max(0,sub-disc),ship=shippingFee(cart,afterDisc),total=afterDisc+ship;
 $('#checkout-subtotal').textContent=money(sub);
 const discRow=$('#checkout-discount-row');
 if(discRow){
  discRow.hidden=disc<=0;
  if(disc>0){
   $('#checkout-discount-label').textContent=`(${activePromo})`;
   $('#checkout-discount').textContent=`-${money(disc)}`;
  }
 }
 if($('#checkout-promo-input')&&activePromo)$('#checkout-promo-input').value=activePromo;
 if($('#checkout-promo-note'))$('#checkout-promo-note').textContent=activePromo?`${activePromo} applied — ${PROMO_CODES[activePromo].label} off!`:'';
 $('#checkout-shipping').textContent=ship?money(ship):'COMPLIMENTARY';
 const gstEl=$('#checkout-gst');
 if(gstEl)gstEl.textContent=money(Math.round(total-(total/1.18)));
 $('#checkout-total').textContent=money(total);
 syncUpiPaymentBox(total);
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
  if(link)link.onclick=()=>{pendingCheckoutAuth=true;go('login');};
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
let upiPollTimer=0;
function stopUpiPolling(){
 if(upiPollTimer){clearInterval(upiPollTimer);upiPollTimer=0;}
}
function syncUpiPaymentBox(totalAmount){
 const form=$('#checkout-form'),box=$('#upi-payment-box'),utrInput=$('#upi-utr-input');
 if(!form||!box)return;
 const method=String(new FormData(form).get('payment')||'UPI');
 const isUpi=method==='UPI';
 box.hidden=!isUpi;
 if(utrInput)utrInput.required=isUpi;
 const amtEl=$('#upi-pay-amount'),qrImg=$('#upi-qr-img'),qrCap=$('#upi-qr-caption');
 if(typeof totalAmount==='number'&&totalAmount>0){
  if(amtEl)amtEl.textContent=money(totalAmount);
  if(qrCap)qrCap.textContent=`EXACT AMOUNT · ${money(totalAmount)}`;
  if(qrImg)qrImg.src=`${API_BASE}/api/store/upi-qr/?amount=${encodeURIComponent(totalAmount.toFixed(2))}`;
 }
 const link=$('#upi-deep-link');
 if(link&&typeof totalAmount==='number'&&totalAmount>0){
  const params=new URLSearchParams({pa:UPI_VPA,pn:'Meridian Mystics',am:totalAmount.toFixed(2),cu:'INR',tn:'Meridian Mystics Order'});
  link.href=`upi://pay?${params.toString()}`;
 }
}
async function checkUpiOrderStatus(record,manual=false){
 const ref=record?.order,email=record?.details?.email;
 if(!ref||!email)return;
 try{
  const res=await fetch(`${API_BASE}/api/store/orders/track/?ref=${encodeURIComponent(ref)}&email=${encodeURIComponent(email)}`);
  if(!res.ok)return;
  const latest=await res.json();
  const updated={...latest,userEmail:currentUser?.email||latest.details?.email||null};
  if(updated.payment_status==='paid'||updated.status==='dispatched'){
   stopUpiPolling();
   localStorage.setItem('mm_last_order',JSON.stringify(updated));
   orderHistory=[updated,...orderHistory.filter(o=>o.order!==updated.order)].slice(0,20);
   localStorage.setItem('mm_orders',JSON.stringify(orderHistory));
   toast('UPI payment confirmed! Packing your order…');
   hydrateSuccess(updated,true,true);
  }else if(manual){
   toast('Still awaiting UPI confirmation from atelier');
  }
 }catch{}
}
function hydrateSuccess(record,animate=true,forceMotion=false){
 stopUpiPolling();
 lastDisplayedOrder=record;
 const order=record.order||'',details=record.details||{},items=record.items||[];
 const pendingPanel=$('#upi-pending-panel'),stage=$('#fulfill-stage'),summary=$('#success-summary');
 const isPendingUpi=(record.payment_status==='pending_verification'||record.status==='pending_payment');
 if(isPendingUpi){
  clearFulfillTimers();
  if(pendingPanel)pendingPanel.hidden=false;
  if(stage)stage.hidden=true;
  if(summary)summary.hidden=true;
  const pNum=$('#upi-pending-order-number'),pDet=$('#upi-pending-details'),pBtn=$('#check-upi-status-btn');
  if(pNum)pNum.textContent=`ORDER REFERENCE · ${order} · UTR ${record.upi_utr||details.upi_utr||'PENDING'}`;
  if(pDet)pDet.innerHTML=`<p>${details.name}<br>${details.address}, ${details.city}, ${details.state} — ${details.pincode}</p><p>UPI (${UPI_VPA}) · ${money(details.total)} · Awaiting Verification</p>`;
  if(pBtn)pBtn.onclick=()=>checkUpiOrderStatus(record,true);
  upiPollTimer=setInterval(()=>checkUpiOrderStatus(record,false),4000);
  return;
 }
 if(pendingPanel)pendingPanel.hidden=true;
 if(stage)stage.hidden=false;
 if(summary)summary.hidden=false;
 const emailNote=$('#success-email-note');
 if(emailNote){
  const confirmedEmail=details.email||currentUser?.email||'';
  emailNote.hidden=!confirmedEmail;
  if(confirmedEmail){
   emailNote.textContent=record.confirmation_sent?`✦ Confirmation email sent to ${confirmedEmail}`:`✦ Order confirmation recorded for ${confirmedEmail}`;
  }
 }
 $('#order-number').textContent=`ORDER REFERENCE · ${order}${record.tracking_code?` · TRACKING ${record.tracking_code}`:''}`;
 $('#success-details').innerHTML=`<p>${details.name}<br>${details.address}, ${details.city}, ${details.state} — ${details.pincode}</p><p>${details.payment}${record.upi_utr?` (UTR ${record.upi_utr})`:''} · ${money(details.total)}</p>${details.gift_note?`<p><em>Gift note: “${details.gift_note}”</em></p>`:''}`;
 const dest=$('#dispatch-dest');
 if(dest)dest.textContent=(details.city||'YOUR DOOR').toUpperCase();
 const primary=products.find(p=>p.id===items?.[0]?.id)||products[0];
 const totalCount=(items||[]).reduce((s,i)=>s+i.qty,0);
 const packItem=$('#pack-item');
 if(packItem){
  packItem.innerHTML=bottleFigure(primary.tone)+(totalCount>1?`<span class="pack-item-badge">×${totalCount}</span>`:'');
 }
 if(animate){
  requestAnimationFrame(()=>requestAnimationFrame(()=>playFulfillmentAnimation(details.city,forceMotion)));
 }else{
  clearFulfillTimers();
  const stage=$('#fulfill-stage'),summary=$('#success-summary');
  stage?.classList.remove('phase-boxing','phase-closing','phase-dispatching');
  stage?.classList.add('phase-done');
  $('#fulfill-status-text').textContent=`04 · DISPATCHED TO ${(details.city||'YOUR DOOR').toUpperCase()}`;
  setFulfillStep(4);
  summary?.classList.add('ready');
 }
}
function playFulfillmentAnimation(city='YOUR DOOR',forceMotion=false){
 clearFulfillTimers();
 const stage=$('#fulfill-stage'),summary=$('#success-summary'),status=$('#fulfill-status-text');
 if(!stage||!summary)return;
 if(forceMotion)document.body.classList.add('force-motion');
 const reduced=!forceMotion&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
async function orderSubmit(e){
 e.preventDefault();
 if(!cart.length){go('collection');return}
 if(!currentUser||!accessToken){
  pendingCheckoutAuth=true;
  toast('Please sign in to place your order');
  go('login');
  return;
 }
 const form=new FormData(e.target);
 const orderedItems=cart.map(x=>({id:x.id,size:x.size||'50 ml',qty:x.qty}));
 const payload={
  name:String(form.get('name')||'').trim(),
  email:String(form.get('email')||'').trim(),
  phone:String(form.get('phone')||'').trim(),
  address:String(form.get('address')||'').trim(),
  city:String(form.get('city')||'').trim(),
  state:String(form.get('state')||'').trim(),
  pincode:String(form.get('pincode')||'').trim(),
  payment:String(form.get('payment')||'UPI'),
  upi_utr:String(form.get('upi_utr')||'').trim(),
  promo:activePromo||'',
  gift_note:String(form.get('gift_note')||'').trim(),
  items:orderedItems
 };
 if(payload.payment==='UPI'&&payload.upi_utr.length<6){
  toast('Please enter your UPI transaction / UTR reference ID after paying');
  $('#upi-utr-input')?.focus();
  return;
 }
 let record=null;
 try{
  const res=await apiFetch('/api/store/orders/',{method:'POST',body:JSON.stringify(payload)});
  if(res.ok){
   const saved=await res.json();
   record={...saved,userEmail:currentUser?.email||saved.details?.email||null};
  }else{
   const err=await res.json().catch(()=>({}));
   const msg=err.upi_utr?.[0]||err.detail||'Unable to place order. Please check your details.';
   toast(msg);
   return;
  }
 }catch{
  toast('Network error while submitting order. Please try again.');
  return;
 }
 localStorage.setItem('mm_last_order',JSON.stringify(record));
 orderHistory.unshift(record);
 orderHistory=orderHistory.slice(0,20);
 localStorage.setItem('mm_orders',JSON.stringify(orderHistory));
 cart=[];persist();e.target.reset();
 go('success',true);
 hydrateSuccess(record,true,true);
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
  w=Math.max(canvas.clientWidth||0,document.documentElement.clientWidth||0,innerWidth||0);
  h=Math.max(canvas.clientHeight||0,document.documentElement.clientHeight||0,innerHeight||0);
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
   speed:24+Math.random()*36,
   startT:.65+Math.random()*.65,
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

  // Hold droplets on the blurred screen until t = 2.05s, then fade them completely out by t = 3.20s
  const evapRaw=Math.max(0,Math.min(1,1-(t-2.05)/1.15));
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
   const mistFade=Math.max(0,1-Math.max(0,age-.8)/1.8)*evap;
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

  if(t<3.30){
   sprayFrame=requestAnimationFrame(draw);
  }else{
   if(sprayCleanup){sprayCleanup();sprayCleanup=null;}
  }
 }
 cancelAnimationFrame(sprayFrame);
 sprayFrame=requestAnimationFrame(draw);
}

function startIntroSequence(forceMotion=false){
 const el=$('#intro'),bottle=$('#intro-bottle'),nozzle=$('#intro-nozzle');
 if(!el)return;
 clearIntroRun();
 if(forceMotion)document.body.classList.add('force-motion');
 const reduced=!forceMotion&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
 introTimers.push(setTimeout(()=>el.classList.add('poised'),450));
 // 2. Actuator presses & perfume sprays directly at the screen
 introTimers.push(setTimeout(()=>{
  bottle?.classList.add('pressing','flash');
  el.classList.add('spraying');
  const rect=nozzle?.getBoundingClientRect();
  const ox=rect&&rect.width?(rect.left+rect.width/2):innerWidth*.5;
  const oy=rect&&rect.height?(rect.top+rect.height/2):innerHeight*.36;
  runLensSpray(ox,oy);
 },820));
 introTimers.push(setTimeout(()=>bottle?.classList.remove('pressing'),1020));
 // 3. Screen blurs behind the mist and droplets while site stays hidden
 introTimers.push(setTimeout(()=>el.classList.add('blurred'),1080));
 // 4. Bottle silhouette fades away completely while droplets glisten and evaporate
 introTimers.push(setTimeout(()=>el.classList.add('fading'),2750));
 // 5. After drops have evaporated (~4.02s), reveal the landing page
 introTimers.push(setTimeout(()=>{
  el.classList.add('revealing');
  document.body.classList.add('intro-revealing');
 },4050));
 // 6. Finish cleanly once reveal transition settles
 introTimers.push(setTimeout(()=>finishIntro(false),4950));
}

function openWelcomeModal(force=false){
 if(!force){
  if(currentUser||localStorage.getItem('mm_welcome_done')||sessionStorage.getItem('mm_welcome_dismissed'))return;
  if(!$('#page-home')?.classList.contains('active'))return;
 }
 $('#welcome-feedback').textContent='';
 welcomeGoogleClaim=true;
 renderGoogleButtons();
 $('#welcome-modal')?.classList.add('open');
}
function closeWelcomeModal(dismiss=true){
 welcomeGoogleClaim=false;
 $('#welcome-modal')?.classList.remove('open');
 if(dismiss)sessionStorage.setItem('mm_welcome_dismissed','1');
}
function scheduleWelcomePopup(delay=750){
 clearTimeout(welcomeTimer);
 welcomeTimer=setTimeout(()=>openWelcomeModal(false),delay);
}

function initHeroEmbers(){
 const canvas=$('#hero-embers'),ctx=canvas?.getContext('2d');
 if(!canvas||!ctx)return;
 let w=0,h=0,dpr=1;
 const particles=[];
 const resize=()=>{
  dpr=Math.min(window.devicePixelRatio||1,2);
  w=canvas.parentElement?.clientWidth||innerWidth;
  h=canvas.parentElement?.clientHeight||innerHeight;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
 };
 resize();
 window.addEventListener('resize',resize,{passive:true});
 for(let i=0;i<34;i++){
  particles.push({
   x:Math.random()*w,y:Math.random()*h,
   r:.8+Math.random()*2.2,
   vx:(Math.random()-.5)*.28,
   vy:-.18-Math.random()*.45,
   a:.18+Math.random()*.45,
   gold:Math.random()>.38,
   phase:Math.random()*Math.PI*2
  });
 }
 function tick(now){
  ctx.clearRect(0,0,w,h);
  if($('#page-home')?.classList.contains('active')&&!document.body.classList.contains('intro-active')){
   const t=now*.001;
   for(const p of particles){
    p.x+=p.vx+Math.sin(t+p.phase)*.15;
    p.y+=p.vy;
    if(p.y<-10){p.y=h+10;p.x=Math.random()*w;}
    if(p.x<-10)p.x=w+10;if(p.x>w+10)p.x=-10;
    const pulse=.6+.4*Math.sin(t*1.8+p.phase);
    ctx.fillStyle=p.gold?`rgba(233,199,139,${p.a*pulse})`:`rgba(255,140,145,${p.a*pulse})`;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
   }
  }
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
}

const CAROUSEL_IDS=['noir','amber','rose','oud','velvet'];
let carouselIndex=0,carouselTimer=0;
function setCarouselSlide(nextIdx){
 const slides=$$('#carousel-track .carousel-slide');
 const dots=$$('#carousel-dots .carousel-dot');
 if(!slides.length)return;
 carouselIndex=(nextIdx+slides.length)%slides.length;
 const track=$('#carousel-track');
 if(track)track.style.transform=`translateX(-${carouselIndex*100}%)`;
 slides.forEach((s,i)=>s.classList.toggle('active',i===carouselIndex));
 dots.forEach((d,i)=>{
  d.classList.remove('active');
  if(i===carouselIndex){void d.offsetWidth;d.classList.add('active');}
 });
 const counter=$('#carousel-counter');
 if(counter)counter.textContent=`${String(carouselIndex+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
}
function resetCarouselAuto(){
 clearInterval(carouselTimer);
 carouselTimer=setInterval(()=>{
  if($('#page-home')?.classList.contains('active')&&!document.body.classList.contains('intro-active')){
   setCarouselSlide(carouselIndex+1);
  }
 },6000);
}
function initHomeCarousel(){
 const track=$('#carousel-track'),dots=$('#carousel-dots'),viewport=$('#carousel-viewport'),section=$('#home-carousel-section');
 if(!track||!dots)return;
 const items=CAROUSEL_IDS.map(id=>products.find(p=>p.id===id)).filter(Boolean);
 track.innerHTML=items.map((p,idx)=>{
  const parts=p.name.split(' ');
  const first=parts.slice(0,-1).join(' ');
  const last=parts.slice(-1)[0];
  return `<article class="carousel-slide ${idx===0?'active':''}">
   <div class="carousel-slide-art ${p.tone}">
    <span class="carousel-slide-tag">0${idx+1} · ${p.badge}</span>
    ${bottleFigure(p.tone)}
   </div>
   <div class="carousel-slide-copy">
    <p class="eyebrow">${p.tag}</p>
    <h3>${first?first+' ':''}<em>${last}</em></h3>
    <p>${p.desc}</p>
    <div class="carousel-specs">
     <div><small>TOP</small><b>${p.top}</b></div>
     <div><small>HEART</small><b>${p.heart}</b></div>
     <div><small>LONGEVITY</small><b>${p.longevity}</b></div>
    </div>
    <div class="carousel-actions">
     <button type="button" class="primary-btn" data-add="${p.id}">ADD TO BAG — ${money(p.price)} <span>+</span></button>
     <button type="button" class="outline-btn" data-product="${p.id}">DISCOVER SCENT ↗</button>
    </div>
   </div>
  </article>`;
 }).join('');
 dots.innerHTML=items.map((p,idx)=>`<button type="button" class="carousel-dot ${idx===0?'active':''}" data-carousel-dot="${idx}" aria-label="Show ${p.name}"></button>`).join('');
 $('#carousel-prev')?.addEventListener('click',()=>{setCarouselSlide(carouselIndex-1);resetCarouselAuto();});
 $('#carousel-next')?.addEventListener('click',()=>{setCarouselSlide(carouselIndex+1);resetCarouselAuto();});
 dots.addEventListener('click',e=>{
  const d=e.target.closest('[data-carousel-dot]');
  if(!d)return;
  setCarouselSlide(Number(d.dataset.carouselDot));
  resetCarouselAuto();
 });
 section?.addEventListener('pointerenter',()=>clearInterval(carouselTimer));
 section?.addEventListener('pointerleave',resetCarouselAuto);
 let dragStartX=null;
 viewport?.addEventListener('pointerdown',e=>{dragStartX=e.clientX;});
 viewport?.addEventListener('pointerup',e=>{
  if(dragStartX===null)return;
  const dx=e.clientX-dragStartX;
  dragStartX=null;
  if(Math.abs(dx)>45){setCarouselSlide(carouselIndex+(dx<0?1:-1));resetCarouselAuto();}
 });
 setCarouselSlide(0);
 resetCarouselAuto();
}
const STORY_CHAPTERS=[
 {num:'01',title:'Born from quiet contrast.',body:'Meridian Mystics began with a single question: why do most perfumes announce themselves from across the room instead of drawing people closer? Our earliest formulas paired bright Indian spice with cool night florals and soft resinous warmth.',meta:'ATELIER ORIGIN · SMALL-BATCH PHILOSOPHY'},
 {num:'02',title:'Harvests chosen by season.',body:'From hand-picked Pampore saffron and Kannauj copper-still damask rose to aged Assam agarwood and Calabrian bergamot, every raw botanical is selected at peak harvest rather than standardized to synthetic sameness.',meta:'18+ BOTANICAL ORIGINS · TRACEABLE EXTRACTS'},
 {num:'03',title:'Rested for forty-two days.',body:'We never rush a pour. Each blend is compounded at 20–22% Extrait concentration and rested in cool dark glass for 42 days so top, heart, and base accords marry into a seamless trail.',meta:'42-DAY MACERATION · 250 BOTTLES PER BATCH'},
 {num:'04',title:'Sealed as a keepsake.',body:'Every bottle is hand-filled, wrapped in burgundy velvet, ribbon-tied, and embossed with our burnished gold MM seal—turning an everyday spray into a personal ritual worth keeping.',meta:'VELVET PRESENTATION · 7-DAY DISCOVERY GUARANTEE'}
];
function renderChronicle(idx=0){
 const ch=STORY_CHAPTERS[idx]||STORY_CHAPTERS[0];
 $$('#chronicle-tabs .chronicle-tab').forEach((t,i)=>t.classList.toggle('active',i===idx));
 const panel=$('#chronicle-panel');
 if(!panel)return;
 panel.innerHTML=`<div class="chronicle-num">${ch.num}</div><div><h3>${ch.title}</h3><p>${ch.body}</p><small>${ch.meta}</small></div>`;
}
function renderSearchDefault(){
 $('#search-results').innerHTML=products.slice(0,4).map(p=>`<button data-product="${p.id}">${p.name}<span>${money(p.price)}</span></button>`).join('');
}
function initLiveEnhancements(){
 initHeroEmbers();
 initHomeCarousel();
 renderChronicle(0);
 const hero=$('#page-home .hero'),heroBottle=$('#hero-bottle');
 if(hero&&heroBottle&&window.matchMedia('(pointer: fine)').matches){
  hero.addEventListener('pointermove',e=>{
   const r=hero.getBoundingClientRect();
   const dx=((e.clientX-r.left)/r.width-.5)*14;
   const dy=((e.clientY-r.top)/r.height-.5)*10;
   heroBottle.style.transform=`translate3d(${dx*.6}px,${dy*.6}px,0) rotateY(${dx*.7}deg) rotateX(${-dy*.5}deg)`;
  });
  hero.addEventListener('pointerleave',()=>{heroBottle.style.transform='';});
 }
 const viewersEl=$('#live-viewers');
 if(viewersEl){
  let viewers=18;
  setInterval(()=>{
   viewers=Math.max(14,Math.min(27,viewers+(Math.random()>.5?1:-1)));
   viewersEl.textContent=viewers;
  },4800);
 }
 const prog=$('#scroll-progress'),topBtn=$('#back-to-top');
 const onScroll=()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  const pct=max>0?Math.min(100,(scrollY/max)*100):0;
  if(prog)prog.style.width=pct+'%';
  if(topBtn)topBtn.classList.toggle('show',scrollY>460);
  document.body.classList.toggle('scrolled',scrollY>42);
 };
 window.addEventListener('scroll',onScroll,{passive:true});
 onScroll();
 if(topBtn)topBtn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
 const nav=$('#main-nav');
 if(nav){
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('pointerenter',()=>syncNavIndicator(a)));
  nav.addEventListener('pointerleave',()=>syncNavIndicator());
  window.addEventListener('resize',()=>{syncNavIndicator();syncFinderGlider();},{passive:true});
  requestAnimationFrame(()=>{syncNavIndicator();syncFinderGlider();});
 }
 window.addEventListener('popstate',e=>{
  const target=e.state?.page||location.hash.replace('#','')||'home';
  if($(`#page-${target}`))go(target,false,true);
 });
}

function intro(){
 const el=$('#intro');
 if(!el)return;
 const hash=location.hash.replace('#','');
 if((hash&&hash!=='home'&&hash!=='product')||sessionStorage.getItem('mm_intro_seen')){
  el.classList.add('gone');
  scheduleWelcomePopup(900);
  return;
 }
 startIntroSequence(true);
}

function finishIntro(immediate=false){
 const el=$('#intro');
 if(!el)return;
 clearIntroRun();
 sessionStorage.setItem('mm_intro_seen','1');
 if(immediate){
  document.body.classList.remove('intro-active','intro-revealing');
  el.classList.remove('poised','spraying','blurred','fading','revealing');
  el.classList.add('gone');
  scheduleWelcomePopup(650);
  return;
 }
 el.classList.add('gone');
 introTimers.push(setTimeout(()=>{
  document.body.classList.remove('intro-active','intro-revealing');
  el.classList.remove('poised','spraying','blurred','fading','revealing');
  scheduleWelcomePopup(550);
 },500));
}

function replayIntro(){
 closeWelcomeModal(false);
 if(!$('#page-home').classList.contains('active'))go('home',true);
 window.scrollTo({top:0,behavior:'instant'});
 startIntroSequence(true);
}
const LEGAL_DOCS={
 privacy:{title:'Privacy Policy',html:'<h3>1. Information We Collect</h3><p>When you sign in with Google or create an account, Meridian Mystics collects only your name, email address, Google subject identifier (<code>sub</code>), and optional profile picture URL.</p><h3>2. How We Use Your Data</h3><p>Your information is used strictly to authenticate your session, save your fragrance wishlist, and process your orders. We never sell or share your personal data with third-party advertisers.</p><h3>3. Security &amp; Tokens</h3><p>Authentication sessions use short-lived JWT access tokens in memory and <code>HttpOnly</code> refresh cookies with rotation and revocation on sign-out.</p><h3>4. Contact</h3><p>For data deletion or privacy requests, write to <b>hello@meridianmystics.com</b>.</p>'},
 terms:{title:'Terms of Service',html:'<h3>1. Small-Batch Craft</h3><p>All fragrances are compounded in small batches. Orders are subject to availability.</p><h3>2. Pricing &amp; Promotions</h3><p>Prices are listed in INR (₹). Promotional codes such as <code>NEWYEAR20</code> and <code>WELCOME10</code> are validated server-side at checkout.</p><h3>3. Account Responsibility</h3><p>You are responsible for maintaining the confidentiality of your account credentials and reporting any unauthorized use.</p>'},
 shipping:{title:'Shipping & Returns',html:'<h3>1. Complimentary Shipping</h3><p>Orders above ₹1,499 qualify for complimentary priority shipping across India. Orders under ₹1,499 carry a flat ₹99 shipping fee.</p><h3>2. Keepsake Packaging</h3><p>Every flacon is packed in a velvet-lined keepsake box and sealed with our gold MM crest before dispatch.</p><h3>3. 7-Day Discovery Guarantee</h3><p>If your fragrance is not your signature, contact <b>hello@meridianmystics.com</b> within 7 days of delivery for an effortless exchange.</p>'}
};
const QUIZ_STEPS=[
 {q:'When will you wear this scent most?',key:'occasion',opts:[{val:'evening',label:'After Midnight & Evenings',sub:'Dinners, celebrations, velvet hours'},{val:'daytime',label:'First Light & Everyday',sub:'Mornings, work, sunlit errands'},{val:'signature',label:'All-Day Signature',sub:'Seamless from noon into dusk'}]},
 {q:'Which atmosphere draws you in?',key:'family',opts:[{val:'warm',label:'Warm Amber & Spice',sub:'Saffron, honeyed resin, vanilla'},{val:'floral',label:'Velvet Florals',sub:'Damask rose, night jasmine, peony'},{val:'fresh',label:'Crisp Citrus & Sea Air',sub:'Yuzu, bergamot, neroli'},{val:'woody',label:'Smoked Woods & Oud',sub:'Agarwood, atlas cedar, vetiver'}]},
 {q:'How bold should your trail feel?',key:'intensityBand',opts:[{val:'bold',label:'Enveloping Extrait (10+ hrs)',sub:'Rich projection that lingers on coats'},{val:'balanced',label:'Balanced & Magnetic (8–10 hrs)',sub:'Noticeable within arm’s reach'},{val:'airy',label:'Intimate & Airy (6–8 hrs)',sub:'Close to skin, effortless freshness'}]}
];
let quizAnswers={},quizStepIdx=0;
function renderQuizStep(){
 const stage=$('#quiz-stage'),bar=$('#quiz-progress-fill');
 if(!stage)return;
 if(quizStepIdx<QUIZ_STEPS.length){
  const s=QUIZ_STEPS[quizStepIdx];
  if(bar)bar.style.width=((quizStepIdx+1)/QUIZ_STEPS.length*100)+'%';
  stage.innerHTML=`<h3 class="quiz-q">${quizStepIdx+1}. ${s.q}</h3><div class="quiz-options">${s.opts.map(o=>`<button type="button" class="quiz-option" data-quiz-pick="${o.val}"><span><b>${o.label}</b><small>${o.sub}</small></span><span>→</span></button>`).join('')}</div>`;
  return;
 }
 if(bar)bar.style.width='100%';
 const scored=products.filter(p=>p.id!=='coffret').map(p=>{
  let score=0;
  if(p.family===quizAnswers.family)score+=50;
  if(p.occasion===quizAnswers.occasion)score+=30;
  if(p.intensityBand===quizAnswers.intensityBand)score+=20;
  return {p,score};
 }).sort((a,b)=>b.score-a.score);
 const best=scored[0]?.p||products[0];
 const matchPct=Math.max(82,Math.min(99,70+Math.round((scored[0]?.score||50)*0.29)));
 stage.innerHTML=`<div class="quiz-result">${bottle(best.tone)}<div><p class="eyebrow">${matchPct}% OLFACTORY MATCH</p><h3>${best.name}</h3><p style="font-size:12px;color:#cbb5ae;line-height:1.8">${best.desc}</p><p style="font-size:10px;color:var(--gold);margin-bottom:18px">${best.notes} · ${best.longevity}</p><div class="finder-actions"><button type="button" class="primary-btn" data-add="${best.id}">ADD TO BAG — ${money(best.price)} <span>+</span></button><button type="button" class="outline-btn" data-product="${best.id}" data-close-quiz>DISCOVER ↗</button></div></div></div>`;
}
function openScentQuiz(){
 quizAnswers={};quizStepIdx=0;
 renderQuizStep();
 $('#scent-quiz-modal')?.classList.add('open');
}
// Global interactions
document.addEventListener('click',e=>{
 const applyCode=e.target.closest('[data-apply-code]');if(applyCode){applyPromoCode(applyCode.dataset.applyCode);return}
 const openWel=e.target.closest('[data-open-welcome]');if(openWel){openWelcomeModal(true);return}
 const closeWel=e.target.closest('[data-close-welcome]');if(closeWel){closeWelcomeModal(true);return}
 const moodBtn=e.target.closest('[data-mood]');if(moodBtn){renderFinder(moodBtn.dataset.mood,true);return}
 const jumpFam=e.target.closest('[data-jump-family]');if(jumpFam){activeFilter=jumpFam.dataset.jumpFamily||'all';$$('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));renderProducts();go('collection');return}
 const addDuo=e.target.closest('[data-add-duo]');if(addDuo){const ids=addDuo.dataset.addDuo.split(',').map(s=>s.trim()).filter(Boolean);ids.forEach((id,i)=>add(id,'50 ml',i===0?addDuo:null));if(ids.length>1)toast('Layering duo added to your bag ✦');return}
 const chapBtn=e.target.closest('[data-chapter]');if(chapBtn){renderChronicle(Number(chapBtn.dataset.chapter)||0);return}
 const densBtn=e.target.closest('[data-density]');if(densBtn){const d=densBtn.dataset.density;$$('.density-btn').forEach(x=>x.classList.toggle('active',x===densBtn));$('#collection-grid')?.classList.toggle('compact-2',d==='2');return}
 const clearChip=e.target.closest('[data-clear-chip]');if(clearChip){const tp=clearChip.dataset.clearChip;if(tp==='family'){activeFilter='all';$$('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter==='all'));}else if(tp==='occasion'){activeOccasion='all';if($('#filter-occasion'))$('#filter-occasion').value='all';}else if(tp==='intensity'){activeIntensity='all';if($('#filter-intensity'))$('#filter-intensity').value='all';}else if(tp==='price'){activePrice='all';if($('#filter-price'))$('#filter-price').value='all';}else if(tp==='query'){collectionQuery='';if($('#collection-search'))$('#collection-search').value='';if($('#collection-search-clear'))$('#collection-search-clear').hidden=true;}renderProducts();return}
 if(e.target.closest('[data-reset-filters]')){resetCollectionFilters();return}
 const sizeBtn=e.target.closest('[data-pick-size]');if(sizeBtn){
  selectedSize=sizeBtn.dataset.pickSize;
  const price=unitPrice(currentProduct,selectedSize);
  $$('.size-pill').forEach(x=>x.classList.toggle('active',x===sizeBtn));
  if($('#detail-price'))$('#detail-price').textContent=money(price);
  const szEl=$('.detail-size');if(szEl)szEl.textContent=`EAU DE PARFUM · ${selectedSize}`;
  const addEl=$('#detail-add-btn');if(addEl){addEl.dataset.size=selectedSize;addEl.innerHTML=`ADD TO BAG — ${money(price)} <span>+</span>`;}
  return;
 }
 const quickBtn=e.target.closest('[data-quick]');if(quickBtn){openQuickModal(quickBtn.dataset.quick);return}
 const faqQ=e.target.closest('.faq-q');if(faqQ){faqQ.parentElement.classList.toggle('open');return}
 const authTab=e.target.closest('[data-auth-tab]');if(authTab){switchAuthTab(authTab.dataset.authTab);return}
 const pwToggle=e.target.closest('[data-toggle-pw]');if(pwToggle){const input=pwToggle.previousElementSibling;if(input){const show=input.type==='password';input.type=show?'text':'password';pwToggle.textContent=show?'HIDE':'SHOW';}return}
 const replayOrd=e.target.closest('[data-replay-order]');if(replayOrd){const found=orderHistory.find(o=>o.order===replayOrd.dataset.replayOrder);if(found){go('success',true);hydrateSuccess(found,true,true);}return}
 const backProd=e.target.closest('[data-back-product]');if(backProd){goBackFromProduct();return}
 const galTab=e.target.closest('[data-gallery]');if(galTab&&currentProduct){$$('.detail-gallery-tab').forEach(b=>b.classList.toggle('active',b===galTab));const stage=$('#detail-gallery-stage');if(stage){stage.innerHTML=galTab.dataset.gallery==='box'?`<div class="detail-box-preview"><small>MERIDIAN MYSTICS · VELVET KEEPSAKE</small><b>${currentProduct.name}</b><span>Hand-sealed obsidian-crimson box · ${currentProduct.notes}</span><small>ATELIER EDITION</small></div>`:bottle(currentProduct.tone);}return}
 const invBtn=e.target.closest('[data-invoice-order]');if(invBtn){const found=orderHistory.find(o=>o.order===invBtn.dataset.invoiceOrder);if(found)downloadOrderInvoice(found);return}
 const canBtn=e.target.closest('[data-cancel-order]');if(canBtn){cancelUserOrder(canBtn.dataset.cancelOrder);return}
 const retBtn=e.target.closest('[data-return-order]');if(retBtn){requestUserOrderReturn(retBtn.dataset.returnOrder);return}
 const goBtn=e.target.closest('[data-go],[data-page]');if(goBtn){e.preventDefault();go(goBtn.dataset.go||goBtn.dataset.page);return}
 const prod=e.target.closest('[data-product]');if(prod){openProduct(prod.dataset.product);return}
 const addBtn=e.target.closest('[data-add]');if(addBtn){add(addBtn.dataset.add,addBtn.dataset.size||'50 ml',addBtn);return}
 const wish=e.target.closest('[data-wish]');if(wish){toggleWish(wish.dataset.wish);return}
 const qty=e.target.closest('[data-qty]');if(qty){const sz=qty.dataset.size||'50 ml';const row=cart.find(x=>x.id===qty.dataset.qty&&(x.size||'50 ml')===sz);if(row){row.qty+=Number(qty.dataset.delta);if(row.qty<=0)cart=cart.filter(x=>x!==row);persist();}return}
 const rem=e.target.closest('[data-remove]');if(rem){const sz=rem.dataset.size||'50 ml';cart=cart.filter(x=>!(x.id===rem.dataset.remove&&(x.size||'50 ml')===sz));persist();return}
const legalBtn=e.target.closest('[data-legal]');if(legalBtn){const doc=LEGAL_DOCS[legalBtn.dataset.legal];if(doc){$('#legal-title').textContent=doc.title;$('#legal-body').innerHTML=doc.html;$('#legal-modal')?.classList.add('open');}return}
const quizPick=e.target.closest('[data-quiz-pick]');if(quizPick){const st=QUIZ_STEPS[quizStepIdx];if(st){quizAnswers[st.key]=quizPick.dataset.quizPick;quizStepIdx++;renderQuizStep();}return}
if(e.target.closest('[data-close-quiz]')){$('#scent-quiz-modal')?.classList.remove('open');if(!e.target.closest('[data-product]'))return}
if(e.target.closest('[data-close-legal]')){$('#legal-modal')?.classList.remove('open');return}
if(e.target.closest('[data-close-modal]'))$('#quick-modal').classList.remove('open');
});
function proceedToCheckout(){
 if(!cart.length){toast('Your bag is empty');return;}
 if(!currentUser){
  pendingCheckoutAuth=true;
  toast('Please sign in to proceed to checkout');
  go('login');
  return;
 }
 go('checkout');
}
$('#bag-open').onclick=()=>drawer(true);$('#bag-close').onclick=$('#continue-shopping').onclick=()=>drawer(false);$('#drawer-backdrop').onclick=()=>drawer(false);$('#checkout-btn').onclick=()=>{drawer(false);proceedToCheckout()};$('#filters').onclick=e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;$$('.filter').forEach(x=>x.classList.toggle('active',x===b));renderProducts()};$('#sort-select').onchange=renderProducts;$('#filter-occasion')?.addEventListener('change',e=>{activeOccasion=e.target.value;renderProducts()});$('#filter-intensity')?.addEventListener('change',e=>{activeIntensity=e.target.value;renderProducts()});$('#filter-price')?.addEventListener('change',e=>{activePrice=e.target.value;renderProducts()});$('#collection-search')?.addEventListener('input',e=>{collectionQuery=e.target.value;if($('#collection-search-clear'))$('#collection-search-clear').hidden=!collectionQuery;renderProducts()});$('#collection-search-clear')?.addEventListener('click',()=>{collectionQuery='';if($('#collection-search'))$('#collection-search').value='';$('#collection-search-clear').hidden=true;renderProducts()});$('#reset-filters-btn')?.addEventListener('click',resetCollectionFilters);$('#menu-toggle').onclick=()=>$('#main-nav').classList.toggle('open');$('#search-toggle').onclick=()=>{const p=$('#search-panel');p.classList.toggle('open');if(p.classList.contains('open')){if(!$('#search-input').value)renderSearchDefault();$('#search-input').focus()}};$('#search-close').onclick=()=>$('#search-panel').classList.remove('open');$('#search-input').oninput=e=>{const q=e.target.value.trim().toLowerCase();if(!q){renderSearchDefault();return;}const matches=products.filter(p=>(p.name+p.notes+p.desc+p.top+p.heart+p.base).toLowerCase().includes(q));$('#search-results').innerHTML=matches.length?matches.map(p=>`<button data-product="${p.id}">${p.name}<span>${money(p.price)}</span></button>`).join(''):'<small>No scents found — try “saffron”, “rose”, “oud” or “bergamot”.</small>'};document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#search-panel')?.classList.remove('open');$('#quick-modal')?.classList.remove('open');$('#legal-modal')?.classList.remove('open');$('#scent-quiz-modal')?.classList.remove('open');closeWelcomeModal(true);drawer(false);$('#cart-popup')?.classList.remove('show');}});$('#open-scent-quiz')?.addEventListener('click',openScentQuiz);document.addEventListener('submit',async e=>{if(e.target?.id!=='product-review-form')return;e.preventDefault();const fb=$('#review-feedback');if(!accessToken){if(fb)fb.textContent='Please sign in to post a verified review.';toast('Sign in to post a review');return;}const fd=new FormData(e.target);try{const res=await apiFetch('/api/store/reviews/',{method:'POST',body:JSON.stringify({product_id:currentProduct.id,rating:Number(fd.get('rating')||5),longevity_note:String(fd.get('longevity_note')||'10+ hrs'),comment:String(fd.get('comment')||'').trim()})});const d=await res.json().catch(()=>({}));if(res.ok){e.target.reset();if(fb)fb.textContent='Thank you — your review is now live.';loadProductReviews(currentProduct.id);}else{if(fb)fb.textContent=d.detail||Object.values(d).flat()[0]||'Could not submit review.';}}catch{if(fb)fb.textContent='Could not reach the Meridian server.';}});$('#order-track-form')?.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(e.target);const ref=String(fd.get('ref')||'').trim().toUpperCase();const email=String(fd.get('email')||'').trim();const out=$('#order-track-result');if(out)out.textContent='Checking order status…';try{const res=await fetch(`${API_BASE}/api/store/orders/track/?ref=${encodeURIComponent(ref)}&email=${encodeURIComponent(email)}`);const d=await res.json().catch(()=>({}));if(!res.ok){if(out)out.textContent=d.detail||'Order not found.';return;}const items=(d.items||[]).map(i=>`${i.product_name} (${i.size}) × ${i.qty}`).join(', ');if(out)out.innerHTML=`<b>${d.order}</b> · Status: <b style="color:var(--gold)">${String(d.status||'dispatched').toUpperCase()}</b>${d.tracking_code?` · Tracking: <code>${d.tracking_code}</code>`:''}<br>${items} · Total: <b>${money(d.details?.total||0)}</b>`;}catch{if(out)out.textContent='Could not reach the tracking service.';}});$('#checkout-form').onsubmit=orderSubmit;$$('input[name="payment"]').forEach(r=>r.addEventListener('change',()=>syncUpiPaymentBox()));$('#copy-upi-btn')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(UPI_VPA);toast(`Copied ${UPI_VPA}`);}catch{toast(`UPI ID: ${UPI_VPA}`);}});$('#signin-form')?.addEventListener('submit',signinSubmit);$('#register-form')?.addEventListener('submit',registerSubmit);$('#welcome-signup-form')?.addEventListener('submit',welcomeSignupSubmit);$('#welcome-go-login')?.addEventListener('click',()=>{closeWelcomeModal(false);welcomeGoogleClaim=true;go('login');});$('#member-mood-select')?.addEventListener('change',async e=>{if(!currentUser)return;try{const res=await apiFetch('/api/auth/me/',{method:'PATCH',body:JSON.stringify({signature_mood:e.target.value})});if(res.ok){const u=await res.json();setAuthSession(u,accessToken);toast('Signature mood updated');}}catch{}});$('#bag-promo-form').onsubmit=e=>{e.preventDefault();applyPromoCode($('#bag-promo-input').value)};$('#checkout-promo-form').onsubmit=e=>{e.preventDefault();applyPromoCode($('#checkout-promo-input').value)};$('#promo-close').onclick=()=>$('#promo-bar').classList.add('hidden');$('#signout-btn').onclick=logoutUser;$('#replay-fulfill').onclick=()=>{if(lastDisplayedOrder){window.scrollTo({top:0,behavior:'instant'});playFulfillmentAnimation(lastDisplayedOrder.details?.city,true)}};$('#contact-form').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target);const payload={name:String(fd.get('name')||'').trim(),email:String(fd.get('email')||'').trim(),message:String(fd.get('message')||'').trim()};try{const res=await apiFetch('/api/store/contact/',{method:'POST',body:JSON.stringify(payload)});const d=await res.json().catch(()=>({}));if(res.ok){e.target.reset();$('#contact-feedback').textContent=d.detail||'Thank you — your message has been received.';}else{$('#contact-feedback').textContent=d.detail||'Please check your details and try again.';}}catch{e.target.reset();$('#contact-feedback').textContent='Thank you — your message has been received.';}};
$('#newsletter-form').onsubmit=async e=>{e.preventDefault();const inp=e.target.querySelector('input[type="email"]');const email=String(inp?.value||'').trim();try{const res=await apiFetch('/api/store/newsletter/',{method:'POST',body:JSON.stringify({email})});const d=await res.json().catch(()=>({}));$('#newsletter-feedback').textContent=d.detail||'You’re on the list. Stay curious.';if(res.ok)e.target.reset();}catch{e.target.reset();$('#newsletter-feedback').textContent='You’re on the list. Stay curious.';}};$('#skip-intro').onclick=()=>finishIntro(true);if($('#replay-intro'))$('#replay-intro').onclick=replayIntro;
$('#cart-popup-close').onclick=()=>$('#cart-popup').classList.remove('show');
$('#cart-popup-view').onclick=()=>{$('#cart-popup').classList.remove('show');drawer(true)};
$('#cart-popup-checkout').onclick=()=>{$('#cart-popup').classList.remove('show');proceedToCheckout()};
$('#cart-popup').addEventListener('pointerenter',()=>clearTimeout(cartPopupTimer));
$('#cart-popup').addEventListener('pointerleave',()=>{cartPopupTimer=setTimeout(()=>$('#cart-popup').classList.remove('show'),2600)});
renderProducts();renderFinder('evening');updateBag();updateAccountUI();initLiveEnhancements();initGoogleAuth();syncCatalogFromBackend();handleResetUrlParams();
const initialPath=location.pathname.replace(/^\/+|\/+$/g,'');
const initialHash=location.hash.replace('#','');
if(initialPath.startsWith('product/')){
 const pid=initialPath.split('/')[1];
 if(products.some(p=>p.id===pid))openProduct(pid);
}else if(initialPath&&initialPath!=='index.html'&&$(`#page-${initialPath}`)){
 go(initialPath,true,true);
}else if(initialHash&&initialHash!=='home'&&initialHash!=='product'&&$(`#page-${initialHash}`)){
 go(initialHash,true,true);
}
window.addEventListener('popstate',e=>{
 const st=e.state;
 if(st?.page==='product'&&st.productId)openProduct(st.productId);
 else if(st?.page)go(st.page,true,true);
});
intro();reveal();

async function syncCatalogFromBackend(){
 try{
  const res=await fetch(`${API_BASE}/api/store/catalog/`);
  if(!res.ok)return;
  const data=await res.json();
  if(Array.isArray(data.products)&&data.products.length){
   products.splice(0,products.length,...data.products);
   renderProducts();
  }
  if(Array.isArray(data.promos)&&data.promos.length){
   Object.keys(PROMO_CODES).forEach(k=>delete PROMO_CODES[k]);
   data.promos.forEach(pr=>{PROMO_CODES[pr.code]={rate:Number(pr.rate),label:pr.label};});
  }
 }catch{}
}
function downloadOrderInvoice(o){
 const d=o.details||{};
 const total=Number(d.total||0);
 const gst=Number(d.gst||Math.round(total-(total/1.18)));
 const rows=(o.items||[]).map(i=>`<tr><td>${i.product_name||i.id} (${i.size||'50 ml'})</td><td>${i.qty}</td><td>₹${i.unit_price||0}</td><td>₹${(i.unit_price||0)*i.qty}</td></tr>`).join('');
 const w=window.open('','_blank','width=780,height=860');
 if(!w){toast('Please allow popups to view your GST invoice');return;}
 w.document.write(`<!doctype html><html><head><title>Invoice ${o.order}</title><style>body{font-family:Georgia,serif;padding:36px;color:#1b0408}h1{margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:24px 0}th,td{border-bottom:1px solid #ddd;padding:10px;text-align:left}th:last-child,td:last-child{text-align:right}</style></head><body><h1>MERIDIAN MYSTICS</h1><p>Tax Invoice · Order <b>${o.order}</b> · Tracking <b>${o.tracking_code||'—'}</b></p><hr><p><b>Billed To:</b> ${d.name} (${d.email})<br>${d.address}, ${d.city}, ${d.state} — ${d.pincode}<br><b>Payment:</b> ${d.payment}${o.upi_utr?` (UTR: ${o.upi_utr})`:''} · <b>Status:</b> ${String(o.status||'').toUpperCase()}</p><table><thead><tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table><p style="text-align:right">Shipping: ${d.shipping?`₹${d.shipping}`:'COMPLIMENTARY'}<br>Included GST (18%): ₹${gst}<br><b>Total Paid: ₹${total}</b></p><script>window.print();<\/script></body></html>`);
 w.document.close();
}
async function cancelUserOrder(orderRef){
 try{
  const res=await apiFetch(`/api/store/orders/${encodeURIComponent(orderRef)}/cancel/`,{method:'POST'});
  const d=await res.json().catch(()=>({}));
  if(!res.ok){toast(d.detail||'Could not cancel order');return;}
  orderHistory=orderHistory.map(o=>o.order===orderRef?{...d,userEmail:currentUser?.email}:o);
  localStorage.setItem('mm_orders',JSON.stringify(orderHistory));
  updateAccountUI();syncCatalogFromBackend();
  toast(`Order ${orderRef} cancelled`);
 }catch{toast('Unable to cancel order right now');}
}
async function requestUserOrderReturn(orderRef){
 try{
  const res=await apiFetch(`/api/store/orders/${encodeURIComponent(orderRef)}/return/`,{method:'POST',body:JSON.stringify({reason:'Customer requested return from account'})});
  const d=await res.json().catch(()=>({}));
  if(!res.ok){toast(d.detail||'Could not request return');return;}
  orderHistory=orderHistory.map(o=>o.order===orderRef?{...d,userEmail:currentUser?.email}:o);
  localStorage.setItem('mm_orders',JSON.stringify(orderHistory));
  updateAccountUI();
  toast(`Return requested for ${orderRef}`);
 }catch{toast('Unable to request return right now');}
}
function handleResetUrlParams(){
 const qp=new URLSearchParams(location.search);
 const uid=qp.get('reset_uid'),token=qp.get('reset_token');
 if(uid&&token){
  go('login',true,true);
  const f=$('#reset-pw-confirm-form');
  if(f){
   f.hidden=false;
   f.classList.add('active');
   $('#signin-form')?.classList.remove('active');
   $('#register-form')?.classList.remove('active');
   f.dataset.uid=uid;f.dataset.token=token;
  }
 }
}
$('#download-invoice-btn')?.addEventListener('click',()=>{if(lastDisplayedOrder)downloadOrderInvoice(lastDisplayedOrder);});
$('#forgot-pw-btn')?.addEventListener('click',()=>{const b=$('#forgot-pw-box');if(b)b.hidden=!b.hidden;});
$('#forgot-pw-send')?.addEventListener('click',async()=>{
 const email=String($('#forgot-pw-email')?.value||'').trim();
 const fb=$('#forgot-pw-feedback');
 if(!email){if(fb)fb.textContent='Please enter your email address.';return;}
 try{
  const res=await fetch(`${API_BASE}/api/auth/password-reset/request/`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})});
  const d=await res.json().catch(()=>({}));
  if(fb)fb.textContent=d.detail||'If an account exists, a reset link has been sent.';
 }catch{if(fb)fb.textContent='Could not send reset request.';}
});
$('#reset-pw-confirm-form')?.addEventListener('submit',async e=>{
 e.preventDefault();
 const f=e.target,fb=$('#reset-confirm-feedback');
 const password=String(new FormData(f).get('password')||'');
 try{
  const res=await fetch(`${API_BASE}/api/auth/password-reset/confirm/`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uid:f.dataset.uid,token:f.dataset.token,password})});
  const d=await res.json().catch(()=>({}));
  if(fb)fb.textContent=d.detail||'Unable to update password.';
  if(res.ok){f.hidden=true;switchAuthTab('signin');toast('Password updated — please sign in');}
 }catch{if(fb)fb.textContent='Could not update password.';}
});
