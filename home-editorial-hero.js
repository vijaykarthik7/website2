/**
 * RIYADVI HOME — EDITORIAL DARK HERO COUNT-UP
 * Animates the 4 hero stats from 0 to their target values once on load
 * using easeOutCubic over 1200ms. Shows final values immediately when
 * prefers-reduced-motion is enabled. Zero scroll listeners.
 */
(function () {
  'use strict';

  const DURATION_MS = 1200;

  function initHeroStats() {
    const els = Array.from(document.querySelectorAll('#home .eh-stat-val[data-eh-count]'));
    if (!els.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      els.forEach((el) => {
        const target = el.getAttribute('data-eh-count') || '0';
        const suffix = el.getAttribute('data-eh-suffix') || '';
        el.textContent = `${target}${suffix}`;
      });
      return;
    }

    const targets = els.map((el) => ({
      el,
      value: parseInt(el.getAttribute('data-eh-count') || '0', 10),
      suffix: el.getAttribute('data-eh-suffix') || ''
    }));

    // Start from 0 once on load
    targets.forEach(({ el, suffix }) => {
      el.textContent = `0${suffix}`;
    });

    let startTime = null;
    let rafId = null;

    function tick(now) {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const t = Math.max(0, Math.min(1, elapsed / DURATION_MS));
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic

      targets.forEach(({ el, value, suffix }) => {
        const current = t < 1 ? Math.floor(eased * value) : value;
        el.textContent = `${current}${suffix}`;
      });

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    rafId = requestAnimationFrame(tick);

    window.addEventListener(
      'pagehide',
      () => {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { once: true }
    );
  }

  function initLogoTrace() {
    const wrap = document.getElementById('ehLogoWrap');
    if (!wrap) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      wrap.classList.add('is-logo-ready');
      return;
    }

    const startTrace = () => {
      wrap.classList.remove('is-logo-ready');
      void wrap.offsetWidth;
      wrap.classList.add('is-logo-ready');
    };

    // Wait for preloader to clear on first visit; run immediately if already hidden
    const preloader = document.getElementById('riyadviPreloader');
    const preloaderCleared = !preloader
      || preloader.classList.contains('preloader-hidden')
      || getComputedStyle(preloader).display === 'none';

    let fallbackTimer = null;
    let obs = null;

    if (preloaderCleared) {
      requestAnimationFrame(startTrace);
    } else {
      obs = new MutationObserver(() => {
        if (preloader.classList.contains('preloader-hidden') || getComputedStyle(preloader).display === 'none') {
          if (obs) { obs.disconnect(); obs = null; }
          if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
          startTrace();
        }
      });
      obs.observe(preloader, { attributes: true, attributeFilter: ['class', 'style'] });
      fallbackTimer = setTimeout(() => {
        if (obs) { obs.disconnect(); obs = null; }
        startTrace();
      }, 2200);
    }

    // Allow clicking the logo to replay the line-drawing animation
    wrap.addEventListener('click', startTrace);

    window.addEventListener(
      'pagehide',
      () => {
        if (obs) { obs.disconnect(); obs = null; }
        if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
      },
      { once: true }
    );
  }

  function initAll() {
    initHeroStats();
    initLogoTrace();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
