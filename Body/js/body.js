const baseOrdersData = [
  { id: "#MG-2026-8401", date: "2026-10-03", code: "C01", customer: "Customer 01", phone: "+20 109 000 001", branch: "Cairo • Main Branch", itemsCount: 4, rx: 1, medicines: "Neurobion (2), Amlor 5mg (2)", total: 326.00, payment: "Cash" },
  { id: "#MG-2026-8402", date: "2026-10-05", code: "C02", customer: "Customer 02", phone: "+20 109 000 002", branch: "Zagazig • Zagazig Branch", itemsCount: 6, rx: 1, medicines: "Amlor 5mg (3), Digital Thermometer (3)", total: 489.00, payment: "Card" },
  { id: "#MG-2026-8403", date: "2026-10-07", code: "C03", customer: "Customer 03", phone: "+20 109 000 003", branch: "Mansoura • Mansoura Branch", itemsCount: 5, rx: 1, medicines: "Otrivin Adult (4), Loratadine 10mg (1)", total: 310.00, payment: "Wallet" },
  { id: "#MG-2026-8404", date: "2026-10-09", code: "C04", customer: "Customer 04", phone: "+20 109 000 004", branch: "Giza • Giza Branch", itemsCount: 3, rx: 1, medicines: "Motilium 10mg (1), Ketoconazole Shampoo (2)", total: 278.00, payment: "Cash" },
  { id: "#MG-2026-8405", date: "2026-10-11", code: "C05", customer: "Customer 05", phone: "+20 109 000 005", branch: "Alexandria • Alexandria Branch", itemsCount: 5, rx: 1, medicines: "Mucosolvan Syrup (2), Centrum Adults (3)", total: 760.00, payment: "Card" },
  { id: "#MG-2026-8406", date: "2026-10-12", code: "C06", customer: "Customer 06", phone: "+20 109 000 006", branch: "Cairo • Nasr City", itemsCount: 2, rx: 0, medicines: "Panadol Extra (2)", total: 145.00, payment: "Cash" },
  { id: "#MG-2026-8407", date: "2026-10-13", code: "C07", customer: "Customer 07", phone: "+20 109 000 007", branch: "Giza • Dokki Branch", itemsCount: 4, rx: 1, medicines: "Augmentin 1g (2), Brufen 600mg (2)", total: 412.00, payment: "Card" },
  { id: "#MG-2026-8408", date: "2026-10-14", code: "C08", customer: "Customer 08", phone: "+20 109 000 008", branch: "Tanta • Tanta Branch", itemsCount: 3, rx: 0, medicines: "Vitamin C 1000mg (2), Zinc (1)", total: 225.00, payment: "Wallet" },
  { id: "#MG-2026-8409", date: "2026-10-15", code: "C09", customer: "Customer 09", phone: "+20 109 000 009", branch: "Cairo • Maadi Branch", itemsCount: 5, rx: 1, medicines: "Nexium 40mg (2), Antinal (3)", total: 390.00, payment: "Cash" },
  { id: "#MG-2026-8410", date: "2026-10-16", code: "C10", customer: "Customer 10", phone: "+20 109 000 010", branch: "Alexandria • Smouha", itemsCount: 4, rx: 1, medicines: "Concor 5mg (2), Lipitor 20mg (2)", total: 510.00, payment: "Card" },
  { id: "#MG-2026-8411", date: "2026-10-17", code: "C11", customer: "Customer 11", phone: "+20 109 000 011", branch: "Mansoura • Main Branch", itemsCount: 2, rx: 0, medicines: "Strepsils (2)", total: 130.00, payment: "Cash" },
  { id: "#MG-2026-8412", date: "2026-10-18", code: "C12", customer: "Customer 12", phone: "+20 109 000 012", branch: "Zagazig • Main Branch", itemsCount: 6, rx: 1, medicines: "Glucophage 1000mg (3), Amaryl 3mg (3)", total: 445.00, payment: "Wallet" },
  { id: "#MG-2026-8413", date: "2026-10-19", code: "C13", customer: "Customer 13", phone: "+20 109 000 013", branch: "Cairo • Heliopolis", itemsCount: 3, rx: 0, medicines: "Cataflam 50mg (2), Bepanthen Cream (1)", total: 295.00, payment: "Card" },
  { id: "#MG-2026-8414", date: "2026-10-20", code: "C14", customer: "Customer 14", phone: "+20 109 000 014", branch: "Giza • 6th October", itemsCount: 4, rx: 1, medicines: "Zyrtec Syrup (2), Telfast 180mg (2)", total: 340.00, payment: "Cash" },
  { id: "#MG-2026-8415", date: "2026-10-21", code: "C15", customer: "Customer 15", phone: "+20 109 000 015", branch: "Alexandria • Miami", itemsCount: 5, rx: 1, medicines: "Hibiotic 1g (2), Gaviscon Advance (3)", total: 475.00, payment: "Card" },
  { id: "#MG-2026-8416", date: "2026-10-22", code: "C16", customer: "Customer 16", phone: "+20 109 000 016", branch: "Cairo • New Cairo", itemsCount: 2, rx: 0, medicines: "Voltaren Emulgel (2)", total: 260.00, payment: "Wallet" },
  { id: "#MG-2026-8417", date: "2026-10-23", code: "C17", customer: "Customer 17", phone: "+20 109 000 017", branch: "Tanta • El Galaa", itemsCount: 4, rx: 1, medicines: "Controloc 40mg (2), Duspatalin Retard (2)", total: 385.00, payment: "Cash" },
  { id: "#MG-2026-8418", date: "2026-10-24", code: "C18", customer: "Customer 18", phone: "+20 109 000 018", branch: "Mansoura • Talkha", itemsCount: 3, rx: 0, medicines: "Omega 3 Plus (2), Magnesium (1)", total: 350.00, payment: "Card" },
  { id: "#MG-2026-8419", date: "2026-10-25", code: "C19", customer: "Customer 19", phone: "+20 109 000 019", branch: "Giza • Haram Branch", itemsCount: 5, rx: 1, medicines: "Flixotide Inhaler (2), Ventolin (3)", total: 620.00, payment: "Cash" },
  { id: "#MG-2026-8420", date: "2026-10-26", code: "C20", customer: "Customer 20", phone: "+20 109 000 020", branch: "Cairo • Zamalek", itemsCount: 2, rx: 0, medicines: "Daktarin Oral Gel (2)", total: 175.00, payment: "Wallet" },
  { id: "#MG-2026-8421", date: "2026-10-27", code: "C21", customer: "Customer 21", phone: "+20 109 000 021", branch: "Alexandria • Stanley", itemsCount: 4, rx: 1, medicines: "Ciprofar 500mg (2), Flagyl 500mg (2)", total: 290.00, payment: "Cash" },
  { id: "#MG-2026-8422", date: "2026-10-28", code: "C22", customer: "Customer 22", phone: "+20 109 000 022", branch: "Zagazig • University", itemsCount: 3, rx: 0, medicines: "Fucidin Cream (2), Band-Aid Pack (1)", total: 210.00, payment: "Card" },
  { id: "#MG-2026-8423", date: "2026-10-29", code: "C23", customer: "Customer 23", phone: "+20 109 000 023", branch: "Cairo • Shubra", itemsCount: 6, rx: 1, medicines: "Janumet 50/1000 (3), Crestor 10mg (3)", total: 790.00, payment: "Card" },
  { id: "#MG-2026-8424", date: "2026-10-30", code: "C24", customer: "Customer 24", phone: "+20 109 000 024", branch: "Giza • Sheikh Zayed", itemsCount: 3, rx: 0, medicines: "Cetirizine 10mg (2), Saline Spray (1)", total: 165.00, payment: "Wallet" },
  { id: "#MG-2026-8425", date: "2026-10-31", code: "C25", customer: "Customer 25", phone: "+20 109 000 025", branch: "Mansoura • Gomhoria", itemsCount: 4, rx: 1, medicines: "Klacid 500mg (2), Bisolvon (2)", total: 430.00, payment: "Cash" },
  { id: "#MG-2026-8426", date: "2026-11-01", code: "C26", customer: "Customer 26", phone: "+20 109 000 026", branch: "Cairo • Main Branch", itemsCount: 2, rx: 0, medicines: "Panadol Advance (2)", total: 120.00, payment: "Cash" },
  { id: "#MG-2026-8427", date: "2026-11-02", code: "C27", customer: "Customer 27", phone: "+20 109 000 027", branch: "Alexandria • Sidi Gaber", itemsCount: 5, rx: 1, medicines: "Exforge 5/160 (2), Aspirin Protect (3)", total: 540.00, payment: "Card" },
  { id: "#MG-2026-8428", date: "2026-11-03", code: "C28", customer: "Customer 28", phone: "+20 109 000 028", branch: "Tanta • Main Branch", itemsCount: 3, rx: 0, medicines: "D3 5000 IU (2), Calcium (1)", total: 245.00, payment: "Wallet" },
  { id: "#MG-2026-8429", date: "2026-11-04", code: "C29", customer: "Customer 29", phone: "+20 109 000 029", branch: "Cairo • Nasr City", itemsCount: 4, rx: 1, medicines: "Singulair 10mg (2), Claritin (2)", total: 460.00, payment: "Cash" },
  { id: "#MG-2026-8430", date: "2026-11-05", code: "C30", customer: "Customer 30", phone: "+20 109 000 030", branch: "Giza • Dokki Branch", itemsCount: 3, rx: 0, medicines: "Spasmo-Digestine (2), Maalox (1)", total: 215.00, payment: "Card" },
  { id: "#MG-2026-8431", date: "2026-11-06", code: "C31", customer: "Customer 31", phone: "+20 109 000 031", branch: "Zagazig • Zagazig Branch", itemsCount: 5, rx: 1, medicines: "Dalacin C 300mg (3), Betadine (2)", total: 365.00, payment: "Cash" },
  { id: "#MG-2026-8432", date: "2026-11-07", code: "C32", customer: "Customer 32", phone: "+20 109 000 032", branch: "Alexandria • Smouha", itemsCount: 2, rx: 0, medicines: "Cold & Flu Drops (2)", total: 140.00, payment: "Wallet" },
  { id: "#MG-2026-8433", date: "2026-11-08", code: "C33", customer: "Customer 33", phone: "+20 109 000 033", branch: "Cairo • Maadi Branch", itemsCount: 4, rx: 1, medicines: "Eliquis 5mg (2), Plavix 75mg (2)", total: 890.00, payment: "Card" },
  { id: "#MG-2026-8434", date: "2026-11-09", code: "C34", customer: "Customer 34", phone: "+20 109 000 034", branch: "Mansoura • Mansoura Branch", itemsCount: 3, rx: 0, medicines: "Panthenol Cream (2), Gauze Roll (1)", total: 185.00, payment: "Cash" },
  { id: "#MG-2026-8435", date: "2026-11-10", code: "C35", customer: "Customer 35", phone: "+20 109 000 035", branch: "Giza • 6th October", itemsCount: 5, rx: 1, medicines: "Zithromax 500mg (2), Brufen Syrup (3)", total: 425.00, payment: "Card" },
  { id: "#MG-2026-8436", date: "2026-11-11", code: "C36", customer: "Customer 36", phone: "+20 109 000 036", branch: "Cairo • Heliopolis", itemsCount: 2, rx: 0, medicines: "Eye Lubricant Drops (2)", total: 195.00, payment: "Wallet" },
  { id: "#MG-2026-8437", date: "2026-11-12", code: "C37", customer: "Customer 37", phone: "+20 109 000 037", branch: "Tanta • El Galaa", itemsCount: 4, rx: 1, medicines: "Co-Diovan 160/12.5 (2), Concor 2.5 (2)", total: 495.00, payment: "Cash" },
  { id: "#MG-2026-8438", date: "2026-11-13", code: "C38", customer: "Customer 38", phone: "+20 109 000 038", branch: "Alexandria • Miami", itemsCount: 3, rx: 0, medicines: "Iron + Folic Acid (2), Biotin (1)", total: 270.00, payment: "Card" },
  { id: "#MG-2026-8439", date: "2026-11-14", code: "C39", customer: "Customer 39", phone: "+20 109 000 039", branch: "Cairo • New Cairo", itemsCount: 6, rx: 1, medicines: "Tavanic 500mg (3), Pulmicort (3)", total: 710.00, payment: "Cash" },
  { id: "#MG-2026-8440", date: "2026-11-15", code: "C40", customer: "Customer 40", phone: "+20 109 000 040", branch: "Giza • Giza Branch", itemsCount: 3, rx: 0, medicines: "C-Retard 500mg (2), Throat Spray (1)", total: 230.00, payment: "Wallet" }
];

// ---- orders added from the + button (saved in the browser) ----
const NEW_ORDERS_KEY = "medigoNewOrders";
let savedOrders = [];
try {
  savedOrders = JSON.parse(localStorage.getItem(NEW_ORDERS_KEY)) || [];
} catch (e) {}

const ordersData = [...savedOrders, ...baseOrdersData];

const itemsPerPage = 5;
let currentPage = 1;
let searchQuery = "";

const $ = (id) => document.getElementById(id);

function getFilteredOrders() {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return ordersData;
  return ordersData.filter((order) =>
    order.id.toLowerCase().includes(q) ||
    order.customer.toLowerCase().includes(q) ||
    order.phone.toLowerCase().includes(q) ||
    order.branch.toLowerCase().includes(q) ||
    order.medicines.toLowerCase().includes(q) ||
    order.payment.toLowerCase().includes(q)
  );
}

function getMethodClass(method) {
  if (method === "Card") return "badge-method card";
  if (method === "Wallet") return "badge-method wallet";
  return "badge-method";
}

function renderTable() {
  const tableBody = $("ordersTableBody");
  const paginationInfo = $("paginationInfo");
  const sidebarOrderCount = $("sidebarOrderCount");
  if (!tableBody) return;

  const filtered = getFilteredOrders();
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  if (currentPage > totalPages) currentPage = totalPages;
  if (sidebarOrderCount) sidebarOrderCount.textContent = ordersData.length;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const pageItems = filtered.slice(startIndex, endIndex);

  if (pageItems.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center" style="padding: 28px; color: #64748b;">
          No matching orders found.
        </td>
      </tr>
    `;
  } else {
    tableBody.innerHTML = pageItems.map((order) => `
      <tr>
        <td>
          <span class="order-id">${order.id}</span>
          <span class="order-date">${order.date}</span>
        </td>
        <td>
          <div class="customer-cell">
            <div class="customer-avatar">${order.code}</div>
            <div class="customer-details">
              <div class="name">${order.customer}</div>
              <div class="phone">${order.phone}</div>
              <div class="city">${order.branch}</div>
            </div>
          </div>
        </td>
        <td>
          <div class="items-cell">
            <span class="items-count">${order.itemsCount} items</span>
            ${order.rx > 0 ? `<span class="rx-badge">📄 ${order.rx} Rx</span>` : ""}
          </div>
          <span class="med-preview" title="${order.medicines}">${order.medicines}</span>
        </td>
        <td class="total-amount">${order.total.toFixed(2)} EGP</td>
        <td>
          <div class="payment-badges">
            <span class="badge-paid">Paid</span>
            <span class="${getMethodClass(order.payment)}">${order.payment}</span>
          </div>
        </td>
        <td class="text-center">
          <button type="button" class="action-btn" data-id="${order.id}" title="View Order Details">•••</button>
        </td>
      </tr>
    `).join("");
  }

  if (paginationInfo) {
    paginationInfo.textContent = totalItems === 0
      ? "Showing 0 of 0 orders"
      : `Showing ${startIndex + 1}–${endIndex} of ${totalItems} orders`;
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const paginationControls = $("paginationControls");
  if (!paginationControls) return;

  let html = `<button type="button" class="page-btn" id="prevPageBtn" ${currentPage === 1 ? "disabled" : ""}>&lsaquo;</button>`;
  for (let i = 1; i <= totalPages; i++) {
    html += `<button type="button" class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
  }
  html += `<button type="button" class="page-btn" id="nextPageBtn" ${currentPage === totalPages ? "disabled" : ""}>&rsaquo;</button>`;

  paginationControls.innerHTML = html;

  $("prevPageBtn").onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      renderTable();
    }
  };

  $("nextPageBtn").onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderTable();
    }
  };

  paginationControls.querySelectorAll("[data-page]").forEach((btn) => {
    btn.onclick = () => {
      currentPage = Number(btn.dataset.page);
      renderTable();
    };
  });
}

function openOrderModal(orderId) {
  const order = ordersData.find((item) => item.id === orderId);
  const modal = $("orderModal");
  if (!order || !modal) return;

  $("modalTitle").textContent = `Order ${order.id}`;
  $("modalSubtitle").textContent = `Placed on ${order.date} • ${order.branch}`;
  $("modalBody").innerHTML = `
    <div class="modal-row"><span>Customer</span><span>${order.customer} (${order.code})</span></div>
    <div class="modal-row"><span>Phone</span><span>${order.phone}</span></div>
    <div class="modal-row"><span>Branch</span><span>${order.branch}</span></div>
    <div class="modal-row"><span>Items</span><span>${order.itemsCount} items (${order.rx} Rx)</span></div>
    <div class="modal-row"><span>Medicines</span><span>${order.medicines}</span></div>
    <div class="modal-row"><span>Payment</span><span>Paid • ${order.payment}</span></div>
    <div class="modal-row"><span>Total</span><span>${order.total.toFixed(2)} EGP</span></div>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeOrderModal() {
  const modal = $("orderModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

const searchInput = $("q") || $("searchInput");
if (searchInput) {
  searchInput.oninput = (e) => {
    searchQuery = e.target.value;
    currentPage = 1;
    renderTable();
  };
}

if ($("ordersTableBody")) {
  $("ordersTableBody").onclick = (e) => {
    const btn = e.target.closest(".action-btn");
    if (btn) openOrderModal(btn.dataset.id);
  };
}

if ($("closeModalBtn")) $("closeModalBtn").onclick = closeOrderModal;
if ($("orderModal")) {
  $("orderModal").onclick = (e) => {
    if (e.target.id === "orderModal") closeOrderModal();
  };
}

renderTable();

// ================= + BUTTON: ADD NEW ORDER =================
document.head.insertAdjacentHTML("beforeend", `<style>
.ao-ov{position:fixed;inset:0;background:rgba(15,23,42,.45);display:none;align-items:center;justify-content:center;z-index:9999;padding:16px}
.ao-ov.on{display:flex}
.ao-box{background:#fff;border-radius:16px;padding:22px 24px;width:min(440px,95%);box-shadow:0 20px 60px rgba(0,0,0,.25);font-family:inherit;max-height:92vh;overflow-y:auto}
.ao-box h3{margin:0 0 4px;font-size:18px}
.ao-box p{margin:0 0 14px;font-size:13px;color:#64748b}
.ao-box label{display:block;font-size:13px;font-weight:600;margin:10px 0 5px;color:#334155}
.ao-box input,.ao-box select{width:100%;padding:9px 12px;border:1px solid #d9dde7;border-radius:10px;font:inherit;font-size:14px;box-sizing:border-box}
.ao-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ao-err{color:#c62828;font-size:13px;min-height:18px;margin-top:8px}
.ao-act{display:flex;gap:10px;justify-content:flex-end;margin-top:10px}
.ao-act button{padding:10px 18px;border-radius:10px;border:1px solid #d9dde7;background:#fff;font:inherit;font-weight:600;cursor:pointer}
.ao-act .go{background:#1a63ff;border-color:#1a63ff;color:#fff}
.ao-toast{position:fixed;bottom:22px;right:22px;background:#0f172a;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;opacity:0;pointer-events:none;transition:opacity .2s;z-index:10000}
.ao-toast.on{opacity:1}
</style>`);

document.body.insertAdjacentHTML("beforeend", `
<div class="ao-ov" id="aoOv">
  <form class="ao-box" id="aoForm">
    <h3>Add new order</h3>
    <p>Enter customer and medicine details</p>
    <label>Customer name</label>
    <input id="aoCustomer" placeholder="e.g. Customer 41">
    <div class="ao-grid">
      <div>
        <label>Phone</label>
        <input id="aoPhone" placeholder="+20 109 000 041">
      </div>
      <div>
        <label>Branch</label>
        <select id="aoBranch">
          <option value="Cairo • Main Branch">Cairo • Main Branch</option>
          <option value="Zagazig • Zagazig Branch">Zagazig • Zagazig Branch</option>
          <option value="Mansoura • Mansoura Branch">Mansoura • Mansoura Branch</option>
          <option value="Giza • Giza Branch">Giza • Giza Branch</option>
          <option value="Alexandria • Alexandria Branch">Alexandria • Alexandria Branch</option>
        </select>
      </div>
    </div>
    <label>Medicine name</label>
    <input id="aoMed" placeholder="e.g. Panadol 500mg">
    <div class="ao-grid">
      <div>
        <label>Quantity</label>
        <input id="aoQty" type="number" min="1" value="1">
      </div>
      <div>
        <label>Unit price (EGP)</label>
        <input id="aoPrice" type="number" min="1" step="0.5" value="100">
      </div>
    </div>
    <div class="ao-grid">
      <div>
        <label>Payment method</label>
        <select id="aoPay">
          <option value="Cash">Cash</option>
          <option value="Card">Card</option>
          <option value="Wallet">Wallet</option>
        </select>
      </div>
      <div>
        <label>Prescription (Rx)</label>
        <select id="aoRx">
          <option value="1">1 Rx</option>
          <option value="0">No Rx</option>
        </select>
      </div>
    </div>
    <div class="ao-err" id="aoErr"></div>
    <div class="ao-act">
      <button type="button" id="aoCancel">Cancel</button>
      <button type="submit" class="go">Add order</button>
    </div>
  </form>
</div>
<div class="ao-toast" id="aoToast"></div>
`);

const showOrderToast = (msg) => {
  const t = $("aoToast");
  t.textContent = msg;
  t.classList.add("on");
  setTimeout(() => t.classList.remove("on"), 2000);
};

const openAddOrder = (open) => {
  $("aoOv").classList.toggle("on", open);
  $("aoErr").textContent = "";
  if (open) $("aoCustomer").focus();
};

// يشتغل سواء دوست على لوجو + في السايدبار أو زرار + اللي جنب البحث
const triggerButtons = [
  document.querySelector(".brand .logo"),
  $("createOrderBtn")
].filter(Boolean);

triggerButtons.forEach((btn) => {
  btn.setAttribute("role", "button");
  btn.tabIndex = 0;
  btn.title = "Add new order";
  btn.style.cursor = "pointer";
  btn.onclick = () => openAddOrder(true);
  btn.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openAddOrder(true);
    }
  };
});

$("aoCancel").onclick = () => openAddOrder(false);
$("aoOv").onclick = (e) => {
  if (e.target.id === "aoOv") openAddOrder(false);
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    openAddOrder(false);
    closeOrderModal();
  }
});

$("aoForm").onsubmit = (e) => {
  e.preventDefault();
  const clean = (v) => v.replace(/[<>&"]/g, "").trim();
  const customer = clean($("aoCustomer").value);
  const phone = clean($("aoPhone").value);
  const branch = $("aoBranch").value;
  const medName = clean($("aoMed").value);
  const qty = parseInt($("aoQty").value, 10);
  const price = parseFloat($("aoPrice").value);
  const payment = $("aoPay").value;
  const rx = parseInt($("aoRx").value, 10) || 0;
  const err = $("aoErr");

  if (!customer) { err.textContent = "Enter the customer name"; return; }
  if (!phone) { err.textContent = "Enter the phone number"; return; }
  if (!medName) { err.textContent = "Enter the medicine name"; return; }
  if (!(qty >= 1)) { err.textContent = "Enter a valid quantity"; return; }
  if (!(price > 0)) { err.textContent = "Enter a valid price"; return; }

  const maxNum = ordersData.reduce((max, o) => {
    const m = o.id.match(/(\d+)$/);
    return Math.max(max, m ? Number(m[1]) : 8440);
  }, 8440);

  const words = customer.split(/\s+/);
  const code = words.length >= 2
    ? (words[0][0] + words[words.length - 1][0]).toUpperCase()
    : customer.slice(0, 2).toUpperCase();

  const newOrder = {
    id: `#MG-2026-${maxNum + 1}`,
    date: new Date().toISOString().slice(0, 10),
    code,
    customer,
    phone,
    branch,
    itemsCount: qty,
    rx,
    medicines: `${medName} (${qty})`,
    total: Number((qty * price).toFixed(2)),
    payment
  };

  savedOrders.unshift(newOrder);
  ordersData.unshift(newOrder);
  try {
    localStorage.setItem(NEW_ORDERS_KEY, JSON.stringify(savedOrders));
  } catch (er) {}

  currentPage = 1;
  renderTable();
  $("aoForm").reset();
  openAddOrder(false);
  showOrderToast(`Order ${newOrder.id} added`);
};