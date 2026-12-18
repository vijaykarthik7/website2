/**
 * ABOUT US — WHO WE ARE INTERACTIVE 3D RINGS & REVEAL ENGINE
 * Drives smooth scroll unification of the 3 metallic rings, subtle desktop parallax,
 * sequential text/pillar reveal on scroll, and clean lifecycle cleanup.
 */
(function () {
  'use strict';

  function initWhoWeAre() {
    const section = document.getElementById('whoWeAre');
    const cluster = document.getElementById('wwaRingsCluster');
    const ringTech = document.getElementById('wwaRingTech');
    const ringCreative = document.getElementById('wwaRingCreative');
    const ringGrowth = document.getElementById('wwaRingGrowth');

    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopPointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 960;

    // 1. Sequential text & pillar reveal
    const revealEls = Array.from(section.querySelectorAll('.wwa-reveal'));
    if (!reducedMotion) {
      section.classList.add('wwa-animate-ready');
    }

    const revealVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          const r = el.getBoundingClientRect();
          if (r.top < vh * 0.9 && r.bottom > 0) {
            el.classList.add('is-revealed');
          }
        }
      });
    };

    let io = null;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 }
      );
      revealEls.forEach((el) => io.observe(el));
      revealVisible();
    } else {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    }

    if (!cluster || !ringTech || !ringCreative || !ringGrowth) return;

    // 2. 3D Rings Scroll Unification + Subtle Mouse Parallax
    // Progress 0 = 3 separate rings -> Progress 1 = unified connected Riyadvi triad
    let targetProgress = reducedMotion ? 1 : 0;
    let currentProgress = targetProgress;
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;
    let sectionInView = true;
    let rafId = null;

    function lerp(a, b, f) {
      return a + (b - a) * f;
    }

    function applyTransforms(p, px, py) {
      // Cluster responds subtly to desktop cursor depth
      cluster.style.transform = `rotateX(${py.toFixed(2)}deg) rotateY(${px.toFixed(2)}deg)`;

      // Interpolation factor: 1 at rest separated, 0 at unified interconnected alignment
      const sep = 1 - p;

      // Ring 1 (Technology): top-left offset -> sweeps & rotates into outer anchor plane
      const tX = -68 * sep + px * 0.45;
      const tY = -36 * sep + py * 0.45;
      const tZ = -34 * sep;
      const tRotX = 56 - 14 * p;
      const tRotY = -20 + 26 * p;
      const tRotZ = -28 * sep + 18 * p;
      ringTech.style.transform =
        `translate3d(${tX.toFixed(2)}px, ${tY.toFixed(2)}px, ${tZ.toFixed(2)}px) ` +
        `rotateX(${tRotX.toFixed(2)}deg) rotateY(${tRotY.toFixed(2)}deg) rotateZ(${tRotZ.toFixed(2)}deg)`;

      // Ring 2 (Creativity): top-right offset -> weaves counter-plane through Ring 1
      const cX = 70 * sep - px * 0.6;
      const cY = -20 * sep + py * 0.6;
      const cZ = 28 * sep;
      const cRotX = 62 - 12 * p;
      const cRotY = 42 - 14 * p;
      const cRotZ = 34 * sep - 24 * p;
      ringCreative.style.transform =
        `translate3d(${cX.toFixed(2)}px, ${cY.toFixed(2)}px, ${cZ.toFixed(2)}px) ` +
        `rotateX(${cRotX.toFixed(2)}deg) rotateY(${cRotY.toFixed(2)}deg) rotateZ(${cRotZ.toFixed(2)}deg)`;

      // Ring 3 (Business Growth): bottom offset -> rises and locks the 3-axis triad together
      const gX = 0 + px * 0.85;
      const gY = 66 * sep - py * 0.85;
      const gZ = -18 * sep;
      const gRotX = 28 + 20 * p;
      const gRotY = -12 + 24 * p;
      const gRotZ = 18 * sep + 48 * p;
      ringGrowth.style.transform =
        `translate3d(${gX.toFixed(2)}px, ${gY.toFixed(2)}px, ${gZ.toFixed(2)}px) ` +
        `rotateX(${gRotX.toFixed(2)}deg) rotateY(${gRotY.toFixed(2)}deg) rotateZ(${gRotZ.toFixed(2)}deg)`;

      section.classList.toggle('is-rings-united', p >= 0.68);
    }

    function computeScrollProgress() {
      if (reducedMotion) {
        targetProgress = 1;
        return;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      sectionInView = rect.bottom > -80 && rect.top < vh + 80;

      // Begins separate at initial top viewport (`scrollY = 0`), reaches unified triad by mid-section scroll
      const startTop = vh * 0.14;
      const span = Math.max(260, rect.height * 0.56);
      const raw = (startTop - rect.top) / span;
      targetProgress = Math.max(0, Math.min(1, raw));
    }

    function tick() {
      rafId = null;
      if (!sectionInView && !reducedMotion) return;

      currentProgress = lerp(currentProgress, targetProgress, 0.085);
      currentParallaxX = lerp(currentParallaxX, targetParallaxX, 0.075);
      currentParallaxY = lerp(currentParallaxY, targetParallaxY, 0.075);

      applyTransforms(currentProgress, currentParallaxX, currentParallaxY);

      const settled =
        Math.abs(targetProgress - currentProgress) < 0.001 &&
        Math.abs(targetParallaxX - currentParallaxX) < 0.01 &&
        Math.abs(targetParallaxY - currentParallaxY) < 0.01;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function requestTick() {
      if (rafId === null && !reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    }

    const onScroll = () => {
      computeScrollProgress();
      revealVisible();
      requestTick();
    };

    const onPointerMove = (e) => {
      if (reducedMotion || !isDesktopPointer()) return;
      const r = section.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;  // -1 .. 1
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;  // -1 .. 1
      targetParallaxX = nx * 7.5;
      targetParallaxY = -ny * 5.5;
      requestTick();
    };

    const onPointerLeave = () => {
      targetParallaxX = 0;
      targetParallaxY = 0;
      requestTick();
    };

    // Initial render
    computeScrollProgress();
    currentProgress = targetProgress;
    applyTransforms(currentProgress, 0, 0);

    if (!reducedMotion) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      section.addEventListener('pointermove', onPointerMove, { passive: true });
      section.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    window.addEventListener(
      'pagehide',
      () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (io) io.disconnect();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        section.removeEventListener('pointermove', onPointerMove);
        section.removeEventListener('pointerleave', onPointerLeave);
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWhoWeAre);
  } else {
    initWhoWeAre();
  }
})();
