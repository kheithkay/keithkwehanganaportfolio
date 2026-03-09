// Initialize Locomotive Scroll
const scroll = new LocomotiveScroll({
  el: document.querySelector("[data-scroll-container]"),
  smooth: true,
  lerp: 0.075,
  multiplier: 1,
  smoothMobile: true
});

// Animate Hero Title with GSAP
gsap.from("#heroTitle", {
  duration: 1.5,
  y: -100,
  opacity: 0,
  ease: "power4.out"
});

// Optional: Fade-in sections on scroll
document.querySelectorAll("[data-scroll-section]").forEach((section, index) => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none none"
    },
    opacity: 0,
    y: 50,
    duration: 1,
    delay: index * 0.1
  });
});
