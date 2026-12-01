// MindFull Photography — category browsing and product enquiry interactions
const productImages = {
  album: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1000&q=85",
  frame: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=85",
  calendar: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1000&q=85",
  polaroid: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85",
  combo: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85"
};

const products = [
  // Albums — catalogue page 2
  ...[
    ["80","A4",2199],["80","A3 Premium",2799],["80","Signature",3299],
    ["100","A4",2399],["100","A3 Premium",2999],["100","Signature",3499],
    ["150","A4",2999],["150","A3 Premium",3699],["150","Signature",4099],
    ["200","A4",3799],["200","A3 Premium",4399],["200","Signature",4799]
  ].map(([count,style,price]) => ({id:"album-"+count+"-"+style.toLowerCase().replaceAll(" ","-"),category:"albums",type:"album",name:count+" Photos · "+style+" Album",price,priceLabel:"₹"+price.toLocaleString("en-IN"),description:"A hardcover photo album for "+count+" photos in the "+style+" style.",details:["Photo count: "+count+" photos","Album style: "+style,"Catalogue price: ₹"+price.toLocaleString("en-IN")],image:productImages.album})),
  // Frames — catalogue page 3
  {id:"frame-12x8",category:"frames",type:"frame",name:"12 × 8 Photo Frame",price:399,priceLabel:"₹399",description:"A 12 × 8 frame to display a favourite photograph.",details:["Frame size: 12 × 8","Catalogue price: ₹399"],image:productImages.frame},
  {id:"frame-12x18",category:"frames",type:"frame",name:"12 × 18 Photo Frame",price:599,priceLabel:"₹599",description:"A larger 12 × 18 frame for a treasured photograph.",details:["Frame size: 12 × 18","Catalogue price: ₹599"],image:productImages.frame},
  // Calendars — catalogue page 3; 6-page price not legible in extracted text, retained as catalogue-listed value from the provided pricing notes.
  {id:"calendar-3-page",category:"calendars",type:"calendar",name:"3-Page Photo Calendar",price:349,priceLabel:"₹349",description:"A three-page calendar featuring your selected photographs.",details:["Format: 3-page calendar","Catalogue price: ₹349"],image:productImages.calendar},
  {id:"calendar-6-page",category:"calendars",type:"calendar",name:"6-Page Photo Calendar",price:649,priceLabel:"₹649",description:"A six-page calendar featuring your selected photographs.",details:["Format: 6-page calendar","Catalogue price: ₹649"],image:productImages.calendar},
  // Polaroid — printed catalogue shows both ₹99 and ₹100 for 10 photos; do not silently choose one.
  {id:"polaroid-10",category:"polaroids",type:"polaroid",name:"10 Polaroid Photos",price:null,priceLabel:"Price to confirm",description:"A set of ten Polaroid-style photo prints.",details:["Quantity: 10 Polaroid photos","The catalogue displays both ₹99 and ₹100. Please confirm the current price."],image:productImages.polaroid},
  {id:"polaroid-20",category:"polaroids",type:"polaroid",name:"20 Polaroid Photos",price:null,priceLabel:"Included in selected combos",description:"A set of twenty Polaroid-style photo prints, listed as part of selected combo packages.",details:["Quantity: 20 Polaroid photos","Standalone price is not listed in the catalogue."],image:productImages.polaroid},
  // Family Collection — catalogue page 4
  {id:"family-mini",category:"combos",type:"combo",group:"family",name:"Family Mini",price:799,priceLabel:"₹799",description:"A budget family keepsake combo.",details:["1 × 12 × 8 framed family portrait","1 × wall-mounted 3-page calendar","5 Polaroid photos"],image:productImages.combo},
  {id:"family-memories",category:"combos",type:"combo",group:"family",name:"Family Memories",price:3747,priceLabel:"₹3,747 subtotal + Journey Book price on request",description:"A premium family collection. Journey Book is priced separately on request.",details:["1 × 12 × 18 framed family portrait","1 × 100-photo A4 album","1 × wall-mounted 6-page calendar","10 Polaroid photos","1 × Journey Book","Product subtotal before Journey Book: ₹3,747","Journey Book: Contact for price"],image:productImages.combo},
  // Dad's Little Princess — catalogue page 5
  {id:"daddys-love",category:"combos",type:"combo",group:"family",name:"Daddy's Love",price:449,priceLabel:"₹449",description:"A budget father-daughter keepsake combo.",details:["1 × 12 × 8 framed father-daughter portrait","5 Polaroid photos"],image:productImages.combo},
  {id:"dads-little-princess",category:"combos",type:"combo",group:"family",name:"Dad's Little Princess",price:2858,priceLabel:"₹2,858 subtotal + Journey Book price on request",description:"A premium father-daughter collection. Journey Book is priced separately on request.",details:["1 × 12 × 18 hero photo frame","6 Polaroid photos","1 × 80-photo A4 album","1 × Journey Book","Product subtotal before Journey Book: ₹2,858","Journey Book: Contact for price"],image:productImages.combo},
  // Mom's Little Prince — catalogue page 6
  {id:"moms-little-champ",category:"combos",type:"combo",group:"family",name:"Mom's Little Champ",price:449,priceLabel:"₹449",description:"A budget mother-son keepsake combo.",details:["1 × 12 × 8 framed mother-son portrait","5 Polaroid photos"],image:productImages.combo},
  {id:"moms-little-prince",category:"combos",type:"combo",group:"family",name:"Mom's Little Prince",price:2858,priceLabel:"₹2,858 subtotal + Journey Book price on request",description:"A premium mother-son collection. Journey Book is priced separately on request.",details:["1 × 12 × 18 hero photo frame","6 Polaroid photos","1 × 80-photo A4 album","1 × Journey Book","Product subtotal before Journey Book: ₹2,858","Journey Book: Contact for price"],image:productImages.combo},
  // Memory Starter and Friends Forever — catalogue page 7
  {id:"memory-starter-1",category:"combos",type:"combo",group:"occasion",name:"Memory Starter · Combo 1",price:699,priceLabel:"₹699",description:"A small starter package for beautiful memories.",details:["12 × 8 frame","3-page calendar"],image:productImages.combo},
  {id:"memory-starter-2",category:"combos",type:"combo",group:"occasion",name:"Memory Starter · Combo 2",price:799,priceLabel:"₹799",description:"A starter package with a frame, calendar and Polaroids.",details:["12 × 8 frame","3-page calendar","10 Polaroid photos"],image:productImages.combo},
  {id:"friends-forever-1",category:"combos",type:"combo",group:"friends",name:"Friends Forever · Combo 1",price:699,priceLabel:"₹699",description:"A simple keepsake package to celebrate friendship.",details:["12 × 8 frame","3-page calendar"],image:productImages.combo},
  {id:"friends-forever-2",category:"combos",type:"combo",group:"friends",name:"Friends Forever · Combo 2",price:1399,priceLabel:"₹1,399",description:"A larger friendship package with calendar and Polaroid prints.",details:["12 × 18 frame","6-page calendar","20 Polaroid photos"],image:productImages.combo},
  // Teacher's Memories and Timeless Memories — catalogue page 8
  {id:"teachers-memories-1",category:"combos",type:"combo",group:"occasion",name:"Teacher's Memories · Combo 1",price:849,priceLabel:"₹849",description:"A little appreciation and a lifetime of memories.",details:["12 × 8 frame","3-page calendar","15 Polaroid photos"],image:productImages.combo},
  {id:"teachers-memories-2",category:"combos",type:"combo",group:"occasion",name:"Teacher's Memories · Combo 2",price:1199,priceLabel:"₹1,199",description:"A thoughtful teacher appreciation package.",details:["12 × 18 frame","6-page calendar"],image:productImages.combo},
  {id:"teachers-memories-3",category:"combos",type:"combo",group:"occasion",name:"Teacher's Memories · Combo 3",price:null,priceLabel:"Album upgrade: pay ₹600 extra to upgrade to Premium Album",description:"An album-based teacher appreciation package. Base combo price is not printed clearly in the catalogue.",details:["80-photo album","12 × 8 frame","3-page calendar","Pay ₹600 extra to upgrade to Premium Album","Base combo price: Please confirm"],image:productImages.combo},
  {id:"timeless-1",category:"combos",type:"combo",group:"premium",name:"Timeless Memories · Combo 1",price:3299,priceLabel:"₹3,299",description:"A timeless album, frame and calendar collection.",details:["100-photo album","12 × 8 frame","6-page calendar","Pay ₹600 extra to upgrade to Premium Album"],image:productImages.combo},
  {id:"timeless-2",category:"combos",type:"combo",group:"premium",name:"Timeless Memories · Combo 2",price:3199,priceLabel:"₹3,199",description:"A timeless album, frame and calendar collection.",details:["100-photo album","12 × 18 frame","3-page calendar","Pay ₹600 extra to upgrade to Premium Album"],image:productImages.combo},
  // Department Chronicles and Signature Collection — catalogue page 9
  {id:"department-1",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Combo 1",price:2699,priceLabel:"₹2,699",description:"A department keepsake collection.",details:["12 × 18 frame","80-photo album","Pay ₹600 extra to upgrade to Premium Album"],image:productImages.combo},
  {id:"department-2",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Combo 2",price:3299,priceLabel:"₹3,299",description:"A department keepsake collection.",details:["150-photo album","12 × 8 frame","Pay ₹700 extra to upgrade to Premium Album"],image:productImages.combo},
  {id:"department-3",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Combo 3",price:2999,priceLabel:"₹2,999",description:"A department keepsake collection.",details:["100-photo album","6-page calendar","Pay ₹600 extra to upgrade to Premium Album"],image:productImages.combo},
  {id:"department-4",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Combo 4",price:2799,priceLabel:"₹2,799",description:"A department keepsake collection.",details:["6-page calendar","80-photo album","Pay ₹600 extra to upgrade to Premium Album"],image:productImages.combo},
  {id:"signature-1",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Combo 1",price:3349,priceLabel:"₹3,349",description:"Premium album and calendar collection.",details:["80-photo A3 Premium album","6-page calendar","Pay ₹500 extra to upgrade to Signature Album (Pad with Bag)"],image:productImages.combo},
  {id:"signature-2",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Combo 2",price:3599,priceLabel:"₹3,599",description:"Premium signature album and frame collection.",details:["80-photo Signature (Pad with Bag) album","12 × 8 frame"],image:productImages.combo},
  {id:"signature-3",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Combo 3",price:3499,priceLabel:"₹3,499",description:"Premium album and frame collection.",details:["100-photo A3 Premium album","12 × 18 frame","Pay ₹500 extra to upgrade to Signature Album (Pad with Bag)"],image:productImages.combo},
  {id:"signature-4",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Combo 4",price:4399,priceLabel:"₹4,399",description:"A premium 150-photo album and frame collection.",details:["150-photo Signature (Pad with Bag) album","12 × 8 frame"],image:productImages.combo},
  {id:"signature-5",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Combo 5",price:4999,priceLabel:"₹4,999",description:"A premium 200-photo album and calendar collection.",details:["200-photo A3 Premium album","6-page calendar","Pay ₹400 extra to upgrade to Signature Album (Pad with Bag)"],image:productImages.combo},
  {id:"signature-6",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Combo 6",price:5299,priceLabel:"₹5,299",description:"A premium 200-photo album and frame collection.",details:["200-photo Signature (Pad with Bag) album","12 × 18 frame"],image:productImages.combo},
  // My Gang — catalogue pages 10 and 11
  {id:"my-gang-1",category:"combos",type:"combo",group:"friends",name:"My Gang · Combo 1",price:749,priceLabel:"₹749",description:"A friends collection with two frames.",details:["12 × 8 frame × 2 pieces"],image:productImages.combo},
  {id:"my-gang-2",category:"combos",type:"combo",group:"friends",name:"My Gang · Combo 2",price:2099,priceLabel:"₹2,099",description:"A friends collection with three frames and three calendars.",details:["3 × (12 × 8 frame)","3-page calendar × 3"],image:productImages.combo},
  {id:"my-gang-3",category:"combos",type:"combo",group:"friends",name:"My Gang · Combo 3",price:849,priceLabel:"₹849",description:"A friends collection with frames and Polaroid photos.",details:["12 × 8 frame × 2 pieces","10 Polaroid photos"],image:productImages.combo},
  {id:"my-gang-4",category:"combos",type:"combo",group:"friends",name:"My Gang · Combo 4",price:749,priceLabel:"₹749",description:"A friends collection with a large frame and Polaroids.",details:["12 × 18 frame","20 Polaroid photos"],image:productImages.combo},
  {id:"my-gang-5",category:"combos",type:"combo",group:"friends",name:"My Gang · Combo 5",price:null,priceLabel:"Price on request",description:"A Journey Book and frame keepsake.",details:["Journey Book","12 × 8 frame","Price on request"],image:productImages.combo},
  {id:"my-gang-6",category:"combos",type:"combo",group:"friends",name:"My Gang · Combo 6",price:null,priceLabel:"Price on request",description:"A Journey Book and large frame keepsake.",details:["12 × 18 frame","Journey Book","Price on request"],image:productImages.combo}
];

const headerMarkup = `<header class="site-header"><div class="container navbar"><a class="brand" href="index.html"><span class="brand-mark">M</span><span class="brand-copy"><strong>MINDFULL</strong><small>PHOTOGRAPHY</small></span></a><button class="menu-toggle" id="menuToggle" type="button" aria-label="Open navigation" aria-controls="primaryNav" aria-expanded="false"><span></span><span></span><span></span></button><nav class="nav-links" id="primaryNav"><a href="index.html">Home</a><a href="albums.html">Albums</a><a href="frames.html">Frames</a><a href="calendars.html">Calendars</a><a href="polaroids.html">Polaroids</a></nav><a class="cart-link" href="cart.html" aria-label="Shopping cart"><svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg><span id="cartCount">0</span></a><a class="header-cta" href="index.html#collections"><span class="header-cta-copy">Explore collections</span><span class="header-cta-icon" aria-hidden="true">↗</span></a></div></header>`;
const footerMarkup = `<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><a class="brand brand-footer" href="index.html"><span class="brand-mark">M</span><span class="brand-copy"><strong>MINDFULL</strong><small>PHOTOGRAPHY</small></span></a><p>Creating Smiles.<br>Preserving Relationships.</p></div><div class="footer-column"><h3>Explore</h3><a href="index.html">Home</a><a href="albums.html">Albums</a><a href="frames.html">Frames</a><a href="combos.html">Combo collections</a></div><div class="footer-column"><h3>More products</h3><a href="calendars.html">Calendars</a><a href="polaroids.html">Polaroids</a></div><div class="footer-column"><h3>Ordering</h3><p>Choose a product and prepare an enquiry from its details page. Official contact details can be connected when provided.</p></div></div><div class="container footer-bottom"><p>© <span id="currentYear"></span> MindFull Photography. All rights reserved.</p><p>Made for memories. ♡</p></div></footer>`;

function productCard(product) {
  return `<article class="product-card"><a class="product-image" href="product.html?id=${encodeURIComponent(product.id)}"><img src="${product.image || productImages[product.type] || productImages.combo}" alt="${product.name}"><span class="product-label">${product.type === "combo" ? "COMBO COLLECTION" : product.category.toUpperCase()}</span></a><div class="product-details"><p class="product-category">${product.category.toUpperCase()}</p><h3>${product.name}</h3><div class="product-meta"><strong>${product.priceLabel}</strong><a href="product.html?id=${encodeURIComponent(product.id)}">View details <span>↗</span></a></div><button class="add-cart-button" type="button" data-add-cart="${product.id}">Add to bag +</button></div></article>`;
}
function getComboCollection(product) {
  if (product.id.startsWith("family-") || product.id.startsWith("daddys-") || product.id.startsWith("dads-") || product.id.startsWith("moms-")) return "family";
  if (product.id.startsWith("memory-starter-")) return "memory-starter";
  if (product.id.startsWith("friends-forever-")) return "friends-forever";
  if (product.id.startsWith("teachers-memories-")) return "teachers-memories";
  if (product.id.startsWith("timeless-")) return "timeless";
  if (product.id.startsWith("department-")) return "department";
  if (product.id.startsWith("signature-")) return "signature";
  if (product.id.startsWith("my-gang-")) return "my-gang";
  return "other";
}

function renderCategory() {
  const filename = location.pathname.split("/").pop() || "index.html";
  const category = filename.replace(".html", "");
  const target = document.getElementById("categoryProducts");
  if (!target) return;
  const list = products.filter(p => p.category === category);
  const count = document.getElementById("catalogCount");
  const renderList = items => {
    target.innerHTML = items.map(productCard).join("") || '<div class="empty-state"><h2>No products found</h2><p>Try another collection filter.</p></div>';
    if (count) count.textContent = "Showing " + items.length + " of " + list.length + " catalogue options";
  };
  renderList(list);
  if (category === "combos") {
    const filters = document.getElementById("comboFilters");
    filters?.addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      filters.querySelectorAll("button").forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const filter = button.dataset.filter;
      renderList(list.filter(p => filter === "all" || getComboCollection(p) === filter));
    });

    const requestedFilter = new URLSearchParams(location.search).get("filter");
    if (requestedFilter) {
      const requestedButton = document.querySelector('#comboFilters [data-filter="' + requestedFilter + '"]');
      if (requestedButton) requestedButton.click();
    }
  }
}
function renderProduct() {
  const root = document.getElementById("productDetail");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const product = products.find(item => item.id === id);
  if (!product) {
    root.innerHTML = '<div class="empty-state"><h1>Product not found</h1><p>Please return to a category and choose a product.</p><a class="button button-dark" href="index.html">Back to home</a></div>';
    return;
  }
  const price = product.priceLabel;
  root.innerHTML = `<a class="back-link" href="${product.category}.html">← Back to ${product.category === "combos" ? "combo collections" : product.category}</a><div class="detail-grid"><div class="detail-image"><img src="${product.image || productImages[product.type] || productImages.combo}" alt="${product.name}"></div><div class="detail-copy"><p class="eyebrow">${product.category.toUpperCase()}</p><h1>${product.name}</h1><p class="detail-price">${price}</p><p class="detail-description">${product.description}</p><h2>What's included</h2><ul class="detail-list">${product.details.map(line => `<li>${line}</li>`).join("")}</ul><div class="detail-actions"><button class="button button-dark" id="addDetailCart" type="button">Add to bag +</button><button class="button button-gold" id="showEnquiry" type="button">Enquire about this <span>→</span></button></div><p class="catalog-note">This is a catalogue enquiry preview. Submitting an actual order requires the business's official contact or order system.</p></div></div><section class="enquiry-panel" id="enquiryPanel" hidden><div><p class="eyebrow">LET'S MAKE IT YOURS</p><h2>Prepare your enquiry</h2><p>Enter your details and create a message about this product. You can copy it and send it through the business's official contact channel.</p></div><form id="enquiryForm"><label for="customerName">Your name</label><input id="customerName" name="customerName" required placeholder="Enter your name"><label for="customerPhone">Phone number</label><input id="customerPhone" name="customerPhone" required inputmode="tel" placeholder="Enter your phone number"><label for="customerNote">Additional details (optional)</label><textarea id="customerNote" name="customerNote" rows="3" placeholder="Customization, quantity or questions"></textarea><button class="button button-dark" type="submit">Prepare enquiry message</button></form><div class="prepared-message" id="preparedMessage" hidden><label for="messageOutput">Your enquiry message</label><textarea id="messageOutput" rows="7" readonly></textarea><button class="button button-gold" id="copyEnquiry" type="button">Copy enquiry</button><p id="copyStatus" class="catalog-note" aria-live="polite"></p></div></section>`;
  document.getElementById("addDetailCart").addEventListener("click", () => { addToCart(product.id); document.getElementById("addDetailCart").textContent = "Added to bag ✓"; });
  document.getElementById("showEnquiry").addEventListener("click", () => {
    const panel = document.getElementById("enquiryPanel");
    panel.hidden = false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
  document.getElementById("enquiryForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello MindFull Photography, I would like to enquire about:",
      "Product: " + product.name,
      "Listed price: " + product.priceLabel,
      "Name: " + form.get("customerName"),
      "Phone: " + form.get("customerPhone"),
      "Additional details: " + (form.get("customerNote") || "Not specified")
    ].join("\n");
    document.getElementById("messageOutput").value = message;
    document.getElementById("preparedMessage").hidden = false;
  });
  document.getElementById("copyEnquiry").addEventListener("click", async () => {
    const output = document.getElementById("messageOutput");
    try { await navigator.clipboard.writeText(output.value); document.getElementById("copyStatus").textContent = "Enquiry copied. Send it through the official business contact channel."; }
    catch { output.select(); document.execCommand("copy"); document.getElementById("copyStatus").textContent = "Select and copy the enquiry message."; }
  });
}

function readCart() {
  try { return JSON.parse(localStorage.getItem("mindfullCart") || "[]"); }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem("mindfullCart", JSON.stringify(cart));
  updateCartCount();
}
function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const cart = readCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({id:product.id, quantity:1});
  saveCart(cart);
}
function updateCartCount() {
  const count = readCart().reduce((sum,item) => sum + item.quantity, 0);
  document.querySelectorAll("#cartCount").forEach(node => node.textContent = count);
}
function renderTrustStrip() {
  const hero = document.querySelector(".page-hero");
  if (!hero || document.querySelector(".trust-strip")) return;
  hero.insertAdjacentHTML("afterend", `<section class="trust-strip"><div class="container trust-strip-grid"><div><strong>15 years</strong><span>Photography experience</span></div><div><strong>Made for memories</strong><span>Albums, frames and keepsakes</span></div><div><strong>Clear catalogue</strong><span>Product details and listed prices</span></div><div><strong>Personal enquiry</strong><span>Ask before confirming your order</span></div></div></section>`);
}
function renderCart() {
  const root = document.getElementById("cartPage");
  if (!root) return;
  const cart = readCart();
  const items = cart.map(item => ({...item, product:products.find(p => p.id === item.id)})).filter(item => item.product);
  if (!items.length) {
    root.innerHTML = `<div class="empty-state"><p class="eyebrow">YOUR KEEPSAKES</p><h1>Your bag is waiting for a memory.</h1><p>Explore the collections and add something meaningful.</p><a class="button button-dark" href="combos.html">Explore collections →</a></div>`;
    return;
  }
  const total = items.reduce((sum,item) => sum + (item.product.price == null ? 0 : item.product.price * item.quantity), 0);
  const hasUnpriced = items.some(item => item.product.price == null);
  root.innerHTML = `<div class="cart-layout"><div><div class="listing-heading"><h1>Your shopping bag</h1><p>${items.reduce((n,item)=>n+item.quantity,0)} item(s)</p></div><div class="cart-items">${items.map(({product,quantity}) => `<article class="cart-item"><img src="${product.image || productImages[product.type] || productImages.combo}" alt="${product.name}"><div class="cart-item-copy"><p class="product-category">${product.category.toUpperCase()}</p><h2>${product.name}</h2><strong>${product.priceLabel}</strong><div class="quantity-control"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button><button class="remove-item" type="button" data-remove="${product.id}">Remove</button></div></div><a class="cart-view-link" href="product.html?id=${encodeURIComponent(product.id)}">Details ↗</a></article>`).join("")}</div></div><aside class="cart-summary"><p class="eyebrow">ORDER SUMMARY</p><h2>Estimated total</h2><strong class="cart-total">₹${total.toLocaleString("en-IN")}</strong>${hasUnpriced ? '<p class="catalog-note">Some selected items have a price that must be confirmed. The displayed total excludes those items.</p>' : ''}<p class="catalog-note">This is a request preview, not a confirmed purchase. The business will confirm availability, final pricing and next steps.</p><button class="button button-gold" id="prepareOrder" type="button">Prepare order enquiry →</button><a class="continue-link" href="combos.html">Continue exploring</a></aside></div><section class="checkout-panel" id="checkoutPanel" hidden><div><p class="eyebrow">ONE LAST STEP</p><h2>Prepare your order enquiry</h2><p>Share your contact details to create a message you can copy and send to the business through its official channel.</p></div><form id="checkoutForm"><label for="orderName">Your name</label><input id="orderName" required placeholder="Enter your name"><label for="orderPhone">Phone number</label><input id="orderPhone" required inputmode="tel" placeholder="Enter your phone number"><label for="orderNotes">Special instructions (optional)</label><textarea id="orderNotes" rows="3" placeholder="Photo preferences, quantities or questions"></textarea><button class="button button-dark" type="submit">Create order enquiry</button></form><div class="order-message" id="orderMessage" hidden><label for="orderOutput">Your order enquiry</label><textarea id="orderOutput" rows="12" readonly></textarea><button class="button button-gold" id="copyOrder" type="button">Copy order enquiry</button><p id="orderCopyStatus" class="catalog-note" aria-live="polite"></p></div></section>`;
  root.querySelectorAll("[data-quantity]").forEach(button => button.addEventListener("click", () => {
    const next = readCart().map(item => item.id === button.dataset.quantity ? {...item,quantity:item.quantity + Number(button.dataset.change)} : item).filter(item => item.quantity > 0);
    saveCart(next); renderCart();
  }));
  root.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => { saveCart(readCart().filter(item => item.id !== button.dataset.remove)); renderCart(); }));
  document.getElementById("prepareOrder").addEventListener("click", () => {
    const panel = document.getElementById("checkoutPanel");
    panel.hidden = false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
  document.getElementById("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();
    const orderItems = items.map(({product,quantity}) => `• ${product.name} × ${quantity} — ${product.priceLabel}`).join("\n");
    const message = [ "Hello MindFull Photography, I would like to enquire about this order:", orderItems, "Estimated priced subtotal: ₹" + total.toLocaleString("en-IN"), "Name: " + document.getElementById("orderName").value, "Phone: " + document.getElementById("orderPhone").value, "Notes: " + (document.getElementById("orderNotes").value || "None"), "Please confirm final price, availability and ordering details." ].join("\n");
    document.getElementById("orderOutput").value=message;
    document.getElementById("orderMessage").hidden=false;
  });
  document.getElementById("copyOrder").addEventListener("click", async () => {
    const output=document.getElementById("orderOutput");
    try { await navigator.clipboard.writeText(output.value); document.getElementById("orderCopyStatus").textContent="Order enquiry copied. Send it through the official business contact channel."; }
    catch { output.select(); document.execCommand("copy"); document.getElementById("orderCopyStatus").textContent="Select and copy the order enquiry."; }
  });
}
document.addEventListener("click", event => {
  const button=event.target.closest("[data-add-cart]");
  if (!button) return;
  addToCart(button.dataset.addCart);
  const original=button.textContent;
  button.textContent="Added ✓";
  button.disabled=true;
  setTimeout(()=>{button.textContent=original;button.disabled=false;},1200);
});


function initHeroSlideshow() {
  const slideshow = document.getElementById("heroSlideshow");
  if (!slideshow) return;

  const slides = [
    { src: "assets/images/memories/friends-forever.jpg", alt: "Friends enjoying time together" },
    { src: "assets/images/memories/dads-little-princess.jpg", alt: "A father sharing a special moment with his daughter" },
    { src: "assets/images/memories/teachers-memories.jpg", alt: "A teacher helping students in a classroom" },
    { src: "assets/images/memories/family-memories.jpg", alt: "A family spending time together" },
    { src: "assets/images/memories/timeless-memories.jpg", alt: "Loved ones celebrating a special moment" },
    { src: "assets/images/memories/department-chronicles.jpg", alt: "College friends celebrating a milestone" }
  ];
  const layers = [document.getElementById("heroSlideA"), document.getElementById("heroSlideB")];
  const dots = Array.from(slideshow.querySelectorAll("[data-slide-to]"));
  const counter = document.getElementById("heroSlideCounter");
  const previous = document.getElementById("heroSlidePrev");
  const next = document.getElementById("heroSlideNext");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let activeLayer = 0;
  let timer = null;

  slides.slice(1).forEach(slide => { const image = new Image(); image.src = slide.src; });

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    const incomingLayer = 1 - activeLayer;
    layers[incomingLayer].src = slides[current].src;
    layers[incomingLayer].alt = slides[current].alt;
    layers[incomingLayer].removeAttribute("aria-hidden");
    layers[activeLayer].setAttribute("aria-hidden", "true");
    layers[incomingLayer].classList.add("is-active");
    layers[activeLayer].classList.remove("is-active");
    activeLayer = incomingLayer;
    dots.forEach((dot, dotIndex) => {
      const selected = dotIndex === current;
      dot.classList.toggle("is-active", selected);
      dot.setAttribute("aria-pressed", String(selected));
    });
    if (counter) counter.innerHTML = String(current + 1).padStart(2, "0") + " <span>—</span> " + String(slides.length).padStart(2, "0");
  }

  showSlide(0);

  function stopTimer() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }
  function startTimer() {
    stopTimer();
    if (!reduceMotion && !document.hidden) timer = window.setInterval(() => showSlide(current + 1), 4800);
  }
  previous.addEventListener("click", () => { showSlide(current - 1); startTimer(); });
  next.addEventListener("click", () => { showSlide(current + 1); startTimer(); });
  dots.forEach(dot => dot.addEventListener("click", () => { showSlide(Number(dot.dataset.slideTo)); startTimer(); }));
  slideshow.addEventListener("mouseenter", stopTimer);
  slideshow.addEventListener("mouseleave", startTimer);
  slideshow.addEventListener("focusin", stopTimer);
  slideshow.addEventListener("focusout", event => {
    if (!slideshow.contains(event.relatedTarget)) startTimer();
  });
  document.addEventListener("visibilitychange", () => document.hidden ? stopTimer() : startTimer());
  startTimer();
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroSlideshow();
  const header = document.getElementById("siteHeader");
  const footer = document.getElementById("siteFooter");
  if (header) header.innerHTML = headerMarkup;
  if (footer) footer.innerHTML = footerMarkup;
  renderTrustStrip();
  updateCartCount();
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
  }
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
  renderCategory();
  renderProduct();
  renderCart();
});
