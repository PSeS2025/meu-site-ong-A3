// main.js - Script principal do site
document.addEventListener("DOMContentLoaded", () => {
  initMenuToggle();
  handleResize();
});

/* ===============================
   📱 MENU PRINCIPAL (Mobile)
=============================== */
function initMenuToggle() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  if (!toggle || !menu) return;

  toggle.setAttribute("aria-controls", "main-menu");
  menu.setAttribute("id", "main-menu");

  toggle.addEventListener("click", () => {
    const isActive = menu.classList.toggle("active");
    toggle.setAttribute("aria-expanded", isActive);
  });

  // Fechar menu ao clicar em um link (mobile)
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        menu.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

/* ===============================
   🪄 EVENTO: Redimensionamento
=============================== */
function handleResize() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && menu?.classList.contains("active")) {
      menu.classList.remove("active");
      toggle?.setAttribute("aria-expanded", "false");
    }
  });
}
