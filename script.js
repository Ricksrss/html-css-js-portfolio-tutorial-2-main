// =====================
// TEMA ESCURO/CLARO
// =====================
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

function setTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark");
    themeToggle.textContent = "🌙";
  } else {
    body.classList.remove("dark");
    themeToggle.textContent = "☀️";
  }
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const newTheme = body.classList.contains("dark") ? "light" : "dark";
  setTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

// =====================
// BOTÃO VOLTAR AO TOPO
// =====================
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTopBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =====================
// TOAST DE BOAS-VINDAS
// =====================
const toast = document.getElementById("toast");
setTimeout(() => {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}, 500);

// =====================
// ANIMAÇÃO DE DIGITAÇÃO
// =====================
const typedText = document.getElementById("typed-text");
const words = ["Henrique Soares", "Desenvolvedor Web", "Full-Stack Dev 🚀"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const current = words[wordIndex];
  const typed = isDeleting ? current.substring(0, charIndex--) : current.substring(0, charIndex++);

  typedText.textContent = typed;

  if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(type, 1500);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 300);
  } else {
    setTimeout(type, isDeleting ? 50 : 100);
  }
}
type();

// =====================
// SCROLL REVEAL
// =====================
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// =====================
// MENU ATIVO DINÂMICO
// =====================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const top = window.scrollY;
    if (top >= section.offsetTop - 80) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});
