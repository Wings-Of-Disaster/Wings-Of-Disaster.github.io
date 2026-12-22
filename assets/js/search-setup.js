let searchTheme = determineComputedTheme();
const ninjaKeys = document.querySelector("ninja-keys");

if (searchTheme === "dark") {
  ninjaKeys.classList.add("dark");
} else {
  ninjaKeys.classList.remove("dark");
}

document.querySelector("#site-search, #search-toggle")?.addEventListener("click", () => {
  if (document.querySelector("#navbarNav.show")) $("#navbarNav").collapse("hide");
  ninjaKeys.open();
});
