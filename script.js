// Efecto de escritura en el hero
const frases = [
  "Desarrollo de software",
  "Redes y telecomunicaciones",
  "Análisis de datos e IA",
  "Ciberseguridad ofensiva (Red Team)"
];
const el = document.getElementById("typed");
const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let f = 0, c = 0, borrando = false;

function escribir() {
  const frase = frases[f];
  el.textContent = frase.slice(0, c);
  if (!borrando && c < frase.length) { c++; return setTimeout(escribir, 70); }
  if (!borrando) { borrando = true; return setTimeout(escribir, 1400); }
  if (c > 0) { c--; return setTimeout(escribir, 35); }
  borrando = false;
  f = (f + 1) % frases.length;
  setTimeout(escribir, 300);
}
if (reducido) { el.textContent = frases[0]; } else { escribir(); }

// Menú móvil
const btn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const abierto = menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", abierto);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  btn.setAttribute("aria-expanded", "false");
}));

// Aparición al hacer scroll
const items = document.querySelectorAll(".card, .item, .facts li, .about p");
items.forEach(i => i.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
items.forEach(i => io.observe(i));

document.getElementById("year").textContent = new Date().getFullYear();
