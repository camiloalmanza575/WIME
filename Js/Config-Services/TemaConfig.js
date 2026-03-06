const btn = document.getElementById("themeToggleBtn");
const icon = document.getElementById("themeIcon");

// Cargar preferencia guardada
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  icon.className = "bi bi-brightness-high-fill";
}

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    icon.className = "bi bi-brightness-high-fill";
    localStorage.setItem("theme", "dark");
  } else {
    icon.className = "bi bi-moon-fill";
    localStorage.setItem("theme", "light");
  }
});