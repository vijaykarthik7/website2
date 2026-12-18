/**
 * HOME CLIENT REVIEWS — ORBITAL RING CAROUSEL
 * Rotates 5 avatar buttons shortest-path to 3 o'clock while keeping initials upright,
 * drives 7s SVG stroke progress bar, pauses on hover/hidden, respects reduced motion.
 */
(function () {
  'use strict';

  // Simple editable reviews array
  const REVIEWS = [
    {
      name: 'Karthik Subramanian',
      initials: 'KS',
      role: 'Founder, Sri Murugan Textiles, Chennai',
      service: 'Web development',
      isSample: false,
      quote:
        'We needed an online catalogue and wholesale order portal that our staff could update without calling a developer every week. Riyadvi delivered on schedule, and whenever we need a quick tweak they handle it the same day.'
    },
    {
      name: 'Priya Nair',
      initials: 'PN',
      role: 'Operations Lead, CarePoint Clinics, Bengaluru',
      service: 'Mobile app',
      isSample: true,
      quote:
        'Sample review: Booking an appointment used to take three phone calls. Now our patients pick a time slot in thirty seconds on mobile without waiting on hold.'
    },
    {
      name: 'Arun Prakash',
      initials: 'AP',
      role: 'Managing Director, Horizon Homes, Coimbatore',
      service: '3D modeling',
      isSample: true,
      quote:
        'Sample review: Having interactive 3D walkthroughs ready before construction let our buyers inspect finishes and floor plans clearly from any device.'
    },
    {
      name: 'Meenakshi Sundaram',
      initials: 'MS',
      role: 'Product Manager, FinFlow Ledger, Madurai',
      service: 'UI/UX design',
      isSample: true,
      quote:
        'Sample review: Simplifying our daily billing dashboard cut new-staff onboarding in half and made every weekly report effortless to scan.'
    },
    {
      name: 'Deepa Krishnan',
      initials: 'DK',
      role: 'Co-Founder, CraftLeaf Home, Hyderabad',
      service: 'E-commerce',
      isSample: true,
      quote:
        'Sample review: Our new storefront loads fast on mobile and handles regional shipping and GST invoicing smoothly from day one.'
    }
  ];

  const DURATION_MS = 7000;
  const FADE_MS = 260;

  function initOrbitalReviews() {
    const section = document.getElementById('homeReviews');
    const hoverZone = document.getElementById('hrHoverZone');
    const orbitRing = document.getElementById('hrOrbitRing');
    const progressCircle = document.getElementById('hrOrbitProgress');
    const quoteStage = document.getElementById('hrQuoteStage');
    const quoteText = document.getElementById('hrQuoteText');
    const authorName = document.getElementById('hrAuthorName');
    const authorMeta = document.getElementById('hrAuthorMeta');
    const serviceTag = document.getElementById('hrServiceTag');
    const sampleFlag = document.getElementById('hrSampleFlag');

    if (!section || !orbitRing || !quoteText) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepDeg = 360 / REVIEWS.length; // 72deg for 5 reviews
    let activeIdx = 0;
    let ringAngleDeg = 0;
    let elapsedMs = 0;
    let lastTs = null;
    let inView = false;
    let hovered = false;
    let rafId = null;
    let fadeTimer = null;
    const avatarButtons = [];

    function setProgress(ratio) {
      if (!progressCircle) return;
      if (reducedMotion) {
        progressCircle.style.strokeDashoffset = '1000';
        return;
      }
      const clamped = Math.max(0, Math.min(1, ratio));
      progressCircle.style.strokeDashoffset = (1000 * (1 - clamped)).toFixed(2);
    }

    function applyReviewContent(item) {
      quoteText.textContent = '\u201C' + item.quote + '\u201D';
      if (authorName) authorName.textContent = item.name;
      if (authorMeta) authorMeta.textContent = item.role;
      if (serviceTag) serviceTag.textContent = item.service;
      if (sampleFlag) sampleFlag.hidden = !item.isSample;
    }

    function selectReview(nextIdx, animate) {
      const target = ((nextIdx % REVIEWS.length) + REVIEWS.length) % REVIEWS.length;
      activeIdx = target;
      elapsedMs = 0;
      setProgress(0);

      // Compute shortest angular delta so active avatar rotates smoothly to 3 o'clock (0deg)
      const targetMod = (((-target * stepDeg) % 360) + 360) % 360;
      const currentMod = ((ringAngleDeg % 360) + 360) % 360;
      let delta = targetMod - currentMod;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      ringAngleDeg += delta;

      orbitRing.style.setProperty('--hr-ring-rot', `${ringAngleDeg}deg`);

      avatarButtons.forEach((btn, idx) => {
        btn.setAttribute('aria-selected', String(idx === target));
      });

      const item = REVIEWS[target];
      if (!animate || reducedMotion || !quoteStage) {
        if (quoteStage) quoteStage.classList.remove('is-changing');
        applyReviewContent(item);
        return;
      }

      if (fadeTimer) clearTimeout(fadeTimer);
      quoteStage.classList.add('is-changing');
      fadeTimer = window.setTimeout(() => {
        fadeTimer = null;
        applyReviewContent(item);
        quoteStage.classList.remove('is-changing');
      }, FADE_MS);
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTs = null;
    }

    function isAutoRunning() {
      return !reducedMotion && inView && !hovered && !document.hidden;
    }

    function tick(now) {
      if (!isAutoRunning()) {
        stopLoop();
        return;
      }
      if (lastTs === null) lastTs = now;
      const dt = Math.min(120, Math.max(0, now - lastTs));
      lastTs = now;
      elapsedMs += dt;
      setProgress(elapsedMs / DURATION_MS);

      if (elapsedMs >= DURATION_MS) {
        selectReview(activeIdx + 1, true);
      }
      rafId = requestAnimationFrame(tick);
    }

    function syncLoop() {
      if (isAutoRunning()) {
        if (rafId === null) {
          lastTs = null;
          rafId = requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    }

    // Build 5 evenly spaced avatar tab buttons around the orbit ring
    const frag = document.createDocumentFragment();
    REVIEWS.forEach((rev, idx) => {
      const arm = document.createElement('div');
      arm.className = 'hr-orbit-arm';
      arm.style.setProperty('--hr-base-deg', `${idx * stepDeg}deg`);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hr-avatar-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.setAttribute('aria-label', rev.name);
      btn.textContent = rev.initials;

      btn.addEventListener('click', () => {
        if (activeIdx !== idx) {
          selectReview(idx, true);
        } else {
          elapsedMs = 0;
          setProgress(0);
        }
        syncLoop();
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = (idx + 1) % REVIEWS.length;
          avatarButtons[next].focus({ preventScroll: true });
          selectReview(next, true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = (idx - 1 + REVIEWS.length) % REVIEWS.length;
          avatarButtons[prev].focus({ preventScroll: true });
          selectReview(prev, true);
        }
      });

      avatarButtons.push(btn);
      arm.appendChild(btn);
      frag.appendChild(arm);
    });
    orbitRing.replaceChildren(frag);

    const onEnter = () => {
      hovered = true;
      syncLoop();
    };
    const onLeave = () => {
      hovered = false;
      syncLoop();
    };

    const hoverTarget = hoverZone || section;
    hoverTarget.addEventListener('mouseenter', onEnter);
    hoverTarget.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', syncLoop);

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            syncLoop();
          });
        },
        { threshold: 0.15 }
      );
      io.observe(section);
    } else {
      inView = true;
    }

    selectReview(0, false);
    syncLoop();

    window.addEventListener(
      'pagehide',
      () => {
        stopLoop();
        if (fadeTimer) clearTimeout(fadeTimer);
        if (io) io.disconnect();
        hoverTarget.removeEventListener('mouseenter', onEnter);
        hoverTarget.removeEventListener('mouseleave', onLeave);
        document.removeEventListener('visibilitychange', syncLoop);
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOrbitalReviews);
  } else {
    initOrbitalReviews();
  }
})();
