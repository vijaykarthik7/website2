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
  const rLines = [...section.querySelectorAll('.sh-rline')];
  const rNodes = [...section.querySelectorAll('.sh-radial-node')];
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
    const enterFrom = { opacity: 0, x: 42, y: 0 };

    // Reserve space & hide radial lines and radial titles initially on both desktop and mobile
    rLines.forEach((line) => {
      const len = line.getTotalLength ? line.getTotalLength() : 160;
      line.dataset.len = len;
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
    });
    rNodes.forEach((node) => {
      gsap.set(node, { opacity: 0, scale: 0.9 });
    });

    if (!isMobile) {
      // Desktop: hide right rows initially for cumulative reveal
      topics.forEach((topic) => {
        const title = topic.querySelector('.sh-topic-title');
        const line = topic.querySelector('.sh-topic-line');
        const desc = topic.querySelector('.sh-topic-desc');
        const kicker = topic.querySelector('.sh-topic-kicker');
        gsap.set(topic, { opacity: 0, x: 42 });
        gsap.set([kicker, title, desc], { opacity: 1, x: 0, y: 0, scale: 1 });
        gsap.set(line, { scaleX: 0, opacity: 0 });
      });
    } else {
      // Mobile: all 5 rows visible from the start as closed rows
      topics.forEach((topic) => {
        gsap.set(topic, { clearProps: 'opacity,transform' });
      });
    }
    gsap.set(rotator, { rotateY: 0, transformPerspective: 1200, transformOrigin: '50% 50%' });
    setActiveIndicator(-1);

    // Master scrubbed timeline across ~500vh total scroll (100vh pinned + 400vh scrub)
    timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => '+=' + Math.round(window.innerHeight * 4),
        pin: pinEl,
        pinSpacing: true,
        scrub: 0.65,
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

    // 5 cumulative steps: draw golden connection line -> reveal radial title -> slide right-side row in from right to left (never hiding previous rows)
    for (let i = 0; i < topics.length; i++) {
      const nxt = topics[i];
      const nxtLine = nxt.querySelector('.sh-topic-line');
      const rLine = rLines[i];
      const rNode = rNodes[i];

      const stepLabel = 'step-' + i;

      timeline.addLabel(stepLabel);

      // 1. Smooth continuous 360-degree Y-axis R emblem rotation during the transition
      timeline.to(
        rotator,
        { rotateY: (i + 1) * 360, duration: 0.9, ease: 'power1.inOut' },
        stepLabel
      );

      // 2. Draw golden connection line from shield to radial title (desktop + mobile)
      if (rLine) {
        timeline.to(
          rLine,
          { strokeDashoffset: 0, duration: 0.34, ease: 'power2.out' },
          stepLabel + '+=0.10'
        );
      }
      // 3. Reveal radial title around the shield (desktop + mobile)
      if (rNode) {
        timeline.to(
          rNode,
          { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' },
          stepLabel + '+=0.26'
        );
      }

      if (!isMobile) {
        // 4. Reveal right-side row cumulatively (right-to-left slide + fade-in), keeping all previous rows visible
        timeline.fromTo(
          nxt,
          enterFrom,
          { opacity: 1, x: 0, y: 0, duration: 0.4, ease: 'power3.out' },
          stepLabel + '+=0.34'
        );
        timeline.fromTo(
          nxtLine,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.3, ease: 'power2.out' },
          stepLabel + '+=0.42'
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
