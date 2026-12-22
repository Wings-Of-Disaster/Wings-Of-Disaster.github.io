(() => {
  const header = document.getElementById("navbar");
  const toggle = document.getElementById("menu-toggle");
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    header.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => {
    setOpen(!isOpen());
    if (isOpen() && toggle.matches(":focus-visible")) header.querySelector("nav a").focus({ preventScroll: true });
  });
  document.addEventListener("click", (event) => {
    if (isOpen() && !event.target.closest("#menu-toggle, #sections details")) setOpen(false);
  });
  header.addEventListener("focusout", (event) => {
    if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (isOpen() && !toggle.getClientRects().length) setOpen(false);
  });
  const search = header.querySelector("#site-search");
  if (search && /Mac/.test(navigator.platform)) {
    search.title = "Search (⌘ K)";
    search.style.setProperty("--search-shortcut", '"⌘ k"');
  }
})();
