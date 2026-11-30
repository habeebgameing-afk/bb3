(function () {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");

  function closeMenu() {
    if (!menuButton || !menu) return;
    menuButton.setAttribute("aria-expanded", "false");
    menu.classList.remove("open");
  }

  if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      menu.classList.toggle("open", !isExpanded);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  const animatedItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && animatedItems.length) {
    document.documentElement.classList.add("has-reveal");
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    animatedItems.forEach(function (item) {
      observer.observe(item);
    });
  }
}());
