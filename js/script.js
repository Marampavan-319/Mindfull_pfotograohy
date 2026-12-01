// MindFull Photography — Session 1 homepage interactions

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");

// Open and close the mobile navigation.
menuToggle.addEventListener("click", function () {
  const isOpen = primaryNav.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

// Close the mobile navigation after a navigation link is selected.
const navItems = document.querySelectorAll("#primaryNav a");

navItems.forEach(function (item) {
  item.addEventListener("click", function () {
    primaryNav.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Keep the footer year current automatically.
document.getElementById("currentYear").textContent = new Date().getFullYear();
