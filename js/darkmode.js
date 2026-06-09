const html = document.querySelector("html");
const btn = document.querySelector("#darkmode");
function toggleTheme() {
  html.classList.toggle("dark");
}
function toggleTheme() {
  console.log("klikket");
  if (btn.textContent === "Dark mode") {
    btn.textContent = "Light mode";
  } else {
    btn.textContent = "Dark mode";
  }
}
btn.addEventListener("click", toggleTheme);
