const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");
const openIcon = document.querySelector(".menu-open-icon");
const closeIcon = document.querySelector(".menu-close-icon");

const setMenu = (open: boolean) => {
  if (!toggle || !menu) return;
  menu.classList.toggle("hidden", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  openIcon?.classList.toggle("hidden", open);
  closeIcon?.classList.toggle("hidden", !open);
};

toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  setMenu(open);
});

menu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll("[data-nav-link]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((item) => {
        const active = item.getAttribute("data-nav-link") === entry.target.id;
        item.classList.toggle("text-white", active);
        item.classList.toggle("text-mist", !active);
      });
    });
  },
  { rootMargin: "-30% 0px -55% 0px", threshold: 0.1 }
);

sections.forEach((section) => observer.observe(section));
