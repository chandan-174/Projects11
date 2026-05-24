/* AuraWeave Landing Page (HTML/CSS/JS only)
   Important sections are labeled by data-attributes in the HTML for clarity.
*/

const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const $ = (sel, root = document) => root.querySelector(sel);

const state = {
  filter: "all",
  query: "",
  cart: [],
  activeQuickViewId: null,
  testimonialsIndex: 0,
};

const STORAGE_KEY = "auraweave_cart_v1";
const WISHLIST_KEY = "auraweave_wishlist_v1";
const THEME_KEY = "auraweave_theme_v1";

let wishlist = new Set();

let categories = [
  {
    key: "women",
    title: "Women",
    desc: "Elegant essentials with a couture touch.",
    image:
      "https://images.unsplash.com/photo-1520975867597-0d3d5b2be5b5?auto=format&fit=crop&w=1400&q=80",
    tag: "New edits",
  },
  {
    key: "girls",
    title: "Girls",
    desc: "Playful glam, twirl-ready silhouettes.",
    image:
      "https://images.unsplash.com/photo-1520975732135-0dd1f4c2d3ac?auto=format&fit=crop&w=1400&q=80",
    tag: "Trending",
  },
  {
    key: "kids",
    title: "Kids",
    desc: "Soft fabrics made for all-day comfort.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
    tag: "Best picks",
  },
];

let products = [
  {
    id: "aw-rose-satin-dress",
    name: "Rose Satin Slip Dress",
    category: "women",
    price: 129,
    blurb: "Liquid-satin drape with a soft glow finish.",
    image:
      "https://images.unsplash.com/photo-1520975858939-9bf2b4ee7ae4?auto=format&fit=crop&w=1400&q=80",
    badge: "Limited",
  },
  {
    id: "aw-ivory-knit-set",
    name: "Ivory Knit Co-Ord Set",
    category: "women",
    price: 149,
    blurb: "Polished knit texture — cozy yet elevated.",
    image:
      "https://images.unsplash.com/photo-1520975708970-6e9bc0b9e0f1?auto=format&fit=crop&w=1400&q=80",
    badge: "Bestseller",
  },
  {
    id: "aw-blush-ruffle-top",
    name: "Blush Ruffle Blouse",
    category: "women",
    price: 89,
    blurb: "Soft ruffles with a refined, modern cut.",
    image:
      "https://images.unsplash.com/photo-1520975807794-6f60776b4a8e?auto=format&fit=crop&w=1400&q=80",
    badge: "New",
  },
  {
    id: "aw-girls-gold-trim-dress",
    name: "Gold-Trim Party Dress",
    category: "girls",
    price: 79,
    blurb: "A twirl-ready dress with luxe details.",
    image:
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1400&q=80",
    badge: "Trending",
  },
  {
    id: "aw-girls-pastel-skirt-set",
    name: "Pastel Skirt Set",
    category: "girls",
    price: 69,
    blurb: "Soft pastels with a comfortable waistband.",
    image:
      "https://images.unsplash.com/photo-1520975896840-1c6c6f68e2f0?auto=format&fit=crop&w=1400&q=80",
    badge: "New",
  },
  {
    id: "aw-kids-soft-linen-shirt",
    name: "Soft Linen Shirt",
    category: "kids",
    price: 49,
    blurb: "Breathable linen for sunny-day comfort.",
    image:
      "https://images.unsplash.com/photo-1520975754700-4b2d2d8f7b10?auto=format&fit=crop&w=1400&q=80",
    badge: "Editor’s pick",
  },
  {
    id: "aw-kids-comfy-joggers",
    name: "Cloud Comfy Joggers",
    category: "kids",
    price: 39,
    blurb: "Stretch waistband with a premium hand-feel.",
    image:
      "https://images.unsplash.com/photo-1534081333815-ae5019106622?auto=format&fit=crop&w=1400&q=80",
    badge: "Everyday",
  },
];

let trending = [
  {
    id: "tr-atelier-blazer",
    name: "Atelier Blazer",
    category: "women",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1520975739395-7ed65c1dcaf5?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "tr-rosewood-heels",
    name: "Rosewood Heels",
    category: "women",
    price: 119,
    image:
      "https://images.unsplash.com/photo-1520975855022-b8a9c2e47e2b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "tr-girls-satin-bow",
    name: "Satin Bow Set",
    category: "girls",
    price: 34,
    image:
      "https://images.unsplash.com/photo-1520975732135-0dd1f4c2d3ac?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "tr-kids-weekend-set",
    name: "Weekend Set",
    category: "kids",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1514995669114-6081e934b693?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "tr-girls-ombre-dress",
    name: "Ombre Dress",
    category: "girls",
    price: 72,
    image:
      "https://images.unsplash.com/photo-1520975896840-1c6c6f68e2f0?auto=format&fit=crop&w=1400&q=80",
  },
];

let testimonials = [
  {
    name: "Anaya K.",
    meta: "Mumbai • Verified Buyer",
    rating: 5,
    quote:
      "The finish is truly premium — the fabric feels soft and the stitching is super neat. My daughter loved the dress!",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Sophia R.",
    meta: "Austin • Verified Buyer",
    rating: 5,
    quote:
      "AuraWeave nails luxury minimalism. The co-ord set looks boutique-level and is comfortable enough to wear all day.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Meera S.",
    meta: "Bengaluru • Verified Buyer",
    rating: 4,
    quote:
      "Love the soft color palette and the quality. Delivery was fast and the packaging felt very premium.",
    avatar:
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=200&q=80",
  },
];

function formatMoney(amount) {
  return `$${amount.toFixed(0)}`;
}

function toast(message) {
  const el = $("[data-toast]");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => el.classList.remove("show"), 2400);
}

async function hydrateFromApi() {
  // Works when running via `node server.js` (same origin).
  // Falls back gracefully for GitHub Pages / file:// usage.
  try {
    const res = await fetch("./api/bootstrap", { cache: "no-store" });
    if (!res.ok) return false;
    const data = await res.json();
    if (data && Array.isArray(data.categories)) categories = data.categories;
    if (data && Array.isArray(data.products)) products = data.products;
    if (data && Array.isArray(data.trending)) trending = data.trending;
    if (data && Array.isArray(data.testimonials)) testimonials = data.testimonials;
    return true;
  } catch {
    return false;
  }
}

/* Scroll helpers (offset for sticky header) */
function headerOffset() {
  const header = $(".site-header");
  const h = header ? header.getBoundingClientRect().height : 0;
  return Math.round(h + 10);
}

function scrollToEl(el) {
  if (!el) return;
  const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - headerOffset());
  window.scrollTo({ top, behavior: "smooth" });
}

function initNavbarScrolling() {
  const header = $(".site-header");
  if (!header) return;

  header.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    scrollToEl(el);
  });
}

function initActiveNav() {
  const nav = $("[data-nav-links]");
  if (!nav) return;
  const anchors = $$("a[href^='#']", nav);
  const items = anchors
    .map((a) => {
      const href = a.getAttribute("href") || "";
      const section = href.startsWith("#") ? $(href) : null;
      return section ? { a, section } : null;
    })
    .filter(Boolean);

  const setActive = (activeAnchor) => {
    anchors.forEach((a) => a.classList.toggle("is-active", a === activeAnchor));
  };

  if (!("IntersectionObserver" in window) || !items.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      // Pick the most visible intersecting section.
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const best = visible[0];
      const match = items.find((x) => x.section === best.target);
      if (match) setActive(match.a);
    },
    {
      root: null,
      // Middle band of viewport counts as active.
      rootMargin: "-35% 0px -55% 0px",
      threshold: [0.12, 0.2, 0.35, 0.5, 0.7],
    }
  );

  items.forEach((x) => io.observe(x.section));
}

/* Theme (dark mode) */
function setTheme(theme) {
  const root = document.documentElement;
  if (theme === "dark") root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }

  const btn = $("[data-theme-toggle]");
  if (btn) {
    const isDark = theme === "dark";
    btn.setAttribute("aria-pressed", String(isDark));
    const icon = $("i", btn);
    if (icon) icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

function initTheme() {
  let theme = "light";
  try {
    theme = localStorage.getItem(THEME_KEY) || "light";
  } catch {
    theme = "light";
  }
  setTheme(theme === "dark" ? "dark" : "light");

  const btn = $("[data-theme-toggle]");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    setTheme(isDark ? "light" : "dark");
    toast(isDark ? "Light mode" : "Dark mode");
  });
}

/* Wishlist */
function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    wishlist = new Set(Array.isArray(arr) ? arr : []);
  } catch {
    wishlist = new Set();
  }
}

function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(Array.from(wishlist)));
  } catch {
    // ignore
  }
}

function toggleWishlist(id) {
  if (!id) return;
  if (wishlist.has(id)) {
    wishlist.delete(id);
    toast("Removed from wishlist");
  } else {
    wishlist.add(id);
    toast("Saved to wishlist");
  }
  saveWishlist();
  renderProducts();
}

/* Search */
function initSearch() {
  const input = $("[data-search]");
  const clear = $("[data-search-clear]");
  if (!input) return;

  const apply = () => {
    state.query = String(input.value || "").trim().toLowerCase();
    if (clear) clear.style.visibility = state.query ? "visible" : "hidden";
    renderProducts({ animate: true });
  };

  let t;
  input.addEventListener("input", () => {
    window.clearTimeout(t);
    t = window.setTimeout(apply, 90);
  });

  if (clear) {
    clear.addEventListener("click", () => {
      input.value = "";
      input.focus();
      apply();
    });
    clear.style.visibility = "hidden";
  }
}

/* Skeletons */
function renderProductSkeleton(count = 6) {
  const root = $("[data-products]");
  if (!root) return;
  root.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="sk-box skeleton">
        <div class="sk-media"></div>
        <div class="sk-lines">
          <div class="sk-line w1"></div>
          <div class="sk-line w2"></div>
          <div class="sk-line w3"></div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderGenericSkeleton(rootSel, boxes = 3, height = 190) {
  const root = $(rootSel);
  if (!root) return;
  root.innerHTML = Array.from({ length: boxes })
    .map(
      () => `
      <div class="sk-box skeleton" style="height:${height}px"></div>
    `
    )
    .join("");
}

function renderCategorySkeleton() {
  const root = $("[data-categories]");
  if (!root) return;
  root.innerHTML = Array.from({ length: 3 })
    .map(
      () => `
      <div class="sk-box skeleton">
        <div class="sk-media" style="height:190px;border-radius:22px 22px 0 0"></div>
        <div class="sk-lines">
          <div class="sk-line w1"></div>
          <div class="sk-line w2"></div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderTrendingSkeleton() {
  const track = $("[data-carousel-track]");
  if (!track) return;
  track.innerHTML = Array.from({ length: 5 })
    .map(
      () => `
      <div class="trend skeleton" style="min-width:260px">
        <div class="trend-media sk-media" style="height:180px;border-radius:22px 22px 0 0"></div>
        <div class="sk-lines">
          <div class="sk-line w1"></div>
          <div class="sk-line w2"></div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderTestimonialsSkeleton() {
  const track = $("[data-testimonials-track]");
  const dots = $("[data-testimonial-dots]");
  if (!track || !dots) return;
  track.style.width = "100%";
  track.innerHTML = `
    <div class="t-card">
      <div class="sk-box skeleton" style="height:220px"></div>
    </div>
  `;
  dots.innerHTML = "";
}

/* Mobile nav */
function initNav() {
  const toggle = $(".nav-toggle");
  const links = $("[data-nav-links]");
  const header = $(".site-header");
  if (!toggle || !links) return;

  const setOpen = (open) => {
    links.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    const open = !links.classList.contains("is-open");
    setOpen(open);
  });

  // Close on navigation
  links.addEventListener("click", (e) => {
    if (e.target && e.target.matches("a[href^='#']")) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  // Premium subtle header state on scroll
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", (window.scrollY || 0) > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
}

/* Smooth scroll with buttons */
function initScrollButtons() {
  $$("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-scroll");
      const el = $(target);
      if (el) scrollToEl(el);
    });
  });
}

/* Reveal animations */
function initReveal() {
  const els = $$("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.getAttribute("data-reveal-delay") || "0");
        window.setTimeout(() => el.classList.add("is-visible"), delay);
        io.unobserve(el);
      });
    },
    { threshold: 0.14 }
  );

  els.forEach((el) => io.observe(el));
}

/* Lazy load images via data-src (in addition to native loading="lazy") */
function initLazyImages() {
  const imgs = $$("img.lazy[data-src]");
  if (!imgs.length) return;

  const loadImg = (img) => {
    const src = img.getAttribute("data-src");
    if (!src) return;
    img.src = src;
    img.removeAttribute("data-src");
  };

  if (!("IntersectionObserver" in window)) {
    imgs.forEach(loadImg);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        loadImg(entry.target);
        io.unobserve(entry.target);
      });
    },
    { rootMargin: "250px 0px" }
  );

  imgs.forEach((img) => io.observe(img));
}

/* Subtle parallax for hero mosaic */
function initParallax() {
  const el = $("[data-parallax]");
  if (!el) return;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const onScroll = () => {
    const y = window.scrollY || 0;
    el.style.transform = `translateY(${Math.min(18, y * 0.02)}px)`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Build category cards */
function renderCategories() {
  const root = $("[data-categories]");
  if (!root) return;

  root.innerHTML = categories
    .map(
      (c) => `
      <article class="cat-card" role="button" tabindex="0" data-category="${c.key}">
        <div class="cat-media">
          <img class="lazy" loading="lazy" alt="${c.title} category" 
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23f6f1ee'/%3E%3C/svg%3E"
            data-src="${c.image}" />
        </div>
        <div class="cat-body">
          <div>
            <h3>${c.title}</h3>
            <p>${c.desc}</p>
          </div>
          <span class="chip">${c.tag}</span>
        </div>
      </article>
    `
    )
    .join("");

  const activate = (key) => {
    state.filter = key;
    setActivePill(key);
    renderProducts({ animate: true });
    const featured = $("#featured");
    if (featured) scrollToEl(featured);
    toast(`Showing ${key[0].toUpperCase() + key.slice(1)} picks`);
  };

  root.addEventListener("click", (e) => {
    const card = e.target.closest("[data-category]");
    if (!card) return;
    activate(card.getAttribute("data-category"));
  });
  root.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest("[data-category]");
    if (!card) return;
    e.preventDefault();
    activate(card.getAttribute("data-category"));
  });
}

/* Filters */
function setActivePill(filter) {
  $$(".pill").forEach((p) => {
    const f = p.getAttribute("data-filter");
    p.classList.toggle("is-active", f === filter);
  });
}

function initFilters() {
  const row = $(".pill-row");
  if (!row) return;
  row.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    state.filter = btn.getAttribute("data-filter");
    setActivePill(state.filter);
    renderProducts({ animate: true });
  });
}

/* Products grid */
function productMatches(p) {
  if (state.filter === "all") return true;
  return p.category === state.filter;
}

function searchMatches(p) {
  if (!state.query) return true;
  return String(p.name || "").toLowerCase().includes(state.query);
}

function renderProducts(opts = {}) {
  const root = $("[data-products]");
  if (!root) return;
  const empty = $("[data-products-empty]");

  if (opts.showSkeleton) {
    if (empty) empty.hidden = true;
    renderProductSkeleton(6);
    return;
  }

  if (opts.animate) {
    root.classList.add("is-fading");
    window.setTimeout(() => root.classList.remove("is-fading"), 240);
  }

  const visible = products.filter(productMatches).filter(searchMatches).slice(0, 6);
  if (empty) empty.hidden = visible.length !== 0;

  root.innerHTML = visible
    .map(
      (p) => `
      <article class="product" data-product="${p.id}">
        <div class="product-media">
          <span class="tag">${p.badge}</span>
          <button class="wish ${wishlist.has(p.id) ? "is-on" : ""}" type="button" data-wish="${p.id}" aria-label="Wishlist" aria-pressed="${wishlist.has(p.id)}">
            <i class="${wishlist.has(p.id) ? "fa-solid" : "fa-regular"} fa-heart" aria-hidden="true"></i>
          </button>
          <img class="lazy" loading="lazy" alt="${p.name}"
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='900'%3E%3Crect width='100%25' height='100%25' fill='%23f2e7e2'/%3E%3C/svg%3E"
            data-src="${p.image}" />
        </div>
        <div class="product-body">
          <div class="product-title">
            <h3>${p.name}</h3>
            <span class="price">${formatMoney(p.price)}</span>
          </div>
          <p>${p.blurb}</p>
          <div class="product-actions">
            <button class="btn btn-primary btn-small" type="button" data-add="${p.id}">
              <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i>
              Add to Cart
            </button>
            <button class="btn btn-ghost btn-small" type="button" data-quick="${p.id}">
              Quick View
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  initLazyImages();
}

/* Trending carousel */
function renderTrending() {
  const track = $("[data-carousel-track]");
  if (!track) return;
  track.innerHTML = trending
    .map(
      (t) => `
      <article class="trend" data-trend="${t.id}">
        <div class="trend-media">
          <img class="lazy" loading="lazy" alt="${t.name}"
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='700'%3E%3Crect width='100%25' height='100%25' fill='%23f6f1ee'/%3E%3C/svg%3E"
            data-src="${t.image}" />
        </div>
        <div class="trend-body">
          <div>
            <h3>${t.name}</h3>
            <p class="muted" style="margin:6px 0 0; font-size:.9rem">${t.category.toUpperCase()}</p>
          </div>
          <span class="price">${formatMoney(t.price)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function initCarousel() {
  const track = $("[data-carousel-track]");
  const prev = $("[data-carousel-prev]");
  const next = $("[data-carousel-next]");
  if (!track || !prev || !next) return;

  const step = () => Math.max(260, Math.floor(track.clientWidth * 0.62));
  prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));

  // Drag / swipe feel
  let isDown = false;
  let startX = 0;
  let startLeft = 0;

  const down = (clientX) => {
    isDown = true;
    startX = clientX;
    startLeft = track.scrollLeft;
    track.style.scrollBehavior = "auto";
  };
  const move = (clientX) => {
    if (!isDown) return;
    const dx = clientX - startX;
    track.scrollLeft = startLeft - dx;
  };
  const up = () => {
    if (!isDown) return;
    isDown = false;
    track.style.scrollBehavior = "smooth";
  };

  track.addEventListener("mousedown", (e) => down(e.clientX));
  window.addEventListener("mousemove", (e) => move(e.clientX));
  window.addEventListener("mouseup", up);

  track.addEventListener("touchstart", (e) => down(e.touches[0].clientX), { passive: true });
  track.addEventListener("touchmove", (e) => move(e.touches[0].clientX), { passive: true });
  track.addEventListener("touchend", up);

  // Optional auto-scroll (pauses on interaction)
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  let paused = false;
  const pause = () => (paused = true);
  const resume = () => (paused = false);

  track.addEventListener("pointerenter", pause);
  track.addEventListener("pointerleave", resume);
  track.addEventListener("focusin", pause);
  track.addEventListener("focusout", resume);
  track.addEventListener("mousedown", pause);
  track.addEventListener("touchstart", pause, { passive: true });

  window.setInterval(() => {
    if (paused) return;
    const max = track.scrollWidth - track.clientWidth - 2;
    if (track.scrollLeft >= max) track.scrollTo({ left: 0, behavior: "smooth" });
    else track.scrollBy({ left: step(), behavior: "smooth" });
  }, 5200);
}

/* Quick view modal */
function setModalOpen(open) {
  const modal = $("[data-modal]");
  if (!modal) return;
  modal.setAttribute("aria-hidden", String(!open));
  document.documentElement.style.overflow = open ? "hidden" : "";
}

function openQuickView(productId) {
  const p = products.find((x) => x.id === productId) || trending.find((x) => x.id === productId);
  if (!p) return false;
  state.activeQuickViewId = productId;

  const img = $("[data-modal-img]");
  const title = $("[data-modal-title]");
  const price = $("[data-modal-price]");
  const category = $("[data-modal-category]");
  const desc = $("[data-modal-desc]");

  if (img) {
    img.alt = p.name;
    img.setAttribute("data-src", p.image);
  }
  if (title) title.textContent = p.name;
  if (price) price.textContent = formatMoney(p.price);
  if (category) category.textContent = p.category.toUpperCase();
  if (desc) desc.textContent = p.blurb || "Crafted with premium fabric and a tailored, comfort-first fit.";

  initLazyImages(); // ensure modal image loads when opened
  setModalOpen(true);
  return true;
}

function initModal() {
  const modal = $("[data-modal]");
  if (!modal) return;

  const close = () => setModalOpen(false);
  $$("[data-modal-close]").forEach((b) => b.addEventListener("click", close));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  const add = $("[data-modal-add]");
  if (add) {
    add.addEventListener("click", () => {
      if (!state.activeQuickViewId) return;
      addToCart(state.activeQuickViewId, 1, {
        size: $("[data-modal-size]")?.value,
        color: $("[data-modal-color]")?.value,
      });
      toast("Added to bag");
      close();
      openCart();
    });
  }
}

/* Cart */
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state.cart = raw ? JSON.parse(raw) : [];
  } catch {
    state.cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // ignore
  }
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.qty * item.price, 0);
}

function addToCart(productId, qty = 1, options = {}) {
  const p = products.find((x) => x.id === productId) || trending.find((x) => x.id === productId);
  if (!p) return;

  const key = `${productId}::${options.size || ""}::${options.color || ""}`;
  const found = state.cart.find((x) => x.key === key);
  if (found) found.qty += qty;
  else {
    state.cart.push({
      key,
      id: productId,
      name: p.name,
      price: p.price,
      image: p.image,
      qty,
      options,
    });
  }
  saveCart();
  renderCart();
  renderCartCount();
}

function setQty(key, qty) {
  const item = state.cart.find((x) => x.key === key);
  if (!item) return;
  item.qty = Math.max(1, qty);
  saveCart();
  renderCart();
  renderCartCount();
}

function removeItem(key) {
  state.cart = state.cart.filter((x) => x.key !== key);
  saveCart();
  renderCart();
  renderCartCount();
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
  renderCartCount();
}

function renderCartCount() {
  const badge = $("[data-cart-count]");
  if (badge) {
    badge.textContent = String(cartCount());
    badge.classList.remove("pulse");
    // restart animation
    void badge.offsetWidth;
    badge.classList.add("pulse");
    window.setTimeout(() => badge.classList.remove("pulse"), 420);
  }
}

function renderCart() {
  const list = $("[data-cart-list]");
  const empty = $("[data-cart-empty]");
  const subtotal = $("[data-cart-subtotal]");
  if (!list || !empty || !subtotal) return;

  const hasItems = state.cart.length > 0;
  empty.style.display = hasItems ? "none" : "grid";
  list.style.display = hasItems ? "grid" : "none";

  if (!hasItems) {
    list.innerHTML = "";
    subtotal.textContent = formatMoney(0);
    return;
  }

  list.innerHTML = state.cart
    .map((item) => {
      const opt = [];
      if (item.options?.size) opt.push(`Size ${item.options.size}`);
      if (item.options?.color) opt.push(item.options.color);
      const meta = opt.length ? opt.join(" • ") : item.id.replace(/^aw-/, "").replaceAll("-", " ");
      return `
      <div class="cart-item" data-cart-item="${item.key}">
        <img class="lazy" loading="lazy" alt="${item.name}"
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='100%25' height='100%25' fill='%23f2e7e2'/%3E%3C/svg%3E"
          data-src="${item.image}" />
        <div>
          <h4>${item.name}</h4>
          <p class="meta">${meta}</p>
          <p class="price" style="margin:6px 0 0">${formatMoney(item.price)}</p>
        </div>
        <div class="qty" aria-label="Quantity">
          <button type="button" aria-label="Decrease" data-qty-minus="${item.key}">−</button>
          <span>${item.qty}</span>
          <button type="button" aria-label="Increase" data-qty-plus="${item.key}">+</button>
          <button type="button" class="icon-btn" style="width:38px;height:38px;border-radius:14px" aria-label="Remove" data-remove="${item.key}">
            <i class="fa-regular fa-trash-can" aria-hidden="true"></i>
          </button>
        </div>
      </div>`;
    })
    .join("");

  subtotal.textContent = formatMoney(cartSubtotal());
  initLazyImages();
}

function setDrawerOpen(open) {
  const drawer = $("[data-drawer]");
  if (!drawer) return;
  drawer.setAttribute("aria-hidden", String(!open));
  document.documentElement.style.overflow = open ? "hidden" : "";
}

function openCart() {
  setDrawerOpen(true);
}

function initCart() {
  const drawer = $("[data-drawer]");
  if (!drawer) return;

  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  $$("[data-drawer-close]").forEach((b) =>
    b.addEventListener("click", () => setDrawerOpen(false))
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setDrawerOpen(false);
  });

  drawer.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    const quick = e.target.closest("[data-quick]");
    if (add || quick) return; // ignore

    const plus = e.target.closest("[data-qty-plus]");
    const minus = e.target.closest("[data-qty-minus]");
    const rem = e.target.closest("[data-remove]");
    if (plus) {
      const key = plus.getAttribute("data-qty-plus");
      const item = state.cart.find((x) => x.key === key);
      if (item) setQty(key, item.qty + 1);
      return;
    }
    if (minus) {
      const key = minus.getAttribute("data-qty-minus");
      const item = state.cart.find((x) => x.key === key);
      if (item) setQty(key, item.qty - 1);
      return;
    }
    if (rem) {
      removeItem(rem.getAttribute("data-remove"));
      toast("Removed from bag");
    }
  });

  const clear = $("[data-cart-clear]");
  if (clear) clear.addEventListener("click", () => (clearCart(), toast("Bag cleared")));

  const checkout = $("[data-checkout]");
  if (checkout) {
    checkout.addEventListener("click", () => {
      if (!state.cart.length) {
        toast("Your bag is empty");
        return;
      }

      const payload = {
        items: state.cart.map((it) => ({
          id: it.id,
          name: it.name,
          price: it.price,
          qty: it.qty,
          options: it.options || {},
        })),
      };

      fetch("./api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(async (r) => {
          if (!r.ok) throw new Error("bad");
          const j = await r.json().catch(() => ({}));
          if (!j.ok) throw new Error("bad");
          toast(`Order placed • ${j.orderId}`);
          clearCart();
          setDrawerOpen(false);
        })
        .catch(() => {
          // Static hosting fallback
          toast("Checkout (demo) — host the backend to enable orders.");
        });
    });
  }
}

/* Global product events */
function initProductEvents() {
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    const quick = e.target.closest("[data-quick]");
    const trend = e.target.closest("[data-trend]");
    const wish = e.target.closest("[data-wish]");
    const toastLink = e.target.closest("[data-toast]");
    const shopLink = e.target.closest("[data-shop]");

    if (toastLink && toastLink.tagName === "A") {
      e.preventDefault();
      toast(toastLink.getAttribute("data-toast"));
      return;
    }

    if (shopLink) {
      if (shopLink.tagName === "A") e.preventDefault();
      const cat = shopLink.getAttribute("data-shop");
      if (cat) {
        state.filter = cat;
        setActivePill(cat);
        renderProducts({ animate: true });
        const featured = $("#featured");
        if (featured) scrollToEl(featured);
      }
    }

    if (wish) {
      toggleWishlist(wish.getAttribute("data-wish"));
      return;
    }

    if (add) {
      const id = add.getAttribute("data-add");
      addToCart(id, 1);
      toast("Added to bag");
      return;
    }
    if (quick) {
      openQuickView(quick.getAttribute("data-quick"));
      return;
    }
    if (trend) {
      // Clicking a trend item opens quick view if possible, else add directly
      const id = trend.getAttribute("data-trend");
      if (!openQuickView(id)) addToCart(id, 1);
    }
  });
}

/* Testimonials slider */
function renderTestimonials() {
  const track = $("[data-testimonials-track]");
  const dots = $("[data-testimonial-dots]");
  if (!track || !dots) return;

  track.style.width = `${testimonials.length * 100}%`;
  track.innerHTML = testimonials
    .map((t) => {
      const stars = "★★★★★".slice(0, t.rating) + "☆☆☆☆☆".slice(0, 5 - t.rating);
      return `
      <article class="t-card" aria-label="Testimonial">
        <div class="t-top">
          <div class="avatar">
            <img class="lazy" loading="lazy" alt="${t.name}"
              src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='100%25' height='100%25' fill='%23f6f1ee'/%3E%3C/svg%3E"
              data-src="${t.avatar}" />
          </div>
          <div>
            <p class="t-name">${t.name}</p>
            <p class="t-meta">${t.meta}</p>
          </div>
        </div>
        <div class="stars" aria-label="${t.rating} stars">${stars}</div>
        <p class="t-quote">“${t.quote}”</p>
      </article>
    `;
    })
    .join("");

  dots.innerHTML = testimonials
    .map((_, i) => `<button class="dot" type="button" aria-label="Go to slide ${i + 1}" data-dot="${i}"></button>`)
    .join("");

  dots.addEventListener("click", (e) => {
    const b = e.target.closest("[data-dot]");
    if (!b) return;
    goToTestimonial(Number(b.getAttribute("data-dot")));
  });

  initLazyImages();
  goToTestimonial(0);
}

function goToTestimonial(idx) {
  const track = $("[data-testimonials-track]");
  const dots = $$("[data-dot]");
  if (!track) return;
  state.testimonialsIndex = (idx + testimonials.length) % testimonials.length;
  track.style.transform = `translateX(-${state.testimonialsIndex * (100 / testimonials.length)}%)`;
  dots.forEach((d, i) => d.classList.toggle("is-active", i === state.testimonialsIndex));
}

function initTestimonialsAuto() {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  window.setInterval(() => goToTestimonial(state.testimonialsIndex + 1), 5200);
}

/* Newsletter (demo) */
function initNewsletter() {
  const form = $("[data-newsletter-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = String(new FormData(form).get("email") || "").trim();

    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      toast("Please enter a valid email address");
      return;
    }

    // Frontend success (GitHub Pages friendly)
    toast(`Thanks! Offer sent to ${email}`);
    form.reset();

    // Optional: persist on backend when available (no blocking, ignore errors)
    fetch("./api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => {});
  });
}

function initYear() {
  const y = $("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
}

function initFooterShopLinks() {
  // Keep anchor links premium-feeling: set filter and scroll.
  $$("a[data-shop]").forEach((a) => {
    a.addEventListener("click", (e) => {
      if (a.getAttribute("href")?.startsWith("#")) e.preventDefault();
      const cat = a.getAttribute("data-shop");
      if (!cat) return;
      state.filter = cat;
      setActivePill(cat);
      renderProducts({ animate: true });
      const featured = $("#featured");
      if (featured) scrollToEl(featured);
    });
  });
}

/* Boot */
function boot() {
  initTheme();
  initNav();
  initNavbarScrolling();
  initActiveNav();
  initScrollButtons();
  initReveal();
  initParallax();
  initSearch();

  loadWishlist();

  loadCart();
  renderCart();
  renderCartCount();

  // First paint: skeletons for a premium "app" feel.
  renderCategorySkeleton();
  renderTrendingSkeleton();
  renderProducts({ showSkeleton: true });
  renderTestimonialsSkeleton();

  initFilters();
  initCarousel();
  initModal();
  initCart();
  initProductEvents();
  initTestimonialsAuto();
  initNewsletter();
  initYear();
  initFooterShopLinks();

  // Hydrate from backend if available, then render.
  Promise.resolve(hydrateFromApi()).finally(() => {
    renderCategories();
    renderTrending();
    renderProducts();
    renderTestimonials();
    initLazyImages();
  });
}

document.addEventListener("DOMContentLoaded", boot);
