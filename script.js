const products = [
      {id:1,name:"DPL Core Tee",type:"Tops",category:"tops",price:189000,image:"core-tee-black.png",tag:"BEST SELLER"},
      {id:2,name:"Concrete Hoodie",type:"Tops",category:"tops",price:389000,image:"concrete-hoodie.png",tag:"NEW"},
      {id:4,name:"DPL Trucker Cap",type:"Accessories",category:"accessories",price:149000,image:"trucker-cap.png",tag:""},
      {id:5,name:"After Hours Deck",type:"Skate",category:"skate",price:499000,image:"after-hours-deck.png",tag:"LIMITED"},
      {id:6,name:"No Signal Tee",type:"Tops",category:"tops",price:199000,image:"no-signal-tee-white.png",tag:""},
      {id:7,name:"DPL Knit Beanie",type:"Accessories",category:"accessories",price:129000,image:"knit-beanie.png",tag:"NEW"},
      {id:8,name:"DPL Classic Deck",type:"Skate",category:"skate",price:529000,image:"classic-deck.png",tag:""}
    ];
    const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
    let cart = JSON.parse(localStorage.getItem("dapleCart") || "[]");
    let activeFilter = "all";
    const grid = document.getElementById("productGrid");
    function renderProducts(){
      const shown = products.filter(p => activeFilter==="all" || p.category===activeFilter);
      grid.innerHTML = shown.map(p=>`<article class="product-card">
        <div class="product-image"><img class="product-photo" src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="tag">${p.tag}</span>`:""}<button class="quick-add" data-add="${p.id}">+ Add to bag</button></div>
        <div class="product-info"><div><div class="product-name">${p.name}</div><div class="product-type">${p.type} / DAPLE Dept.</div></div><div class="price">${rupiah(p.price)}</div></div>
      </article>`).join("");
    }
    function saveCart(){localStorage.setItem("dapleCart",JSON.stringify(cart));renderCart()}
    function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart()}
    function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
    function renderCart(){
      const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+x.qty*products.find(p=>p.id===x.id).price,0);
      document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("subtotal").textContent=rupiah(total);
      document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><div class="cart-thumb">D.</div><div><strong>${p.name}</strong><small>${rupiah(p.price)}</small><div class="qty"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove" data-remove="${p.id}">Remove</button></div>`}).join(""):`<div class="empty">Your bag is empty.<br>Go find your next daily uniform.</div>`;
      document.getElementById("checkoutBtn").disabled=!cart.length;document.getElementById("checkoutBtn").style.opacity=cart.length?1:.45;
    }
    function toggleCart(open){document.getElementById("overlay").classList.toggle("open",open);document.getElementById("cartDrawer").classList.toggle("open",open)}
    document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
    grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b){addToCart(Number(b.dataset.add));b.textContent="Added ✓";setTimeout(()=>b.textContent="+ Add to bag",900)}});
    document.getElementById("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q)changeQty(Number(q.dataset.qty),Number(q.dataset.delta));if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));saveCart()}});
    document.getElementById("openCart").onclick=()=>toggleCart(true);document.getElementById("closeCart").onclick=()=>toggleCart(false);document.getElementById("overlay").onclick=()=>toggleCart(false);
    document.getElementById("checkoutBtn").onclick=()=>{toggleCart(false);document.getElementById("checkoutModal").classList.add("open")};
    document.getElementById("cancelCheckout").onclick=()=>document.getElementById("checkoutModal").classList.remove("open");
    document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.target);const orderId="DPL-"+Date.now().toString().slice(-6);document.getElementById("orderMessage").textContent=`Terima kasih, ${data.get("name")}! Pesanan demo ${orderId} berhasil dibuat. Hubungkan checkout ke backend/payment gateway sebelum website dipublikasikan.`;cart=[];saveCart();e.target.reset()});
    document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="You're on the list. See you out there.";e.target.reset()});
    renderProducts();renderCart();
