/**
 * RIYADVI GUARDIAN — EXPANDED SECTIONS ENGINE
 * Powers the interactive Guardian Intelligence Dashboard (clearly labeled
 * illustrative demo data), animated SVG gauges & chart tooltips, number counters,
 * 5-stage Response System timeline draw, scroll reveals, and closing CTA particles.
 */
(function () {
  'use strict';

  const DEMO_RANGES = {
    '7d': {
      score: 91,
      caption: 'Sample 7-day operational readiness index across digital channels.',
      kpis: [
        { name: 'Digital Health', value: 94, status: 'Optimal', color: 'green' },
        { name: 'Lead Performance', value: 88, status: 'Steady', color: 'gold' },
        { name: 'Conversion Rate', value: 76, status: 'Improving', color: 'cyan' },
        { name: 'Security Status', value: 98, status: 'Protected', color: 'green' },
        { name: 'Customer Engagement', value: 85, status: 'Active', color: 'gold' },
        { name: 'Growth Score', value: 89, status: 'On Track', color: 'gold' }
      ],
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      points: [68, 72, 74, 81, 79, 86, 91],
      activities: [
        { color: 'green', text: 'Sample: Core site availability check passed', time: '2m ago' },
        { color: 'gold', text: 'Sample: Enquiry routing latency reduced', time: '38m ago' },
        { color: 'cyan', text: 'Sample: Mobile checkout flow benchmarked', time: '2h ago' },
        { color: 'green', text: 'Sample: SSL & backup snapshot verified', time: '6h ago' }
      ]
    },
    '30d': {
      score: 94,
      caption: 'Sample 30-day composite index illustrating steady monitoring & optimization.',
      kpis: [
        { name: 'Digital Health', value: 96, status: 'Optimal', color: 'green' },
        { name: 'Lead Performance', value: 92, status: 'Strong', color: 'gold' },
        { name: 'Conversion Rate', value: 82, status: 'Trending Up', color: 'cyan' },
        { name: 'Security Status', value: 99, status: 'Hardened', color: 'green' },
        { name: 'Customer Engagement', value: 89, status: 'Healthy', color: 'gold' },
        { name: 'Growth Score', value: 93, status: 'Accelerating', color: 'gold' }
      ],
      labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
      points: [74, 80, 88, 94],
      activities: [
        { color: 'gold', text: 'Sample: High-intent landing page refined', time: '1d ago' },
        { color: 'green', text: 'Sample: Zero critical downtime alerts recorded', time: '3d ago' },
        { color: 'cyan', text: 'Sample: Funnel drop-off stage flagged & improved', time: '6d ago' },
        { color: 'gold', text: 'Sample: Follow-up automation cadence tuned', time: '12d ago' }
      ]
    },
    '90d': {
      score: 96,
      caption: 'Sample 90-day trajectory demonstrating iterative Guardian improvement.',
      kpis: [
        { name: 'Digital Health', value: 97, status: 'Optimal', color: 'green' },
        { name: 'Lead Performance', value: 95, status: 'Strong', color: 'gold' },
        { name: 'Conversion Rate', value: 86, status: 'Sustained', color: 'cyan' },
        { name: 'Security Status', value: 99, status: 'Hardened', color: 'green' },
        { name: 'Customer Engagement', value: 92, status: 'Growing', color: 'gold' },
        { name: 'Growth Score', value: 96, status: 'Leading', color: 'gold' }
      ],
      labels: ['M1', 'M2', 'M3'],
      points: [71, 85, 96],
      activities: [
        { color: 'green', text: 'Sample: Quarterly security hygiene review signed off', time: '2d ago' },
        { color: 'gold', text: 'Sample: Campaign attribution aligned to CRM', time: '2w ago' },
        { color: 'cyan', text: 'Sample: Page speed optimization milestone reached', time: '5w ago' },
        { color: 'gold', text: 'Sample: Retention dashboard rolled out to team', time: '8w ago' }
      ]
    }
  };

  const RING_CIRCUMFERENCE_MAIN = 2 * Math.PI * 84; // r=84
  const RING_CIRCUMFERENCE_MINI = 2 * Math.PI * 24; // r=24

  function animateNumber(el, from, to, duration, reduced) {
    if (!el) return;
    if (reduced || duration <= 0) {
      el.textContent = String(to);
      return;
    }
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(from + (to - from) * eased));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderChart(svgEl, labelsEl, tooltipEl, dataset) {
    if (!svgEl || !labelsEl) return;
    const W = 560;
    const H = 175;
    const padX = 20;
    const padTop = 18;
    const padBottom = 16;
    const minV = 55;
    const maxV = 100;
    const pts = dataset.points;
    const stepX = (W - padX * 2) / Math.max(1, pts.length - 1);

    const coords = pts.map((val, i) => ({
      x: padX + i * stepX,
      y: padTop + ((maxV - val) / (maxV - minV)) * (H - padTop - padBottom),
      val,
      label: dataset.labels[i]
    }));

    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
    const areaPath =
      `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${H - padBottom} L ${coords[0].x.toFixed(1)} ${H - padBottom} Z`;

    const gridLines = [60, 75, 90, 100]
      .map((gv) => {
        const y = padTop + ((maxV - gv) / (maxV - minV)) * (H - padTop - padBottom);
        return `<line x1="${padX}" y1="${y.toFixed(1)}" x2="${W - padX}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 5" />`;
      })
      .join('');

    const dots = coords
      .map(
        (c, i) =>
          `<circle class="ge-chart-dot" data-idx="${i}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="5" fill="#0b0c12" stroke="#D9AE50" stroke-width="2.2" style="cursor:pointer;" />` +
          `<circle class="ge-chart-hit" data-idx="${i}" cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="16" fill="transparent" style="cursor:pointer;" />`
      )
      .join('');

    svgEl.innerHTML =
      `<defs>` +
      `<linearGradient id="geAreaGrad" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0%" stop-color="rgba(217, 174, 80, 0.34)" />` +
      `<stop offset="100%" stop-color="rgba(217, 174, 80, 0.0)" />` +
      `</linearGradient>` +
      `<linearGradient id="geLineGrad" x1="0" y1="0" x2="1" y2="0">` +
      `<stop offset="0%" stop-color="#D9AE50" />` +
      `<stop offset="100%" stop-color="#61DAFB" />` +
      `</linearGradient>` +
      `</defs>` +
      gridLines +
      `<path d="${areaPath}" fill="url(#geAreaGrad)" />` +
      `<path d="${linePath}" fill="none" stroke="url(#geLineGrad)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />` +
      dots;

    labelsEl.replaceChildren(
      ...dataset.labels.map((lbl) => {
        const span = document.createElement('span');
        span.textContent = lbl;
        return span;
      })
    );

    if (tooltipEl) {
      svgEl.querySelectorAll('.ge-chart-hit, .ge-chart-dot').forEach((hit) => {
        hit.addEventListener('mouseenter', () => {
          const i = Number(hit.getAttribute('data-idx'));
          const pt = coords[i];
          if (!pt) return;
          tooltipEl.textContent = `${pt.label}: ${pt.val} / 100 (Demo)`;
          tooltipEl.style.left = `${(pt.x / W) * 100}%`;
          tooltipEl.style.top = `${(pt.y / H) * 100}%`;
          tooltipEl.classList.add('is-visible');
        });
        hit.addEventListener('mouseleave', () => {
          tooltipEl.classList.remove('is-visible');
        });
      });
    }
  }

  function initGuardianExpansion() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scoreArc = document.getElementById('geScoreArc');
    const scoreVal = document.getElementById('geScoreVal');
    const scoreCaption = document.getElementById('geScoreCaption');
    const kpisGrid = document.getElementById('geKpisGrid');
    const chartSvg = document.getElementById('geChartSvg');
    const chartLabels = document.getElementById('geChartLabels');
    const chartTooltip = document.getElementById('geChartTooltip');
    const activityList = document.getElementById('geActivityList');
    const rangeBtns = Array.from(document.querySelectorAll('.ge-range-btn'));
    const timelineEl = document.getElementById('geResponseTimeline');
    const dashEl = document.getElementById('guardianDashboard');

    let currentRange = '30d';
    let dashboardAnimated = false;

    function buildKpiTiles(kpis) {
      if (!kpisGrid) return;
      const frag = document.createDocumentFragment();
      kpis.forEach((k) => {
        const tile = document.createElement('div');
        tile.className = 'ge-kpi-tile';
        const offset = RING_CIRCUMFERENCE_MINI * (1 - (dashboardAnimated || reduced ? k.value / 100 : 0));
        tile.innerHTML =
          `<div class="ge-mini-ring" aria-hidden="true">` +
          `<svg viewBox="0 0 58 58">` +
          `<circle class="ge-mini-track" cx="29" cy="29" r="24" />` +
          `<circle class="ge-mini-arc ge-mini-arc--${k.color}" cx="29" cy="29" r="24" stroke-dasharray="${RING_CIRCUMFERENCE_MINI.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" data-target="${k.value}" />` +
          `</svg>` +
          `<span class="ge-mini-val" data-target="${k.value}">${dashboardAnimated || reduced ? k.value : 0}</span>` +
          `</div>` +
          `<div class="ge-kpi-meta">` +
          `<span class="ge-kpi-name">${k.name}</span>` +
          `<span class="ge-kpi-status"><span class="ge-dot ge-dot--${k.color}" aria-hidden="true"></span><span>${k.status}</span></span>` +
          `</div>`;
        frag.appendChild(tile);
      });
      kpisGrid.replaceChildren(frag);
    }

    function applyRange(key, animate) {
      const ds = DEMO_RANGES[key];
      if (!ds) return;
      currentRange = key;

      rangeBtns.forEach((btn) => {
        const act = btn.getAttribute('data-range') === key;
        btn.classList.toggle('active', act);
        btn.setAttribute('aria-pressed', String(act));
      });

      if (scoreCaption) scoreCaption.textContent = ds.caption;

      if (scoreArc) {
        scoreArc.setAttribute('stroke-dasharray', RING_CIRCUMFERENCE_MAIN.toFixed(1));
        const targetOff = RING_CIRCUMFERENCE_MAIN * (1 - ds.score / 100);
        if (animate && !reduced) {
          requestAnimationFrame(() => {
            scoreArc.style.strokeDashoffset = targetOff.toFixed(1);
          });
        } else {
          scoreArc.style.strokeDashoffset = targetOff.toFixed(1);
        }
      }

      if (scoreVal) {
        const from = animate && !reduced ? Number(scoreVal.textContent) || 0 : ds.score;
        animateNumber(scoreVal, from, ds.score, 900, !animate || reduced);
      }

      buildKpiTiles(ds.kpis);
      if (animate && !reduced && kpisGrid) {
        requestAnimationFrame(() => {
          kpisGrid.querySelectorAll('.ge-mini-arc').forEach((arc) => {
            const val = Number(arc.getAttribute('data-target')) || 0;
            arc.style.strokeDashoffset = (RING_CIRCUMFERENCE_MINI * (1 - val / 100)).toFixed(1);
          });
          kpisGrid.querySelectorAll('.ge-mini-val').forEach((numEl) => {
            animateNumber(numEl, 0, Number(numEl.getAttribute('data-target')) || 0, 850, false);
          });
        });
      }

      renderChart(chartSvg, chartLabels, chartTooltip, ds);

      if (activityList) {
        activityList.replaceChildren(
          ...ds.activities.map((a) => {
            const li = document.createElement('li');
            li.className = 'ge-activity-item';
            li.innerHTML =
              `<span class="ge-dot ge-dot--${a.color} ge-activity-dot" aria-hidden="true"></span>` +
              `<span class="ge-activity-text">${a.text}</span>` +
              `<span class="ge-activity-time">${a.time}</span>`;
            return li;
          })
        );
      }
    }

    rangeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-range');
        if (key && key !== currentRange) {
          dashboardAnimated = true;
          applyRange(key, true);
        }
      });
    });

    // Initial render
    if (scoreArc) {
      scoreArc.setAttribute('stroke-dasharray', RING_CIRCUMFERENCE_MAIN.toFixed(1));
      scoreArc.style.strokeDashoffset = reduced
        ? (RING_CIRCUMFERENCE_MAIN * (1 - DEMO_RANGES[currentRange].score / 100)).toFixed(1)
        : RING_CIRCUMFERENCE_MAIN.toFixed(1);
    }
    applyRange(currentRange, false);

    // Subtle animated gold particles inside closing CTA
    const ctaParticles = document.getElementById('geCtaParticles');
    if (ctaParticles && !reduced) {
      const specs = [
        { x: '8%', start: '12%', size: '3px', dur: '7.2s', delay: '0s', drift: '18px' },
        { x: '18%', start: '8%', size: '2.5px', dur: '8.4s', delay: '1.2s', drift: '-14px' },
        { x: '29%', start: '16%', size: '3px', dur: '6.8s', delay: '2.4s', drift: '12px' },
        { x: '43%', start: '6%', size: '2px', dur: '7.8s', delay: '0.8s', drift: '-10px' },
        { x: '58%', start: '14%', size: '3.5px', dur: '8.1s', delay: '1.9s', drift: '14px' },
        { x: '72%', start: '10%', size: '2.5px', dur: '6.6s', delay: '3.1s', drift: '-16px' },
        { x: '83%', start: '18%', size: '3px', dur: '7.6s', delay: '0.4s', drift: '10px' },
        { x: '91%', start: '8%', size: '2px', dur: '8.8s', delay: '2.7s', drift: '-12px' }
      ];
      const frag = document.createDocumentFragment();
      specs.forEach((p) => {
        const dot = document.createElement('span');
        dot.className = 'ge-cta-particle';
        dot.style.setProperty('--cp-x', p.x);
        dot.style.setProperty('--cp-start', p.start);
        dot.style.setProperty('--cp-size', p.size);
        dot.style.setProperty('--cp-dur', p.dur);
        dot.style.setProperty('--cp-delay', p.delay);
        dot.style.setProperty('--cp-drift', p.drift);
        frag.appendChild(dot);
      });
      ctaParticles.replaceChildren(frag);
    }

    // Scroll-triggered reveals, dashboard counter trigger & timeline line draw
    const reveals = Array.from(document.querySelectorAll('.ge-reveal'));
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-revealed'));
      if (timelineEl) timelineEl.classList.add('is-animated');
      dashboardAnimated = true;
      applyRange(currentRange, false);
      return;
    }

    document.documentElement.classList.add('ge-reveal-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('is-revealed');
          if (el.id === 'geResponseTimeline') {
            el.classList.add('is-animated');
          }
          if (el.id === 'guardianDashboard' && !dashboardAnimated) {
            dashboardAnimated = true;
            applyRange(currentRange, true);
          }
          io.unobserve(el);
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => io.observe(el));
    if (timelineEl) io.observe(timelineEl);
    if (dashEl) io.observe(dashEl);

    window.addEventListener(
      'pagehide',
      () => {
        io.disconnect();
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGuardianExpansion);
  } else {
    initGuardianExpansion();
  }
})();
