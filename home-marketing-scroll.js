/* ==========================================================================
   HOME MARKETING OVERVIEW (#homeOverview)
   GSAP + ScrollTrigger pinned puzzle-joining & synchronized content timeline
   ========================================================================== */
(function () {
  'use strict';

  const section = document.getElementById('homeOverview');
  if (!section || section.dataset.mktInit === '1') return;
  section.dataset.mktInit = '1';

  const pinEl = section.querySelector('.home-mkt-pin');
  const leftHalf = section.querySelector('.mkt-puzzle-left');
  const rightHalf = section.querySelector('.mkt-puzzle-right');
  const joinPulse = section.querySelector('.mkt-join-pulse');
  const sparks = [...section.querySelectorAll('.mkt-join-sparks i')];

  const titleEl = section.querySelector('.home-mkt-title');
  const accentEl = section.querySelector('.home-mkt-title .hero-serif-accent');
  const leadEl = section.querySelector('.home-mkt-lead');

  const statBox = section.querySelector('.home-mkt-stat');
  const statNumEl = section.querySelector('.home-mkt-stat-num');
  const features = [...section.querySelectorAll('.home-mkt-feature')];
  const actionsEl = section.querySelector('.home-mkt-actions');

  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!pinEl || !leftHalf || !rightHalf) return;

  let headTrigger = null;
  let pinTimeline = null;

  const sparkVectors = [
    { x: -24, y: -38 },
    { x: 26, y: -34 },
    { x: -34, y: -6 },
    { x: 34, y: 8 },
    { x: -20, y: 36 },
    { x: 24, y: 38 }
  ];

  function init() {
    if (mqReduce.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      if (statNumEl) statNumEl.textContent = '1200+';
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    const gapOffset = isMobile ? 22 : 44;

    // 1. Heading entrance animation (plays once when section enters viewport)
    gsap.set(titleEl, { opacity: 0, y: 22 });
    if (accentEl) gsap.set(accentEl, { clipPath: 'inset(0 100% 0 0)', opacity: 0.4 });
    gsap.set(leadEl, { opacity: 0, y: 16 });

    headTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(titleEl, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' });
        if (accentEl) {
          gsap.to(accentEl, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.85, delay: 0.16, ease: 'power2.out' });
        }
        gsap.to(leadEl, { opacity: 1, y: 0, duration: 0.7, delay: 0.28, ease: 'power3.out' });
      }
    });

    // 2. Initial separated state for puzzle + right-side content
    gsap.set(leftHalf, { x: -gapOffset });
    gsap.set(rightHalf, { x: gapOffset });
    if (joinPulse) gsap.set(joinPulse, { opacity: 0, scaleY: 0.35 });
    sparks.forEach((s) => gsap.set(s, { opacity: 0, x: 0, y: 0, scale: 0.4 }));

    gsap.set(statBox, { opacity: 0, y: 20 });
    if (statNumEl) statNumEl.textContent = '0+';
    features.forEach((f) => gsap.set(f, { opacity: 0, y: 22 }));
    if (actionsEl) gsap.set(actionsEl, { opacity: 0, y: 18 });

    // 3. Pinned scroll-scrubbed timeline (~170vh additional scroll distance)
    const counterObj = { val: 0 };
    pinTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => '+=' + Math.round(window.innerHeight * 1.7),
        pin: pinEl,
        pinSpacing: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    // Puzzle pieces gradually push together from 0.0 -> 0.72
    pinTimeline.to(leftHalf, { x: 0, duration: 0.72, ease: 'power2.inOut' }, 0);
    pinTimeline.to(rightHalf, { x: 0, duration: 0.72, ease: 'power2.inOut' }, 0);

    // First: Satisfied clients 0 -> 1200+
    pinTimeline.to(statBox, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.06);
    pinTimeline.to(
      counterObj,
      {
        val: 1200,
        duration: 0.42,
        ease: 'power1.out',
        onUpdate: () => {
          if (statNumEl) statNumEl.textContent = Math.round(counterObj.val) + '+';
        }
      },
      0.08
    );

    // Second: "Running the Ads"
    if (features[0]) {
      pinTimeline.to(features[0], { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out' }, 0.28);
    }

    // Third: "Managing Social Media & Posters"
    if (features[1]) {
      pinTimeline.to(features[1], { opacity: 1, y: 0, duration: 0.24, ease: 'power3.out' }, 0.48);
    }

    // Connection energy pulse + subtle gold sparks at ~0.72
    if (joinPulse) {
      pinTimeline.to(joinPulse, { opacity: 0.9, scaleY: 1, duration: 0.1, ease: 'power2.out' }, 0.70);
      pinTimeline.to(joinPulse, { opacity: 0, scaleY: 1.15, duration: 0.18, ease: 'power2.in' }, 0.80);
    }

    sparks.forEach((spark, idx) => {
      const vec = sparkVectors[idx % sparkVectors.length];
      pinTimeline.to(spark, { opacity: 0.95, x: vec.x * 0.55, y: vec.y * 0.55, scale: 1.1, duration: 0.09, ease: 'power2.out' }, 0.72);
      pinTimeline.to(spark, { opacity: 0, x: vec.x, y: vec.y, scale: 0.3, duration: 0.16, ease: 'power2.in' }, 0.81);
    });

    // Fourth: Reveal CTA buttons after puzzle pieces connect
    if (actionsEl) {
      pinTimeline.to(actionsEl, { opacity: 1, y: 0, duration: 0.22, ease: 'power3.out' }, 0.76);
    }

    // Brief hold at completed state before unpinning
    pinTimeline.to({}, { duration: 0.14 }, 0.98);
  }

  function destroy() {
    if (headTrigger) {
      headTrigger.kill();
      headTrigger = null;
    }
    if (pinTimeline) {
      if (pinTimeline.scrollTrigger) pinTimeline.scrollTrigger.kill();
      pinTimeline.kill();
      pinTimeline = null;
    }
    if (typeof mqReduce.removeEventListener === 'function') {
      mqReduce.removeEventListener('change', onMotionChange);
    }
    delete section.dataset.mktInit;
  }

  function onMotionChange() {
    if (headTrigger) { headTrigger.kill(); headTrigger = null; }
    if (pinTimeline) {
      if (pinTimeline.scrollTrigger) pinTimeline.scrollTrigger.kill();
      pinTimeline.kill();
      pinTimeline = null;
    }
    init();
  }

  if (typeof mqReduce.addEventListener === 'function') {
    mqReduce.addEventListener('change', onMotionChange);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  window.addEventListener('pagehide', destroy, { once: true });
})();
