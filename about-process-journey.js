/**
 * ABOUT US — THE 6-STEP RIYADVI ENGINEERING PROCESS
 * Scroll-driven progression along the S-curve SVG path + click selection support.
 */
(function () {
  'use strict';

  const PROCESS_STEPS = [
    {
      num: '01',
      name: 'Discover',
      summary: 'Goals, users, constraints.',
      description:
        'We start with your goals, your users and the limits we have to work within, before anything is drawn.',
      youGet: 'goals brief, user research notes, constraints list.',
      side: 'left',
      yPct: '25.6098%', // y = 420 on 1640
      pathFraction: 0.0829
    },
    {
      num: '02',
      name: 'Strategize',
      summary: 'Roadmap, scope, stack.',
      description:
        'Findings become a plan: what we build first, what waits, and the stack that fits.',
      youGet: 'roadmap, scope document, tech stack.',
      side: 'right',
      yPct: '37.8049%', // y = 620 on 1640
      pathFraction: 0.2486
    },
    {
      num: '03',
      name: 'Design',
      summary: 'Flows, UI, prototype.',
      description:
        'Flows and screens are designed and tested as a clickable prototype before engineering starts.',
      youGet: 'wireframes, UI kit, clickable prototype.',
      side: 'left',
      yPct: '50%', // y = 820 on 1640
      pathFraction: 0.4143
    },
    {
      num: '04',
      name: 'Build',
      summary: 'Code, tested in sprints.',
      description:
        'Clean, tested code delivered in short sprints that you can review as we go.',
      youGet: 'frontend, backend, QA.',
      side: 'right',
      yPct: '62.1951%', // y = 1020 on 1640
      pathFraction: 0.58
    },
    {
      num: '05',
      name: 'Launch',
      summary: 'Deploy and hand over.',
      description:
        'We deploy, watch the first days live and hand everything over properly.',
      youGet: 'deployment, monitoring, handover notes.',
      side: 'left',
      yPct: '74.3902%', // y = 1220 on 1640
      pathFraction: 0.7458
    },
    {
      num: '06',
      name: 'Grow',
      summary: 'Measure and iterate.',
      description:
        'We measure real usage, learn from it and keep improving the system after launch.',
      youGet: 'analytics setup, iteration plan, ongoing support.',
      side: 'right',
      yPct: '86.5854%', // y = 1420 on 1640
      pathFraction: 0.9115
    }
  ];

  function initSixStepProcess() {
    const sectionEl = document.getElementById('timelineProcessBox');
    const listEl = document.getElementById('rpStepsList');
    const progressPath = document.getElementById('rpPathProgress');
    if (!sectionEl || !listEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIndex = 0;
    let manualOverrideScrollY = null;
    let stInstance = null;
    let rafPending = false;
    const buttonRefs = [];
    const nodeRefs = [];

    function applyVisualState(stepIdx, pathFraction, scrubMode) {
      if (stepIdx !== activeIndex) {
        activeIndex = stepIdx;
        buttonRefs.forEach((btn, i) => {
          const isActive = i === stepIdx;
          const isPassed = i < stepIdx;
          btn.setAttribute('aria-pressed', String(isActive));
          btn.classList.toggle('is-passed', isPassed);
        });
      }

      if (progressPath) {
        progressPath.classList.toggle('is-scrubbing', Boolean(scrubMode) && !reducedMotion);
        const clamped = Math.max(0.0829, Math.min(1, pathFraction));
        progressPath.style.strokeDashoffset = (1000 * (1 - clamped)).toFixed(2);
      }

      const vRatio = Math.max(0.04, Math.min(1, (pathFraction - 0.0829) / (1 - 0.0829)));
      listEl.style.setProperty('--rp-v-progress', vRatio.toFixed(4));
    }

    function syncFromScroll() {
      if (manualOverrideScrollY !== null) {
        if (Math.abs((window.scrollY || 0) - manualOverrideScrollY) < 36) {
          return;
        }
        manualOverrideScrollY = null;
      }

      const triggerY = window.innerHeight * 0.56;
      const nodeYs = nodeRefs.map((node) => {
        const r = node.getBoundingClientRect();
        return (r.top + r.bottom) / 2;
      });

      // Step 01 active until scrolled past Step 01 node center
      if (triggerY <= nodeYs[0]) {
        applyVisualState(0, PROCESS_STEPS[0].pathFraction, true);
        return;
      }

      // Compute continuous fraction interpolated directly between adjacent node positions
      let fraction = PROCESS_STEPS[0].pathFraction;
      let nextActive = 0;

      for (let i = 0; i < PROCESS_STEPS.length; i++) {
        if (nodeYs[i] <= triggerY + 18) {
          nextActive = i;
        }
      }

      let foundSegment = false;
      for (let i = 0; i < PROCESS_STEPS.length - 1; i++) {
        if (triggerY <= nodeYs[i + 1]) {
          const span = Math.max(1, nodeYs[i + 1] - nodeYs[i]);
          const t = Math.max(0, Math.min(1, (triggerY - nodeYs[i]) / span));
          const fStart = PROCESS_STEPS[i].pathFraction;
          const fEnd = PROCESS_STEPS[i + 1].pathFraction;
          fraction = fStart + t * (fEnd - fStart);
          foundSegment = true;
          break;
        }
      }

      if (!foundSegment) {
        const tailSpan = Math.max(80, sectionEl.querySelector('.rp-canvas').getBoundingClientRect().height * 0.08);
        const tailT = Math.max(0, Math.min(1, (triggerY - nodeYs[5]) / tailSpan));
        fraction = PROCESS_STEPS[5].pathFraction + tailT * (1 - PROCESS_STEPS[5].pathFraction);
      }

      applyVisualState(nextActive, fraction, true);
    }

    function scheduleScrollSync() {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        syncFromScroll();
      });
    }

    // Render ordered interactive steps + mobile vertical progress element
    const fragment = document.createDocumentFragment();

    const vProgressEl = document.createElement('span');
    vProgressEl.className = 'rp-vertical-progress';
    vProgressEl.setAttribute('aria-hidden', 'true');
    fragment.appendChild(vProgressEl);

    PROCESS_STEPS.forEach((step, idx) => {
      const li = document.createElement('li');
      li.className = 'rp-step-item';
      li.setAttribute('data-side', step.side);
      li.style.setProperty('--rp-y', step.yPct);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rp-step-btn';
      btn.setAttribute('aria-pressed', String(idx === 0));

      const node = document.createElement('span');
      node.className = 'rp-node';
      node.setAttribute('aria-hidden', 'true');
      const core = document.createElement('span');
      core.className = 'rp-node-core';
      node.appendChild(core);

      const copy = document.createElement('span');
      copy.className = 'rp-step-copy';

      const numEl = document.createElement('span');
      numEl.className = 'rp-step-num';
      numEl.textContent = step.num;

      const nameEl = document.createElement('span');
      nameEl.className = 'rp-step-name';
      nameEl.textContent = step.name;

      const summaryEl = document.createElement('span');
      summaryEl.className = 'rp-step-summary';
      summaryEl.textContent = step.summary;

      const detailsEl = document.createElement('span');
      detailsEl.className = 'rp-step-details';

      const descEl = document.createElement('span');
      descEl.className = 'rp-step-desc';
      descEl.textContent = step.description;

      const delivEl = document.createElement('span');
      delivEl.className = 'rp-step-deliverable';
      delivEl.textContent = 'You get: ' + step.youGet;

      detailsEl.appendChild(descEl);
      detailsEl.appendChild(delivEl);

      copy.appendChild(numEl);
      copy.appendChild(nameEl);
      copy.appendChild(summaryEl);
      copy.appendChild(detailsEl);

      btn.appendChild(node);
      btn.appendChild(copy);
      btn.addEventListener('click', () => {
        manualOverrideScrollY = window.scrollY || 0;
        applyVisualState(idx, PROCESS_STEPS[idx].pathFraction, false);
      });

      buttonRefs.push(btn);
      nodeRefs.push(node);
      li.appendChild(btn);
      fragment.appendChild(li);
    });

    listEl.replaceChildren(fragment);

    // Initialize default Step 01 and hook scroll updates
    applyVisualState(0, PROCESS_STEPS[0].pathFraction, false);

    if (typeof ScrollTrigger !== 'undefined') {
      stInstance = ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: scheduleScrollSync
      });
    }

    window.addEventListener('scroll', scheduleScrollSync, { passive: true });
    window.addEventListener('resize', scheduleScrollSync, { passive: true });
    syncFromScroll();

    window.addEventListener(
      'pagehide',
      () => {
        if (stInstance) stInstance.kill();
        window.removeEventListener('scroll', scheduleScrollSync);
        window.removeEventListener('resize', scheduleScrollSync);
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSixStepProcess);
  } else {
    initSixStepProcess();
  }
})();
