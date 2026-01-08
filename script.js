const button = document.getElementById("theme-toggle");
const body = document.body;

let darkMode = false;

button.addEventListener("click", () => {
  darkMode = !darkMode;

  if (darkMode) {
    body.style.background = "#121212";
    body.style.color = "#fff";
    button.textContent = "🌙";
  } else {
    body.style.background = "linear-gradient(120deg, #d4fcff, #fbd3e9)";
    body.style.color = "#000";
    button.textContent = "☀️";
  }
});
