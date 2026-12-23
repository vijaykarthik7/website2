/**
 * RIYADVI HOME — INDUSTRY FOCUS ("SKYLINE")
 * Standalone component. Every floor = 5% of work (10% = 2 floors, 15% = 3 floors).
 * Single editable data array. Zero scroll listeners.
 */
(function () {
  'use strict';

  // Edit industry focus items here (percent must be a multiple of 5 for whole floors).
  const INDUSTRY_FOCUS_DATA = [
    { name: 'Consumer products & services', percent: 15 },
    { name: 'Real estate', percent: 15 },
    { name: 'Business services', percent: 10 },
    { name: 'Dental', percent: 10 },
    { name: 'Education', percent: 10 },
    { name: 'Health Care & Medical', percent: 10 },
    { name: 'Hospitality & leisure', percent: 10 },
    { name: 'Manufacturing', percent: 10 },
    { name: 'Other industries', percent: 10 }
  ];

  function initIndustryFocus() {
    const grid = document.getElementById('ifGrid');
    if (!grid) return;

    grid.innerHTML = INDUSTRY_FOCUS_DATA.map((item, idx) => {
      const floorCount = Math.max(1, Math.round(item.percent / 5));
      const floors = Array.from({ length: floorCount }, (_, j) => `
        <span class="if-floor" style="--j:${j};" aria-hidden="true">
          <span class="if-win" aria-hidden="true"></span>
          <span class="if-win" aria-hidden="true"></span>
          <span class="if-win" aria-hidden="true"></span>
        </span>
      `).join('');
      const label = `${item.name}, ${item.percent}%`;

      return `
        <button type="button" class="if-col" data-if-idx="${idx}" style="--fx-delay:${idx * 55}ms;" aria-label="${label}" aria-pressed="false">
          <span class="if-stack" aria-hidden="true">${floors}</span>
          <span class="if-pct">${item.percent}%</span>
          <span class="if-name">${item.name}</span>
        </button>
      `;
    }).join('');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      grid.classList.add('fx-reveal-ready');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            grid.classList.add('is-fx-in');
            setTimeout(() => grid.classList.remove('fx-reveal-ready', 'is-fx-in'), 1200);
            io.disconnect();
          }
        });
      }, { threshold: 0.12 });
      io.observe(grid);
    }

    const cols = Array.from(grid.querySelectorAll('.if-col'));
    let activeIdx = null;

    function setActive(idx) {
      activeIdx = idx;
      grid.classList.toggle('has-active', idx !== null);
      cols.forEach((col, i) => {
        const isAct = i === idx;
        col.classList.toggle('is-active', isAct);
        col.setAttribute('aria-pressed', String(isAct));
      });
    }

    cols.forEach((col, idx) => {
      col.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') setActive(idx);
      });
      col.addEventListener('focus', () => setActive(idx));
      col.addEventListener('click', () => {
        setActive(activeIdx === idx ? null : idx);
      });
    });

    grid.addEventListener('mouseleave', () => setActive(null));
    grid.addEventListener('focusout', (e) => {
      if (!grid.contains(e.relatedTarget)) setActive(null);
    });
    document.addEventListener('click', (e) => {
      if (activeIdx !== null && !grid.contains(e.target)) setActive(null);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIndustryFocus);
  } else {
    initIndustryFocus();
  }
})();
