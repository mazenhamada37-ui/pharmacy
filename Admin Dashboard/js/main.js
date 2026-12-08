// ================= DATA (from pharmacy_database_side_by_side.xlsx) =================
const R = (keys, rows) =>
  rows.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]])));
const DB = {
  medicines: [
    "Panadol 500mg",
    "Brufen 400mg",
    "Cataflam 50mg",
    "Augmentin 1g",
    "Amoxil 500mg",
    "Zithromax 500mg",
    "Vitamin C 1000mg",
    "Neurobion",
    "Centrum Adults",
    "Flurest N",
    "Congestal",
    "Telfast 180mg",
    "Zyrtec 10mg",
    "Concor 5mg",
    "Amlor 5mg",
    "Glucophage 500mg",
    "Januvia 100mg",
    "Bepanthen Cream",
    "Fucidin Cream",
    "Tobrex Eye Drops",
    "Betadine Solution",
    "Otrivin Adult",
    "Ventolin Inhaler",
    "Canesten Cream",
    "Durex Natural",
    "Digital Thermometer",
    "Sterile Gauze",
    "ORS Sachets",
    "Motilium 10mg",
    "Omeprazole 20mg",
    "Aspirin Protect 100mg",
    "Lipitor 20mg",
    "Insulin Pen Needles",
    "Nivea Soft Cream",
    "Paracetamol Syrup",
    "Mucosolvan Syrup",
    "Loratadine 10mg",
    "Calcium D3",
    "Panthenol Spray",
    "Alcohol 70%",
    "Saline Nasal Drops",
    "Iron Supplement",
    "Pregnancy Test",
    "Hand Sanitizer 250ml",
    "Medical Mask",
    "Cotton Roll",
    "Lactulose Syrup",
    "Ketoconazole Shampoo",
    "Artificial Tears",
    "Multivitamin Kids",
  ].map((n, i) => ({ Medicine_ID: i + 1, Medicine_Name: n })),
  branches: [
    "Main Branch",
    "Zagazig Branch",
    "Mansoura Branch",
    "Giza Branch",
    "Alexandria Branch",
  ].map((n, i) => ({ Branch_ID: i + 1, Branch_Name: n })),
  employees: [
    { Employee_ID: 1, Employee_Name: "Ahmed Mahmoud", Job_Title: "Pharmacist" },
  ],
  customers: Array.from({ length: 30 }, (_, i) => ({
    Customer_ID: i + 1,
    Customer_Name: "Customer " + String(i + 1).padStart(2, "0"),
  })),
  sales: R(
    ["Sale_ID", "Sale_Date", "Branch_ID", "Customer_ID", "Payment_Method"],
    [
      [1, "2026-10-03", 1, 1, "Cash"],
      [2, "2026-10-05", 2, 2, "Card"],
      [3, "2026-10-07", 3, 3, "Wallet"],
      [4, "2026-10-09", 4, 4, "Cash"],
      [5, "2026-10-11", 5, 5, "Card"],
      [6, "2026-10-13", 1, 6, "Wallet"],
      [7, "2026-10-15", 2, 7, "Cash"],
      [8, "2026-10-17", 3, 8, "Card"],
      [9, "2026-10-19", 4, 9, "Wallet"],
      [10, "2026-10-21", 5, 10, "Cash"],
      [11, "2026-10-23", 1, 11, "Card"],
      [12, "2026-10-25", 2, 12, "Wallet"],
      [13, "2026-10-27", 3, 13, "Cash"],
      [14, "2026-10-29", 4, 14, "Card"],
      [15, "2026-10-31", 5, 15, "Wallet"],
      [16, "2026-11-02", 1, 16, "Cash"],
      [17, "2026-11-04", 2, 17, "Card"],
      [18, "2026-11-06", 3, 18, "Wallet"],
      [19, "2026-11-08", 4, 19, "Cash"],
      [20, "2026-11-10", 5, 20, "Card"],
      [21, "2026-11-12", 1, 21, "Wallet"],
      [22, "2026-11-14", 2, 22, "Cash"],
      [23, "2026-11-16", 3, 23, "Card"],
      [24, "2026-11-18", 4, 24, "Wallet"],
      [25, "2026-11-20", 5, 25, "Cash"],
      [26, "2026-11-22", 1, 26, "Card"],
      [27, "2026-11-24", 2, 27, "Wallet"],
      [28, "2026-11-26", 3, 28, "Cash"],
      [29, "2026-11-28", 4, 29, "Card"],
      [30, "2026-10-01", 5, 30, "Wallet"],
      [31, "2026-10-03", 1, 1, "Cash"],
      [32, "2026-10-05", 2, 2, "Card"],
      [33, "2026-10-07", 3, 3, "Wallet"],
      [34, "2026-10-09", 4, 4, "Cash"],
      [35, "2026-10-11", 5, 5, "Card"],
      [36, "2026-10-13", 1, 6, "Wallet"],
      [37, "2026-10-15", 2, 7, "Cash"],
      [38, "2026-10-17", 3, 8, "Card"],
      [39, "2026-10-19", 4, 9, "Wallet"],
      [40, "2026-10-21", 5, 10, "Cash"],
    ],
  ),
  // [Sale_ID, Medicine_ID, Quantity, Line_Total_EGP]
  saleDetails: R(
    ["Sale_ID", "Medicine_ID", "Quantity", "Line_Total_EGP"],
    [
      [1, 8, 2, 190],
      [1, 15, 2, 136],
      [2, 15, 3, 204],
      [2, 26, 3, 285],
      [3, 22, 4, 280],
      [3, 37, 1, 30],
      [4, 29, 1, 48],
      [4, 48, 2, 230],
      [5, 36, 2, 130],
      [5, 9, 3, 630],
      [6, 43, 3, 165],
      [6, 20, 1, 62],
      [7, 50, 4, 360],
      [7, 31, 2, 70],
      [8, 7, 1, 85],
      [8, 42, 3, 345],
      [9, 14, 2, 210],
      [9, 3, 1, 58],
      [10, 21, 3, 225],
      [10, 14, 2, 210],
      [11, 28, 4, 48],
      [11, 25, 3, 360],
      [12, 35, 1, 28],
      [12, 36, 1, 65],
      [13, 42, 2, 230],
      [13, 47, 2, 104],
      [14, 49, 3, 225],
      [14, 8, 3, 285],
      [15, 6, 4, 440],
      [15, 19, 1, 88],
      [16, 13, 1, 78],
      [16, 30, 2, 84],
      [17, 20, 2, 124],
      [17, 41, 3, 75],
      [18, 27, 3, 75],
      [18, 2, 1, 38],
      [19, 34, 4, 272],
      [19, 13, 2, 156],
      [20, 41, 1, 25],
      [20, 24, 3, 246],
      [21, 48, 2, 230],
      [21, 35, 1, 28],
      [22, 5, 3, 216],
      [22, 46, 2, 36],
      [23, 12, 4, 368],
      [23, 7, 3, 255],
      [24, 19, 1, 88],
      [24, 18, 1, 95],
      [25, 26, 2, 190],
      [25, 29, 2, 96],
      [26, 33, 3, 390],
      [26, 40, 3, 66],
      [27, 40, 4, 88],
      [27, 1, 1, 45],
      [28, 47, 1, 52],
      [28, 12, 2, 184],
      [29, 4, 2, 290],
      [29, 23, 3, 345],
      [30, 11, 3, 87],
      [30, 34, 1, 68],
      [31, 18, 4, 380],
      [31, 45, 2, 120],
      [32, 25, 1, 120],
      [32, 6, 3, 330],
      [33, 32, 2, 350],
      [33, 17, 1, 320],
      [34, 39, 3, 270],
      [34, 28, 2, 24],
      [35, 46, 4, 72],
      [35, 39, 3, 270],
      [36, 3, 1, 58],
      [36, 50, 1, 90],
      [37, 10, 2, 64],
      [37, 11, 2, 58],
      [38, 17, 3, 960],
      [38, 22, 3, 210],
      [39, 24, 4, 328],
      [39, 33, 1, 130],
      [40, 31, 1, 35],
      [40, 44, 2, 90],
    ],
  ),
  // [Branch_ID, Medicine_ID, Quantity_On_Hand] – only items with 30 units or less
  inventory: R(
    ["Branch_ID", "Medicine_ID", "Quantity_On_Hand"],
    [
      [1, 7, 5],
      [1, 10, 20],
      [1, 14, 20],
      [1, 21, 26],
      [1, 39, 24],
      [1, 40, 14],
      [2, 2, 15],
      [2, 12, 16],
      [2, 18, 11],
      [2, 30, 14],
      [3, 1, 29],
      [3, 10, 17],
      [3, 16, 9],
      [3, 39, 11],
      [3, 40, 15],
      [3, 45, 10],
      [3, 48, 30],
      [4, 4, 12],
      [4, 10, 23],
      [4, 11, 20],
      [4, 13, 19],
      [4, 14, 12],
      [4, 17, 12],
      [4, 24, 20],
      [4, 35, 21],
      [5, 5, 23],
      [5, 6, 30],
      [5, 10, 22],
      [5, 30, 18],
      [5, 36, 28],
    ],
  ),
  payments: Array.from({ length: 40 }, (_, i) => ({
    Sale_ID: i + 1,
    Payment_Status: "Paid",
  })),
};

// ---- products added from the + button (saved in the browser) ----
const NEW_KEY = "medigoNewProducts";
let newProducts = [];
try {
  newProducts = JSON.parse(localStorage.getItem(NEW_KEY)) || [];
} catch (e) {}
newProducts.forEach((p) => {
  DB.medicines.push({ Medicine_ID: p.id, Medicine_Name: p.name });
  DB.inventory.push({
    Branch_ID: p.branch,
    Medicine_ID: p.id,
    Quantity_On_Hand: p.qty,
  });
});

// ================= DASHBOARD =================
const LOW_STOCK_LIMIT = 15; // units on hand at or below this = low stock
const $ = (id) => document.getElementById(id);
const egp = (n) => "EGP " + Math.round(n).toLocaleString("en-US");
const by = (arr, k) => Object.fromEntries(arr.map((x) => [x[k], x]));
const med = by(DB.medicines, "Medicine_ID"),
  cus = by(DB.customers, "Customer_ID"),
  br = by(DB.branches, "Branch_ID");
const DAY = 864e5,
  D = (s) => new Date(s + "T00:00:00").getTime();
const fmtD = (t) =>
  new Date(t).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
const pct = (a, b) => (b ? Math.round(((a - b) / b) * 1000) / 10 : 0);

// ---- join sales ----
const sales = DB.sales
  .map((s) => {
    const lines = DB.saleDetails.filter((l) => l.Sale_ID === s.Sale_ID);
    const pay = DB.payments.find((p) => p.Sale_ID === s.Sale_ID);
    return {
      ...s,
      t: D(s.Sale_Date),
      lines,
      items: lines.reduce((a, l) => a + l.Quantity, 0),
      total: lines.reduce((a, l) => a + l.Line_Total_EGP, 0),
      status: pay ? pay.Payment_Status : "—",
      customer: cus[s.Customer_ID]?.Customer_Name || "",
      meds: lines.map((l) => med[l.Medicine_ID]?.Medicine_Name || "").join(" "),
    };
  })
  .sort((a, b) => b.t - a.t);
const last = sales[0].t;
const inWin = (s, from, to) =>
  s.t > last - to * DAY && s.t <= last - from * DAY;
const cur = sales.filter((s) => inWin(s, 0, 30)),
  prev = sales.filter((s) => inWin(s, 30, 60));
const sum = (a) => a.reduce((x, s) => x + s.total, 0);

// ---- profile (first Pharmacist in Employees sheet) ----
const me =
  DB.employees.find((e) => e.Job_Title === "Pharmacist") || DB.employees[0];
const ini = (n) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
$("meAv").textContent = $("topAv").textContent = ini(me.Employee_Name);
$("meName").textContent = "Dr. " + me.Employee_Name;
$("meRole").textContent = me.Job_Title;

// ---- KPIs ----
const low = DB.inventory
  .filter((i) => i.Quantity_On_Hand <= LOW_STOCK_LIMIT)
  .sort((a, b) => a.Quantity_On_Hand - b.Quantity_On_Hand);
const activeCus = new Set(sales.map((s) => s.Customer_ID)).size;
const d1 = pct(sum(cur), sum(prev)),
  d2 = pct(cur.length, prev.length);
const arrow = (v) => (v >= 0 ? "↗ +" : "↘ ") + v + "%";
const kpis = [
  [
    "Total sales",
    egp(sum(sales)),
    "💵",
    `<span class="chip ${d1 < 0 ? "bad" : ""}">${arrow(d1)}</span>vs previous 30 days`,
  ],
  [
    "Total orders",
    sales.length,
    "🚚",
    `<span class="chip ${d2 < 0 ? "bad" : ""}">${arrow(d2)}</span>vs previous 30 days`,
  ],
  [
    "Customers",
    DB.customers.length,
    "👤",
    `<span class="chip">${activeCus} active</span>made a purchase`,
  ],
  [
    "Low-stock items",
    low.length,
    "⚠",
    `<span class="chip bad">${low.filter((i) => i.Quantity_On_Hand <= 10).length} critical</span>needs restock`,
    "warn",
  ],
];
$("kpis").innerHTML = kpis
  .map(
    (k) =>
      `<div class="kpi ${k[4] || ""}"><div class="t"><span>${k[0]}</span><span class="ic">${k[2]}</span></div><div class="v">${k[1]}</div><div class="f">${k[3]}</div></div>`,
  )
  .join("");

// ---- revenue line (sale days in last 30 days) ----
(function () {
  const pts = cur.slice().reverse();
  if (!pts.length) return;
  const max = Math.max(...pts.map((p) => p.total)),
    top = Math.ceil(max / 200) * 200;
  const W = 600,
    H = 260,
    L = 44,
    B = 30,
    T = 14,
    R = 14,
    x0 = last - 29 * DAY;
  const X = (t) => L + ((t - x0) / (29 * DAY)) * (W - L - R),
    Y = (v) => H - B - (v / top) * (H - B - T);
  const P = pts.map((p) => [X(p.t), Y(p.total)]);
  let d = `M${P[0]}`;
  for (let i = 1; i < P.length; i++) {
    const mx = (P[i - 1][0] + P[i][0]) / 2;
    d += ` C${mx},${P[i - 1][1]} ${mx},${P[i][1]} ${P[i]}`;
  }
  const grid = [0, 0.25, 0.5, 0.75, 1]
    .map(
      (f) =>
        `<line x1="${L}" x2="${W - R}" y1="${Y(top * f)}" y2="${Y(top * f)}" stroke="#e8eaf0" stroke-dasharray="4 4"/><text x="${L - 8}" y="${Y(top * f) + 4}" text-anchor="end">${Math.round(top * f)}</text>`,
    )
    .join("");
  const xl = [0, 10, 20, 29]
    .map(
      (i) =>
        `<text x="${X(x0 + i * DAY)}" y="${H - 8}" text-anchor="middle">${new Date(x0 + i * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</text>`,
    )
    .join("");
  $("line").innerHTML =
    `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a63ff" stop-opacity=".25"/><stop offset="1" stop-color="#1a63ff" stop-opacity="0"/></linearGradient></defs>${grid}${xl}
  <path d="${d} L${P.at(-1)[0]},${H - B} L${P[0][0]},${H - B}Z" fill="url(#g)"/><path d="${d}" fill="none" stroke="#1a63ff" stroke-width="2.5"/>
  ${pts.map((p, i) => `<circle cx="${P[i][0]}" cy="${P[i][1]}" r="4" fill="#fff" stroke="#1a63ff" stroke-width="2"><title>${fmtD(p.t)} – ${egp(p.total)}</title></circle>`).join("")}</svg>`;
  $("peak").textContent = "Peak: " + egp(max);
})();

// ---- donut: payment methods ----
(function () {
  const cnt = {};
  sales.forEach(
    (s) => (cnt[s.Payment_Method] = (cnt[s.Payment_Method] || 0) + 1),
  );
  const cols = ["#1a63ff", "#00838f", "#7a97ff", "#c62828"],
    ent = Object.entries(cnt),
    tot = sales.length;
  let a = 0;
  const r = 70,
    c = 2 * Math.PI * r;
  const arcs = ent
    .map(([k, v], i) => {
      const len = (v / tot) * c,
        s = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${cols[i]}" stroke-width="26" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-a}" transform="rotate(-90 100 100)"/>`;
      a += len;
      return s;
    })
    .join("");
  $("donut").innerHTML =
    `<svg viewBox="0 0 200 200">${arcs}<text class="donutTxt" x="100" y="106" text-anchor="middle">${tot}</text><text x="100" y="124" text-anchor="middle">Total</text></svg>`;
  $("legend").innerHTML = ent
    .map(
      ([k, v], i) =>
        `<div><i style="background:${cols[i]}"></i>${k} (${Math.round((v / tot) * 100)}%)</div>`,
    )
    .join("");
})();

// ---- search-aware lists ----
let q = "";
function renderTop() {
  const m = {};
  DB.saleDetails.forEach(
    (l) => (m[l.Medicine_ID] = (m[l.Medicine_ID] || 0) + l.Quantity),
  );
  let rows = Object.entries(m)
    .map(([id, n]) => [med[id].Medicine_Name, n])
    .sort((a, b) => b[1] - a[1]);
  const max = rows[0][1];
  rows = rows.filter((r) => r[0].toLowerCase().includes(q)).slice(0, 5);
  const colr = ["#1a63ff", "#1a63ff", "#7a97ff", "#7a97ff", "#00838f"];
  $("top").innerHTML = rows.length
    ? rows
        .map(
          (r, i) =>
            `<div class="bar"><span>${r[0]}</span><div class="tr"><div class="fl" style="width:${(r[1] / max) * 100}%;background:${colr[i]}"></div></div><span>${r[1]}</span></div>`,
        )
        .join("")
    : '<p class="empty">No matching products.</p>';
}
function renderOrders() {
  const rows = sales
    .filter(
      (s) =>
        !q ||
        ("mg-" + s.Sale_ID + " " + s.customer + " " + s.meds)
          .toLowerCase()
          .includes(q),
    )
    .slice(0, 6);
  $("orders").innerHTML = rows.length
    ? rows
        .map(
          (s) =>
            `<tr><td>#MG-${String(s.Sale_ID).padStart(4, "0")}</td><td>${s.customer}</td><td>${s.items} item${s.items > 1 ? "s" : ""}</td><td>${egp(s.total)}</td><td><span class="st">${s.status}</span></td><td>${fmtD(s.t)}</td></tr>`,
        )
        .join("")
    : '<tr><td colspan="6" class="empty">No matching orders.</td></tr>';
}
const asked = new Set();
function renderLow() {
  const rows = low
    .filter((i) => med[i.Medicine_ID].Medicine_Name.toLowerCase().includes(q))
    .slice(0, 4);
  $("low").innerHTML = rows.length
    ? rows
        .map((i) => {
          const k = i.Branch_ID + "-" + i.Medicine_ID,
            done = asked.has(k);
          return `<div class="lo"><div><b>${med[i.Medicine_ID].Medicine_Name}</b><small>${br[i.Branch_ID].Branch_Name}</small><span class="left">${i.Quantity_On_Hand} left</span></div><button data-k="${k}" ${done ? "disabled" : ""}>${done ? "Requested" : "Restock"}</button></div>`;
        })
        .join("")
    : '<p class="empty">No matching alerts.</p>';
}
$("low").onclick = (e) => {
  const k = e.target.dataset?.k;
  if (!k) return;
  asked.add(k);
  renderLow();
  const t = $("toast");
  t.textContent = "Restock request added";
  t.classList.add("on");
  setTimeout(() => t.classList.remove("on"), 1800);
};
$("q").oninput = (e) => {
  q = e.target.value.trim().toLowerCase();
  renderTop();
  renderOrders();
  renderLow();
};
renderTop();
renderOrders();
renderLow();

// ================= + BUTTON: ADD NEW PRODUCT =================
document.head.insertAdjacentHTML(
  "beforeend",
  `<style>
.ap-ov{position:fixed;inset:0;background:rgba(15,23,42,.45);display:none;align-items:center;justify-content:center;z-index:200}
.ap-ov.on{display:flex}
.ap-box{background:#fff;border-radius:16px;padding:24px;width:min(400px,92%);box-shadow:0 20px 60px rgba(0,0,0,.25);font-family:inherit}
.ap-box h3{margin:0 0 16px}
.ap-box label{display:block;font-size:13px;font-weight:600;margin:12px 0 6px}
.ap-box input,.ap-box select{width:100%;padding:10px 12px;border:1px solid #d9dde7;border-radius:10px;font:inherit;box-sizing:border-box}
.ap-err{color:#c62828;font-size:13px;min-height:18px;margin-top:10px}
.ap-act{display:flex;gap:10px;justify-content:flex-end;margin-top:8px}
.ap-act button{padding:10px 18px;border-radius:10px;border:1px solid #d9dde7;background:#fff;font:inherit;font-weight:600;cursor:pointer}
.ap-act .go{background:#1a63ff;border-color:#1a63ff;color:#fff}
</style>`,
);
document.body.insertAdjacentHTML(
  "beforeend",
  `<div class="ap-ov" id="apOv"><form class="ap-box" id="apForm">
  <h3>Add new product</h3>
  <label>Product name</label><input id="apName" placeholder="e.g. Panadol Extra">
  <label>Branch</label><select id="apBranch">${DB.branches.map((b) => `<option value="${b.Branch_ID}">${b.Branch_Name}</option>`).join("")}</select>
  <label>Quantity on hand</label><input id="apQty" type="number" min="0" value="10">
  <div class="ap-err" id="apErr"></div>
  <div class="ap-act"><button type="button" id="apCancel">Cancel</button><button type="submit" class="go">Add product</button></div>
</form></div>`,
);

const showToast = (msg) => {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("on");
  setTimeout(() => t.classList.remove("on"), 1800);
};
const openAdd = (o) => {
  $("apOv").classList.toggle("on", o);
  $("apErr").textContent = "";
  if (o) $("apName").focus();
};

const addBtn = document.querySelector(".brand .logo");
addBtn.setAttribute("role", "button");
addBtn.tabIndex = 0;
addBtn.title = "Add new product";
addBtn.style.cursor = "pointer";
addBtn.onclick = () => openAdd(true);
addBtn.onkeydown = (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openAdd(true);
  }
};
$("apCancel").onclick = () => openAdd(false);
$("apOv").onclick = (e) => {
  if (e.target.id === "apOv") openAdd(false);
};
document.addEventListener(
  "keydown",
  (e) => e.key === "Escape" && openAdd(false),
);

$("apForm").onsubmit = (e) => {
  e.preventDefault();
  const name = $("apName")
      .value.replace(/[<>&"]/g, "")
      .trim(),
    branch = +$("apBranch").value,
    qty = parseInt($("apQty").value, 10),
    err = $("apErr");
  if (!name) {
    err.textContent = "Enter the product name";
    return;
  }
  if (
    DB.medicines.some(
      (m) => m.Medicine_Name.toLowerCase() === name.toLowerCase(),
    )
  ) {
    err.textContent = "This product already exists";
    return;
  }
  if (!(qty >= 0)) {
    err.textContent = "Enter a valid quantity";
    return;
  }
  const id = Math.max(...DB.medicines.map((m) => m.Medicine_ID)) + 1;
  newProducts.push({ id, name, branch, qty });
  try {
    localStorage.setItem(NEW_KEY, JSON.stringify(newProducts));
  } catch (er) {}
  sessionStorage.setItem("medigoToast", `"${name}" added`);
  location.reload();
};
const flash = sessionStorage.getItem("medigoToast");
if (flash) {
  sessionStorage.removeItem("medigoToast");
  showToast(flash);
}
