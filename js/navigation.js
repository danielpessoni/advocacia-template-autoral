import { siteConfig } from "./config.js";

export const initializeNavigation = () => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-navigation]");
  const mobileQuery = window.matchMedia("(min-width: 821px)");

  const setMenu = (isOpen) => {
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.querySelector(".sr-only").textContent = isOpen
      ? siteConfig.labels.closeMenu
      : siteConfig.labels.openMenu;
    navigation.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  };

  const syncHeaderScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  };

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
  mobileQuery.addEventListener("change", () => setMenu(false));

  syncHeaderScroll();
};
