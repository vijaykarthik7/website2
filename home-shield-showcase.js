/* ==========================================================================
   HOME SHIELD SHOWCASE (#shieldShowcase)
   GSAP + ScrollTrigger pinned 3D Y-axis shield rotation & 5-topic sequence
   ========================================================================== */
(function () {
  'use strict';

  const section = document.getElementById('shieldShowcase');
  if (!section || section.dataset.shInit === '1') return;
  section.dataset.shInit = '1';

  const pinEl = section.querySelector('.sh-pin');
  const rotator = document.getElementById('shShieldRotator');
  const dots = [...section.querySelectorAll('.sh-dots-row span')];
  const topics = [...section.querySelectorAll('.sh-topic')];
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!pinEl || !rotator || topics.length === 0) return;

  let stInstance = null;
  let timeline = null;
  let lastActive = null;

  function setActiveIndicator(idx) {
    if (idx === lastActive) return;
    lastActive = idx;
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
    topics.forEach((t, i) => {
      t.classList.toggle('is-active', i === idx);
      t.classList.toggle('is-past', idx >= 0 && i < idx);
    });
  }

  function initScrollShowcase() {
    if (mqReduce.matches) {
      setActiveIndicator(0);
      if (rotator) rotator.style.transform = 'rotateY(0deg)';
      return;
    }

    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      setActiveIndicator(0);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.matchMedia('(max-width: 999px)').matches;
    const enterFrom = isMobile ? { opacity: 0, y: -32, x: 0, scale: 0.92 } : { opacity: 0, x: -165, y: 0, scale: 0.88 };

    if (!isMobile) {
      // Desktop: ALL 5 topics start tucked behind/inside the shield
      topics.forEach((topic) => {
        const title = topic.querySelector('.sh-topic-title');
        const line = topic.querySelector('.sh-topic-line');
        const desc = topic.querySelector('.sh-topic-desc');
        const kicker = topic.querySelector('.sh-topic-kicker');
        gsap.set(topic, { opacity: 0 });
        gsap.set([kicker, title, desc], enterFrom);
        gsap.set(line, { scaleX: 0, opacity: 0 });
      });
    } else {
      // Mobile: all 5 rows visible from the start as closed rows
      topics.forEach((topic) => {
        gsap.set(topic, { clearProps: 'opacity,transform' });
      });
    }
    gsap.set(rotator, { rotateY: 0, transformPerspective: 900 });
    setActiveIndicator(-1);

    // Master scrubbed timeline across ~500vh total scroll (100vh pinned + 400vh scrub)
    timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => '+=' + Math.round(window.innerHeight * 4),
        pin: pinEl,
        pinSpacing: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.03) {
            setActiveIndicator(-1);
          } else {
            const idx = Math.min(topics.length - 1, Math.floor(((p - 0.03) / 0.97) * topics.length));
            setActiveIndicator(idx);
          }
        }
      }
    });

    stInstance = timeline.scrollTrigger;

    // 5 transitions across 5 topics; each scroll step rotates the shield 360deg and emerges the topic outward from behind the shield
    for (let i = 0; i < topics.length; i++) {
      const prev = i > 0 ? topics[i - 1] : null;
      const nxt = topics[i];

      const nxtKicker = nxt.querySelector('.sh-topic-kicker');
      const nxtTitle = nxt.querySelector('.sh-topic-title');
      const nxtLine = nxt.querySelector('.sh-topic-line');
      const nxtDesc = nxt.querySelector('.sh-topic-desc');

      const stepLabel = 'step-' + i;

      timeline.addLabel(stepLabel);

      // 1. Keep previously revealed topic visible on the right (desktop only; mobile uses CSS classes)
      if (!isMobile && prev) {
        timeline.to(prev, { opacity: 0.82, duration: 0.28, ease: 'power2.out' }, stepLabel);
      }

      // 2. Smooth 360-degree Y-axis shield rotation during the transition
      timeline.to(
        rotator,
        { rotateY: (i + 1) * 360, duration: 0.72, ease: 'power2.inOut' },
        stepLabel + '+=0.04'
      );

      if (!isMobile) {
        // 3. Desktop: Emerge topic card with heading, golden underline, and staggered description outward from the rotating shield
        timeline.fromTo(
          nxt,
          enterFrom,
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.38, ease: 'power3.out' },
          stepLabel + '+=0.24'
        );
        timeline.fromTo(
          nxtKicker,
          { opacity: 0, y: 6 },
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.28, ease: 'power2.out' },
          stepLabel + '+=0.28'
        );
        timeline.fromTo(
          nxtTitle,
          { opacity: 0, y: 8 },
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.32, ease: 'power2.out' },
          stepLabel + '+=0.32'
        );
        timeline.fromTo(
          nxtLine,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.3, ease: 'power2.out' },
          stepLabel + '+=0.36'
        );
        timeline.fromTo(
          nxtDesc,
          { opacity: 0, y: 8 },
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.32, ease: 'power2.out' },
          stepLabel + '+=0.39'
        );
      }

      // Brief hold after topic settles
      timeline.to({}, { duration: 0.18 });
    }

    // Hold final Grow topic briefly before unpinning
    timeline.to({}, { duration: 0.2 });
  }

  function destroy() {
    if (stInstance) {
      stInstance.kill();
      stInstance = null;
    }
    if (timeline) {
      timeline.kill();
      timeline = null;
    }
    if (typeof mqReduce.removeEventListener === 'function') {
      mqReduce.removeEventListener('change', onMotionChange);
    }
    delete section.dataset.shInit;
  }

  function onMotionChange() {
    if (stInstance) {
      stInstance.kill();
      stInstance = null;
    }
    if (timeline) {
      timeline.kill();
      timeline = null;
    }
    initScrollShowcase();
  }

  if (typeof mqReduce.addEventListener === 'function') {
    mqReduce.addEventListener('change', onMotionChange);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollShowcase, { once: true });
  } else {
    initScrollShowcase();
  }

  window.addEventListener('pagehide', destroy, { once: true });
})();
