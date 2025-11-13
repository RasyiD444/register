const landing = document.getElementById("landing");
const login = document.getElementById("login");
const register = document.getElementById("register");

function showLogin() {
  landing.style.display = "none";
  register.style.display = "none";
  login.style.display = "block";
}

function showRegister() {
  landing.style.display = "none";
  login.style.display = "none";
  register.style.display = "block";
}

const changingText = document.getElementById("changingText");
const texts = [
  "Platform berbagi catatan belajar digital untuk pelajar Indonesia.",
  "Belajar jadi lebih mudah dan menyenangkan!",
  "Bagikan ide dan catatanmu dengan teman-teman!",
  "Ayo mulai perjalanan belajarmu hari ini!"
];
let index = 0;

setInterval(() => {
  index = (index + 1) % texts.length;
  changingText.style.opacity = 0;
  setTimeout(() => {
    changingText.textContent = texts[index];
    changingText.style.opacity = 1;
  }, 500);
}, 3000);
