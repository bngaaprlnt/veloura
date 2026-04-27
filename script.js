/* script.js - simple SPA-ish navigation and cart */
const products = [{"id": 1, "name": "Cardigan Velvet Aurora", "price": 249000, "img": "https://images.garmentory.com/images/8484696/xl/Velvet-Aurora-Boxy-Cardigan-20221219030906.png?1671419349"}, {"id": 2, "name": "Cardigan Knit Serenity", "price": 199000, "img": "https://www.passenger-clothing.com/cdn/shop/files/cvgcl6ib4ppwe2cpYLGOFRFLza0i9j7sZmdhNpssxCw.jpg?v=1748432056&width=1946"}, {"id": 3, "name": "Cardigan Oversize Luxe", "price": 329000, "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7FXzsrlRJgKeu1cttWcATtSoVLzW4ghpKiA&s"}, {"id": 4, "name": "Cardigan Motif Floral", "price": 179000, "img": "https://down-id.img.susercontent.com/file/id-11134207-7qul3-lgv1tf43is3786"}, {"id": 5, "name": "Cardigan Rajut Beach", "price": 159000, "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvhgS8ZkrwNUBIEt4caF-xYG8NN0xEF-l1wQ&s"}, {"id": 6, "name": "Blouse Satin Elegance", "price": 219000, "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlIyStOk-45QFzPvgR84sEHMoxD3719FeXAg&s"}, {"id": 7, "name": "Blouse Lace Midnight", "price": 189000, "img": "https://shoptangoboutique.com/cdn/shop/files/Joseph_Ribkoff_Midnight_Lace_Detail_Blouse_Style_231764_-_Tango_Boutique-71804.jpg?v=1716710685"}, {"id": 8, "name": "Tunic Chiffon Breeze", "price": 149000, "img": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS75c8cvGgGOD_s9srMY10r1fHV1Bd5831bLw&s"}, {"id": 9, "name": "Crop Top Knit Chic", "price": 129000, "img": "https://shop.mango.com/assets/rcs/pics/static/T1/fotos/S/17011221_52.jpg?ts=1750410335730"}, {"id": 10, "name": "Dress Cardigan Wrap", "price": 279000, "img": "https://www.taylorjaycollection.com/cdn/shop/products/CardiganWrap2_1024x1024.png?v=1678155745"}];


function rupiah(n){ return "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

function renderProducts(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = "";
  products.forEach(p=>{
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">${rupiah(p.price)}</div>
      <div style="margin-top:10px;">
        <button class="btn" onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
      </div>
    `;
    el.appendChild(card);
  });
}

function getCart(){
  return JSON.parse(localStorage.getItem("asal_cart")||"[]");
}
function saveCart(c){ localStorage.setItem("asal_cart", JSON.stringify(c)); renderCartCount(); }
function addToCart(id){
  const p = products.find(x=>x.id===id);
  const cart = getCart();
  const found = cart.find(x=>x.id===id);
  if(found) { found.qty++; } else cart.push({id:p.id,name:p.name,price:p.price,qty:1});
  saveCart(cart);
  alert(p.name + " ditambahkan ke keranjang");
}
function removeFromCart(id){
  let cart = getCart();
  cart = cart.filter(x=>x.id!==id);
  saveCart(cart);
  renderCart();
}
function changeQty(id, delta){
  const cart = getCart();
  const it = cart.find(x=>x.id===id);
  if(!it) return;
  it.qty = Math.max(1, it.qty + delta);
  saveCart(cart);
  renderCart();
}
function renderCartCount(){
  const c = getCart().reduce((s,i)=>s+i.qty,0);
  const el = document.getElementById("cart-count");
  if(el) el.textContent = c;
}
function renderCart(){
  const el = document.getElementById("cart-items");
  if(!el) return;
  const cart = getCart();
  if(cart.length===0){
    el.innerHTML = "<p>Keranjang kosong.</p>";
    document.getElementById("cart-total").textContent = rupiah(0);
    return;
  }
  el.innerHTML = "";
  let total = 0;
  cart.forEach(item=>{
    total += item.price*item.qty;
    const row = document.createElement("div");
    row.className = "card";
    row.style.display="flex";
    row.style.gap="12px";
    row.style.alignItems="center";
    row.innerHTML = `
      <img src="images/prod${item.id}.svg" alt="${item.name}" style="width:120px;height:90px;object-fit:cover;border-radius:8px">
      <div style="flex:1">
        <h3 style="margin:0">${item.name}</h3>
        <div style="margin-top:6px">${rupiah(item.price)} x ${item.qty}</div>
        <div style="margin-top:8px">
          <button class="btn" onclick="changeQty(${item.id},-1)">-</button>
          <button class="btn" onclick="changeQty(${item.id},1)" style="margin-left:8px">+</button>
          <button class="btn" onclick="removeFromCart(${item.id})" style="margin-left:12px;background:linear-gradient(90deg,#ff6b6b,#ff944d)">Hapus</button>
        </div>
      </div>
    `;
    el.appendChild(row);
  });
  document.getElementById("cart-total").textContent = rupiah(total);
}

function initHome(){
  renderProducts("products-grid");
  renderCartCount();
}

function initCartPage(){
  renderCart();
  renderCartCount();
}

function init(){
  // basic routing by page id presence
  if(document.getElementById("products-grid")) initHome();
  if(document.getElementById("cart-items")) initCartPage();
  // attach event handlers for form
  const contactForm = document.getElementById("contact-form");
  if(contactForm){
    contactForm.addEventListener("submit", function(e){
      e.preventDefault();
      alert("Terima kasih! Pesan Anda telah dikirim (demo).");
      contactForm.reset();
    });
  }
}

document.addEventListener("DOMContentLoaded", init);
