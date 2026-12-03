import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  arrayUnion,
  increment,
  serverTimestamp,
  query,
  orderBy,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const STORE_CONFIG = {
  brandName: "ELTRIVOX",
  tagline: "ELEVATE YOUR EVERYDAY.",
  currency: "৳",
  whatsappNumber: "8801618620876",
  messengerUsername: "salman.jim.58",
  heroHeadline: "Elevate Your Everyday.",
  dhakaDeliveryCharge: 70,
  outsideDhakaDeliveryCharge: 130,
  paymentNumbers: {
    bkash: "01308997331",
    nagad: "01308997331",
    rocket: "01824218467"
  }
};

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

const DRESS_CATEGORIES = new Set([
  "men-shirt",
  "panjabi",
  "t-shirt",
  "long-pant",
  "underwear",
  "women",
  "baby"
]);

const DEFAULT_CATEGORIES = [
  "men-shirt",
  "panjabi",
  "t-shirt",
  "long-pant",
  "underwear",
  "women",
  "baby",
  "lifestyle",
  "device",
  "mobile-accessories",
  "laptop-accessories",
  "leather-bag",
  "leather-shoes",
  "shoes",
  "watch",
  "cosmetics"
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
  {
    id: "p1",
    name: "Executive Poplin Men Shirt",
    category: "men-shirt",
    price: 1850,
    compareAtPrice: 2200,
    stock: 18,
    sold: 54,
    description: "Crisp cotton-blend tailored shirt with refined collar and clean cuffs.",
    image: "https://users-photos.b-cdn.net/179947/media/asset/Anna%20Michell%20Portfolio%2083.jpg?width=1080",
    reviews: [{ author: "Nabil H.", rating: 5, comment: "Sharp fit and comfortable fabric." }]
  },
  {
    id: "p2",
    name: "Royal Embroidered Panjabi",
    category: "panjabi",
    price: 3200,
    compareAtPrice: 3800,
    stock: 12,
    sold: 78,
    description: "Classic panjabi with subtle tonal embroidery for festive and Friday wear.",
    image: "https://img.magnific.com/free-photo/indian-man-traditional-attire-temple_23-2151996324.jpg?semt=ais_hybrid&w=740&q=80",
    reviews: [{ author: "Rafiul K.", rating: 5, comment: "Great stitching and breathable weave." }]
  },
  {
    id: "p3",
    name: "Heavyweight Luxury T-Shirt",
    category: "t-shirt",
    price: 1150,
    compareAtPrice: 1400,
    stock: 25,
    sold: 112,
    description: "Soft combed cotton t-shirt that keeps its shape wash after wash.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    reviews: [{ author: "Sabbir M.", rating: 5, comment: "Thick fabric, feels premium." }]
  },
  {
    id: "p4",
    name: "Tailored Chino Long Pant",
    category: "long-pant",
    price: 2150,
    compareAtPrice: 2500,
    stock: 15,
    sold: 46,
    description: "Stretch-comfort long pant cut for smart daily wear and travel.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80",
    reviews: [{ author: "Imran D.", rating: 4, comment: "Clean taper and nice stretch." }]
  },
  {
    id: "p5",
    name: "Breathable Bamboo Trunk Underwear",
    category: "underwear",
    price: 750,
    compareAtPrice: 900,
    stock: 32,
    sold: 89,
    description: "Tag-free, moisture-wicking waistband trunk designed for all-day comfort.",
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=800&q=80",
    reviews: [{ author: "Tanvir H.", rating: 5, comment: "Very soft and non-irritating." }]
  },
  {
    id: "p6",
    name: "Champagne & Noir Evening Dress",
    category: "women",
    price: 6500,
    compareAtPrice: 7800,
    stock: 9,
    sold: 63,
    description: "Elegant women dress with fluid drape and refined gold accents.",
    image: "https://images.splitshire.com/full/image_58bdf9.png",
    reviews: [{ author: "Nusrat J.", rating: 5, comment: "Stunning cut and drape." }]
  },
  {
    id: "p7",
    name: "Soft Organic Baby Dress & Romper Set",
    category: "baby",
    price: 1650,
    compareAtPrice: 1950,
    stock: 20,
    sold: 58,
    description: "Ultra-gentle baby dress set made for delicate skin with easy snap closure.",
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&q=80",
    reviews: [{ author: "Farhana M.", rating: 5, comment: "So soft for little ones!" }]
  },
  {
    id: "p8",
    name: "Tailored Women Chic Outfit",
    category: "women",
    price: 4450,
    compareAtPrice: 5200,
    stock: 14,
    sold: 71,
    description: "Modern structured blazer and wide-leg trouser ensemble for refined styling.",
    image: "https://cdn.mos.cms.futurecdn.net/cGmkP8Kv59s88BVPhC8YXU.jpg",
    reviews: [{ author: "Mahira S.", rating: 5, comment: "Effortless cut and classy look." }]
  },
  {
    id: "p9",
    name: "Smart Fitness & Call Device Watch",
    category: "device",
    price: 4200,
    compareAtPrice: 4900,
    stock: 8,
    sold: 37,
    description: "Sleek smart device with bright display, health tracking, and long battery life.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80",
    reviews: [{ author: "Saif A.", rating: 4, comment: "Smooth UI and good battery backup." }]
  },
  {
    id: "p10",
    name: "MagSafe Braided Mobile Charger & Power Kit",
    category: "mobile-accessories",
    price: 1490,
    compareAtPrice: 1750,
    stock: 28,
    sold: 84,
    description: "Fast-charging mobile accessory bundle with reinforced cable and surge protection.",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80",
    reviews: [{ author: "Rohan M.", rating: 5, comment: "Charges quickly without heating up." }]
  },
  {
    id: "p11",
    name: "Aluminum Laptop Stand & USB-C Hub",
    category: "laptop-accessories",
    price: 2850,
    compareAtPrice: 3300,
    stock: 11,
    sold: 49,
    description: "Ergonomic laptop accessory elevating screen angle with multi-port connectivity.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
    reviews: [{ author: "Adnan B.", rating: 5, comment: "Sturdy metal build for daily desk work." }]
  },
  {
    id: "p12",
    name: "Heritage Leather Bag",
    category: "leather-bag",
    price: 4900,
    compareAtPrice: 5600,
    stock: 0,
    sold: 66,
    description: "Structured leather bag with brass hardware and spacious interior compartments.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    reviews: [{ author: "Zarin T.", rating: 5, comment: "Classic leather bag, high quality." }]
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: "n1",
    title: "ELTRIVOX • Elevate Your Everyday.",
    message: "Luxury minimalist essentials — explore men & women outfit edits, compact cards, dark/light mode, and live order tracking.",
    time: "Today"
  },
  {
    id: "n2",
    title: "Dhaka ৳70 • Outside Dhaka ৳130",
    message: "Pay via bKash, Nagad, or Rocket and track every step with your Order ID.",
    time: "Notice"
  }
];

function readLocalCatState() {
  try {
    const raw = localStorage.getItem("eltrivox_cat_state");
    if (!raw) return { list: [], deleted: [] };
    const parsed = JSON.parse(raw);
    return {
      list: Array.isArray(parsed.list) ? parsed.list : [],
      deleted: Array.isArray(parsed.deleted) ? parsed.deleted : []
    };
  } catch (e) {
    return { list: [], deleted: [] };
  }
}

const initialCatState = readLocalCatState();

let firestoreProducts = [];
let firestoreCategoryList = initialCatState.list.map(c => String(c || "").trim().toLowerCase()).filter(Boolean);
let firestoreDeletedCategories = new Set(initialCatState.deleted.map(c => String(c || "").trim().toLowerCase()).filter(Boolean));
let storeCategories = [...DEFAULT_CATEGORIES];
let outfitEditData = {
  ...DEFAULT_OUTFIT_EDIT,
  cards: DEFAULT_OUTFIT_EDIT.cards.map(c => ({ ...c }))
};
let hiddenStarterIds = new Set();
let notifications = [...DEFAULT_NOTIFICATIONS];
let activeCategory = "all";
let searchTerm = "";
let sortMode = "featured";
let bag = JSON.parse(localStorage.getItem("eltrivox_bag") || "[]");
let unreadNotifCount = Number(localStorage.getItem("eltrivox_unread_notifs") || "2");
let currentSlide = 0;

let emailNotifConfig = {
  email: "salmanjim044@gmail.com",
  enabled: true
};

function getAdminOrderUrl(orderCode = "") {
  const adminUrl = new URL("admin.html", window.location.href);
  if (orderCode) adminUrl.searchParams.set("order", orderCode);
  return adminUrl.toString();
}

function formatCategoryLabel(slug = "") {
  return String(slug)
    .split("-")
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function syncStoreCategories() {
  const productCats = firestoreProducts
    .map(p => String(p.category || "").trim().toLowerCase())
    .filter(Boolean);

  const merged = Array.from(new Set([
    ...DEFAULT_CATEGORIES,
    ...firestoreCategoryList,
    ...productCats
  ].filter(Boolean)));

  const filtered = merged.filter(cat => !firestoreDeletedCategories.has(cat));
  storeCategories = filtered.length ? filtered : [...DEFAULT_CATEGORIES];

  if (activeCategory !== "all" && !storeCategories.includes(activeCategory)) {
    activeCategory = "all";
  }

  renderAllCategories();
  renderProducts();
}

function renderOutfitLookbook() {
  const eyebrowEl = document.getElementById("outfit-eyebrow");
  const titleEl = document.getElementById("outfit-section-title");
  const subtitleEl = document.getElementById("outfit-section-subtitle");
  const gridEl = document.getElementById("outfit-lookbook-grid");

  if (eyebrowEl) eyebrowEl.textContent = outfitEditData.eyebrow || DEFAULT_OUTFIT_EDIT.eyebrow;
  if (titleEl) titleEl.textContent = outfitEditData.title || DEFAULT_OUTFIT_EDIT.title;
  if (subtitleEl) subtitleEl.textContent = outfitEditData.subtitle || DEFAULT_OUTFIT_EDIT.subtitle;
  if (!gridEl) return;

  const cards = Array.isArray(outfitEditData.cards) && outfitEditData.cards.length
    ? outfitEditData.cards
    : DEFAULT_OUTFIT_EDIT.cards;

  gridEl.innerHTML = cards.map((card, idx) => {
    const fallback = DEFAULT_OUTFIT_EDIT.cards[idx] || DEFAULT_OUTFIT_EDIT.cards[0];
    const tag = card.tag || fallback.tag;
    const title = card.title || fallback.title;
    const description = card.description || fallback.description;
    const buttonText = card.buttonText || fallback.buttonText;
    const category = card.category || fallback.category || "all";
    const image = card.image || fallback.image;

    return `
      <article class="lookbook-card smart-card anim-card" style="--delay:${idx * 60}ms;">
        <div class="lookbook-img-wrap">
          <img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" loading="lazy" />
          <span class="lookbook-tag">${escapeHtml(tag)}</span>
        </div>
        <div class="lookbook-body">
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(description)}</p>
          <button type="button" class="btn-gold lux-btn btn-sm lookbook-cat-btn" data-cat="${escapeHtml(category)}">${escapeHtml(buttonText)}</button>
        </div>
      </article>
    `;
  }).join("");

  gridEl.querySelectorAll(".lookbook-cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectCategoryAndScroll(btn.dataset.cat || "all", true);
    });
  });
}

window.copyOrderId = async (orderId, btnEl) => {
  if (!orderId) return;
  try {
    await navigator.clipboard.writeText(orderId);
  } catch (err) {
    const tempInput = document.createElement("input");
    tempInput.value = orderId;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }

  if (btnEl) {
    const prevHtml = btnEl.innerHTML;
    btnEl.innerHTML = "✓ Copied";
    btnEl.classList.add("copied");
    setTimeout(() => {
      btnEl.innerHTML = prevHtml;
      btnEl.classList.remove("copied");
    }, 1500);
  }
};

function selectCategoryAndScroll(cat, scroll = false) {
  activeCategory = cat || "all";
  renderAllCategories();
  renderProducts();
  if (scroll) {
    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
  }
}

function renderAllCategories() {
  const barEl = document.getElementById("category-bar");
  const drawerChipsEl = document.getElementById("left-cat-chips");
  const footerCatsEl = document.getElementById("footer-dynamic-cats");
  const leftDrawer = document.getElementById("left-drawer");

  if (barEl) {
    const allBtn = `<button type="button" class="filter-btn ${activeCategory === "all" ? "active" : ""}" data-filter="all">All</button>`;
    const catBtns = storeCategories.map(cat =>
      `<button type="button" class="filter-btn ${activeCategory === cat ? "active" : ""}" data-filter="${escapeHtml(cat)}">${escapeHtml(formatCategoryLabel(cat))}</button>`
    ).join("");
    barEl.innerHTML = allBtn + catBtns;

    barEl.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => selectCategoryAndScroll(btn.dataset.filter, false));
    });
  }

  if (drawerChipsEl) {
    const allChip = `<button type="button" class="chip-btn" data-jump-cat="all">All</button>`;
    const catChips = storeCategories.map(cat =>
      `<button type="button" class="chip-btn" data-jump-cat="${escapeHtml(cat)}">${escapeHtml(formatCategoryLabel(cat))}</button>`
    ).join("");
    drawerChipsEl.innerHTML = allChip + catChips;

    drawerChipsEl.querySelectorAll("[data-jump-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        leftDrawer?.classList.add("hidden");
        selectCategoryAndScroll(btn.dataset.jumpCat, true);
      });
    });
  }

  if (footerCatsEl) {
    const popularSlice = storeCategories.slice(0, 6);
    footerCatsEl.innerHTML = popularSlice.map(cat =>
      `<a href="#collections" class="footer-cat-link" data-cat="${escapeHtml(cat)}">${escapeHtml(formatCategoryLabel(cat))}</a>`
    ).join("");

    footerCatsEl.querySelectorAll(".footer-cat-link").forEach(link => {
      link.addEventListener("click", () => {
        selectCategoryAndScroll(link.dataset.cat, false);
      });
    });
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem("eltrivox_theme") || "dark";
  applyTheme(savedTheme === "dark");
}

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  localStorage.setItem("eltrivox_theme", isDark ? "dark" : "light");
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) btn.textContent = isDark ? "☀️" : "🌙";
}

function toggleTheme() {
  const isCurrentlyDark = document.body.classList.contains("dark-mode");
  applyTheme(!isCurrentlyDark);
}

function isDressCategory(cat) {
  return DRESS_CATEGORIES.has((cat || "").toLowerCase());
}

function getDeliveryCharge() {
  const zone = document.getElementById("delivery-zone")?.value || "dhaka";
  return zone === "outside" ? STORE_CONFIG.outsideDhakaDeliveryCharge : STORE_CONFIG.dhakaDeliveryCharge;
}

function getCombinedCatalog() {
  const map = new Map();
  STARTER_PRODUCTS.forEach(p => {
    if (!hiddenStarterIds.has(p.id)) {
      map.set(p.id, { ...p, isStarter: true });
    }
  });
  firestoreProducts.forEach(p => {
    map.set(p.id, { ...p, isStarter: false });
  });
  return Array.from(map.values());
}

function getDiscountPercent(p) {
  const price = Number(p.price) || 0;
  const compare = Number(p.compareAtPrice) || 0;
  if (compare > price && price > 0) {
    return Math.round(((compare - price) / compare) * 100);
  }
  return 0;
}

function getAverageRating(p) {
  const list = Array.isArray(p.reviews) ? p.reviews : [];
  if (!list.length) return { avg: "4.9", count: 0 };
  const sum = list.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
  return { avg: (sum / list.length).toFixed(1), count: list.length };
}

function initBrandAndLinks() {
  document.getElementById("page-title").textContent = `${STORE_CONFIG.brandName} — ${STORE_CONFIG.tagline}`;
  document.getElementById("brand-name-header").textContent = STORE_CONFIG.brandName;
  document.getElementById("brand-tagline-header").textContent = STORE_CONFIG.tagline;
  document.getElementById("brand-name-footer").textContent = STORE_CONFIG.brandName;
  document.getElementById("hero-headline").textContent = STORE_CONFIG.heroHeadline;
  document.getElementById("year-now").textContent = new Date().getFullYear();

  document.getElementById("pay-bkash-display").textContent = STORE_CONFIG.paymentNumbers.bkash;
  document.getElementById("pay-nagad-display").textContent = STORE_CONFIG.paymentNumbers.nagad;
  document.getElementById("pay-rocket-display").textContent = STORE_CONFIG.paymentNumbers.rocket;

  const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello ${STORE_CONFIG.brandName}, I would like to inquire about a product.`)}`;
  const msgUrl = `https://m.me/${STORE_CONFIG.messengerUsername}`;

  ["wa-direct-link", "footer-wa", "floating-wa", "slide-wa-btn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waUrl;
  });
  ["msg-direct-link", "footer-msg"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = msgUrl;
  });

  const hiddenAdminTrigger = document.getElementById("hidden-admin-copyright");
  if (hiddenAdminTrigger) {
    let clickCount = 0;
    let resetTimer = null;
    hiddenAdminTrigger.addEventListener("click", () => {
      clickCount += 1;
      clearTimeout(resetTimer);
      if (clickCount >= 3) {
        clickCount = 0;
        window.location.href = getAdminOrderUrl();
        return;
      }
      resetTimer = setTimeout(() => {
        clickCount = 0;
      }, 900);
    });
  }
}

function initSlideshow() {
  const track = document.getElementById("slides-track");
  const dotsWrap = document.getElementById("slide-dots");
  const total = track.children.length;

  dotsWrap.innerHTML = Array.from({ length: total }, (_, i) =>
    `<button type="button" class="slide-dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");

  function goToSlide(idx) {
    currentSlide = (idx + total) % total;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dotsWrap.querySelectorAll(".slide-dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  document.getElementById("prev-slide").onclick = () => goToSlide(currentSlide - 1);
  document.getElementById("next-slide").onclick = () => goToSlide(currentSlide + 1);
  dotsWrap.querySelectorAll(".slide-dot").forEach(dot => {
    dot.onclick = () => goToSlide(Number(dot.dataset.slide));
  });

  setInterval(() => goToSlide(currentSlide + 1), 5500);
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );
  document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
}

function listenSettingsRealtime() {
  try {
    onSnapshot(doc(db, "settings", "about"), (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (data.title) document.getElementById("about-title").textContent = data.title;
        if (data.body) document.getElementById("about-body").textContent = data.body;
      }
    });
  } catch (e) {}

  try {
    onSnapshot(doc(db, "settings", "outfit_edit"), (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        const mergedCards = DEFAULT_OUTFIT_EDIT.cards.map((defCard, idx) => {
          const savedCard = Array.isArray(d.cards) ? d.cards[idx] : null;
          return savedCard ? { ...defCard, ...savedCard } : { ...defCard };
        });
        outfitEditData = {
          eyebrow: d.eyebrow || DEFAULT_OUTFIT_EDIT.eyebrow,
          title: d.title || DEFAULT_OUTFIT_EDIT.title,
          subtitle: d.subtitle || DEFAULT_OUTFIT_EDIT.subtitle,
          cards: mergedCards
        };
        renderOutfitLookbook();
      }
    }, () => renderOutfitLookbook());
  } catch (e) {
    renderOutfitLookbook();
  }

  try {
    onSnapshot(doc(db, "settings", "categories"), (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        const savedList = Array.isArray(data.list) ? data.list : [];
        const savedDeleted = Array.isArray(data.deleted) ? data.deleted : [];
        firestoreCategoryList = savedList.map(c => String(c || "").trim().toLowerCase()).filter(Boolean);
        firestoreDeletedCategories = new Set(savedDeleted.map(c => String(c || "").trim().toLowerCase()).filter(Boolean));
        try {
          localStorage.setItem("eltrivox_cat_state", JSON.stringify({
            list: firestoreCategoryList,
            deleted: Array.from(firestoreDeletedCategories)
          }));
        } catch (e) {}
      }
      syncStoreCategories();
    }, () => syncStoreCategories());
  } catch (e) {
    syncStoreCategories();
  }

  try {
    onSnapshot(doc(db, "settings", "hidden_starters"), (snap) => {
      hiddenStarterIds = new Set(snap.exists() && Array.isArray(snap.data().ids) ? snap.data().ids : []);
      renderProducts();
    }, () => {});
  } catch (e) {}

  try {
    onSnapshot(doc(db, "settings", "email_notifications"), (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        const savedEmail = (d.email || "").trim();
        emailNotifConfig = {
          email: savedEmail || "salmanjim044@gmail.com",
          enabled: d.enabled !== false
        };
      }
    }, () => {});
  } catch (e) {}
}

function listenCatalogRealtime() {
  try {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    onSnapshot(q, (snap) => {
      firestoreProducts = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      syncStoreCategories();
    }, () => renderProducts());
  } catch (e) {
    renderProducts();
  }
}

let firstNotifSnapshot = true;
function listenNotificationsRealtime() {
  try {
    const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
    onSnapshot(q, (snap) => {
      if (!snap.empty) {
        notifications = snap.docs.map(d => {
          const data = d.data();
          return {
            id: d.id,
            title: data.title || "Store Update",
            message: data.message || "",
            time: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleDateString() : "Just now"
          };
        });
        if (!firstNotifSnapshot) {
          unreadNotifCount = Math.min(99, unreadNotifCount + 1);
          localStorage.setItem("eltrivox_unread_notifs", String(unreadNotifCount));
        }
        firstNotifSnapshot = false;
      }
      renderNotifications();
    }, () => renderNotifications());
  } catch (e) {
    renderNotifications();
  }
}

function updateNotifBadgeUI() {
  const badge = document.getElementById("notif-badge");
  if (!badge) return;
  if (unreadNotifCount > 0) {
    badge.textContent = String(unreadNotifCount);
    badge.classList.remove("hidden");
  } else {
    badge.textContent = "0";
    badge.classList.add("hidden");
  }
}

function renderNotifications() {
  updateNotifBadgeUI();
  const listEl = document.getElementById("notifications-list");
  if (!listEl) return;

  listEl.innerHTML = notifications.map(n => `
    <div class="notif-item anim-fade-up">
      <div class="notif-top">
        <strong>${escapeHtml(n.title)}</strong>
        <span class="notif-time">${escapeHtml(n.time)}</span>
      </div>
      <p>${escapeHtml(n.message)}</p>
    </div>
  `).join("");
}

function openNotificationsModal() {
  unreadNotifCount = 0;
  localStorage.setItem("eltrivox_unread_notifs", "0");
  updateNotifBadgeUI();
  document.getElementById("notif-modal").classList.remove("hidden");
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const countLabel = document.getElementById("result-count");
  let list = getCombinedCatalog();

  if (activeCategory !== "all") {
    list = list.filter(p => (p.category || "").toLowerCase() === activeCategory);
  }

  if (searchTerm.trim()) {
    const term = searchTerm.trim().toLowerCase();
    list = list.filter(p =>
      (p.name || "").toLowerCase().includes(term) ||
      (p.category || "").toLowerCase().includes(term)
    );
  }

  if (sortMode === "discount") {
    list.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
  } else if (sortMode === "sold") {
    list.sort((a, b) => (Number(b.sold) || 0) - (Number(a.sold) || 0));
  } else if (sortMode === "stock") {
    list.sort((a, b) => (Number(b.stock) || 0) - (Number(a.stock) || 0));
  } else if (sortMode === "price-low") {
    list.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
  } else if (sortMode === "price-high") {
    list.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
  }

  countLabel.textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;

  if (!list.length) {
    grid.innerHTML = `<div class="empty-state-box">
      <p>No items match your filter.</p>
      <button type="button" class="btn-gold lux-btn" id="reset-filter-btn">Reset Filter</button>
    </div>`;
    const resetBtn = document.getElementById("reset-filter-btn");
    if (resetBtn) {
      resetBtn.onclick = () => {
        searchTerm = "";
        document.getElementById("product-search").value = "";
        document.getElementById("clear-search-btn").classList.add("hidden");
        selectCategoryAndScroll("all", false);
      };
    }
    return;
  }

  grid.innerHTML = list.map((p, idx) => {
    const discount = getDiscountPercent(p);
    const stockCount = Math.max(0, Number(p.stock ?? 0));
    const isOut = stockCount <= 0;
    const showSize = isDressCategory(p.category);
    const safeImg = p.image || "https://images.splitshire.com/full/image_58bdf9.png";
    const delayMs = Math.min(idx * 45, 360);

    return `
      <article class="product-card smart-product-card anim-card" style="--delay:${delayMs}ms;">
        <div class="img-stage compact-stage" onclick="window.openProductModal('${p.id}')">
          <img src="${escapeHtml(safeImg)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ""}
          ${isOut ? `<span class="stock-out-badge">Sold Out</span>` : ""}
        </div>

        <div class="product-info compact-info">
          <div class="compact-top">
            <span class="product-cat">${escapeHtml(formatCategoryLabel(p.category || "lifestyle"))}</span>
            <h3 class="product-title compact-title" onclick="window.openProductModal('${p.id}')">${escapeHtml(p.name)}</h3>
            <div class="price-line compact-price">
              <span class="product-price">${STORE_CONFIG.currency}${Number(p.price || 0).toLocaleString()}</span>
              ${Number(p.compareAtPrice) > Number(p.price)
                ? `<span class="old-price">${STORE_CONFIG.currency}${Number(p.compareAtPrice).toLocaleString()}</span>`
                : ""}
            </div>
          </div>

          <div class="compact-bottom">
            ${showSize ? `
              <select id="size-${p.id}" class="size-select compact-size" aria-label="Select size" ${isOut ? "disabled" : ""}>
                <option value="S">S</option>
                <option value="M" selected>M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
              </select>
            ` : ""}

            <div class="card-cta-row compact-cta">
              <button type="button" class="btn-gold lux-btn btn-sm" onclick="window.addToBag('${p.id}')" ${isOut ? "disabled" : ""}>
                ${isOut ? "Sold Out" : "Add"}
              </button>
              <button type="button" class="btn-ghost-sm lux-btn" onclick="window.openProductModal('${p.id}')">More</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

window.openProductModal = (id) => {
  const p = getCombinedCatalog().find(item => item.id === id);
  if (!p) return;

  const discount = getDiscountPercent(p);
  const stockCount = Math.max(0, Number(p.stock ?? 0));
  const isOut = stockCount <= 0;
  const { avg, count } = getAverageRating(p);
  const reviews = Array.isArray(p.reviews) ? p.reviews : [];
  const showSize = isDressCategory(p.category);
  const safeImg = p.image || "https://images.splitshire.com/full/image_58bdf9.png";

  const modalCard = document.getElementById("product-modal-content");
  modalCard.innerHTML = `
    <div class="drawer-header">
      <div>
        <span class="eyebrow-sm">${escapeHtml(formatCategoryLabel(p.category || STORE_CONFIG.brandName))} • ${isOut ? "Sold Out" : `${stockCount} in stock`} • ★ ${avg}</span>
        <h3 style="font-size:1.5rem; color:var(--text-dark);">${escapeHtml(p.name)}</h3>
      </div>
      <button type="button" class="close-btn" id="close-prod-modal">&times;</button>
    </div>

    <div class="modal-product-grid">
      <div>
        <div class="zoom-box">
          <img id="modal-zoom-img" src="${escapeHtml(safeImg)}" alt="${escapeHtml(p.name)}" />
        </div>
        <p style="font-size:0.74rem; color:var(--text-muted); margin-top:6px;">Tap image to zoom</p>
      </div>

      <div>
        <div class="price-line">
          <strong style="font-size:1.25rem; color:var(--text-dark);">${STORE_CONFIG.currency}${Number(p.price || 0).toLocaleString()}</strong>
          ${Number(p.compareAtPrice) > Number(p.price)
            ? `<span class="old-price">${STORE_CONFIG.currency}${Number(p.compareAtPrice).toLocaleString()}</span>`
            : ""}
          ${discount > 0 ? `<span class="discount-badge" style="position:static;">-${discount}%</span>` : ""}
        </div>

        <p style="font-size:0.86rem; color:var(--text-dark); margin:10px 0 12px; line-height:1.55;">
          ${escapeHtml(p.description || `Crafted with care by ${STORE_CONFIG.brandName}.`)}
        </p>

        ${showSize ? `
          <select id="modal-size-select" class="size-select" ${isOut ? "disabled" : ""}>
            <option value="S">Size: S</option>
            <option value="M" selected>Size: M</option>
            <option value="L">Size: L</option>
            <option value="XL">Size: XL</option>
          </select>
        ` : ""}

        <button type="button" class="btn-gold lux-btn full-width" id="modal-add-bag-btn" ${isOut ? "disabled" : ""}>
          ${isOut ? "Sold Out" : "Add to Bag"}
        </button>

        <div class="reviews-box">
          <div class="rating-row">
            <strong>Reviews (${count})</strong>
          </div>

          <div id="modal-reviews-list">
            ${reviews.length
              ? reviews.map(r => `
                  <div class="review-entry">
                    <strong>${escapeHtml(r.author || "Buyer")}</strong> — <span class="stars">${"★".repeat(Number(r.rating) || 5)}</span>
                    <p style="margin-top:2px;">${escapeHtml(r.comment || "")}</p>
                  </div>
                `).join("")
              : `<p style="font-size:0.78rem; color:var(--text-muted); margin-bottom:8px;">No reviews yet.</p>`}
          </div>

          <form id="add-review-form" class="checkout-form" style="margin-top:8px;">
            <input type="text" id="rev-author" placeholder="Your Name" required />
            <select id="rev-rating">
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
            </select>
            <input type="text" id="rev-comment" placeholder="Short review..." required />
            <button type="submit" class="btn-emerald lux-btn full-width">Post Review</button>
            <p id="rev-status" class="status-text"></p>
          </form>
        </div>
      </div>
    </div>
  `;

  document.getElementById("product-modal").classList.remove("hidden");
  document.getElementById("close-prod-modal").onclick = () => document.getElementById("product-modal").classList.add("hidden");

  const zoomImg = document.getElementById("modal-zoom-img");
  zoomImg.onclick = () => zoomImg.classList.toggle("zoomed");

  document.getElementById("modal-add-bag-btn").onclick = () => {
    if (isOut) return;
    const chosenSize = showSize ? document.getElementById("modal-size-select").value : null;
    addItemToBag(p, chosenSize);
    document.getElementById("product-modal").classList.add("hidden");
    document.getElementById("bag-drawer").classList.remove("hidden");
  };

  document.getElementById("add-review-form").onsubmit = async (e) => {
    e.preventDefault();
    const author = document.getElementById("rev-author").value.trim();
    const rating = Number(document.getElementById("rev-rating").value) || 5;
    const comment = document.getElementById("rev-comment").value.trim();
    const statusEl = document.getElementById("rev-status");

    if (!author || !comment) return;
    const newReview = { author, rating, comment };

    if (!p.isStarter) {
      try {
        await updateDoc(doc(db, "products", p.id), { reviews: arrayUnion(newReview) });
      } catch (err) {}
    } else {
      p.reviews = [...(p.reviews || []), newReview];
    }

    document.getElementById("modal-reviews-list").innerHTML += `
      <div class="review-entry">
        <strong>${escapeHtml(author)}</strong> — <span class="stars">${"★".repeat(rating)}</span>
        <p style="margin-top:2px;">${escapeHtml(comment)}</p>
      </div>
    `;
    e.target.reset();
    statusEl.textContent = "Review posted!";
  };
};

function addItemToBag(p, size) {
  const key = `${p.id}__${size || "STD"}`;
  const existing = bag.find(item => item.key === key);
  const stockLimit = Math.max(1, Number(p.stock ?? 20));
  if (existing) {
    if (existing.qty < stockLimit) existing.qty += 1;
  } else {
    bag.push({
      key,
      id: p.id,
      name: p.name,
      price: Number(p.price) || 0,
      size: size || null,
      image: p.image || "",
      qty: 1,
      maxStock: stockLimit,
      isStarter: Boolean(p.isStarter)
    });
  }
  saveBag();
  renderBag();
}

window.addToBag = (id) => {
  const p = getCombinedCatalog().find(item => item.id === id);
  if (!p) return;
  const stockCount = Math.max(0, Number(p.stock ?? 0));
  if (stockCount <= 0) return;
  const sizeSelect = document.getElementById(`size-${id}`);
  const chosenSize = isDressCategory(p.category) ? (sizeSelect ? sizeSelect.value : "M") : null;
  addItemToBag(p, chosenSize);
  document.getElementById("bag-drawer").classList.remove("hidden");
};

window.changeQty = (key, delta) => {
  const item = bag.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    bag = bag.filter(i => i.key !== key);
  }
  saveBag();
  renderBag();
};

function saveBag() {
  localStorage.setItem("eltrivox_bag", JSON.stringify(bag));
  const totalQty = bag.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("bag-count").textContent = String(totalQty);
}

function renderBag() {
  const listEl = document.getElementById("bag-items");
  const zone = document.getElementById("delivery-zone")?.value || "dhaka";
  const delivery = getDeliveryCharge();

  document.getElementById("zone-label-text").textContent = zone === "outside" ? "Outside Dhaka" : "Dhaka";
  document.getElementById("bag-delivery").textContent = `${STORE_CONFIG.currency}${delivery}`;
  document.getElementById("pay-charge-amount").textContent = `${STORE_CONFIG.currency}${delivery}`;

  if (!bag.length) {
    listEl.innerHTML = `<p class="empty-bag-msg">Your shopping bag is empty.</p>`;
    document.getElementById("bag-subtotal").textContent = `${STORE_CONFIG.currency}0`;
    document.getElementById("bag-grand-total").textContent = `${STORE_CONFIG.currency}${delivery}`;
    return;
  }

  listEl.innerHTML = bag.map(item => `
    <div class="bag-item">
      <div class="bag-item-left">
        <img class="bag-thumb" src="${escapeHtml(item.image || "")}" alt="${escapeHtml(item.name)}" />
        <div class="bag-item-meta">
          <strong>${escapeHtml(item.name)}</strong>
          <span style="font-size:0.74rem; color:var(--text-muted);">${item.size ? `Size: ${item.size} • ` : ""}${STORE_CONFIG.currency}${item.price.toLocaleString()}</span>
        </div>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" onclick="window.changeQty('${item.key}', -1)">-</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-btn" onclick="window.changeQty('${item.key}', 1)">+</button>
      </div>
    </div>
  `).join("");

  const subtotal = bag.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById("bag-subtotal").textContent = `${STORE_CONFIG.currency}${subtotal.toLocaleString()}`;
  document.getElementById("bag-grand-total").textContent = `${STORE_CONFIG.currency}${(subtotal + delivery).toLocaleString()}`;
}

async function sendAdminEmailNotification(subject, detailsObj) {
  const targetEmail = (emailNotifConfig.email || "salmanjim044@gmail.com").trim();
  if (!emailNotifConfig.enabled || !targetEmail) return;

  const orderCodeForLink = detailsObj.Order_ID || "";
  const orderLink = getAdminOrderUrl(orderCodeForLink);

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        Order_Link: orderLink,
        ...detailsObj
      })
    });
    if (!res.ok) {
      console.warn("FormSubmit response status:", res.status);
    }
  } catch (err) {
    console.warn("Email notification failed:", err);
  }
}

document.getElementById("checkout-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("order-status");
  const receiptEl = document.getElementById("last-order-receipt");

  if (!bag.length) {
    statusEl.textContent = "Add at least one item to your bag.";
    return;
  }

  const delivery = getDeliveryCharge();
  const subtotal = bag.reduce((sum, i) => sum + i.price * i.qty, 0);
  const total = subtotal + delivery;
  const orderCode = `ELX-${Date.now().toString().slice(-6)}`;

  const payload = {
    orderCode,
    customerName: document.getElementById("cust-name").value.trim(),
    phone: document.getElementById("cust-phone").value.trim(),
    address: document.getElementById("cust-address").value.trim(),
    paymentMethod: document.getElementById("payment-method").value,
    senderNumber: document.getElementById("sender-number").value.trim(),
    trxId: document.getElementById("trx-id").value.trim(),
    items: bag.map(({ id, name, price, qty, size, image }) => ({ id, name, price, qty, size, image })),
    subtotal,
    deliveryCharge: delivery,
    total,
    status: "pending",
    createdAt: serverTimestamp()
  };

  const itemsSummary = bag
    .map(i => `${i.name}${i.size ? ` (${i.size})` : ""} x${i.qty} = ${STORE_CONFIG.currency}${(i.price * i.qty).toLocaleString()}`)
    .join(" | ");

  statusEl.textContent = "Confirming order...";

  try {
    await addDoc(collection(db, "orders"), payload);

    await sendAdminEmailNotification(`New ${STORE_CONFIG.brandName} Order: ${orderCode}`, {
      Order_ID: orderCode,
      Order_Link: getAdminOrderUrl(orderCode),
      Customer_Name: payload.customerName,
      Phone: payload.phone,
      Address: payload.address,
      Items: itemsSummary,
      Subtotal: `${STORE_CONFIG.currency}${subtotal.toLocaleString()}`,
      Delivery_Charge: `${STORE_CONFIG.currency}${delivery.toLocaleString()}`,
      Total_Payable: `${STORE_CONFIG.currency}${total.toLocaleString()}`,
      Payment_Method: payload.paymentMethod,
      Sender_Number: payload.senderNumber,
      TrxID: payload.trxId
    });

    for (const item of bag) {
      if (!item.isStarter && item.id) {
        try {
          await updateDoc(doc(db, "products", item.id), {
            stock: increment(-item.qty),
            sold: increment(item.qty)
          });
        } catch (err) {}
      }
    }

    bag = [];
    saveBag();
    renderBag();
    e.target.reset();
    statusEl.textContent = "Order confirmed!";
    receiptEl.classList.remove("hidden");
    receiptEl.innerHTML = `
      <strong>Order ID:</strong> ${escapeHtml(orderCode)}<br />
      <strong>Total:</strong> ${STORE_CONFIG.currency}${total.toLocaleString()}<br />
      Save your Order ID to track delivery status.
    `;
  } catch (err) {
    statusEl.textContent = "Could not place order. Check Firestore rules.";
  }
});

document.getElementById("wa-order-btn").addEventListener("click", () => {
  const name = document.getElementById("cust-name").value.trim() || "Customer";
  const phone = document.getElementById("cust-phone").value.trim() || "";
  const lines = bag.map(i => `• ${i.name}${i.size ? ` (${i.size})` : ""} x${i.qty}`).join("\n");
  const msg = `Hello ${STORE_CONFIG.brandName}, I want to order:\n${lines}\nName: ${name}\nPhone: ${phone}`;
  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
});

document.getElementById("track-order-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const qVal = document.getElementById("track-query").value.trim();
  const resEl = document.getElementById("track-result");
  resEl.classList.remove("hidden");
  resEl.innerHTML = `<p class="muted-text">Searching...</p>`;

  try {
    const upperCode = qVal.toUpperCase();
    const lowerCode = qVal.toLowerCase();

    let byCode = await getDocs(query(collection(db, "orders"), where("orderCode", "==", upperCode)));
    if (byCode.empty) {
      byCode = await getDocs(query(collection(db, "orders"), where("orderCode", "==", lowerCode)));
    }
    const matchedDoc = !byCode.empty
      ? byCode.docs[0]
      : (await getDocs(query(collection(db, "orders"), where("phone", "==", qVal)))).docs[0];

    if (!matchedDoc) {
      resEl.innerHTML = `<p class="muted-text">No order found matching "${escapeHtml(qVal)}".</p>`;
      return;
    }

    const data = matchedDoc.data();
    const displayCode = data.orderCode || matchedDoc.id.slice(-6).toUpperCase();
    const status = (data.status || "pending").toLowerCase();
    const steps = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered"];
    const stepIndex =
      status === "delivered" ? 4
      : status === "shipped" ? 3
      : status === "processing" ? 2
      : status === "confirmed" ? 1
      : 0;

    const items = Array.isArray(data.items) ? data.items : [];
    const createdDateObj = data.createdAt?.toDate ? data.createdAt.toDate() : null;
    const orderDateTime = createdDateObj
      ? `${createdDateObj.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} • ${createdDateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })}`
      : "";

    resEl.innerHTML = `
      <div class="track-summary-head">
        <div class="order-id-chip-row">
          <span class="order-id-text">${escapeHtml(displayCode)}</span>
          <button type="button" class="copy-id-btn" onclick="window.copyOrderId('${escapeHtml(displayCode)}', this)">Copy</button>
        </div>
        <span class="status-pill">${escapeHtml(status.toUpperCase())}</span>
      </div>

      <div class="step-track-container" style="margin-top:10px;">
        ${steps.map((label, i) => `
          <div class="track-step ${i <= stepIndex ? "completed" : ""}">
            <span class="track-step-num">${i + 1}</span>
            <span class="track-step-label">${label}</span>
          </div>
        `).join("")}
      </div>

      <div style="margin-top:12px; padding:10px 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.03); font-size:0.82rem; display:grid; gap:4px;">
        <div><strong>Customer:</strong> ${escapeHtml(data.customerName || "N/A")} (${escapeHtml(data.phone || "N/A")})</div>
        <div><strong>Delivery Address:</strong> ${escapeHtml(data.address || "N/A")}</div>
        <div><strong>Payment:</strong> ${escapeHtml(data.paymentMethod || "N/A")}${data.trxId ? ` • TrxID: ${escapeHtml(data.trxId)}` : ""}${orderDateTime ? ` • Date &amp; Time: ${escapeHtml(orderDateTime)}` : ""}</div>
        <div><strong>Grand Total:</strong> ${STORE_CONFIG.currency}${Number(data.total || 0).toLocaleString()}</div>
      </div>

      <div style="margin-top:10px; display:flex; flex-direction:column; gap:8px;">
        <strong style="font-size:0.82rem;">Ordered Cart Items (${items.length}):</strong>
        ${items.length ? items.map(it => `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:8px 10px; border-radius:9px; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.02);">
            <div style="display:flex; align-items:center; gap:9px;">
              <img src="${escapeHtml(it.image || "https://images.splitshire.com/full/image_58bdf9.png")}" alt="${escapeHtml(it.name || "")}" style="width:44px; height:44px; border-radius:7px; object-fit:cover;" />
              <div>
                <div style="font-size:0.82rem; font-weight:600;">${escapeHtml(it.name || "Product")}</div>
                <div style="font-size:0.74rem; opacity:0.78;">${it.size ? `Size: ${escapeHtml(it.size)} • ` : ""}Qty: ${Number(it.qty || 1)} × ${STORE_CONFIG.currency}${Number(it.price || 0).toLocaleString()}</div>
              </div>
            </div>
            <strong style="font-size:0.84rem;">${STORE_CONFIG.currency}${(Number(it.price || 0) * Number(it.qty || 1)).toLocaleString()}</strong>
          </div>
        `).join("") : `<p class="muted-text">No item details attached to this order.</p>`}
      </div>
    `;
  } catch (err) {
    resEl.innerHTML = `<p class="muted-text">Unable to look up order right now.</p>`;
  }
});

document.getElementById("inquiry-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("inq-status");
  const name = document.getElementById("inq-name").value.trim();
  const phone = document.getElementById("inq-phone").value.trim();
  const message = document.getElementById("inq-message").value.trim();

  if (!name || !phone || !message) return;

  statusEl.textContent = "Sending...";

  try {
    await addDoc(collection(db, "inquiries"), {
      name,
      phone,
      message,
      createdAt: serverTimestamp()
    });
  } catch (err) {
    console.warn("Firestore inquiry save failed:", err);
  }

  await sendAdminEmailNotification(`New ${STORE_CONFIG.brandName} Inquiry from ${name}`, {
    Name: name,
    Phone: phone,
    Message: message
  });

  e.target.reset();
  statusEl.textContent = "Inquiry sent!";
});

function bindUiEvents() {
  document.getElementById("delivery-zone").addEventListener("change", renderBag);
  document.getElementById("open-bag-btn").addEventListener("click", () => {
    renderBag();
    document.getElementById("bag-drawer").classList.remove("hidden");
  });
  document.getElementById("close-bag-btn").addEventListener("click", () => {
    document.getElementById("bag-drawer").classList.add("hidden");
  });
  document.getElementById("footer-open-bag").addEventListener("click", () => {
    renderBag();
    document.getElementById("bag-drawer").classList.remove("hidden");
  });

  ["open-notif-btn", "nav-notif-btn", "menu-open-notif", "footer-open-notif"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", openNotificationsModal);
  });
  document.getElementById("close-notif-btn").addEventListener("click", () => {
    document.getElementById("notif-modal").classList.add("hidden");
  });

  ["theme-toggle-btn", "drawer-theme-btn", "footer-theme-btn"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", toggleTheme);
  });

  const leftDrawer = document.getElementById("left-drawer");
  document.getElementById("open-left-menu").addEventListener("click", () => leftDrawer.classList.remove("hidden"));
  document.getElementById("close-left-menu").addEventListener("click", () => leftDrawer.classList.add("hidden"));
  document.querySelectorAll(".close-left-trigger").forEach(el => {
    el.addEventListener("click", () => leftDrawer.classList.add("hidden"));
  });

  const searchInput = document.getElementById("product-search");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value;
    clearSearchBtn.classList.toggle("hidden", !searchTerm.trim());
    renderProducts();
  });
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchTerm = "";
    clearSearchBtn.classList.add("hidden");
    renderProducts();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderProducts();
  });

  document.querySelectorAll(".slide-cat-btn").forEach(btn => {
    btn.addEventListener("click", () => selectCategoryAndScroll(btn.dataset.cat, true));
  });
}

initTheme();
initBrandAndLinks();
bindUiEvents();
initSlideshow();
initScrollAnimations();
renderOutfitLookbook();
syncStoreCategories();
saveBag();
renderBag();
listenSettingsRealtime();
listenCatalogRealtime();
listenNotificationsRealtime();
