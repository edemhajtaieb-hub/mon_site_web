// Thème clair / sombre (mémorisé)
const btnTheme = document.getElementById("themeBtn");
function appliquerTheme(t) {
  document.documentElement.dataset.theme = t;
  btnTheme.textContent = t === "dark" ? "☀️" : "🌙";
}
let theme = "light";
try {
  theme = localStorage.getItem("theme") || "light";
} catch (e) {}
appliquerTheme(theme);
btnTheme.addEventListener("click", () => {
  theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  appliquerTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
});

// Zoom sur les photos (clic pour agrandir, Échap pour fermer)
document.addEventListener("click", (e) => {
  const img = e.target;
  if (
    img.tagName === "IMG" &&
    img.closest("main") &&
    !img.closest(".portrait")
  ) {
    const fond = document.createElement("div");
    fond.id = "zoom";
    const grande = document.createElement("img");
    grande.src = img.src;
    grande.alt = img.alt;
    fond.appendChild(grande);
    document.body.appendChild(fond);
    return;
  }
  const z = document.getElementById("zoom");
  if (z) z.remove();
});
document.addEventListener("keydown", (e) => {
  const z = document.getElementById("zoom");
  if (e.key === "Escape" && z) z.remove();
});
document.querySelectorAll("main img").forEach((i) => {
  if (!i.closest(".portrait")) i.style.cursor = "zoom-in";
});
