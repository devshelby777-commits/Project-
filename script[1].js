const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const heroVideo = document.querySelector(".hero-video");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function syncHeroVideoMotion() {
  if (!heroVideo) return;
  if (reducedMotion.matches) {
    heroVideo.pause();
    heroVideo.currentTime = 0;
    return;
  }
  heroVideo.play().catch(() => {});
}

syncHeroVideoMotion();
reducedMotion.addEventListener?.("change", syncHeroVideoMotion);

const featureCard = document.querySelector(".hero-feature");
const finePointer = window.matchMedia("(pointer: fine)");
if (featureCard && finePointer.matches && !reducedMotion.matches) {
  let tiltFrame = 0;
  featureCard.addEventListener("pointermove", (event) => {
    cancelAnimationFrame(tiltFrame);
    tiltFrame = requestAnimationFrame(() => {
      const rect = featureCard.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      featureCard.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
      featureCard.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
    });
  });
  featureCard.addEventListener("pointerleave", () => {
    cancelAnimationFrame(tiltFrame);
    featureCard.style.setProperty("--tilt-x", "0deg");
    featureCard.style.setProperty("--tilt-y", "0deg");
  });
}

navToggle?.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  navToggle.setAttribute("aria-label", expanded ? "Abrir menu" : "Fechar menu");
  siteNav?.classList.toggle("is-open", !expanded);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Abrir menu");
    siteNav.classList.remove("is-open");
  });
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
