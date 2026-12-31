/* ==========================================================================
   TRUST SECTION — HORIZONTAL SCROLL JOURNEY (#trustJourney)
   Pins section on desktop and translates track sideways with vertical scroll.
   ========================================================================== */
(function () {
  'use strict';

  const section = document.getElementById('trustJourney');
  if (!section || section.dataset.tjInit === '1') return;
  section.dataset.tjInit = '1';

  const pinEl = document.getElementById('tjPin');
  const viewportEl = document.getElementById('tjViewport');
  const trackEl = document.getElementById('tjTrack');
  const progressBar = document.getElementById('tjProgressBar');
  const prevBtn = document.getElementById('tjPrevBtn');
  const nextBtn = document.getElementById('tjNextBtn');
  const items = [...section.querySelectorAll('.tj-item')];
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqMobile = window.matchMedia('(max-width: 900px)');

  if (!pinEl || !viewportEl || !trackEl || items.length === 0) return;

  let stInstance = null;
  let activeIndex = 0;

  function getMaxShift() {
    const viewW = viewportEl.clientWidth || window.innerWidth;
    return Math.max(0, trackEl.scrollWidth - viewW);
  }

  function updateButtons(progress) {
    activeIndex = Math.max(0, Math.min(items.length - 1, Math.round(progress * (items.length - 1))));
    if (prevBtn) prevBtn.disabled = activeIndex <= 0;
    if (nextBtn) nextBtn.disabled = activeIndex >= items.length - 1;
  }

  function scrollToItem(idx) {
    const targetIdx = Math.max(0, Math.min(items.length - 1, idx));
    if (!stInstance) return;
    const frac = targetIdx / Math.max(1, items.length - 1);
    const targetY = stInstance.start + (stInstance.end - stInstance.start) * frac;
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(targetY, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }

  function initHorizontalScroll() {
    if (stInstance) {
      stInstance.kill();
      stInstance = null;
    }

    if (mqReduce.matches || mqMobile.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      gsap && gsap.set(trackEl, { clearProps: 'transform' });
      if (progressBar) progressBar.style.transform = 'scaleX(0)';
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const tween = gsap.to(trackEl, {
      x: () => -getMaxShift(),
      ease: 'none',
      scrollTrigger: {
        trigger: pinEl,
        start: 'top top',
        end: () => '+=' + Math.max(1200, getMaxShift()),
        pin: pinEl,
        pinSpacing: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (progressBar) {
            progressBar.style.transform = 'scaleX(' + self.progress.toFixed(4) + ')';
          }
          updateButtons(self.progress);
        }
      }
    });

    stInstance = tween.scrollTrigger;
    updateButtons(0);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollToItem(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollToItem(activeIndex + 1));

  if (typeof mqMobile.addEventListener === 'function') {
    mqMobile.addEventListener('change', initHorizontalScroll);
  }
  if (typeof mqReduce.addEventListener === 'function') {
    mqReduce.addEventListener('change', initHorizontalScroll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHorizontalScroll, { once: true });
  } else {
    initHorizontalScroll();
  }
})();
