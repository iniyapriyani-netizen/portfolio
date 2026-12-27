// Light / Dark Theme Toggle (Saved in Browser)
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.textContent = "🌙";
    localStorage.setItem("portfolio-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.textContent = "☀️";
    localStorage.setItem("portfolio-theme", "dark");
  }
});

// Contact Form Feedback
const msgForm = document.getElementById("msg-form");
const msgStatus = document.getElementById("msg-status");

msgForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const sender = document.getElementById("sender").value.trim();
  msgStatus.textContent = `Message saved! Thanks for reaching out, ${sender}.`;
  msgForm.reset();
});

// Auto Year
document.getElementById("yr").textContent = new Date().getFullYear();