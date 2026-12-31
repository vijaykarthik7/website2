/**
 * SECTION 1 — BEHIND THE BUILD (#behindTheBuild)
 * 6-stage scroll-driven product construction of the fictional FORMA website.
 * Uses GSAP ScrollTrigger pinning on desktop (> 980px) with continuous
 * geometry/transform interpolation, bidirectional scrubbing, and clickable stages.
 */
(function () {
  'use strict';

  const STAGES = [
    {
      num: '01',
      name: 'Requirement Gathering',
      badge: 'STAGE 01 · BRIEF & PLAN',
      desc: 'Business goals, customer journeys, and product catalog requirements are captured and structured into a clear build roadmap.'
    },
    {
      num: '02',
      name: 'UI/UX Design',
      badge: 'STAGE 02 · WIREFRAME → UI',
      desc: 'The project plan evolves into wireframes and progressively takes shape as the FORMA interface with typography, furniture visuals, and navigation.'
    },
    {
      num: '03',
      name: 'Development',
      badge: 'STAGE 03 · COMPONENT BUILD',
      desc: 'Designed layouts are engineered into responsive, interactive components with clean semantic markup and modular styling.'
    },
    {
      num: '04',
      name: 'Backend Integration',
      badge: 'STAGE 04 · SERVER, API & DB',
      desc: 'The storefront connects to application servers, APIs, and databases so enquiries and catalog data flow reliably.'
    },
    {
      num: '05',
      name: 'Testing',
      badge: 'STAGE 05 · FUNCTIONAL & QA',
      desc: 'Desktop and mobile views undergo functional, responsive, and form validation checks before release.'
    },
    {
      num: '06',
      name: 'Deployment',
      badge: 'STAGE 06 · LIVE LAUNCH',
      desc: 'The completed FORMA website launches across desktop and mobile devices, ready for real visitors.'
    }
  ];

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp01(t);
  }

  function seg(p, start, end) {
    return clamp01((p - start) / Math.max(0.0001, end - start));
  }

  function initBehindTheBuild() {
    const section = document.getElementById('behindTheBuild');
    const pinStage = document.getElementById('btbPinStage');
    const timelineEl = document.getElementById('btbTimeline');
    const descEl = document.getElementById('btbStageDesc');
    const pillEl = document.getElementById('btbStagePill');
    const progressEl = document.getElementById('btbProgressFill');
    const briefLayer = document.getElementById('btbBriefLayer');
    const formaWrap = document.getElementById('btbFormaWrap');
    const formaDesktop = document.getElementById('btbFormaDesktop');
    const formaMobile = document.getElementById('btbFormaMobile');
    const codeDrawer = document.getElementById('btbCodeDrawer');
    const backendBar = document.getElementById('btbBackendBar');
    const packet1 = document.getElementById('btbPacket1');
    const packet2 = document.getElementById('btbPacket2');
    const qaOverlay = document.getElementById('btbQaOverlay');
    const qaChecks = Array.from(document.querySelectorAll('.btb-qa-check'));

    if (!section || !timelineEl || !formaDesktop) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepButtons = [];

    // Render 6-stage vertical timeline buttons
    const frag = document.createDocumentFragment();
    STAGES.forEach((st, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btb-step-btn';
      btn.setAttribute('aria-pressed', String(idx === 0));
      btn.innerHTML =
        `<span class="btb-step-num">${st.num}</span>` +
        `<span class="btb-step-name">${st.name}</span>` +
        `<span class="btb-step-status">ACTIVE</span>`;
      btn.addEventListener('click', () => navigateToStage(idx));
      stepButtons.push(btn);
      li.appendChild(btn);
      frag.appendChild(li);
    });
    timelineEl.replaceChildren(frag);

    let activeStageIdx = -1;
    let stInstance = null;
    let currentProgress = reducedMotion ? 1 : 0;

    function updateTextForStage(idx) {
      if (idx === activeStageIdx) return;
      activeStageIdx = idx;
      const st = STAGES[idx];
      if (descEl) descEl.textContent = st.desc;
      if (pillEl) pillEl.textContent = st.badge;
      stepButtons.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === idx);
        btn.classList.toggle('is-done', i < idx);
        btn.setAttribute('aria-pressed', String(i === idx));
      });
    }

    function applyProgress(rawP) {
      const p = clamp01(rawP);
      currentProgress = p;

      if (progressEl) {
        progressEl.style.transform = `scaleX(${Math.max(0.04, p).toFixed(4)})`;
      }

      const stageIdx = Math.min(5, Math.floor(p * 5.999));
      updateTextForStage(stageIdx);

      // Continuous geometry & transform interpolation across the 6 stages:
      // Stage 1 (0.00 - 0.16): Brief cards organize and compress into Stage 2 wireframe
      const briefOut = seg(p, 0.12, 0.22);
      if (briefLayer) {
        briefLayer.style.opacity = (1 - briefOut).toFixed(3);
        briefLayer.style.transform = `translate3d(0, ${(-briefOut * 26).toFixed(1)}px, 0) scale(${lerp(1, 0.9, briefOut).toFixed(3)})`;
      }

      // Stage 2 (0.14 - 0.34): Wireframe morphs into finished FORMA UI
      const formaIn = seg(p, 0.12, 0.24);
      if (formaWrap) {
        formaWrap.style.opacity = formaIn.toFixed(3);
        formaWrap.style.transform = `translate3d(0, ${((1 - formaIn) * 24).toFixed(1)}px, 0) scale(${lerp(0.94, 1, formaIn).toFixed(3)})`;
      }
      formaDesktop.classList.toggle('is-wireframe', p < 0.26);

      // Stage 3 (0.32 - 0.52): Code editor slides in and exits before backend
      const codeIn = seg(p, 0.32, 0.40);
      const codeOut = seg(p, 0.48, 0.55);
      const codeVis = codeIn * (1 - codeOut);
      if (codeDrawer) {
        codeDrawer.style.opacity = codeVis.toFixed(3);
        codeDrawer.style.transform = `translate3d(${lerp(36, 0, codeIn) + codeOut * 36}px, 0, 0)`;
      }

      // Stage 4 (0.50 - 0.70): Backend nodes & animated data packets traveling between UI & DB
      const beIn = seg(p, 0.50, 0.58);
      const beOut = seg(p, 0.68, 0.75);
      const beVis = beIn * (1 - beOut);
      if (backendBar) {
        backendBar.style.opacity = beVis.toFixed(3);
        backendBar.style.transform = `translate3d(0, ${((1 - beVis) * 14).toFixed(1)}px, 0)`;
      }
      if (packet1 && packet2) {
        const travel = (p * 12) % 1;
        const travel2 = ((p * 12) + 0.5) % 1;
        packet1.style.left = `${(travel * 100).toFixed(1)}%`;
        packet2.style.left = `${((1 - travel2) * 100).toFixed(1)}%`;
      }

      // Stage 5 (0.68 - 0.86): Mobile preview slides in + QA checks complete
      const mobIn = seg(p, 0.68, 0.78);
      if (formaMobile) {
        formaMobile.style.opacity = mobIn.toFixed(3);
        formaMobile.style.transform = `translate3d(${((1 - mobIn) * 32).toFixed(1)}px, 0, 0)`;
      }
      const qaIn = seg(p, 0.70, 0.76);
      const qaOut = seg(p, 0.84, 0.90);
      const qaVis = qaIn * (1 - qaOut);
      if (qaOverlay) {
        qaOverlay.style.opacity = qaVis.toFixed(3);
        qaOverlay.style.transform = `translate3d(0, ${((1 - qaVis) * 16).toFixed(1)}px, 0)`;
      }
      qaChecks.forEach((chk, i) => {
        const threshold = 0.73 + i * 0.035;
        chk.textContent = p >= threshold ? '✓' : '•';
      });
    }

    function navigateToStage(idx) {
      const targetP = idx === 5 ? 0.96 : (idx + 0.5) / 6;
      if (stInstance && window.innerWidth > 980) {
        const targetY = stInstance.start + (stInstance.end - stInstance.start) * targetP;
        if (window.lenis && typeof window.lenis.scrollTo === 'function') {
          window.lenis.scrollTo(targetY, { duration: 0.75 });
        } else {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      } else {
        applyProgress(targetP);
      }
    }

    function setupScrollTrigger() {
      if (reducedMotion) {
        applyProgress(1);
        return;
      }
      if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && window.innerWidth > 980 && pinStage) {
        gsap.registerPlugin(ScrollTrigger);
        stInstance = ScrollTrigger.create({
          trigger: section,
          pin: pinStage,
          start: 'top top',
          end: '+=2400',
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress)
        });
        applyProgress(stInstance.progress || 0);
      } else {
        applyProgress(0.18);
      }
    }

    setupScrollTrigger();
    window.addEventListener('resize', () => {
      if (stInstance) {
        ScrollTrigger.refresh();
      } else {
        applyProgress(currentProgress);
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBehindTheBuild);
  } else {
    initBehindTheBuild();
  }
})();
