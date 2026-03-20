document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toggle");
  let theme = localStorage.getItem("theme") || "light";

  setIcon();

  btn.onclick = () => {
    theme = theme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    setIcon();
  };

  function setIcon() {
    btn.textContent = theme === "light" ? "🌙" : "☀";
  }
});