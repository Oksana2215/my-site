// Replace this with the invite URL for your MAX channel before publishing.
const maxChannelUrl = "https://max.ru/";
const linkToast = document.querySelector("#link-toast");
let toastTimer;

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const progressBar = document.querySelector("#scroll-progress-bar");
const header = document.querySelector(".site-header");
let scrollTicking = false;

function updateScrollChrome() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateScrollChrome);
}, { passive: true });
updateScrollChrome();

const revealElements = [...document.querySelectorAll(".scroll-reveal")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reducedMotion) {
  revealElements.forEach((element) => {
    const siblings = element.parentElement.querySelectorAll(".scroll-reveal");
    const siblingIndex = [...siblings].indexOf(element);
    element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex, 4) * 90}ms`);
    element.classList.add("is-pending");
  });
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const heroVisual = document.querySelector(".hero-visual");
const editorCard = document.querySelector(".editor-card");
if (heroVisual && editorCard && !reducedMotion) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    editorCard.style.setProperty("--tilt-x", `${x * 7}deg`);
    editorCard.style.setProperty("--tilt-y", `${-y * 5}deg`);
    heroVisual.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
    heroVisual.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
  });
  heroVisual.addEventListener("pointerleave", () => {
    editorCard.style.removeProperty("--tilt-x");
    editorCard.style.removeProperty("--tilt-y");
  });
}

for (const link of document.querySelectorAll(".max-link")) {
  link.href = maxChannelUrl;
  link.addEventListener("click", (event) => {
    if (maxChannelUrl === "https://max.ru/") {
      event.preventDefault();
      linkToast.textContent = "Перед публикацией добавьте ссылку-приглашение в ваш канал MAX в файле subscription.js.";
      linkToast.classList.add("is-visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => linkToast.classList.remove("is-visible"), 5000);
    }
  });
}
