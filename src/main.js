import "@fontsource/oswald/500.css";
import "@fontsource/oswald/600.css";
import "@fontsource/oswald/700.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "./styles.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/* ---------- Nav background + scroll progress ---------- */
const nav = document.querySelector(".nav");
const progress = document.querySelector(".scroll-progress");

function onScrollFrame() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 40);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
}
window.addEventListener("scroll", onScrollFrame, { passive: true });
onScrollFrame();

/* ---------- Colourway switcher (works with or without motion) ---------- */
const colourShoe = document.getElementById("colourShoe");
const colourName = document.getElementById("colourName");
const colourDesc = document.getElementById("colourDesc");
const colourButtons = [...document.querySelectorAll(".colour-btn")];

function setColourway(btn) {
  colourButtons.forEach((b) => {
    b.classList.toggle("is-active", b === btn);
    b.setAttribute("aria-selected", String(b === btn));
  });
  document.documentElement.style.setProperty("--accent", btn.dataset.accent);

  const apply = () => {
    colourShoe.src = btn.dataset.img;
    colourShoe.alt = btn.dataset.alt;
    colourName.textContent = btn.dataset.name;
    colourDesc.textContent = btn.dataset.desc;
  };

  if (prefersReducedMotion) {
    apply();
    return;
  }
  gsap.to(colourShoe, {
    opacity: 0,
    x: -36,
    rotate: -1.5,
    duration: 0.28,
    ease: "power2.in",
    onComplete() {
      apply();
      gsap.fromTo(
        colourShoe,
        { opacity: 0, x: 52, rotate: 1.5 },
        { opacity: 1, x: 0, rotate: 0, duration: 0.55, ease: "power3.out" }
      );
    },
  });
  gsap.fromTo(
    [colourName, colourDesc],
    { opacity: 0, y: 14 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, delay: 0.18, ease: "power3.out" }
  );
}

colourButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    if (!btn.classList.contains("is-active")) setColourway(btn);
  })
);

/* ---------- Waitlist form (client-side only, concept brand) ---------- */
const form = document.getElementById("waitlistForm");
const emailInput = document.getElementById("waitlistEmail");
const formStatus = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  if (!valid) {
    formStatus.textContent = "That email does not look right — check it and try again.";
    formStatus.className = "form-status is-error";
    emailInput.focus();
    return;
  }
  formStatus.textContent = `You are on the list, ${email}. STRIDE is a concept brand, so nothing was sent or stored.`;
  formStatus.className = "form-status is-ok";
  form.reset();
});

/* ---------- Motion: Lenis smooth scroll + GSAP choreography ---------- */
if (!prefersReducedMotion) {
  document.documentElement.classList.add("motion");

  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Anchor links glide through Lenis instead of jumping.
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -70 });
    });
  });

  // Hero entrance.
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".hero-kicker", { opacity: 0, y: 24, duration: 0.7 })
    .from(".hero-title-solid", { opacity: 0, y: 90, duration: 0.95 }, "-=0.4")
    .from(".hero-title-outline", { opacity: 0, duration: 1 }, "-=0.6")
    .from(
      ".hero-shoe",
      { opacity: 0, x: 140, rotate: 4, duration: 1.1, ease: "power4.out" },
      "-=0.65"
    )
    .to(
      ".hero .reveal",
      { opacity: 1, y: 0, duration: 0.75, stagger: 0.1 },
      "-=0.55"
    );

  // Floating shoe: gentle idle bob + pointer parallax + scroll drift.
  gsap.to(".hero-shoe", {
    y: -14,
    duration: 2.6,
    yoyo: true,
    repeat: -1,
    ease: "sine.inOut",
    delay: 1.4,
  });

  const hero = document.querySelector(".hero");
  const shoeX = gsap.quickTo(".hero-shoe-wrap", "x", { duration: 0.7, ease: "power3.out" });
  const shoeR = gsap.quickTo(".hero-shoe-wrap", "rotation", { duration: 0.7, ease: "power3.out" });
  hero.addEventListener("pointermove", (event) => {
    const r = hero.getBoundingClientRect();
    const px = (event.clientX - r.left) / r.width - 0.5;
    shoeX(px * 34);
    shoeR(px * 2.4);
  });
  hero.addEventListener("pointerleave", () => {
    shoeX(0);
    shoeR(0);
  });

  gsap.to(".hero-shoe-wrap", {
    yPercent: 16,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".hero-title", {
    yPercent: -34,
    opacity: 0.25,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  // Section reveals.
  gsap.utils.toArray("section .reveal, .footer .reveal").forEach((el) => {
    if (el.closest(".hero")) return;
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  // Runner image parallax.
  gsap.fromTo(
    ".runner-img",
    { yPercent: -8, scale: 1.12 },
    {
      yPercent: 8,
      scale: 1.12,
      ease: "none",
      scrollTrigger: { trigger: ".runner-media", start: "top bottom", end: "bottom top", scrub: true },
    }
  );

  // Technology figure slow zoom.
  gsap.fromTo(
    ".tech-figure img",
    { scale: 1.06 },
    {
      scale: 1,
      ease: "none",
      scrollTrigger: { trigger: ".tech-figure", start: "top bottom", end: "bottom top", scrub: true },
    }
  );

  // Stat counters.
  document.querySelectorAll(".counter").forEach((el) => {
    const target = Number(el.dataset.target);
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate() {
        el.textContent = Math.round(state.value);
      },
    });
  });
} else {
  // Reduced motion: counters land on their final values immediately.
  document.querySelectorAll(".counter").forEach((el) => {
    el.textContent = el.dataset.target;
  });
}
