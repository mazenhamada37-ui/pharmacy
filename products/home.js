/* MediGo - shared + page scripts. Needs data.js loaded first. */
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  medkit:
    '<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M8 6V4h8v2M12 10v7M8.5 13.5h7"/>',
  shield:
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  flask:
    '<path d="M9 3h6M10 3v6L4 20a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 20l-6-11V3"/>',
  smile:
    '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 17-9 17z"/><path d="M4 21c3-6 6-9 11-12"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  truck:
    '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  upload:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3-3 3 3"/>',
};
const icon = (n) => `<svg viewBox="0 0 24 24">${ICONS[n] || ""}</svg>`;
document
  .querySelectorAll("[data-i]")
  .forEach((el) => el.insertAdjacentHTML("afterbegin", icon(el.dataset.i)));

const $ = (s) => document.querySelector(s);
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || "";
const egp = (n) =>
  Number(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
const isRx = (m) => RX_CATEGORIES.includes(m.cat);
const isLow = (m) => m.qty < LOW_STOCK_BELOW;
const expText = (m) => {
  const [y, mo] = m.exp.split("-");
  return `Exp: ${mo}/${y}`;
};
const byName = (n) => MEDICINES.find((m) => m.name === n);

/* ================= SYNC CUSTOM PRODUCTS FROM DASHBOARD ================= */
(function syncDashboardProducts() {
  if (typeof MEDICINES === "undefined") return;
  const BRANCH_NAMES = {
    1: "Main Branch",
    2: "Zagazig Branch",
    3: "Mansoura Branch",
    4: "Giza Branch",
    5: "Alexandria Branch",
  };

  let customList = [];
  try {
    customList = JSON.parse(localStorage.getItem("medigoNewProducts")) || [];
  } catch (e) {}

  customList.forEach((item, idx) => {
    const name = String(item.name || "").trim();
    if (!name) return;
    const exists = MEDICINES.some(
      (m) => m.name.toLowerCase() === name.toLowerCase(),
    );
    if (!exists) {
      MEDICINES.unshift({
        id: Number(item.id) || 9000 + idx,
        name,
        cat: 1,
        maker: BRANCH_NAMES[item.branch] || "Main Branch",
        form: "Tablets",
        price: 50,
        qty: Number(item.qty) ?? 10,
        sold: 100,
        exp: "2027-12",
      });
    }
  });
})();

/* ================= MEDICINE IMAGES ================= */
const ART_COLORS = [
  ["#2563eb", "#dbeafe"],
  ["#0f766e", "#ccfbf1"],
  ["#7c3aed", "#ede9fe"],
  ["#db2777", "#fce7f3"],
  ["#ea580c", "#ffedd5"],
  ["#0891b2", "#cffafe"],
  ["#65a30d", "#ecfccb"],
  ["#dc2626", "#fee2e2"],
];
const escXml = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
const artCache = {};

function medImage(m) {
  if (artCache[m.name]) return artCache[m.name];
  const [c] = ART_COLORS[(Number(m.cat) || 0) % ART_COLORS.length];
  const lines = [];
  String(m.name)
    .split(" ")
    .forEach((w) => {
      const last = lines[lines.length - 1];
      if (last && (last + " " + w).length <= 11)
        lines[lines.length - 1] = last + " " + w;
      else lines.push(w);
    });
  const nl = lines.slice(0, 3);
  const longest = Math.max(...nl.map((x) => x.length), 4);
  const fs = Math.max(18, Math.min(32, Math.floor(190 / (longest * 0.58))));
  const maker = String(m.maker || "");
  const mfs = Math.max(
    12,
    Math.min(17, Math.floor(190 / (Math.max(maker.length, 1) * 0.55))),
  );
  const lh = fs * 1.15,
    total = nl.length * lh + 8 + mfs;
  const y0 = 165 - total / 2 + fs * 0.85;
  const nameSvg = nl
    .map(
      (t, i) =>
        `<text x="62" y="${(y0 + i * lh).toFixed(1)}" font-family="Arial,Helvetica,sans-serif" font-size="${fs}" font-weight="800" fill="#fff">${escXml(t)}</text>`,
    )
    .join("");
  const makerSvg = `<text x="62" y="${(y0 + (nl.length - 1) * lh + 10 + mfs).toFixed(1)}" font-family="Arial,Helvetica,sans-serif" font-size="${mfs}" fill="#fff" fill-opacity=".85">${escXml(maker)}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 330">
    <defs>
      <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".78"/></linearGradient>
      <linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient>
      <filter id="d" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#0f172a" flood-opacity=".28"/></filter>
    </defs>
    <rect width="320" height="330" fill="#f1f3f7"/>
    <g transform="rotate(-4 160 165)">
      <rect x="40" y="65" width="240" height="200" rx="16" fill="url(#a)" filter="url(#d)"/>
      <rect x="40" y="65" width="240" height="200" rx="16" fill="url(#s)"/>
      ${nameSvg}${makerSvg}
    </g></svg>`;
  return (artCache[m.name] =
    "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
}

const slug = (n) =>
  String(n)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const medImg = (
  m,
) => `<img src="images/medicines/${slug(m.name)}.jpg" alt="${escXml(m.name)}" data-fb="${medImage(m)}"
  onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace('.jpg','.png')}else{this.onerror=null;this.src=this.dataset.fb}">`;

/* ================= CART ================= */
const badge = $("#cartBadge");
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("medigoCart")) || [];
} catch (e) {}

document.head.insertAdjacentHTML(
  "beforeend",
  `<style>
.mg-ov{position:fixed;inset:0;background:rgba(15,23,42,.45);opacity:0;pointer-events:none;transition:.25s;z-index:99}
.mg-dr{position:fixed;top:0;right:0;height:100%;width:min(380px,100%);background:#fff;z-index:100;display:flex;flex-direction:column;transform:translateX(100%);transition:.25s;box-shadow:-8px 0 30px rgba(0,0,0,.15);font-family:Nunito,Arial,sans-serif}
.mg-open .mg-ov{opacity:1;pointer-events:auto}.mg-open .mg-dr{transform:none}
.mg-h{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid #e5e7eb}
.mg-h h3{margin:0}.mg-h button{background:none;border:0;font-size:20px;cursor:pointer}
.mg-l{flex:1;overflow:auto;padding:12px 20px}
.mg-i{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #f1f3f7}
.mg-i img{width:56px;height:56px;border-radius:8px;object-fit:cover}
.mg-i .in{flex:1}.mg-i b{display:block;font-size:14px}.mg-i small{color:#64748b}
.mg-q{display:flex;align-items:center;gap:6px;margin-top:6px}
.mg-q button{width:24px;height:24px;border-radius:6px;border:1px solid #d1d5db;background:#fff;cursor:pointer}
.mg-q .rm{border:0;color:#dc2626;width:auto;margin-left:6px;font-size:12px}
.mg-f{padding:16px 20px;border-top:1px solid #e5e7eb}
.mg-t{display:flex;justify-content:space-between;margin-bottom:12px;font-size:16px}
.mg-f .btn{width:100%}.mg-e{text-align:center;color:#64748b;padding:40px 0}
</style>`,
);
document.body.insertAdjacentHTML(
  "beforeend",
  `<div class="mg-ov" id="mgOv"></div>
<aside class="mg-dr" aria-label="Cart"><div class="mg-h"><h3>Your Cart</h3><button id="mgX" aria-label="Close">✕</button></div>
<div class="mg-l" id="mgList"></div>
<div class="mg-f"><div class="mg-t"><span>Total</span><b id="mgSum"></b></div><button class="btn" id="mgCheckout">Checkout</button></div></aside>`,
);

function renderCart() {
  try {
    localStorage.setItem("medigoCart", JSON.stringify(cart));
  } catch (e) {}
  const count = cart.reduce((s, i) => s + i.qty, 0);
  if (badge) {
    badge.textContent = count;
    badge.style.display = count ? "" : "none";
  }
  $("#mgSum").textContent =
    "EGP " + egp(cart.reduce((s, i) => s + i.price * i.qty, 0));
  $("#mgCheckout").disabled = !cart.length;
  $("#mgList").innerHTML = cart.length
    ? cart
        .map((i) => {
          const m = byName(i.name);
          return `<div class="mg-i"><img src="${m ? medImage(m) : ""}" alt=""><div class="in"><b>${escXml(i.name)}</b><small>EGP ${egp(i.price)}</small>
      <div class="mg-q"><button data-act="dec" data-n="${escXml(i.name)}">−</button><span>${i.qty}</span><button data-act="inc" data-n="${escXml(i.name)}">+</button>
      <button class="rm" data-act="rm" data-n="${escXml(i.name)}">Remove</button></div></div></div>`;
        })
        .join("")
    : '<div class="mg-e">Your cart is empty</div>';
}
function addToCart(name, price) {
  const it = cart.find((i) => i.name === name);
  it ? it.qty++ : cart.push({ name, price, qty: 1 });
  renderCart();
}
function bindCart(root) {
  root.querySelectorAll("[data-add]").forEach((b) =>
    b.addEventListener("click", () => {
      const m = byName(b.dataset.name);
      addToCart(b.dataset.name, Number(b.dataset.price) || (m ? m.price : 0));
    }),
  );
}
$("#mgList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const it = cart.find((i) => i.name === b.dataset.n);
  if (!it) return;
  if (b.dataset.act === "inc") it.qty++;
  if (b.dataset.act === "dec") it.qty--;
  if (b.dataset.act === "rm" || it.qty < 1) cart = cart.filter((i) => i !== it);
  renderCart();
});
const openCart = (o) => document.body.classList.toggle("mg-open", o);
const cartBtn =
  (badge && badge.closest("a,button")) || $('a[aria-label="Cart"]');
if (cartBtn)
  cartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openCart(true);
  });
$("#mgOv").addEventListener("click", () => openCart(false));
$("#mgX").addEventListener("click", () => openCart(false));
document.addEventListener(
  "keydown",
  (e) => e.key === "Escape" && openCart(false),
);
$("#mgCheckout").addEventListener("click", () => alert("Checkout coming soon"));
renderCart();

/* ================= NOTIFICATIONS ================= */
const NOTIFS = [
  {
    t: "Your order is on the way",
    d: "Courier arrives in about 15 minutes.",
    time: "2 min ago",
  },
  {
    t: "Prescription verified",
    d: "Your pharmacist approved your prescription.",
    time: "1 hour ago",
  },
  {
    t: "Today's offers",
    d: "Up to 25% off on selected products.",
    time: "3 hours ago",
  },
  {
    t: "Back in stock",
    d: "Panadol 500mg is available again.",
    time: "Yesterday",
  },
];
document.head.insertAdjacentHTML(
  "beforeend",
  `<style>
.nt-p{position:fixed;top:64px;right:16px;width:min(340px,calc(100% - 32px));background:#fff;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.18);z-index:98;display:none;font-family:Nunito,Arial,sans-serif;overflow:hidden}
.nt-open .nt-p{display:block}
.nt-h{padding:14px 18px;font-weight:800;border-bottom:1px solid #e5e7eb}
.nt-i{padding:12px 18px;border-bottom:1px solid #f1f3f7}
.nt-i b{display:block;font-size:14px}.nt-i span{display:block;font-size:13px;color:#475569;margin-top:2px}.nt-i small{color:#94a3b8;font-size:11px}
.nt-e{padding:30px;text-align:center;color:#64748b}
</style>`,
);
document.body.insertAdjacentHTML(
  "beforeend",
  `<div class="nt-p" id="ntPanel"><div class="nt-h">Notifications</div>${
    NOTIFS.length
      ? NOTIFS.map(
          (n) =>
            `<div class="nt-i"><b>${escXml(n.t)}</b><span>${escXml(n.d)}</span><small>${escXml(n.time)}</small></div>`,
        ).join("")
      : '<div class="nt-e">No notifications</div>'
  }</div>`,
);
const bellBtn = $('button[aria-label="Notifications"]');
const bellDot = bellBtn && bellBtn.querySelector(".dot");
let notifsRead = false;
try {
  notifsRead = localStorage.getItem("medigoNotifsRead") === "1";
} catch (e) {}
if (bellDot && (notifsRead || !NOTIFS.length)) bellDot.style.display = "none";
if (bellBtn) {
  bellBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    document.body.classList.toggle("nt-open");
    if (bellDot) bellDot.style.display = "none";
    try {
      localStorage.setItem("medigoNotifsRead", "1");
    } catch (er) {}
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#ntPanel"))
      document.body.classList.remove("nt-open");
  });
  document.addEventListener(
    "keydown",
    (e) => e.key === "Escape" && document.body.classList.remove("nt-open"),
  );
}

/* ================= HOME SEARCH ================= */
function applyHomeSearch(rawValue) {
  const isHome =
    document.body.dataset.page === "home" ||
    ($("#cats") && $("#offers") && $("#popular"));
  if (!isHome) return;

  const q = String(rawValue || "")
    .trim()
    .toLowerCase();
  const isSearching = q.length > 0;

  document.querySelectorAll(".js-search").forEach((inp) => {
    if (inp.value !== rawValue) inp.value = rawValue;
  });

  const catsBox = $("#cats");
  if (catsBox) {
    const targetCats = catsBox.closest("section") || catsBox;
    targetCats.classList.toggle("search-hidden", isSearching);
  }

  const medBoxes = ["#offers", "#popular"].map((sel) => $(sel)).filter(Boolean);
  let totalMatches = 0;

  medBoxes.forEach((box) => {
    const cards = Array.from(box.querySelectorAll(".o, .p"));
    let boxMatches = 0;

    cards.forEach((card) => {
      const searchSource = [
        card.dataset.name || "",
        card.dataset.search || "",
        card.querySelector("h3") ? card.querySelector("h3").textContent : "",
        card.textContent || "",
      ]
        .join(" ")
        .toLowerCase();

      const matched = !isSearching || searchSource.includes(q);
      card.classList.toggle("search-hidden", !matched);
      if (matched) {
        boxMatches++;
        totalMatches++;
      }
    });

    const oldEmpty = box.querySelector(".mg-no-res");
    if (oldEmpty) oldEmpty.remove();

    const sec = box.closest("section") || box;
    sec.classList.toggle("search-hidden", isSearching && boxMatches === 0);
  });

  const popBox = $("#popular");
  if (popBox) {
    const popSec = popBox.closest("section") || popBox;
    if (isSearching && totalMatches === 0) {
      popSec.classList.remove("search-hidden");
      popBox.insertAdjacentHTML(
        "beforeend",
        `<div class="mg-no-res">No matching medicine found for "<b>${escXml(rawValue.trim())}</b>".</div>`,
      );
    }
  }
}

function initHomeSearch() {
  document.querySelectorAll(".js-search").forEach((inp) => {
    if (inp.dataset.boundSearch) return;
    inp.dataset.boundSearch = "1";
    inp.addEventListener("input", (e) => applyHomeSearch(e.target.value));
    inp.addEventListener("search", (e) => applyHomeSearch(e.target.value));
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyHomeSearch(e.target.value);
      }
    });
  });
}

/* ================= HOME ================= */
function initHome() {
  const catIcons = ["medkit", "sun", "flask", "smile", "leaf", "heart"];
  $("#cats").innerHTML = CATEGORIES.slice(0, 6)
    .map(
      (c, i) =>
        `<a class="cat${i === 0 ? " on" : ""}" href="products.html?cat=${c.id}">${icon(catIcons[i])}${c.name}</a>`,
    )
    .join("");

  const offers = [
    ["Calcium D3", 20],
    ["Nivea Soft Cream", 15],
    ["Digital Thermometer", 25],
    ["Centrum Adults", 10],
  ];
  $("#offers").innerHTML = offers
    .map(([n, d]) => {
      const m = byName(n);
      const searchMeta = m ? `${catName(m.cat)} ${m.form} ${m.maker}` : "";
      return `<div class="o" data-name="${escXml(m ? m.name : n)}" data-search="${escXml(searchMeta)}"><div class="im"><span class="off">${d}% OFF</span><div class="ph">${medImg(m)}</div></div>
      <h3>${m.name}</h3><div class="sub">${m.form} • ${m.maker}</div>
      <div class="pr"><div><span class="old">EGP ${egp(m.price)}</span><span class="new">EGP ${egp((m.price * (100 - d)) / 100)}</span></div>
      <button class="plus" data-add data-name="${m.name}" data-price="${(m.price * (100 - d)) / 100}" aria-label="Add ${m.name} to cart">+</button></div></div>`;
    })
    .join("");

  const popular = [
    "Panadol 500mg",
    "Vitamin C 1000mg",
    "Mucosolvan Syrup",
    "Augmentin 1g",
  ];
  $("#popular").innerHTML = popular
    .map(byName)
    .map((m) => {
      const searchMeta = `${catName(m.cat)} ${m.form} ${m.maker}`;
      return `<div class="p" data-name="${escXml(m.name)}" data-search="${escXml(searchMeta)}"><div class="t"><span class="tag${isRx(m) ? " rx" : ""}">${isRx(m) ? "Prescription required" : "OTC"}</span><span class="stock in">In Stock</span></div>
      <div class="ph">${medImg(m)}</div><h3>${m.name}</h3><div class="exp">${expText(m)}</div>
      <div class="pp">EGP ${egp(m.price)}</div><button class="btn" data-add data-name="${m.name}">Add to Cart</button></div>`;
    })
    .join("");

  bindCart(document);
  initHomeSearch();
}

/* ================= PRODUCTS ================= */
function initProducts() {
  const PER = 8;
  const qs = new URLSearchParams(location.search);
  const S = {
    cats: qs.get("cat") ? new Set([Number(qs.get("cat"))]) : new Set(),
    brands: new Set(),
    rx: false,
    inStock: false,
    max: 1000,
    q: "",
    sort: "pop",
    page: 1,
    view: "grid",
  };
  const brands = ["GSK", "Sanofi", "Pfizer", "Novartis", "Eva Pharma"];
  const wish = new Set();
  const FEATURED = [
    "Panadol 500mg",
    "Vitamin C 1000mg",
    "Mucosolvan Syrup",
    "Augmentin 1g",
    "Brufen 400mg",
    "Centrum Adults",
    "Flurest N",
    "Cataflam 50mg",
  ];

  let addedFromDash = [];
  try {
    addedFromDash = JSON.parse(localStorage.getItem("medigoNewProducts")) || [];
  } catch (e) {}
  addedFromDash.forEach((p) => {
    if (p.name && !FEATURED.includes(p.name)) FEATURED.unshift(p.name);
  });

  S.featured = !qs.get("cat");
  $("#price").value = 1000;
  $("#stockOnly").checked = false;

  $("#catList").innerHTML = CATEGORIES.slice(0, 6)
    .map(
      (c) =>
        `<label class="ck"><input type="checkbox" data-cat="${c.id}"${S.cats.has(c.id) ? " checked" : ""}>${c.name}</label>`,
    )
    .join("");
  $("#brandList").innerHTML = brands
    .map(
      (b) =>
        `<label class="ck"><input type="checkbox" data-brand="${b}">${b}</label>`,
    )
    .join("");

  const sorts = {
    pop: (a, b) => b.sold - a.sold,
    lo: (a, b) => a.price - b.price,
    hi: (a, b) => b.price - a.price,
    az: (a, b) => a.name.localeCompare(b.name),
  };

  function filtered() {
    return MEDICINES.filter(
      (m) =>
        (!S.cats.size || S.cats.has(m.cat)) &&
        (!S.brands.size || S.brands.has(m.maker)) &&
        (!S.rx || isRx(m)) &&
        (!S.inStock || m.qty > 0) &&
        m.price >= 20 &&
        m.price <= S.max &&
        (!S.q ||
          (m.name + " " + m.maker + " " + m.form + " " + catName(m.cat))
            .toLowerCase()
            .includes(S.q)),
    ).sort(sorts[S.sort]);
  }

  function render() {
    const isSearching = S.q.length > 0;
    const list =
      S.featured && !isSearching
        ? FEATURED.map(byName)
            .filter(Boolean)
            .sort(S.sort === "pop" ? () => 0 : sorts[S.sort])
        : filtered();
    const total = S.featured && !isSearching ? MEDICINES.length : list.length,
      pages = Math.max(1, Math.ceil(total / PER));
    S.page = Math.min(S.page, pages);
    const shown =
      S.featured && !isSearching
        ? list
        : list.slice((S.page - 1) * PER, S.page * PER);
    $("#count").innerHTML =
      `Showing <b>${shown.length}</b> of <b>${total}</b> products`;
    $("#maxLabel").textContent = `Up to EGP ${S.max}`;

    const chips = [...S.cats].map((id) => ["cat", id, catName(id)]);
    if (S.inStock) chips.push(["stock", 0, "In Stock"]);
    if (S.max < 1000) chips.push(["price", 0, `EGP 20–${S.max}`]);
    $("#chips").innerHTML = chips
      .map(
        ([t, v, l]) =>
          `<span class="chip">${l}<button data-chip="${t}" data-v="${v}" aria-label="Remove ${l}">${icon("x")}</button></span>`,
      )
      .join("");

    const grid = $("#grid");
    grid.className = "grid" + (S.view === "list" ? " list" : "");
    grid.innerHTML = shown.length
      ? shown
          .map(
            (m) => `
      <article class="card">
        <div class="ctop"><span class="tag${isRx(m) ? " rx" : ""}">${isRx(m) ? "Prescription<br>required" : "OTC"}</span>
          <button class="heart${wish.has(m.id) ? " on" : ""}" data-heart="${m.id}" aria-label="Add to wishlist">${icon("heart")}</button></div>
        <div class="ph">${medImg(m)}</div>
        <div class="body"><div class="stock ${isLow(m) ? "low" : "in"}">${isLow(m) ? "Low Stock" : "In Stock"}</div>
          <h3>${m.name}</h3><div class="sub">${m.form}</div></div>
        <div class="cbot"><div class="price">EGP<br>${egp(m.price)}</div><button class="btn" data-add data-name="${m.name}">Add to<br>Cart</button></div>
      </article>`,
          )
          .join("")
      : '<p class="empty">No products match these filters.</p>';
    bindCart(grid);
    grid.querySelectorAll("[data-heart]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = Number(b.dataset.heart);
        wish.has(id) ? wish.delete(id) : wish.add(id);
        b.classList.toggle("on");
      }),
    );

    const nums = [];
    for (let p = 1; p <= pages; p++)
      if (p <= 3 || p === pages) nums.push(p);
      else if (nums[nums.length - 1] !== "…") nums.push("…");
    $("#pager").innerHTML =
      pages < 2
        ? ""
        : `<div><button data-p="${S.page - 1}"${S.page === 1 ? " disabled" : ""}>Previous</button>` +
          nums
            .map((n) =>
              n === "…"
                ? "<span>...</span>"
                : `<button class="${n === S.page ? "on" : ""}" data-p="${n}">${n}</button>`,
            )
            .join("") +
          `<button data-p="${S.page + 1}"${S.page === pages ? " disabled" : ""}>Next</button></div>`;
  }
  const update = () => {
    S.featured = false;
    S.page = 1;
    render();
  };

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.cat) {
      t.checked ? S.cats.add(+t.dataset.cat) : S.cats.delete(+t.dataset.cat);
      update();
    } else if (t.dataset.brand) {
      t.checked
        ? S.brands.add(t.dataset.brand)
        : S.brands.delete(t.dataset.brand);
      update();
    } else if (t.id === "rx") {
      S.rx = t.checked;
      update();
    } else if (t.id === "stockOnly") {
      S.inStock = t.checked;
      update();
    } else if (t.id === "sort") {
      S.sort = t.value;
      S.page = 1;
      render();
    }
  });
  $("#price").addEventListener("input", (e) => {
    S.max = +e.target.value;
    update();
  });
  document.querySelectorAll(".js-search").forEach((i) =>
    i.addEventListener("input", (e) => {
      S.q = e.target.value.trim().toLowerCase();
      document.querySelectorAll(".js-search").forEach((o) => {
        if (o !== e.target) o.value = e.target.value;
      });
      S.page = 1;
      render();
    }),
  );
  $("#viewGrid").addEventListener("click", () => {
    S.view = "grid";
    $("#viewGrid").classList.add("on");
    $("#viewList").classList.remove("on");
    render();
  });
  $("#viewList").addEventListener("click", () => {
    S.view = "list";
    $("#viewList").classList.add("on");
    $("#viewGrid").classList.remove("on");
    render();
  });
  $("#pager").addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (b && !b.disabled) {
      const p = +b.dataset.p;
      if (S.featured) $("#clear").click();
      S.page = p;
      render();
    }
  });
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    if (b.dataset.chip === "cat") {
      S.cats.delete(+b.dataset.v);
      $(`[data-cat="${b.dataset.v}"]`).checked = false;
    }
    if (b.dataset.chip === "stock") {
      S.inStock = false;
      $("#stockOnly").checked = false;
    }
    if (b.dataset.chip === "price") {
      S.max = 1000;
      $("#price").value = 1000;
    }
    update();
  });
  $("#clear").addEventListener("click", () => {
    S.cats.clear();
    S.brands.clear();
    S.rx = false;
    S.inStock = false;
    S.max = 1000;
    S.q = "";
    document.querySelectorAll(".js-search").forEach((o) => (o.value = ""));
    $("#price").value = 1000;
    $("#rx").checked = false;
    $("#stockOnly").checked = false;
    document
      .querySelectorAll("[data-cat],[data-brand]")
      .forEach((c) => (c.checked = false));
    update();
  });
  render();
}

if (
  document.body.dataset.page === "home" ||
  ($("#cats") && $("#offers") && $("#popular"))
) {
  initHome();
} else if ($("#grid") && $("#catList")) {
  initProducts();
}

initHomeSearch();