const orders = [
  { id:"#ORD-1001", name:"Rahul Sharma", date:"10 Jan 2026", amount:2450, status:"Pending" },
  { id:"#ORD-1002", name:"Amit Verma", date:"11 Jan 2026", amount:5200, status:"Completed" },
  { id:"#ORD-1003", name:"Neha Singh", date:"12 Jan 2026", amount:1800, status:"Processing" },
  { id:"#ORD-1004", name:"Rohit Khan", date:"13 Jan 2026", amount:3900, status:"Cancelled" },
  { id:"#ORD-1005", name:"Anjali Patel", date:"14 Jan 2026", amount:6100, status:"Completed" },
  { id:"#ORD-1006", name:"Imran Ali", date:"15 Jan 2026", amount:2750, status:"Pending" },
  { id:"#ORD-1007", name:"Pooja Mehta", date:"16 Jan 2026", amount:4200, status:"Processing" },
  { id:"#ORD-1008", name:"Vikas Jain", date:"17 Jan 2026", amount:3300, status:"Completed" },
  { id:"#ORD-1009", name:"Sahil Gupta", date:"18 Jan 2026", amount:2900, status:"Pending" },
  { id:"#ORD-1010", name:"Kiran Rao", date:"19 Jan 2026", amount:5100, status:"Completed" },
  { id:"#ORD-1011", name:"Nitin Joshi", date:"20 Jan 2026", amount:1600, status:"Processing" },
  { id:"#ORD-1012", name:"Sneha Das", date:"21 Jan 2026", amount:4400, status:"Cancelled" },
  { id:"#ORD-1013", name:"Arjun Malhotra", date:"22 Jan 2026", amount:7200, status:"Completed" },
  { id:"#ORD-1014", name:"Riya Kapoor", date:"23 Jan 2026", amount:2500, status:"Pending" },
  { id:"#ORD-1015", name:"Deepak Yadav", date:"24 Jan 2026", amount:3600, status:"Processing" }
];

let currentPage = 1;
const perPage = 5;

const table = document.getElementById("ordersTable");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const pageNumbers = document.getElementById("pageNumbers");

function render() {
  let filtered = orders.filter(o =>
    (o.id + o.name).toLowerCase().includes(searchInput.value.toLowerCase()) &&
    (statusFilter.value === "" || o.status === statusFilter.value)
  );

  const start = (currentPage - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  table.innerHTML = paginated.map(o => `
    <tr>
      <td>${o.id}</td>
      <td>${o.name}</td>
      <td>${o.date}</td>
      <td>₹${o.amount}</td>
      <td><span class="badge ${o.status}">${o.status}</span></td>
    </tr>
  `).join("");

  pageNumbers.innerHTML = "";
  const pages = Math.ceil(filtered.length / perPage);
  for (let i = 1; i <= pages; i++) {
    pageNumbers.innerHTML += `<button class="btn btn-sm ${i===currentPage?'btn-primary':'btn-light'}" onclick="gotoPage(${i})">${i}</button>`;
  }
}

function gotoPage(p){ currentPage = p; render(); }
document.getElementById("prevPage").onclick = () => { if(currentPage>1){currentPage--;render();}};
document.getElementById("nextPage").onclick = () => { currentPage++; render(); };

searchInput.oninput = () => { currentPage = 1; render(); };
statusFilter.onchange = () => { currentPage = 1; render(); };

render();
