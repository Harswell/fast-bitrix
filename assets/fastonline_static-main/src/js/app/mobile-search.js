document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.querySelector("[data-search-button-mobile]");
  const searchField = document.querySelector("[data-search-field-mobile]");
  document.addEventListener("click", (e) => {
    if (searchBtn && searchBtn.contains(e.target) && !searchBtn.classList.contains("active")) {
      e.preventDefault();
      e.stopPropagation();
      searchField.classList.add("active");
      searchBtn.classList.add("active");
      setTimeout(() => {
        document.body.classList.add("overlay");
      }, 100);
    } else if (searchBtn && searchBtn.classList.contains("active") && (e.target == searchBtn || (searchField && !searchField.contains(e.target)))) {
      e.preventDefault();
      e.stopPropagation();
      searchField.classList.remove("active");
      searchBtn.classList.remove("active");
      setTimeout(() => {
        document.body.classList.remove("overlay");
      }, 100);
    }
  });
});