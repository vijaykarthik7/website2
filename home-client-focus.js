/**
 * RIYADVI HOME — CLIENT FOCUS ("COIN STACKS")
 * Standalone component. Every coin = 10% of client work, ordered by budget.
 * Single editable data array. Zero scroll listeners.
 */
(function () {
  'use strict';

  // Edit client focus items here (percent must be a multiple of 10 for whole coins).
  const CLIENT_FOCUS_DATA = [
    { name: 'Starting to scale', range: '<$200K', percent: 10 },
    { name: 'General partnership', range: '$200k - $500k', percent: 20 },
    { name: 'Small Business', range: '$500k - $1M', percent: 30 },
    { name: 'Mid-market', range: '$1M - $10M', percent: 10 },
    { name: 'Enterprise', range: '>$10M', percent: 30 }
  ];

  function initClientFocus() {
    const grid = document.getElementById('cfGrid');
    if (!grid) return;

    grid.innerHTML = CLIENT_FOCUS_DATA.map((item, idx) => {
      const coinCount = Math.max(1, Math.round(item.percent / 10));
      const coins = Array.from({ length: coinCount }, (_, j) =>
        `<span class="cf-coin" style="--j:${j};" aria-hidden="true"></span>`
      ).join('');
      const label = `${item.percent}% ${item.name} ${item.range}`;

      return `
        <button type="button" class="cf-col" data-cf-idx="${idx}" style="--fx-delay:${idx * 75}ms;" aria-label="${label}" aria-pressed="false">
          <span class="cf-stack" aria-hidden="true">${coins}</span>
          <span class="cf-pct">${item.percent}%</span>
          <span class="cf-name">${item.name}</span>
          <span class="cf-range">${item.range}</span>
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
            setTimeout(() => grid.classList.remove('fx-reveal-ready', 'is-fx-in'), 1100);
            io.disconnect();
          }
        });
      }, { threshold: 0.14 });
      io.observe(grid);
    }

    const cols = Array.from(grid.querySelectorAll('.cf-col'));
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
    document.addEventListener('DOMContentLoaded', initClientFocus);
  } else {
    initClientFocus();
  }
})();
