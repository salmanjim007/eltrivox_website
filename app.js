import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  addDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCp5vRGTAox9pwVcHhxKWyxhcLw8uOdcfk",
  authDomain: "eltrivox-741e7.firebaseapp.com",
  projectId: "eltrivox-741e7",
  storageBucket: "eltrivox-741e7.firebasestorage.app",
  messagingSenderId: "1043314536987",
  appId: "1:1043314536987:web:0a385f86e24a09c45efebe",
  measurementId: "G-PR5GSX363W"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const WHATSAPP_NUMBER = "8801308997331";
const MESSENGER_URL = "https://m.me/eltrivox";

const DEFAULT_EMAIL_CONFIG = {
  email: "salmanjim044@gmail.com",
  enabled: true
};

const DEFAULT_CATS = [
  "all", "men-shirt", "panjabi", "t-shirt", "long-pant", "underwear",
  "women", "baby", "lifestyle", "device", "mobile-accessories",
  "laptop-accessories", "leather-bag", "leather-shoes", "shoes",
  "watch", "cosmetics"
];

const DEFAULT_OUTFIT_EDIT = {
  eyebrow: "Signature Styling",
  title: "Men & Women Outfit Edit",
  subtitle: "Editorial styling inspiration across formal wear, festive cuts, and modern silhouettes.",
  cards: [
    {
      tag: "Men • Formal",
      title: "Tailored Blazer & Crisp Shirt",
      description: "Structured shoulders and clean lines for formal meetings, dinners, and evenings.",
      buttonText: "Browse Men Shirts",
      category: "men-shirt",
      image: "https://users-photos.b-cdn.net/179947/media/asset/Anna%20Michell%20Portfolio%2083.jpg?width=1080"
    },
    {
      tag: "Women • Chic",
      title: "Modern Blazer & Wide Tailoring",
      description: "Polished contemporary proportions pairing effortless drape with timeless structure.",
      buttonText: "Browse Women Edit",
      category: "women",
      image: "https://cdn.mos.cms.futurecdn.net/cGmkP8Kv59s88BVPhC8YXU.jpg"
    },
    {
      tag: "Men • Festive",
      title: "Heritage Festive & Ethnic Cut",
      description: "Warm tones and refined layering suited for celebrations, Jummah, and gatherings.",
      buttonText: "Browse Panjabi",
      category: "panjabi",
      image: "https://img.magnific.com/free-photo/indian-man-traditional-attire-temple_23-2151996324.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
      tag: "Women • Evening",
      title: "Noir & Gold Evening Edit",
      description: "Champagne accents and dramatic poise crafted for special occasions.",
      buttonText: "Explore Collection",
      category: "women",
      image: "https://images.splitshire.com/full/image_58bdf9.png"
    }
  ]
};

const STARTER_PRODUCTS = [
  { id: "p1", name: "Executive Poplin Men Shirt", category: "men-shirt", price: 1850, compareAtPrice: 2200, stock: 18, sold: 54, description: "Crisp cotton-blend tailored shirt with refined collar and clean cuffs.", image: "https://users-photos.b-cdn.net/179947/media/asset/Anna%20Michell%20Portfolio%2083.jpg?width=1080" },
  { id: "p2", name: "Royal Embroidered Panjabi", category: "panjabi", price: 3200, compareAtPrice: 3800, stock: 12, sold: 78, description: "Classic panjabi with subtle tonal embroidery for festive and Friday wear.", image: "https://img.magnific.com/free-photo/indian-man-traditional-attire-temple_23-2151996324.jpg?semt=ais_hybrid&w=740&q=80" },
  { id: "p3", name: "Heavyweight Luxury T-Shirt", category: "t-shirt", price: 1150, compareAtPrice: 1400, stock: 25, sold: 112, description: "Soft combed cotton t-shirt that keeps its shape wash after wash.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80" },
  { id: "p4", name: "Tailored Chino Long Pant", category: "long-pant", price: 2150, compareAtPrice: 2500, stock: 15, sold: 46, description: "Stretch-comfort long pant cut for smart daily wear and travel.", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80" },
  { id: "p5", name: "Breathable Bamboo Trunk Underwear", category: "underwear", price: 750, compareAtPrice: 900, stock: 32, sold: 89, description: "Tag-free, moisture-wicking waistband trunk designed for all-day comfort.", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=800&q=80" },
  { id: "p6", name: "Champagne & Noir Evening Dress", category: "women", price: 6500, compareAtPrice: 7800, stock: 9, sold: 63, description: "Elegant women dress with fluid drape and refined gold accents.", image: "https://images.splitshire.com/full/image_58bdf9.png" },
  { id: "p7", name: "Soft Organic Baby Dress & Romper Set", category: "baby", price: 1650, compareAtPrice: 1950, stock: 20, sold: 58, description: "Ultra-gentle baby dress set made for delicate skin with easy snap closure.", image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&q=80" },
  { id: "p8", name: "Tailored Women Chic Outfit", category: "women", price: 4450, compareAtPrice: 5200, stock: 14, sold: 71, description: "Modern structured blazer and wide-leg trouser ensemble for refined styling.", image: "https://cdn.mos.cms.futurecdn.net/cGmkP8Kv59s88BVPhC8YXU.jpg" },
  { id: "p9", name: "Smart Fitness & Call Device Watch", category: "device", price: 4200, compareAtPrice: 4900, stock: 8, sold: 37, description: "Sleek smart device with bright display, health tracking, and long battery life.", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80" },
  { id: "p10", name: "MagSafe Braided Mobile Charger & Power Kit", category: "mobile-accessories", price: 1490, compareAtPrice: 1750, stock: 28, sold: 84, description: "Fast-charging mobile accessory bundle with reinforced cable and surge protection.", image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80" },
  { id: "p11", name: "Aluminum Laptop Stand & USB-C Hub", category: "laptop-accessories", price: 2850, compareAtPrice: 3300, stock: 11, sold: 49, description: "Ergonomic laptop accessory elevating screen angle with multi-port connectivity.", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80" },
  { id: "p12", name: "Heritage Leather Bag", category: "leather-bag", price: 4900, compareAtPrice: 5600, stock: 6, sold: 66, description: "Structured leather bag with brass hardware and spacious interior compartments.", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80" }
];

let customProducts = [];
let hiddenStarterIds = new Set();
let extraCategories = [];
let allOrdersCache = [];
let notificationsCache = [];
let outfitConfig = {
  ...DEFAULT_OUTFIT_EDIT,
  cards: DEFAULT_OUTFIT_EDIT.cards.map(c => ({ ...c }))
};
let activeCategory = "all";
let searchTerm = "";
let sortBy = "featured";
let bag = [];

try {
  const savedBag = JSON.parse(localStorage.getItem("eltrivox_bag_v1") || "[]");
  if (Array.isArray(savedBag)) bag = savedBag;
} catch (e) {
  bag = [];
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function saveBag() {
  try {
    localStorage.setItem("eltrivox_bag_v1", JSON.stringify(bag));
  } catch (e) {}
  renderBagDrawer();
}

function getDeliveryFee() {
  const zone = document.getElementById("delivery-zone")?.value || "dhaka";
  return zone === "outside" ? 130 : 70;
}

function getAllProducts() {
  const starters = STARTER_PRODUCTS.filter(p => !hiddenStarterIds.has(p.id));
  return [...customProducts, ...starters];
}

function addToBag(prod, size = "") {
  if (!prod) return;
  const found = bag.find(item => item.id === prod.id && (item.size || "") === (size || ""));
  if (found) {
    found.qty += 1;
  } else {
    bag.push({
      id: prod.id,
      name: prod.name,
      price: Number(prod.price || 0),
      size: size || "",
      qty: 1,
      image: prod.image || "https://images.splitshire.com/full/image_58bdf9.png"
    });
  }
  saveBag();
}

function openBag() {
  document.getElementById("bag-drawer")?.classList.remove("hidden");
  renderBagDrawer();
}

function closeBag() {
  document.getElementById("bag-drawer")?.classList.add("hidden");
}

function renderBagDrawer() {
  const totalQty = bag.reduce((sum, i) => sum + Number(i.qty || 1), 0);
  const badgeEl = document.getElementById("bag-count");
  if (badgeEl) badgeEl.textContent = String(totalQty);

  const subtotal = bag.reduce((sum, i) => sum + Number(i.price || 0) * Number(i.qty || 1), 0);
  const zone = document.getElementById("delivery-zone")?.value || "dhaka";
  const delivery = getDeliveryFee();
  const grandTotal = subtotal + delivery;

  if (document.getElementById("bag-subtotal")) document.getElementById("bag-subtotal").textContent = `৳${subtotal.toLocaleString()}`;
  if (document.getElementById("zone-label-text")) document.getElementById("zone-label-text").textContent = zone === "outside" ? "Outside Dhaka" : "Dhaka";
  if (document.getElementById("bag-delivery")) document.getElementById("bag-delivery").textContent = `৳${delivery}`;
  if (document.getElementById("bag-grand-total")) document.getElementById("bag-grand-total").textContent = `৳${grandTotal.toLocaleString()}`;
  if (document.getElementById("pay-charge-amount")) document.getElementById("pay-charge-amount").textContent = `৳${delivery}`;

  const listEl = document.getElementById("bag-items");
  if (!listEl) return;

  if (!bag.length) {
    listEl.innerHTML = `<p class="muted-text">Your shopping bag is empty.</p>`;
    return;
  }

  listEl.innerHTML = bag.map((item, idx) => `
    <div class="bag-row">
      <img src="${escapeHtml(item.image || "")}" alt="${escapeHtml(item.name)}" class="bag-thumb" />
      <div class="bag-row-info">
        <strong>${escapeHtml(item.name)}</strong>
        <div class="muted-text">${item.size ? `Size: ${escapeHtml(item.size)} • ` : ""}৳${Number(item.price || 0).toLocaleString()} × ${Number(item.qty || 1)}</div>
      </div>
      <div class="bag-row-actions">
        <button type="button" class="qty-btn" data-minus="${idx}">-</button>
        <button type="button" class="qty-btn" data-plus="${idx}">+</button>
        <button type="button" class="close-btn" data-del="${idx}">&times;</button>
      </div>
    </div>
  `).join("");

  listEl.querySelectorAll("[data-minus]").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.minus);
      if (bag[i].qty > 1) bag[i].qty -= 1;
      else bag.splice(i, 1);
      saveBag();
    });
  });

  listEl.querySelectorAll("[data-plus]").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.plus);
      bag[i].qty += 1;
      saveBag();
    });
  });

  listEl.querySelectorAll("[data-del]").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.del);
      bag.splice(i, 1);
      saveBag();
    });
  });
}

function renderOutfitLookbook() {
  const grid = document.getElementById("outfit-lookbook-grid");
  if (document.getElementById("outfit-eyebrow") && outfitConfig.eyebrow) {
    document.getElementById("outfit-eyebrow").textContent = outfitConfig.eyebrow;
  }
  if (document.getElementById("outfit-section-title") && outfitConfig.title) {
    document.getElementById("outfit-section-title").textContent = outfitConfig.title;
  }
  if (document.getElementById("outfit-section-subtitle") && outfitConfig.subtitle) {
    document.getElementById("outfit-section-subtitle").textContent = outfitConfig.subtitle;
  }
  if (!grid) return;

  const cards = Array.isArray(outfitConfig.cards) ? outfitConfig.cards : DEFAULT_OUTFIT_EDIT.cards;
  grid.innerHTML = cards.map(c => `
    <article class="lookbook-card smart-card">
      <img src="${escapeHtml(c.image || "")}" alt="${escapeHtml(c.title || "")}" class="lookbook-img" loading="lazy" />
      <div class="lookbook-body">
        <span class="eyebrow-sm">${escapeHtml(c.tag || "")}</span>
        <h3>${escapeHtml(c.title || "")}</h3>
        <p class="muted-text">${escapeHtml(c.description || "")}</p>
        <button type="button" class="btn-outline lux-btn lookbook-cat-btn" data-cat="${escapeHtml(c.category || "all")}">
          ${escapeHtml(c.buttonText || "Shop Edit")}
        </button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat || "all";
      renderCategoryBar();
      renderProducts();
      document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderCategoryBar() {
  const bar = document.getElementById("category-bar");
  const leftChips = document.getElementById("left-cat-chips");
  const footerCats = document.getElementById("footer-dynamic-cats");

  const merged = Array.from(new Set([...DEFAULT_CATS, ...extraCategories]));

  if (bar) {
    bar.innerHTML = merged.map(cat => {
      const label = cat === "all" ? "All" : cat.replaceAll("-", " ");
      const active = activeCategory === cat;
      return `<button type="button" class="cat-btn lux-btn ${active ? "active" : ""}" data-select-cat="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
    }).join("");

    bar.querySelectorAll("[data-select-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.selectCat || "all";
        renderCategoryBar();
        renderProducts();
      });
    });
  }

  if (leftChips) {
    leftChips.innerHTML = merged.filter(c => c !== "all").slice(0, 12).map(cat => `
      <button type="button" class="cat-chip" data-left-cat="${escapeHtml(cat)}">${escapeHtml(cat.replaceAll("-", " "))}</button>
    `).join("");

    leftChips.querySelectorAll("[data-left-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.leftCat || "all";
        document.getElementById("left-drawer")?.classList.add("hidden");
        renderCategoryBar();
        renderProducts();
        document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  if (footerCats) {
    footerCats.innerHTML = merged.filter(c => c !== "all").slice(0, 6).map(cat => `
      <a href="#collections" data-footer-cat="${escapeHtml(cat)}">${escapeHtml(cat.replaceAll("-", " "))}</a>
    `).join("");

    footerCats.querySelectorAll("[data-footer-cat]").forEach(link => {
      link.addEventListener("click", () => {
        activeCategory = link.dataset.footerCat || "all";
        renderCategoryBar();
        renderProducts();
      });
    });
  }
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const countEl = document.getElementById("result-count");
  if (!grid) return;

  let items = getAllProducts().filter(p => {
    const catOk = activeCategory === "all" || p.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    const searchOk = !q ||
      String(p.name || "").toLowerCase().includes(q) ||
      String(p.category || "").toLowerCase().includes(q) ||
      String(p.description || "").toLowerCase().includes(q);
    return catOk && searchOk;
  });

  if (sortBy === "price-low") items.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
  else if (sortBy === "price-high") items.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  else if (sortBy === "sold") items.sort((a, b) => Number(b.sold || 0) - Number(a.sold || 0));
  else if (sortBy === "stock") items.sort((a, b) => Number(b.stock || 0) - Number(a.stock || 0));
  else if (sortBy === "discount") {
    items.sort((a, b) => {
      const discA = Math.max(0, Number(a.compareAtPrice || 0) - Number(a.price || 0));
      const discB = Math.max(0, Number(b.compareAtPrice || 0) - Number(b.price || 0));
      return discB - discA;
    });
  }

  if (countEl) {
    countEl.textContent = `Showing ${items.length} ${items.length === 1 ? "piece" : "pieces"}`;
  }

  if (!items.length) {
    grid.innerHTML = `<p class="muted-text">No matching products found.</p>`;
    return;
  }

  grid.innerHTML = items.map(p => {
    const stock = Number(p.stock ?? 10);
    const soldOut = stock <= 0;
    const price = Number(p.price || 0);
    const oldPrice = Number(p.compareAtPrice || 0);

    return `
      <article class="product-card smart-card">
        <img class="product-thumb" src="${escapeHtml(p.image || "https://images.splitshire.com/full/image_58bdf9.png")}" alt="${escapeHtml(p.name)}" loading="lazy" />
        <div class="product-info">
          <span class="product-cat">${escapeHtml((p.category || "").replaceAll("-", " "))}</span>
          <h3 class="product-name">${escapeHtml(p.name)}</h3>
          <div class="product-pricing">
            <strong>৳${price.toLocaleString()}</strong>
            ${oldPrice > price ? `<span class="old-price">৳${oldPrice.toLocaleString()}</span>` : ""}
          </div>
          <div class="product-stock">${soldOut ? "Out of stock" : `${stock} in stock`}</div>
          <div class="product-card-btns">
            <button type="button" class="btn-gold lux-btn add-bag-btn" data-add-prod="${escapeHtml(p.id)}" ${soldOut ? "disabled" : ""}>
              ${soldOut ? "Sold Out" : "Add to Bag"}
            </button>
            <button type="button" class="btn-outline lux-btn view-prod-btn" data-view-prod="${escapeHtml(p.id)}">Details</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-add-prod]").forEach(btn => {
    btn.addEventListener("click", () => {
      const prod = getAllProducts().find(x => x.id === btn.dataset.addProd);
      if (!prod) return;
      addToBag(prod);
      openBag();
    });
  });

  grid.querySelectorAll("[data-view-prod]").forEach(btn => {
    btn.addEventListener("click", () => {
      const prod = getAllProducts().find(x => x.id === btn.dataset.viewProd);
      if (!prod) return;
      openProductModal(prod);
    });
  });
}

function openProductModal(prod) {
  const modal = document.getElementById("product-modal");
  const box = document.getElementById("product-modal-content");
  if (!modal || !box) return;

  box.innerHTML = `
    <div class="drawer-header">
      <div>
        <span class="eyebrow-sm">${escapeHtml((prod.category || "").replaceAll("-", " "))}</span>
        <h3>${escapeHtml(prod.name)}</h3>
      </div>
      <button type="button" class="close-btn" id="close-prod-modal">&times;</button>
    </div>
    <div class="modal-prod-body">
      <img src="${escapeHtml(prod.image || "")}" alt="${escapeHtml(prod.name)}" class="modal-prod-img" />
      <div>
        <p style="margin-bottom:10px;">${escapeHtml(prod.description || "")}</p>
        <div style="margin-bottom:10px;"><strong>Price:</strong> ৳${Number(prod.price || 0).toLocaleString()}</div>
        <label for="modal-size-select" class="zone-label">Select Size (Optional)</label>
        <select id="modal-size-select" class="size-select">
          <option value="">Standard / Free Size</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
        <button type="button" class="btn-gold lux-btn full-width" id="modal-add-btn">Add to Bag</button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  document.getElementById("close-prod-modal")?.addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("modal-add-btn")?.addEventListener("click", () => {
    const sz = document.getElementById("modal-size-select")?.value || "";
    addToBag(prod, sz);
    modal.classList.add("hidden");
    openBag();
  });
}

async function getEmailSettings() {
  try {
    const snap = await getDoc(doc(db, "settings", "email_notifications"));
    if (!snap.exists()) return { ...DEFAULT_EMAIL_CONFIG };
    const d = snap.data() || {};
    return {
      email: String(d.email || DEFAULT_EMAIL_CONFIG.email).trim(),
      enabled: d.enabled !== false
    };
  } catch (e) {
    return { ...DEFAULT_EMAIL_CONFIG };
  }
}

function getOrderDetailsLink(orderDocId, orderCode) {
  const baseUrl = new URL("admin.html", window.location.href);
  if (orderDocId) baseUrl.searchParams.set("orderId", orderDocId);
  if (orderCode) baseUrl.searchParams.set("code", orderCode);
  return baseUrl.toString();
}

async function sendAdminEmail({ subject, fields }) {
  const cfg = await getEmailSettings();
  if (!cfg.enabled || !cfg.email) {
    return { sent: false, reason: "disabled" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const resp = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(cfg.email)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...fields
      }),
      signal: controller.signal
    });
    const data = await resp.json().catch(() => ({}));
    return { sent: resp.ok && data.success !== "false" };
  } catch (err) {
    console.warn("Email send fallback/error:", err);
    return { sent: false };
  } finally {
    clearTimeout(timer);
  }
}

function resetSubmitButton(btn, defaultLabel) {
  if (!btn) return;
  btn.dataset.busy = "false";
  btn.disabled = false;
  btn.textContent = btn.dataset.orig || defaultLabel;
}

document.getElementById("checkout-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const btn = form.querySelector("button[type='submit']");
  const statusEl = document.getElementById("order-status");
  const receiptEl = document.getElementById("last-order-receipt");

  const setOrderStatus = (msg, isError = false) => {
    if (statusEl) {
      statusEl.textContent = msg;
      statusEl.style.color = isError ? "#E05252" : "var(--gold)";
    }
  };

  if (!bag.length) {
    setOrderStatus("Your bag is empty. Add at least one item first.", true);
    return;
  }

  if (btn?.dataset.busy === "true") return;
  if (btn) {
    btn.dataset.busy = "true";
    btn.disabled = true;
    btn.dataset.orig = btn.textContent;
    btn.textContent = "Confirming...";
  }
  setOrderStatus("Confirming your order...");

  try {
    const customerName = document.getElementById("cust-name")?.value.trim() || "";
    const phone = document.getElementById("cust-phone")?.value.trim() || "";
    const address = document.getElementById("cust-address")?.value.trim() || "";
    const paymentMethod = document.getElementById("payment-method")?.value || "bKash Send Money";
    const senderNumber = document.getElementById("sender-number")?.value.trim() || "";
    const trxId = document.getElementById("trx-id")?.value.trim() || "";
    const deliveryZone = document.getElementById("delivery-zone")?.value || "dhaka";

    const itemsSnapshot = bag.map(i => ({ ...i }));
    const subtotal = itemsSnapshot.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
    const deliveryCharge = deliveryZone === "outside" ? 130 : 70;
    const total = subtotal + deliveryCharge;
    const orderCode = `ELX-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderDoc = await addDoc(collection(db, "orders"), {
      orderCode,
      customerName,
      phone,
      address,
      deliveryZone,
      deliveryCharge,
      paymentMethod,
      senderNumber,
      trxId,
      items: itemsSnapshot,
      subtotal,
      total,
      status: "pending",
      createdAt: serverTimestamp()
    });

    const detailsLink = getOrderDetailsLink(orderDoc.id, orderCode);

    await addDoc(collection(db, "notifications"), {
      title: `New Order #${orderCode}`,
      message: `${customerName} (${phone}) • Total: ৳${total.toLocaleString()}`,
      orderId: orderDoc.id,
      orderCode,
      accepted: false,
      createdAt: serverTimestamp()
    });

    const itemsSummary = itemsSnapshot
      .map(i => `${i.name}${i.size ? ` (${i.size})` : ""} x${i.qty} = ৳${(Number(i.price || 0) * Number(i.qty || 1)).toLocaleString()}`)
      .join(" | ");

    const emailRes = await sendAdminEmail({
      subject: `ELTRIVOX Order Confirmed #${orderCode} — ৳${total.toLocaleString()}`,
      fields: {
        Order_ID: orderCode,
        Customer_Name: customerName,
        Phone: phone,
        Address: address,
        Delivery_Zone: deliveryZone === "outside" ? "Outside Dhaka (৳130)" : "Inside Dhaka (৳70)",
        Payment_Method: paymentMethod,
        Sender_Number: senderNumber,
        TrxID: trxId,
        Items: itemsSummary,
        Total_Payable: `৳${total.toLocaleString()}`,
        Order_Details_Link: detailsLink
      }
    });

    bag = [];
    saveBag();
    form.reset();

    if (receiptEl) {
      receiptEl.classList.remove("hidden");
      receiptEl.innerHTML = `
        <strong>Order Confirmed!</strong><br />
        Order ID: <strong>${escapeHtml(orderCode)}</strong><br />
        Total Payable: <strong>৳${total.toLocaleString()}</strong>
      `;
    }

    setOrderStatus(
      emailRes.sent
        ? `Order Confirmed! #${orderCode} saved & email sent.`
        : `Order Confirmed! #${orderCode} saved. (If email did not arrive, activate FormSubmit on your inbox once.)`
    );
  } catch (err) {
    console.error("Order submit error:", err);
    setOrderStatus("Could not confirm order. Please try again.", true);
  } finally {
    resetSubmitButton(btn, "Confirm Order Request");
  }
});

document.getElementById("inquiry-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const btn = form.querySelector("button[type='submit']");
  const statusEl = document.getElementById("inq-status");

  const setInqStatus = (msg, isErr = false) => {
    if (statusEl) {
      statusEl.textContent = msg;
      statusEl.style.color = isErr ? "#E05252" : "var(--gold)";
    }
  };

  if (btn?.dataset.busy === "true") return;
  if (btn) {
    btn.dataset.busy = "true";
    btn.disabled = true;
    btn.dataset.orig = btn.textContent;
    btn.textContent = "Sending...";
  }
  setInqStatus("Sending inquiry...");

  try {
    const name = document.getElementById("inq-name")?.value.trim() || "";
    const phone = document.getElementById("inq-phone")?.value.trim() || "";
    const message = document.getElementById("inq-message")?.value.trim() || "";

    await addDoc(collection(db, "notifications"), {
      title: `Inquiry: ${name || "Customer"}`,
      message: `${phone ? `[${phone}] ` : ""}${message}`,
      accepted: false,
      createdAt: serverTimestamp()
    });

    const emailRes = await sendAdminEmail({
      subject: `ELTRIVOX New Inquiry — ${name || "Customer"}`,
      fields: {
        Name: name || "N/A",
        Phone: phone || "N/A",
        Message: message || "N/A",
        Admin_Dashboard_Link: new URL("admin.html", window.location.href).toString()
      }
    });

    form.reset();
    setInqStatus(
      emailRes.sent
        ? "Inquiry Sent! We received your message."
        : "Inquiry saved! (Activate FormSubmit in your inbox once for email delivery.)"
    );
  } catch (err) {
    console.error("Inquiry error:", err);
    setInqStatus("Failed to send inquiry. Please try again.", true);
  } finally {
    resetSubmitButton(btn, "Send Inquiry");
  }
});

document.getElementById("track-order-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const qVal = (document.getElementById("track-query")?.value || "").trim().toLowerCase();
  const resBox = document.getElementById("track-result");
  if (!resBox) return;

  const found = allOrdersCache.find(o =>
    String(o.orderCode || "").toLowerCase() === qVal ||
    String(o.phone || "").toLowerCase() === qVal
  );

  resBox.classList.remove("hidden");
  if (!found) {
    resBox.innerHTML = `<p class="muted-text">No order found for "<strong>${escapeHtml(qVal)}</strong>".</p>`;
    return;
  }

  resBox.innerHTML = `
    <div><strong>Order ID:</strong> ${escapeHtml(found.orderCode || "")}</div>
    <div><strong>Customer:</strong> ${escapeHtml(found.customerName || "")}</div>
    <div><strong>Status:</strong> <span class="status-badge">${escapeHtml(String(found.status || "pending").toUpperCase())}</span></div>
    <div><strong>Total:</strong> ৳${Number(found.total || 0).toLocaleString()}</div>
  `;
});

function initHiddenAdminTripleClick() {
  const trigger = document.getElementById("footer-admin-secret");
  const hint = document.getElementById("footer-secret-hint");
  if (!trigger) return;

  let clicks = 0;
  let resetTimer = null;

  trigger.addEventListener("click", () => {
    clicks += 1;
    clearTimeout(resetTimer);

    if (clicks >= 3) {
      clicks = 0;
      if (hint) hint.textContent = "Opening Admin Studio...";
      window.location.href = new URL("admin.html", window.location.href).toString();
      return;
    }

    if (hint) hint.textContent = `${clicks}/3`;
    resetTimer = setTimeout(() => {
      clicks = 0;
      if (hint) hint.textContent = "";
    }, 1200);
  });
}

function initNavigationAndUI() {
  initHiddenAdminTripleClick();

  const yearNow = document.getElementById("year-now");
  const footerYear = document.getElementById("footer-year");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  ["slide-wa-btn", "wa-direct-link", "footer-wa", "floating-wa"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl;
  });
  ["msg-direct-link", "footer-msg"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = MESSENGER_URL;
  });

  document.getElementById("wa-order-btn")?.addEventListener("click", () => {
    const subtotal = bag.reduce((s, i) => s + Number(i.price || 0) * Number(i.qty || 1), 0);
    const total = subtotal + getDeliveryFee();
    const text = encodeURIComponent(`Hello ELTRIVOX, I want to place an order. Total: ৳${total}`);
    window.open(`${waUrl}?text=${text}`, "_blank", "noopener");
  });

  const leftDrawer = document.getElementById("left-drawer");
  document.getElementById("open-left-menu")?.addEventListener("click", () => leftDrawer?.classList.remove("hidden"));
  document.getElementById("close-left-menu")?.addEventListener("click", () => leftDrawer?.classList.add("hidden"));
  document.querySelectorAll(".close-left-trigger").forEach(el => {
    el.addEventListener("click", () => leftDrawer?.classList.add("hidden"));
  });

  document.getElementById("open-bag-btn")?.addEventListener("click", openBag);
  document.getElementById("close-bag-btn")?.addEventListener("click", closeBag);
  document.getElementById("footer-open-bag")?.addEventListener("click", openBag);
  document.getElementById("delivery-zone")?.addEventListener("change", renderBagDrawer);

  const notifModal = document.getElementById("notif-modal");
  const openNotifs = () => {
    notifModal?.classList.remove("hidden");
    renderNotificationsList();
  };
  document.getElementById("open-notif-btn")?.addEventListener("click", openNotifs);
  document.getElementById("nav-notif-btn")?.addEventListener("click", openNotifs);
  document.getElementById("menu-open-notif")?.addEventListener("click", openNotifs);
  document.getElementById("footer-open-notif")?.addEventListener("click", openNotifs);
  document.getElementById("close-notif-btn")?.addEventListener("click", () => notifModal?.classList.add("hidden"));

  const toggleTheme = () => document.body.classList.toggle("dark-mode");
  document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
  document.getElementById("drawer-theme-btn")?.addEventListener("click", toggleTheme);
  document.getElementById("footer-theme-btn")?.addEventListener("click", toggleTheme);

  const searchInp = document.getElementById("product-search");
  const clearSearch = document.getElementById("clear-search-btn");
  searchInp?.addEventListener("input", (e) => {
    searchTerm = e.target.value || "";
    clearSearch?.classList.toggle("hidden", !searchTerm);
    renderProducts();
  });
  clearSearch?.addEventListener("click", () => {
    if (searchInp) searchInp.value = "";
    searchTerm = "";
    clearSearch.classList.add("hidden");
    renderProducts();
  });

  document.getElementById("sort-select")?.addEventListener("change", (e) => {
    sortBy = e.target.value || "featured";
    renderProducts();
  });

  const slides = Array.from(document.querySelectorAll("#slides-track .slide"));
  const dotsWrap = document.getElementById("slide-dots");
  let slideIdx = 0;

  function showSlide(i) {
    if (!slides.length) return;
    slideIdx = ((i % slides.length) + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle("active", idx === slideIdx));
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((d, idx) => d.classList.toggle("active", idx === slideIdx));
    }
  }

  if (slides.length && dotsWrap) {
    dotsWrap.innerHTML = slides.map((_, i) =>
      `<button type="button" class="slide-dot ${i === 0 ? "active" : ""}" aria-label="Slide ${i + 1}"></button>`
    ).join("");
    Array.from(dotsWrap.children).forEach((dot, idx) => {
      dot.addEventListener("click", () => showSlide(idx));
    });
  }

  document.getElementById("prev-slide")?.addEventListener("click", () => showSlide(slideIdx - 1));
  document.getElementById("next-slide")?.addEventListener("click", () => showSlide(slideIdx + 1));

  document.querySelectorAll(".slide-cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat || "all";
      renderCategoryBar();
      renderProducts();
      document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderNotificationsList() {
  const list = document.getElementById("notifications-list");
  if (!list) return;
  if (!notificationsCache.length) {
    list.innerHTML = `<p class="muted-text">No store notifications right now.</p>`;
    return;
  }
  list.innerHTML = notificationsCache.slice(0, 15).map(n => `
    <div class="notif-item">
      <strong>${escapeHtml(n.title || "Update")}</strong>
      <p class="muted-text">${escapeHtml(n.message || "")}</p>
    </div>
  `).join("");
}

function startListeners() {
  renderOutfitLookbook();
  renderCategoryBar();
  renderProducts();
  renderBagDrawer();

  onSnapshot(query(collection(db, "products"), orderBy("createdAt", "desc")), (snap) => {
    customProducts = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    renderProducts();
  }, () => {});

  onSnapshot(doc(db, "settings", "hidden_starters"), (snap) => {
    hiddenStarterIds = new Set(snap.exists() && Array.isArray(snap.data().ids) ? snap.data().ids : []);
    renderProducts();
  }, () => {});

  onSnapshot(doc(db, "settings", "categories"), (snap) => {
    extraCategories = snap.exists() && Array.isArray(snap.data().list) ? snap.data().list : [];
    renderCategoryBar();
  }, () => {});

  onSnapshot(doc(db, "settings", "outfit_edit"), (snap) => {
    if (!snap.exists()) return;
    const d = snap.data() || {};
    outfitConfig = {
      eyebrow: d.eyebrow || DEFAULT_OUTFIT_EDIT.eyebrow,
      title: d.title || DEFAULT_OUTFIT_EDIT.title,
      subtitle: d.subtitle || DEFAULT_OUTFIT_EDIT.subtitle,
      cards: DEFAULT_OUTFIT_EDIT.cards.map((defCard, idx) => {
        const saved = Array.isArray(d.cards) ? d.cards[idx] : null;
        return saved ? { ...defCard, ...saved } : { ...defCard };
      })
    };
    renderOutfitLookbook();
  }, () => {});

  onSnapshot(doc(db, "settings", "about"), (snap) => {
    if (!snap.exists()) return;
    const d = snap.data() || {};
    if (d.title && document.getElementById("about-title")) {
      document.getElementById("about-title").textContent = d.title;
    }
    if (d.body && document.getElementById("about-body")) {
      document.getElementById("about-body").textContent = d.body;
    }
  }, () => {});

  onSnapshot(query(collection(db, "orders"), orderBy("createdAt", "desc")), (snap) => {
    allOrdersCache = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }, () => {});

  onSnapshot(query(collection(db, "notifications"), orderBy("createdAt", "desc")), (snap) => {
    notificationsCache = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    const badge = document.getElementById("notif-badge");
    if (badge) {
      badge.textContent = String(notificationsCache.length);
      badge.classList.toggle("hidden", notificationsCache.length === 0);
    }
    renderNotificationsList();
  }, () => {});
}

initNavigationAndUI();
startListeners();
