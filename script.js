const products = [
 {id:1,name:"The Everyday Glow Set",category:"Beauty",price:24.00,tag:"BEAUTY EDIT",description:"A simple self-care inspired set for your everyday routine. Replace this demo listing with a verified product and current details.",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",featured:true},
 {id:2,name:"The Calm Space Organizer",category:"Home",price:18.50,tag:"HOME FAVOURITE",description:"A neat little storage idea to make your everyday space feel more considered. Replace with a real product before publishing.",image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",featured:true},
 {id:3,name:"The Minimal Everyday Tote",category:"Style",price:32.00,tag:"STYLE FIND",description:"An easy everyday accessory with a timeless feel. Add verified material, sizing and retailer information.",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",featured:true},
 {id:4,name:"The Desk Upgrade",category:"Tech",price:49.00,tag:"SMART FIND",description:"A practical desk upgrade for a calmer, more organised work space. Replace with a specific tested or researched item.",image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",featured:true},
 {id:5,name:"The Little Gift Edit",category:"Gifts",price:15.00,tag:"GIFTABLE",description:"A thoughtful gift idea for someone who appreciates the little things. Add a real product and a working destination link.",image:"https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=85",featured:true},
 {id:6,name:"The Kitchen Essential",category:"Home",price:59.00,tag:"EDITOR'S PICK",description:"A useful kitchen addition selected for everyday convenience. Verify the product, price and availability before publishing.",image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",featured:true}
];
// Replace demo records above with real products, accurate prices, image URLs and approved affiliate URLs.
// Never publish illustrative prices or placeholder retailer links as real recommendations.
const favorites = new Set(JSON.parse(localStorage.getItem("gfc-favorites") || "[]"));
const grid = document.getElementById("productGrid");
const search = document.getElementById("searchInput");
const category = document.getElementById("categoryFilter");
const price = document.getElementById("priceFilter");
const sort = document.getElementById("sortFilter");
const dialog = document.getElementById("productDialog");
let lang = localStorage.getItem("gfc-language") || "en"; if(!["en","es","ro"].includes(lang)) lang="en";
let savedOnly=false;
const dictionary={"GOOD FINDS, BETTER EVERYDAY LIVING": ["BUENOS HALLAZGOS, MEJOR VIDA DIARIA", "DESCOPERIRI BUNE, ZILE MAI FRUMOASE"], "CURATED WITH CARE": ["SELECCIONADO CON CUIDADO", "ALES CU GRIJĂ"], "DISCOVER": ["DESCUBRIR", "DESCOPERĂ"], "CATEGORIES": ["CATEGORÍAS", "CATEGORII"], "THE EDIT": ["LA SELECCIÓN", "SELECȚIA"], "OUR STORY": ["NUESTRA HISTORIA", "POVESTEA NOASTRĂ"], "THE EVERYDAY DISCOVERY CLUB": ["EL CLUB DE LOS DESCUBRIMIENTOS", "CLUBUL DESCOPERIRILOR ZILNICE"], "Good things.": ["Buenas cosas.", "Lucruri frumoase."], "Better finds.": ["Mejores hallazgos.", "Descoperiri inspirate."], "Little luxuries, smart buys and lovely things that make everyday life feel a little more special.": ["Pequeños lujos, compras inteligentes y detalles especiales para cada día.", "Mici luxuri, cumpărături inteligente și detalii speciale pentru fiecare zi."], "EXPLORE THE FINDS": ["EXPLORA LOS HALLAZGOS", "EXPLOREAZĂ PRODUSELE"], "Thoughtful finds for real life.": ["Hallazgos pensados para la vida real.", "Descoperiri alese pentru viața reală."], "A LITTLE": ["UN POCO", "PUȚIN"], "OF THE": ["DE LA", "DIN"], "GOOD LIFE": ["BUENA VIDA", "VIAȚA FRUMOASĂ"], "THE GOOD EDIT — VOL. 01": ["LA SELECCIÓN — VOL. 01", "SELECȚIA — VOL. 01"], "BEAUTY FINDS": ["BELLEZA", "FRUMUSEȚE"], "HOME & LIVING": ["HOGAR", "CASĂ ȘI LIFESTYLE"], "STYLE": ["ESTILO", "STIL"], "TECH & GADGETS": ["TECNOLOGÍA", "TEHNOLOGIE"], "GIFT GUIDES": ["GUÍAS DE REGALOS", "IDEI DE CADOURI"], "A GOOD PLACE TO START": ["UN BUEN COMIENZO", "UN ÎNCEPUT BUN"], "Find your kind of good.": ["Encuentra lo que te gusta.", "Descoperă ce ți se potrivește."], "From everyday essentials to little treats, explore what you love.": ["Desde básicos hasta pequeños caprichos, explora lo que te gusta.", "De la lucruri esențiale la mici răsfățuri, explorează ce îți place."], "01 / BEAUTY": ["01 / BELLEZA", "01 / FRUMUSEȚE"], "A little glow.": ["Un poco de brillo.", "Un strop de strălucire."], "02 / HOME": ["02 / HOGAR", "02 / CASĂ"], "Make room for good.": ["Haz espacio para lo bueno.", "Fă loc lucrurilor frumoase."], "03 / STYLE": ["03 / ESTILO", "03 / STIL"], "The finishing touch.": ["El toque final.", "Atingerea finală."], "04 / TECH": ["04 / TECNOLOGÍA", "04 / TEHNOLOGIE"], "Clever little things.": ["Pequeñas cosas inteligentes.", "Mici lucruri ingenioase."], "05 / GIFTS": ["05 / REGALOS", "05 / CADOURI"], "Good to give.": ["El placer de regalar.", "Bucuria de a dărui."], "CURATED FOR YOU": ["SELECCIONADO PARA TI", "ALES PENTRU TINE"], "The latest good finds.": ["Los últimos hallazgos.", "Cele mai noi descoperiri."], "Considered picks, useful details and a little inspiration for your next find.": ["Selecciones cuidadas, detalles útiles e inspiración para tu próxima compra.", "Alegeri atent făcute, detalii utile și inspirație pentru următoarea cumpărătură."], "All categories": ["Todas las categorías", "Toate categoriile"], "Beauty": ["Belleza", "Frumusețe"], "Home": ["Hogar", "Casă"], "Style": ["Estilo", "Stil"], "Tech": ["Tecnología", "Tehnologie"], "Gifts": ["Regalos", "Cadouri"], "Any price": ["Cualquier precio", "Orice preț"], "Under €20": ["Menos de 20 €", "Sub 20 €"], "€20–€50": ["20–50 €", "20–50 €"], "Over €50": ["Más de 50 €", "Peste 50 €"], "Featured": ["Destacados", "Recomandate"], "Price: low to high": ["Precio: de menor a mayor", "Preț crescător"], "Price: high to low": ["Precio: de mayor a menor", "Preț descrescător"], "6 FINDS": ["6 HALLAZGOS", "6 DESCOPERIRI"], "CLEAR FILTERS ↗": ["BORRAR FILTROS ↗", "ȘTERGE FILTRELE ↗"], "No finds just yet.": ["Aún no hay resultados.", "Niciun rezultat momentan."], "Try another search or clear your filters.": ["Prueba otra búsqueda o borra los filtros.", "Încearcă altă căutare sau șterge filtrele."], "A preview of our product collection. Prices and availability are illustrative until verified against the retailer.": ["Vista previa de la colección. Los precios y la disponibilidad son ilustrativos hasta su verificación.", "Previzualizarea colecției. Prețurile și disponibilitatea sunt demonstrative până la verificare."], "THE GOOD EDIT / 001": ["LA SELECCIÓN / 001", "SELECȚIA / 001"], "Small upgrades.": ["Pequeñas mejoras.", "Mici îmbunătățiri."], "Lovely everyday.": ["Un día a día bonito.", "Zile mai frumoase."], "We believe the best finds aren't always the most expensive. They're the pieces that make your routine easier, your space warmer or your day brighter.": ["Los mejores hallazgos no siempre son los más caros. Son los que facilitan tu rutina, hacen tu hogar más acogedor o alegran tu día.", "Cele mai bune descoperiri nu sunt mereu cele mai scumpe. Sunt cele care îți simplifică rutina, îți fac casa mai primitoare sau îți luminează ziua."], "SHOP THE DISCOVERIES": ["EXPLORA LOS PRODUCTOS", "EXPLOREAZĂ PRODUSELE"], "A CLUB FOR THE CURIOUS": ["UN CLUB PARA CURIOSOS", "UN CLUB PENTRU CURIOȘI"], "Less scrolling.": ["Menos tiempo buscando.", "Mai puțin timp căutând."], "Better discovering.": ["Mejores descubrimientos.", "Mai multe descoperiri bune."], "GOOD FINDS CLUB is an independent discovery space for thoughtful shopping. We bring together useful products, everyday favourites and little luxuries — with honest notes to help you decide what is worth a closer look.": ["GOOD FINDS CLUB es un espacio independiente para comprar con criterio. Reunimos productos útiles, favoritos cotidianos y pequeños lujos con notas honestas para ayudarte a elegir.", "GOOD FINDS CLUB este un spațiu independent pentru cumpărături inspirate. Reunim produse utile, favorite zilnice și mici luxuri, cu informații sincere pentru a te ajuta să alegi."], "USEFUL OVER HYPE": ["UTILIDAD ANTES QUE MODAS", "UTILITATE ÎNAINTEA TRENDELOR"], "STYLE MEETS VALUE": ["ESTILO Y VALOR", "STIL ȘI VALOARE"], "A NOTE FROM THE CLUB": ["UNA NOTA DEL CLUB", "UN MESAJ DE LA CLUB"], "Good finds, in your inbox.": ["Hallazgos en tu bandeja de entrada.", "Descoperiri în inboxul tău."], "Our newsletter sign-up is coming soon. For now, come say hello on social.": ["La suscripción al boletín estará disponible pronto.", "Abonarea la newsletter va fi disponibilă în curând."], "SAY HELLO": ["SALUDA", "SALUTĂ-NE"], "Good things. Better finds.": ["Buenas cosas. Mejores hallazgos.", "Lucruri frumoase. Descoperiri inspirate."], "BACK TO TOP ↑": ["VOLVER ARRIBA ↑", "ÎNAPOI SUS ↑"], "©": ["©", "©"], "GOOD FINDS CLUB": ["GOOD FINDS CLUB", "GOOD FINDS CLUB"], "AFFILIATE DISCLOSURE": ["AVISO DE AFILIACIÓN", "INFORMARE AFILIERE"], "PRIVACY": ["PRIVACIDAD", "CONFIDENȚIALITATE"], "CONTACT": ["CONTACTO", "CONTACT"], "INDEPENDENTLY CURATED ✳": ["SELECCIÓN INDEPENDIENTE ✳", "SELECȚIE INDEPENDENTĂ ✳"], "Affiliate disclosure:": ["Aviso de afiliación:", "Informare afiliere:"], "Some links on this website may be affiliate links. If you buy through them, we may earn a commission at no additional cost to you. As an Amazon Associate, we may earn from qualifying purchases once enrolled and approved. Product prices and availability can change; always check the retailer's page before purchasing.": ["Algunos enlaces pueden ser de afiliación. Podemos recibir una comisión sin coste adicional para ti. Consulta siempre el precio y la disponibilidad en la tienda.", "Unele linkuri pot fi afiliate. Putem primi un comision fără cost suplimentar pentru tine. Verifică întotdeauna prețul și disponibilitatea la comerciant."], "Privacy:": ["Privacidad:", "Confidențialitate:"], "This starter website does not currently collect personal information, run analytics or use a newsletter form. Add an appropriate privacy and cookie notice before enabling forms, analytics or advertising technologies.": ["Sitio de demostración. Guarda tus preferencias y favoritos en el navegador. El aviso de privacidad completo está pendiente.", "Site demonstrativ. Salvează preferințele și favoritele în browser. Informarea completă de confidențialitate este în pregătire."], "Demo listing. Replace with a verified product, current price and your approved affiliate link before publishing.": ["Producto de demostración. No es una oferta real.", "Produs demonstrativ. Nu este o ofertă reală."], "VIEW PRODUCT": ["VER PRODUCTO", "VEZI PRODUSUL"]};
const tr=(en,es,ro)=>lang==="es"?es:lang==="ro"?ro:en;
const tx=k=>lang==="en"?k:(dictionary[k]?.[lang==="es"?0:1]||k);
const money = n => new Intl.NumberFormat(({en:"en-GB",es:"es-ES",ro:"ro-RO"}[lang]),{style:"currency",currency:"EUR"}).format(n);
const demoNames=[["Set de brillo diario", "Set pentru strălucire zilnică"], ["Organizador para el hogar", "Organizator pentru casă"], ["Bolso minimalista", "Geantă minimalistă"], ["Mejora para el escritorio", "Accesoriu pentru birou"], ["Pequeños regalos", "Mici cadouri"], ["Esencial de cocina", "Accesoriu de bucătărie"]];
const pname=p=>p.names?.[lang] || (lang==="en"?p.name:demoNames[p.id-1]?.[lang==="es"?0:1]||p.name);
const pdesc=p=>p.descriptions?.[lang] || tr(p.description,"Producto de demostración. No es una oferta real.","Produs demonstrativ. Nu este o ofertă reală.");
function render(){
 let list = products.filter(p=>{
  const q=search.value.trim().toLowerCase();
  const matchesText=(pname(p)+" "+tx(p.category)+" "+pdesc(p)).toLowerCase().includes(q);
  const matchesCat=category.value==="All"||p.category===category.value;
  const matchesPrice=price.value==="all"||(price.value==="under20"&&p.price<20)||(price.value==="20to50"&&p.price>=20&&p.price<=50)||(price.value==="over50"&&p.price>50);
  return matchesText&&matchesCat&&matchesPrice&&(!savedOnly||favorites.has(p.id));
 });
 if(sort.value==="low") list.sort((a,b)=>a.price-b.price);
 if(sort.value==="high") list.sort((a,b)=>b.price-a.price);
 grid.innerHTML=list.map(p=>`
  <article class="product-card">
   <div class="product-visual" data-open="${p.id}" tabindex="0" role="button" aria-label="View ${pname(p)}">
    <img src="${p.image}" alt="${pname(p)}" loading="lazy" onerror="this.style.opacity='.15'">
    <span class="product-tag">${tr(p.tag,"DEMO","DEMO")}</span>
    <button class="save-button ${favorites.has(p.id)?"saved":""}" data-save="${p.id}" aria-label="${favorites.has(p.id)?"Remove from":"Save to"} favourites">${favorites.has(p.id)?"♥":"♡"}</button>
   </div>
   <div class="product-info">
    <div class="product-meta"><span>${tx(p.category)}</span><span>GOOD FIND Nº 0${p.id}</span></div>
    <h3>${pname(p)}</h3><p>${pdesc(p)}</p>
    <div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="view-link" data-open="${p.id}">${tr("DISCOVER","DESCUBRIR","DESCOPERĂ")} ↗</button></div>
   </div>
  </article>`).join("");
 document.getElementById("resultCount").textContent=`${list.length} ${savedOnly?tr("SAVED","GUARDADOS","SALVATE"):tr("FINDS","HALLAZGOS","DESCOPERIRI")}`;
 document.getElementById("emptyState").hidden=list.length!==0;
 document.getElementById("favoriteCount").textContent=favorites.size;
}
function showProduct(id){
 const p=products.find(x=>x.id===Number(id)); if(!p)return;
 document.getElementById("dialogImage").style.backgroundImage=`url("${p.image}")`;
 document.getElementById("dialogCategory").textContent=tx(p.category)+" / GOOD FIND Nº 0"+p.id;
 document.getElementById("dialogTitle").textContent=pname(p);
 document.getElementById("dialogDescription").textContent=pdesc(p);
 document.getElementById("dialogPrice").textContent=money(p.price);
 // Placeholder destination: replace with your own approved affiliate URL.
 document.getElementById("dialogLink").href=p.affiliateUrl || "#";
 document.getElementById("dialogLink").onclick=e=>{if(!p.affiliateUrl){e.preventDefault();alert(tr("Demo product.","Producto de demostración.","Produs demonstrativ."));}};
 dialog.showModal();
}
grid.addEventListener("click",e=>{
 const save=e.target.closest("[data-save]");
 if(save){const id=Number(save.dataset.save);favorites.has(id)?favorites.delete(id):favorites.add(id);localStorage.setItem("gfc-favorites",JSON.stringify([...favorites]));render();return;}
 const open=e.target.closest("[data-open]");if(open)showProduct(open.dataset.open);
});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open]")){e.preventDefault();showProduct(e.target.dataset.open);}});
[search,category,price,sort].forEach(el=>el.addEventListener(el===search?"input":"change",render));
document.getElementById("clearFilters").addEventListener("click",()=>{savedOnly=false;search.value="";category.value="All";price.value="all";sort.value="featured";render();});
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{savedOnly=false;category.value=btn.dataset.category;document.getElementById("discover").scrollIntoView();render();}));
document.getElementById("favoritesShortcut").addEventListener("click",()=>{savedOnly=!savedOnly;search.value="";category.value="All";price.value="all";sort.value="featured";render();document.getElementById("discover").scrollIntoView();});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const menu=document.getElementById("mainNav"),toggle=document.getElementById("menuToggle");
toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
render();

const languageSelect=document.getElementById("languageSelect");
const originalText=new Map([...document.querySelectorAll("[data-i18n]")].map(el=>[el,el.textContent]));
function applyLanguage(){document.documentElement.lang=lang;languageSelect.value=lang;originalText.forEach((original,el)=>{el.textContent=lang==="en"?original:tx(el.dataset.i18n);});search.placeholder=tr("Search the good stuff…","Busca productos…","Caută produse…");if(dialog.open)dialog.close();render();}
languageSelect.addEventListener("change",()=>{lang=languageSelect.value;localStorage.setItem("gfc-language",lang);applyLanguage();});applyLanguage();
