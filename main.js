/* Özşahinler Nakliyat — interactions */
(function () {
  const WA_NUMBER = "905300772066";
  const WA_TEXT = encodeURIComponent(
    "Merhaba, Özşahinler Nakliyat'tan ücretsiz fiyat teklifi almak istiyorum."
  );
  const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`;
  document.querySelectorAll("[data-wa]").forEach((el) => (el.href = WA_LINK));

  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  // Nav scroll state
  const nav = document.querySelector(".nav");
  const onScroll = () => {
    if (window.scrollY > 40) nav && nav.classList.add("scrolled");
    else nav && nav.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".mobile-menu");
  if (burger && menu) {
    const toggle = () => {
      burger.classList.toggle("open");
      menu.classList.toggle("open");
      document.body.style.overflow = menu.classList.contains("open") ? "hidden" : "";
    };
    burger.addEventListener("click", toggle);
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      burger.classList.remove("open");
      menu.classList.remove("open");
      document.body.style.overflow = "";
    }));
  }

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const d = e.target.getAttribute("data-delay");
          if (d) e.target.style.transitionDelay = d + "ms";
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

  // Counters
  const animateCount = (el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const dur = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.floor(eased * target);
      el.firstChild ? (el.childNodes[0].nodeValue = val.toLocaleString("tr-TR")) : (el.textContent = val);
      if (p < 1) requestAnimationFrame(step);
      else el.childNodes[0].nodeValue = target.toLocaleString("tr-TR");
    };
    requestAnimationFrame(step);
  };
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCount(e.target);
          cio.unobserve(e.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));

  // Lenis smooth scroll + GSAP hero + parallax
  function initMotion() {
    if (window.Lenis) {
      const lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
      function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
      if (window.gsap && window.ScrollTrigger) {
        lenis.on("scroll", window.ScrollTrigger.update);
      }
    }
    if (window.gsap) {
      const gsap = window.gsap;
      if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

      // Hero line-by-line masked reveal
      const lines = gsap.utils.toArray(".hero .line-mask > span");
      if (lines.length) {
        gsap.set(lines, { yPercent: 118 });
        const tl = gsap.timeline({ delay: 0.15 });
        tl.to(lines, { yPercent: 0, duration: 1.15, ease: "expo.out", stagger: 0.11 });
        tl.from(".hero-top,.hero-bottom", { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", stagger: 0.12 }, "-=0.7");
      }

      // Hero image parallax
      if (window.ScrollTrigger) {
        if (document.querySelector(".hero-media img")) {
          gsap.to(".hero-media img", {
            yPercent: 16, ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
          });
        }
        gsap.utils.toArray("[data-parallax]").forEach((el) => {
          gsap.to(el, {
            yPercent: parseFloat(el.getAttribute("data-parallax")) || -12,
            ease: "none",
            scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      }
    }
  }

  if (document.readyState === "complete") initMotion();
  else window.addEventListener("load", initMotion);
})();
