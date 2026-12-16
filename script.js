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
const money = n => new Intl.NumberFormat("en-GB",{style:"currency",currency:"EUR"}).format(n);
function render(){
 let list = products.filter(p=>{
  const q=search.value.trim().toLowerCase();
  const matchesText=(p.name+" "+p.category+" "+p.description).toLowerCase().includes(q);
  const matchesCat=category.value==="All"||p.category===category.value;
  const matchesPrice=price.value==="all"||(price.value==="under20"&&p.price<20)||(price.value==="20to50"&&p.price>=20&&p.price<=50)||(price.value==="over50"&&p.price>50);
  return matchesText&&matchesCat&&matchesPrice;
 });
 if(sort.value==="low") list.sort((a,b)=>a.price-b.price);
 if(sort.value==="high") list.sort((a,b)=>b.price-a.price);
 grid.innerHTML=list.map(p=>`
  <article class="product-card">
   <div class="product-visual" data-open="${p.id}" tabindex="0" role="button" aria-label="View ${p.name}">
    <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='.15'">
    <span class="product-tag">${p.tag}</span>
    <button class="save-button ${favorites.has(p.id)?"saved":""}" data-save="${p.id}" aria-label="${favorites.has(p.id)?"Remove from":"Save to"} favourites">${favorites.has(p.id)?"♥":"♡"}</button>
   </div>
   <div class="product-info">
    <div class="product-meta"><span>${p.category}</span><span>GOOD FIND Nº 0${p.id}</span></div>
    <h3>${p.name}</h3><p>${p.description}</p>
    <div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="view-link" data-open="${p.id}">DISCOVER ↗</button></div>
   </div>
  </article>`).join("");
 document.getElementById("resultCount").textContent=`${list.length} ${list.length===1?"FIND":"FINDS"}`;
 document.getElementById("emptyState").hidden=list.length!==0;
 document.getElementById("favoriteCount").textContent=favorites.size;
}
function showProduct(id){
 const p=products.find(x=>x.id===Number(id)); if(!p)return;
 document.getElementById("dialogImage").style.backgroundImage=`url("${p.image}")`;
 document.getElementById("dialogCategory").textContent=p.category+" / GOOD FIND Nº 0"+p.id;
 document.getElementById("dialogTitle").textContent=p.name;
 document.getElementById("dialogDescription").textContent=p.description;
 document.getElementById("dialogPrice").textContent=money(p.price);
 // Placeholder destination: replace with your own approved affiliate URL.
 document.getElementById("dialogLink").href="#";
 document.getElementById("dialogLink").onclick=e=>{e.preventDefault();alert("This is a demo product. Add a verified retailer URL and your approved affiliate link in script.js before publishing.");};
 dialog.showModal();
}
grid.addEventListener("click",e=>{
 const save=e.target.closest("[data-save]");
 if(save){const id=Number(save.dataset.save);favorites.has(id)?favorites.delete(id):favorites.add(id);localStorage.setItem("gfc-favorites",JSON.stringify([...favorites]));render();return;}
 const open=e.target.closest("[data-open]");if(open)showProduct(open.dataset.open);
});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open]")){e.preventDefault();showProduct(e.target.dataset.open);}});
[search,category,price,sort].forEach(el=>el.addEventListener(el===search?"input":"change",render));
document.getElementById("clearFilters").addEventListener("click",()=>{search.value="";category.value="All";price.value="all";sort.value="featured";render();});
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{category.value=btn.dataset.category;document.getElementById("discover").scrollIntoView();render();}));
document.getElementById("favoritesShortcut").addEventListener("click",()=>{search.value="";category.value="All";price.value="all";sort.value="featured";render();grid.innerHTML=products.filter(p=>favorites.has(p.id)).map(p=>`<article class="product-card"><div class="product-visual" data-open="${p.id}"><img src="${p.image}" alt="${p.name}"><span class="product-tag">SAVED FIND</span></div><div class="product-info"><h3>${p.name}</h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="view-link" data-open="${p.id}">DISCOVER ↗</button></div></div></article>`).join("");document.getElementById("resultCount").textContent=`${favorites.size} SAVED FINDS`;document.getElementById("emptyState").hidden=favorites.size!==0;document.getElementById("discover").scrollIntoView();});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const menu=document.getElementById("mainNav"),toggle=document.getElementById("menuToggle");
toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
render();
