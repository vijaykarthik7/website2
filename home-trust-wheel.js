/* ==========================================================================
   TRUST SECTION — GIANT GLOWING SUN WHEEL (#trustWheel)
   GSAP ScrollTrigger pin (~500px/item), upright icon positioning,
   Prev/Next buttons, side-icon click scroll, and live counter/copy sync.
   ========================================================================== */
(function () {
  'use strict';

  const section = document.getElementById('trustWheel');
  if (!section || section.dataset.swInit === '1') return;
  section.dataset.swInit = '1';

  const pinEl = document.getElementById('swPin');
  const titleEl = document.getElementById('swActiveTitle');
  const descEl = document.getElementById('swActiveDesc');
  const counterEl = document.getElementById('swCounter');
  const prevBtn = document.getElementById('swPrevBtn');
  const nextBtn = document.getElementById('swNextBtn');
  const nodes = [...section.querySelectorAll('.sw-node')];
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mqMobile = window.matchMedia('(max-width: 900px)');

  if (!pinEl || nodes.length === 0) return;

  const ITEMS = [
    {
      title: 'Result-Driven Strategy',
      desc: 'We start from your business goal and plan every feature around reaching it.'
    },
    {
      title: 'Expert Technology Team',
      desc: 'Developers, designers and testers working as one unit on your product.'
    },
    {
      title: 'Design-Led Development',
      desc: 'User experience is designed first, then built faithfully in code.'
    },
    {
      title: 'Transparent Process',
      desc: 'You see what is being built, what comes next and why, at every stage.'
    },
    {
      title: 'Long-Term Partnership',
      desc: 'We grow with your business, not just until the first release.'
    },
    {
      title: 'Continuous Support',
      desc: 'Updates, fixes and improvements keep your product healthy after launch.'
    }
  ];

  const RADIUS = 560;
  const STEP_DEG = 60;
  const SCROLL_PER_ITEM = 500;

  let stInstance = null;
  let activeIndex = 0;

  function renderWheel(progress) {
    const isMob = mqMobile.matches;
    const radius = isMob ? 260 : RADIUS;
    const p = Math.max(0, Math.min(1, progress));
    const wheelDeg = -p * (ITEMS.length - 1) * STEP_DEG;
    const nearest = Math.max(0, Math.min(ITEMS.length - 1, Math.round(p * (ITEMS.length - 1))));

    nodes.forEach((node, i) => {
      // Wrap angle into [-180, 180] so 3 items (left -60deg, top 0deg, right +60deg) are always visible on the arc
      const rawAngle = i * STEP_DEG + wheelDeg;
      const worldAngle = (((rawAngle % 360) + 540) % 360) - 180;
      const absAngle = Math.abs(worldAngle);
      const visible = absAngle <= 84;
      const proximity = Math.max(0, 1 - absAngle / 60);
      // Desktop: 136px->195px (0.8..1.15 on 170px); Mobile: 90px->150px (0.6..1.0 on 150px)
      const scale = isMob ? (0.6 + 0.4 * proximity) : (0.8 + 0.35 * proximity);
      const rad = (worldAngle * Math.PI) / 180;
      const x = Math.sin(rad) * radius;
      const y = -Math.cos(rad) * radius;

      node.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${scale.toFixed(3)})`;
      node.style.opacity = visible ? (absAngle <= 66 ? '1' : String(Math.max(0, 1 - (absAngle - 66) / 18).toFixed(2))) : '0';
      node.style.pointerEvents = visible ? 'auto' : 'none';
      node.tabIndex = visible ? 0 : -1;
      node.classList.toggle('is-active', i === nearest);
    });

    if (nearest !== activeIndex || !counterEl.dataset.ready) {
      activeIndex = nearest;
      if (titleEl) titleEl.textContent = ITEMS[activeIndex].title;
      if (descEl) descEl.textContent = ITEMS[activeIndex].desc;
      if (counterEl) {
        counterEl.dataset.ready = '1';
        counterEl.textContent = '0' + (activeIndex + 1) + ' / 0' + ITEMS.length + ' · Scroll to turn';
      }
      if (prevBtn) prevBtn.disabled = activeIndex <= 0;
      if (nextBtn) nextBtn.disabled = activeIndex >= ITEMS.length - 1;
    }
  }

  function scrollToItem(idx) {
    const targetIdx = Math.max(0, Math.min(ITEMS.length - 1, idx));
    if (!stInstance) return;
    const frac = targetIdx / Math.max(1, ITEMS.length - 1);
    const targetY = stInstance.start + (stInstance.end - stInstance.start) * frac;
    if (window.lenis && typeof window.lenis.scrollTo === 'function') {
      window.lenis.scrollTo(targetY, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }

  function initSunWheel() {
    if (stInstance) {
      stInstance.kill();
      stInstance = null;
    }

    if (mqReduce.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      nodes.forEach((n) => {
        n.style.transform = '';
        n.style.opacity = '';
        n.style.pointerEvents = '';
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    renderWheel(0);

    stInstance = ScrollTrigger.create({
      trigger: pinEl,
      start: () => (mqMobile.matches ? 'top 76px' : 'top top'),
      end: () => '+=' + (ITEMS.length - 1) * (mqMobile.matches ? 350 : SCROLL_PER_ITEM),
      pin: pinEl,
      pinSpacing: true,
      scrub: 0.35,
      snap: {
        snapTo: 1 / (ITEMS.length - 1),
        duration: { min: 0.15, max: 0.42 },
        delay: 0.08,
        ease: 'power2.out'
      },
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => renderWheel(self.progress)
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollToItem(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollToItem(activeIndex + 1));

  nodes.forEach((node, idx) => {
    node.addEventListener('click', () => {
      if (mqReduce.matches) return;
      scrollToItem(idx);
    });
  });

  if (typeof mqMobile.addEventListener === 'function') {
    mqMobile.addEventListener('change', initSunWheel);
  }
  if (typeof mqReduce.addEventListener === 'function') {
    mqReduce.addEventListener('change', initSunWheel);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSunWheel, { once: true });
  } else {
    initSunWheel();
  }
})();
