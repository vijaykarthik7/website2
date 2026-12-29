/**
 * HOME CLIENT REVIEWS — ORBITAL RING CAROUSEL (ALL 16 VERIFIED REVIEWS)
 * Displays a 5-slot rotating orbital ring cycling smoothly across all 16 verified
 * TechBehemoths & Google reviews, plus Prev/Next controls and a complete 16-review
 * selector strip. Drives 7s SVG stroke progress bar, pauses on hover/hidden,
 * and respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  const REVIEWS = [
    {
      name: 'A.Pranav Yogidh',
      shortLabel: 'A.Pranav Yogidh',
      initials: 'PY',
      role: 'Pearl Housing · TechBehemoths (24 Nov 2026)',
      service: 'Web Development & SEO',
      quote:
        'Riyadvi transformed our Pearl Housing vision into a modern, responsive website with smooth navigation and clear project showcases.'
    },
    {
      name: 'Shiva srk',
      shortLabel: 'Shiva srk (Maple)',
      initials: 'SS',
      role: 'Owner, Maple Building Demolition · TechBehemoths (27 Nov 2026)',
      service: 'SMM & Digital Marketing',
      quote:
        'Their creative promotional content and ad campaigns boosted our brand visibility and generated consistent business enquiries.'
    },
    {
      name: 'Shiva srk',
      shortLabel: 'Shiva srk (SRK)',
      initials: 'SE',
      role: 'Owner, SRK Enterprises · TechBehemoths (27 Nov 2026)',
      service: 'Digital Marketing & B2B Lead Gen',
      quote:
        'Strategic social media promotions and reliable support that noticeably improved our online visibility and customer reach.'
    },
    {
      name: 'YOGESH S',
      shortLabel: 'YOGESH S',
      initials: 'YS',
      role: 'Iniva Return Gifts & Jute Bags · TechBehemoths (25 Nov 2026)',
      service: 'Digital Strategy & Marketing',
      quote:
        'Attractive promotional posts, engaging videos, and professional social media management that expanded our online reach.'
    },
    {
      name: 'Rajeswari Bhoopathy',
      shortLabel: 'Rajeswari Bhoopathy',
      initials: 'RB',
      role: 'Haso Technology - CRM Software · TechBehemoths (24 Nov 2026)',
      service: 'SMM, PPC & Lead Gen',
      quote:
        'They understood our goals clearly and strengthened our online presence with creative content, prompt support, and effective campaigns.'
    },
    {
      name: 'Murugesan',
      shortLabel: 'Murugesan',
      initials: 'MG',
      role: 'Owner, Turfon24 · TechBehemoths (24 Nov 2026)',
      service: 'Web Development',
      quote:
        'Delivered an attractive, responsive TurfOn24 website with smooth navigation and a clear booking experience for our customers.'
    },
    {
      name: 'Vara Lakshmi',
      shortLabel: 'Vara Lakshmi',
      initials: 'VL',
      role: 'Sivam Physio Care Center · TechBehemoths (24 Nov 2026)',
      service: 'SMM, PPC & Lead Gen',
      quote:
        'Targeted digital marketing and ad campaigns that improved our brand visibility and brought in quality patient enquiries.'
    },
    {
      name: 'Guru Kettavan',
      shortLabel: 'Guru Kettavan',
      initials: 'GK',
      role: 'Cube Dental Equipment · TechBehemoths (24 Nov 2026)',
      service: 'Web Development',
      quote:
        'Built a modern, mobile-friendly website with strong performance, clean structure, and responsive support throughout.'
    },
    {
      name: 'Aadvi Signature',
      shortLabel: 'Aadvi Signature',
      initials: 'AS',
      role: 'IFORU Garments · TechBehemoths (24 Nov 2026)',
      service: 'SMM & Digital Marketing',
      quote:
        'Consistent, creative social media posts and promotional videos that elevated our brand visibility and audience engagement.'
    },
    {
      name: 'Shanthi Sathiaseelan',
      shortLabel: 'Shanthi Sathiaseelan',
      initials: 'SH',
      role: 'D Fitness · TechBehemoths (24 Nov 2026)',
      service: 'Web Development',
      quote:
        'Turned our ideas into a modern, responsive website with clean design, smooth navigation, and great attention to detail.'
    },
    {
      name: 'VIJAY KARTHIKEYAN U',
      shortLabel: 'Vijay Karthikeyan U',
      initials: 'VK',
      role: 'Verified Client · TechBehemoths (23 Nov 2026)',
      service: 'Web Development',
      quote:
        'Delivered a clean, responsive healthcare website with smooth navigation and dedicated technical support across every device.'
    },
    {
      name: 'Kavita Sathiaseelan',
      shortLabel: 'Kavita Sathiaseelan',
      initials: 'KS',
      role: 'Verified Client · TechBehemoths (23 Nov 2026)',
      service: 'Web Design & Development',
      quote:
        'Clean, attractive website design with seamless desktop and mobile browsing, prompt feedback, and strong brand alignment.'
    },
    {
      name: 'Kavita',
      shortLabel: 'Kavita',
      initials: 'KV',
      role: 'Verified Client · TechBehemoths (09 Oct 2025)',
      service: 'WordPress & WooCommerce',
      quote:
        'Our WooCommerce revamp significantly improved site speed, user experience, and security with proactive technical support.'
    },
    {
      name: 'Deva Kumar',
      shortLabel: 'Deva Kumar',
      initials: 'DK',
      role: 'Founder-CEO, Riyadvi Software Technologies Pvt. Ltd. · TechBehemoths (30 Sep 2025)',
      service: 'Web, Mobile & Marketing',
      quote:
        'A versatile technology partner balancing technical excellence, user-friendly design, and transparent on-time delivery.'
    },
    {
      name: 'geetha lakshmi selvaraj',
      shortLabel: 'Geetha Lakshmi',
      initials: 'GL',
      role: 'Verified Client · Google Reviews (14 Dec 2026)',
      service: 'Web Development',
      quote:
        'Best website development company — they always focus on 100% customer satisfaction and reliable service.'
    },
    {
      name: 'Paramaguru Sriram (Guru)',
      shortLabel: 'Paramaguru Sriram',
      initials: 'PS',
      role: 'Verified Client · Google Reviews (14 Dec 2022)',
      service: 'AR / VR & App Design',
      quote:
        'Strongly recommend Riyadvi for skilled app design, responsive support, and strong expertise in AR & VR.'
    }
  ];

  const ORBIT_SLOTS = 5;
  const STEP_DEG = 360 / ORBIT_SLOTS; // 72deg per visible slot
  const DURATION_MS = 7000;
  const FADE_MS = 260;

  function wrapIdx(i) {
    return ((i % REVIEWS.length) + REVIEWS.length) % REVIEWS.length;
  }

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
    const prevBtn = document.getElementById('hrPrevBtn');
    const nextBtn = document.getElementById('hrNextBtn');
    const navCounter = document.getElementById('hrNavCounter');
    const directoryList = document.getElementById('hrDirectoryList');

    if (!section || !orbitRing || !quoteText) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIdx = 0;
    let activeSlot = 0;
    let ringAngleDeg = 0;
    let elapsedMs = 0;
    let lastTs = null;
    let inView = false;
    let hovered = false;
    let rafId = null;
    let fadeTimer = null;
    const slotButtons = [];
    const slotReviewIdx = new Array(ORBIT_SLOTS).fill(0);
    const directoryButtons = [];

    function setProgress(ratio) {
      if (!progressCircle) return;
      if (reducedMotion) {
        progressCircle.style.strokeDashoffset = '1000';
        return;
      }
      const clamped = Math.max(0, Math.min(1, ratio));
      progressCircle.style.strokeDashoffset = (1000 * (1 - clamped)).toFixed(2);
    }

    function applyReviewContent(item, idx) {
      quoteText.textContent = '\u201C' + item.quote + '\u201D';
      quoteText.classList.toggle('is-long', item.quote.length > 420);
      quoteText.classList.toggle('is-xl', item.quote.length > 750);
      if (authorName) authorName.textContent = item.name;
      if (authorMeta) authorMeta.textContent = item.role;
      if (serviceTag) serviceTag.textContent = item.service;
      if (sampleFlag) sampleFlag.hidden = true;
      if (navCounter) {
        navCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(REVIEWS.length).padStart(2, '0')}`;
      }
    }

    function syncOrbitSlots(targetIdx, targetSlot) {
      // Map the 5 visible ring slots around the active slot so adjacent slots hold
      // the previous/next reviews in the complete 16-review cycle.
      for (let s = 0; s < ORBIT_SLOTS; s++) {
        let rel = s - targetSlot;
        while (rel > 2) rel -= ORBIT_SLOTS;
        while (rel < -2) rel += ORBIT_SLOTS;
        const rIdx = wrapIdx(targetIdx + rel);
        slotReviewIdx[s] = rIdx;
        const rev = REVIEWS[rIdx];
        const btn = slotButtons[s];
        btn.textContent = rev.initials;
        btn.setAttribute('aria-label', `${rev.name} — ${rev.service}`);
        btn.setAttribute('aria-selected', String(s === targetSlot));
      }
    }

    function selectReview(nextIdx, animate, preferredSlot) {
      const target = wrapIdx(nextIdx);
      const prevIdx = activeIdx;
      const forward = wrapIdx(target - prevIdx) <= REVIEWS.length / 2;

      if (typeof preferredSlot === 'number') {
        activeSlot = preferredSlot;
      } else if (target !== prevIdx) {
        activeSlot = (activeSlot + (forward ? 1 : -1) + ORBIT_SLOTS) % ORBIT_SLOTS;
      }
      activeIdx = target;
      elapsedMs = 0;
      setProgress(0);

      // Rotate ring shortest-path so activeSlot lands at 3 o'clock (0deg)
      const targetMod = (((-activeSlot * STEP_DEG) % 360) + 360) % 360;
      const currentMod = ((ringAngleDeg % 360) + 360) % 360;
      let delta = targetMod - currentMod;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      ringAngleDeg += delta;

      orbitRing.style.setProperty('--hr-ring-rot', `${ringAngleDeg}deg`);
      syncOrbitSlots(activeIdx, activeSlot);

      directoryButtons.forEach((btn, idx) => {
        const isCurrent = idx === activeIdx;
        btn.setAttribute('aria-selected', String(isCurrent));
        btn.classList.toggle('is-active', isCurrent);
      });

      const item = REVIEWS[target];
      if (!animate || reducedMotion || !quoteStage) {
        if (quoteStage) quoteStage.classList.remove('is-changing');
        applyReviewContent(item, target);
        return;
      }

      if (fadeTimer) clearTimeout(fadeTimer);
      quoteStage.classList.add('is-changing');
      fadeTimer = window.setTimeout(() => {
        fadeTimer = null;
        applyReviewContent(item, target);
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

    // Build 5 evenly spaced avatar tab slots around the orbital ring
    const frag = document.createDocumentFragment();
    for (let s = 0; s < ORBIT_SLOTS; s++) {
      const arm = document.createElement('div');
      arm.className = 'hr-orbit-arm';
      arm.style.setProperty('--hr-base-deg', `${s * STEP_DEG}deg`);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hr-avatar-btn';
      btn.setAttribute('role', 'tab');

      btn.addEventListener('click', () => {
        const targetReview = slotReviewIdx[s];
        if (targetReview !== activeIdx) {
          selectReview(targetReview, true, s);
        } else {
          elapsedMs = 0;
          setProgress(0);
        }
        syncLoop();
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          selectReview(activeIdx + 1, true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          selectReview(activeIdx - 1, true);
        }
      });

      slotButtons.push(btn);
      arm.appendChild(btn);
      frag.appendChild(arm);
    }
    orbitRing.replaceChildren(frag);

    // Build complete 16-review selector directory strip
    if (directoryList) {
      const dFrag = document.createDocumentFragment();
      REVIEWS.forEach((rev, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'hr-dir-pill';
        pill.setAttribute('role', 'tab');
        pill.setAttribute('aria-selected', String(idx === 0));
        pill.innerHTML = `<span class="hr-dir-num">${String(idx + 1).padStart(2, '0')}</span><span class="hr-dir-name"></span>`;
        pill.querySelector('.hr-dir-name').textContent = rev.shortLabel || rev.name;

        pill.addEventListener('click', () => {
          if (idx !== activeIdx) {
            selectReview(idx, true);
          } else {
            elapsedMs = 0;
            setProgress(0);
          }
          syncLoop();
        });

        directoryButtons.push(pill);
        dFrag.appendChild(pill);
      });
      directoryList.replaceChildren(dFrag);
    }

    const onPrev = () => {
      selectReview(activeIdx - 1, true);
      syncLoop();
    };
    const onNext = () => {
      selectReview(activeIdx + 1, true);
      syncLoop();
    };
    if (prevBtn) prevBtn.addEventListener('click', onPrev);
    if (nextBtn) nextBtn.addEventListener('click', onNext);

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
    if (directoryList) {
      directoryList.addEventListener('mouseenter', onEnter);
      directoryList.addEventListener('mouseleave', onLeave);
    }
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

    selectReview(0, false, 0);
    syncLoop();

    window.addEventListener(
      'pagehide',
      () => {
        stopLoop();
        if (fadeTimer) clearTimeout(fadeTimer);
        if (io) io.disconnect();
        if (prevBtn) prevBtn.removeEventListener('click', onPrev);
        if (nextBtn) nextBtn.removeEventListener('click', onNext);
        hoverTarget.removeEventListener('mouseenter', onEnter);
        hoverTarget.removeEventListener('mouseleave', onLeave);
        if (directoryList) {
          directoryList.removeEventListener('mouseenter', onEnter);
          directoryList.removeEventListener('mouseleave', onLeave);
        }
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
