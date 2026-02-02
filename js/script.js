const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("sidebarToggle");
const toggleIcon = document.getElementById("toggleIcon");
const dropdowns = document.querySelectorAll(".dropdown");

/* Sidebar toggle */
toggleBtn.addEventListener("click", () => {
    if (window.innerWidth < 992) {
        sidebar.classList.toggle("show");

        // Change icon on mobile
        if (sidebar.classList.contains("show")) {
            toggleIcon.classList.remove("bi-list");
            toggleIcon.classList.add("bi-x");
        } else {
            toggleIcon.classList.remove("bi-x");
            toggleIcon.classList.add("bi-list");
        }
    } else {
        sidebar.classList.toggle("collapsed");
    }
});

/* Close sidebar when clicking outside (mobile) */
document.addEventListener("click", (e) => {
    if (
        window.innerWidth < 992 &&
        sidebar.classList.contains("show") &&
        !sidebar.contains(e.target) &&
        !toggleBtn.contains(e.target)
    ) {
        sidebar.classList.remove("show");
        toggleIcon.classList.remove("bi-x");
        toggleIcon.classList.add("bi-list");
    }
});

/* Dropdown */
dropdowns.forEach(drop => {
    drop.querySelector(".dropdown-toggle").addEventListener("click", () => {
        drop.classList.toggle("open");
    });
});
