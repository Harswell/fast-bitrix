document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector("[data-toggle-menu]");
  const menu = document.querySelector("[data-mobile-menu]");

  document.addEventListener("click", (e) => {
    if (menuBtn && menuBtn.contains(e.target) && !menuBtn.classList.contains("active")) {
      e.preventDefault();
      e.stopPropagation();
      menu.classList.add("active");
      menuBtn.classList.add("active");
      setTimeout(() => {
        document.body.classList.add("overlay");
      }, 200);
    } else if (menuBtn && menuBtn.classList.contains("active") && (e.target == menuBtn || (menu && !menu.contains(e.target)))) {
      e.preventDefault();
      e.stopPropagation();
      menu.classList.remove("active");
      menuBtn.classList.remove("active");
      setTimeout(() => {
        document.body.classList.remove("overlay");
      }, 200);
    }
  });
});
