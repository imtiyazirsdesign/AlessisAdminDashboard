
const products = [
    { id: 1, name: "Luxury Sofa", sku: "SOF-001", category: "Sofa", price: 45000, status: "Active" },
    { id: 2, name: "Wooden Chair", sku: "CHR-023", category: "Chair", price: 8500, status: "Draft" },
    { id: 3, name: "Dining Table", sku: "TBL-045", category: "Table", price: 28000, status: "Active" },
    { id: 4, name: "Office Chair", sku: "CHR-101", category: "Chair", price: 12000, status: "Active" },
    { id: 5, name: "Fabric Sofa", sku: "SOF-078", category: "Sofa", price: 39000, status: "Draft" },
    { id: 6, name: "Coffee Table", sku: "TBL-066", category: "Table", price: 14000, status: "Active" },
    { id: 7, name: "Recliner Sofa", sku: "SOF-111", category: "Sofa", price: 52000, status: "Active" },
    { id: 8, name: "Plastic Chair", sku: "CHR-222", category: "Chair", price: 2500, status: "Draft" },
    { id: 9, name: "Side Table", sku: "TBL-090", category: "Table", price: 9000, status: "Active" },
    { id: 10, name: "Corner Sofa", sku: "SOF-333", category: "Sofa", price: 61000, status: "Active" }
];

const rowsPerPage = 5;
let currentPage = 1;
let filteredProducts = [...products];

const tableBody = document.getElementById("productTable");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

/* ===== Render Table ===== */
function renderTable() {
    tableBody.innerHTML = "";

    const start = (currentPage - 1) * rowsPerPage;
    const paginatedItems = filteredProducts.slice(start, start + rowsPerPage);

    paginatedItems.forEach((p, index) => {
        tableBody.innerHTML += `
        <tr>
            <td>${start + index + 1}</td>
            <td>
                <strong>${p.name}</strong><br>
                <small class="text-muted">SKU: ${p.sku}</small>
            </td>
            <td>${p.category}</td>
            <td>₹${p.price.toLocaleString()}</td>
            <td>
                <span class="badge ${p.status === "Active" ? "bg-success" : "bg-warning"}">
                    ${p.status}
                </span>
            </td>
            <td class="text-end">
                <button class="btn btn-sm btn-outline-primary">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>`;
    });

    renderPagination();
}

/* ===== Pagination ===== */
function renderPagination() {
    pagination.innerHTML = "";
    const pageCount = Math.ceil(filteredProducts.length / rowsPerPage);

    for (let i = 1; i <= pageCount; i++) {
        pagination.innerHTML += `
        <li class="page-item ${i === currentPage ? "active" : ""}">
            <a class="page-link" href="#" onclick="goToPage(${i})">${i}</a>
        </li>`;
    }
}

function goToPage(page) {
    currentPage = page;
    renderTable();
}

/* ===== Filters ===== */
function applyFilters() {
    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    filteredProducts = products.filter(p =>
        (p.name.toLowerCase().includes(search) ||
         p.sku.toLowerCase().includes(search)) &&
        (category === "" || p.category === category)
    );

    currentPage = 1;
    renderTable();
}

searchInput.addEventListener("keyup", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

/* INIT */
renderTable();
