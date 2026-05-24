// AuraWeave Backend (no frameworks)
// - Serves static files from this folder (index.html, style.css, script.js)
// - Provides JSON APIs for data + newsletter + checkout
//
// Run: node server.js
// Open: http://localhost:5173

const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT ? Number(process.env.PORT) : 5173;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "text/plain; charset=utf-8",
    ...headers,
  });
  res.end(body);
}

function sendJson(res, status, obj, headers = {}) {
  const json = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(json);
}

function guessContentType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".html") return "text/html; charset=utf-8";
  if (ext === ".css") return "text/css; charset=utf-8";
  if (ext === ".js") return "application/javascript; charset=utf-8";
  if (ext === ".json") return "application/json; charset=utf-8";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".png") return "image/png";
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".webp") return "image/webp";
  return "application/octet-stream";
}

function safeResolveStatic(urlPath) {
  // Prevent path traversal and keep everything inside ROOT.
  const decoded = decodeURIComponent(urlPath);
  const cleaned = decoded.replaceAll("\\", "/");
  const joined = path.join(ROOT, cleaned);
  const resolved = path.resolve(joined);
  const rootResolved = path.resolve(ROOT);
  if (!resolved.startsWith(rootResolved)) return null;
  return resolved;
}

function readBody(req, limitBytes = 200_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(new Error("Body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function appendJsonl(file, obj) {
  ensureDataDir();
  const line = JSON.stringify(obj) + "\n";
  fs.appendFileSync(path.join(DATA_DIR, file), line, "utf8");
}

// Demo catalog (source of truth for APIs)
const catalog = {
  categories: [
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
  ],
  products: [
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
  ],
  trending: [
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
  ],
  testimonials: [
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
  ],
};

async function handleApi(req, res, url) {
  if (req.method === "GET" && url.pathname === "/api/health") {
    return sendJson(res, 200, { ok: true, name: "AuraWeave API" });
  }

  if (req.method === "GET" && url.pathname === "/api/bootstrap") {
    return sendJson(res, 200, {
      categories: catalog.categories,
      products: catalog.products,
      trending: catalog.trending,
      testimonials: catalog.testimonials,
    });
  }

  if (req.method === "POST" && url.pathname === "/api/newsletter") {
    const raw = await readBody(req);
    let payload;
    try {
      payload = JSON.parse(raw || "{}");
    } catch {
      return sendJson(res, 400, { ok: false, error: "Invalid JSON" });
    }
    const email = String(payload.email || "").trim();
    if (!email || !email.includes("@") || email.length > 200) {
      return sendJson(res, 400, { ok: false, error: "Invalid email" });
    }

    appendJsonl("newsletter.jsonl", {
      type: "newsletter_signup",
      email,
      at: new Date().toISOString(),
      ua: req.headers["user-agent"] || "",
    });

    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "POST" && url.pathname === "/api/checkout") {
    const raw = await readBody(req, 400_000);
    let payload;
    try {
      payload = JSON.parse(raw || "{}");
    } catch {
      return sendJson(res, 400, { ok: false, error: "Invalid JSON" });
    }

    const items = Array.isArray(payload.items) ? payload.items : [];
    if (!items.length) return sendJson(res, 400, { ok: false, error: "No items" });

    // Minimal validation
    const safeItems = items
      .slice(0, 50)
      .map((it) => ({
        id: String(it.id || "").slice(0, 120),
        name: String(it.name || "").slice(0, 200),
        price: Number(it.price || 0),
        qty: Math.max(1, Math.min(99, Number(it.qty || 1))),
        options: it.options && typeof it.options === "object" ? it.options : {},
      }))
      .filter((it) => it.id && Number.isFinite(it.price) && it.price >= 0);

    if (!safeItems.length) return sendJson(res, 400, { ok: false, error: "Invalid items" });

    const subtotal = safeItems.reduce((sum, it) => sum + it.price * it.qty, 0);
    const orderId = `AW-${Date.now().toString(36).toUpperCase()}`;

    appendJsonl("orders.jsonl", {
      type: "order",
      orderId,
      at: new Date().toISOString(),
      subtotal,
      items: safeItems,
      ua: req.headers["user-agent"] || "",
    });

    return sendJson(res, 200, { ok: true, orderId });
  }

  return sendJson(res, 404, { ok: false, error: "Not found" });
}

function serveStatic(req, res, url) {
  let pathname = url.pathname;
  if (pathname === "/") pathname = "/index.html";

  // Only serve local files in P18 root
  const filePath = safeResolveStatic(pathname.startsWith("/") ? pathname.slice(1) : pathname);
  if (!filePath) return send(res, 403, "Forbidden");

  // Disallow serving data directory
  if (filePath.startsWith(path.resolve(DATA_DIR))) return send(res, 403, "Forbidden");

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) return send(res, 404, "Not Found");

  const content = fs.readFileSync(filePath);
  res.writeHead(200, {
    "Content-Type": guessContentType(filePath),
    "Cache-Control": "no-cache",
  });
  res.end(content);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  try {
    if (url.pathname.startsWith("/api/")) {
      return await handleApi(req, res, url);
    }
    return serveStatic(req, res, url);
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: "Server error" });
  }
});

server.listen(PORT, () => {
  console.log(`AuraWeave running on http://localhost:${PORT}`);
});

