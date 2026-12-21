/**
 * RIYADVI GUARDIAN — SUPERHERO REVEAL & AMBIENT PARTICLES
 * Handles viewport entrance reveal (keeping figure stationary afterwards)
 * and spawns subtle floating gold ember particles around the character.
 */
(function () {
  'use strict';

  function initGuardianHero() {
    const stage = document.getElementById('guardianShieldStage');
    const figureWrap = document.getElementById('guardianHeroFigureWrap');
    const particlesWrap = document.getElementById('guardianParticles');

    if (!stage || !figureWrap) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Subtle floating gold particles around the hero (stationary hero, ambient embers only)
    if (particlesWrap && !reducedMotion) {
      const specs = [
        { x: '16%', start: '18%', size: '3px', dur: '5.8s', delay: '0s', drift: '-10px' },
        { x: '28%', start: '12%', size: '2.5px', dur: '6.4s', delay: '1.1s', drift: '8px' },
        { x: '42%', start: '24%', size: '3.5px', dur: '5.2s', delay: '2.2s', drift: '-6px' },
        { x: '58%', start: '14%', size: '2.5px', dur: '6.8s', delay: '0.6s', drift: '11px' },
        { x: '71%', start: '20%', size: '3px', dur: '5.6s', delay: '1.8s', drift: '14px' },
        { x: '84%', start: '16%', size: '2.5px', dur: '6.2s', delay: '2.9s', drift: '-12px' },
        { x: '22%', start: '38%', size: '2px', dur: '7.1s', delay: '3.4s', drift: '9px' },
        { x: '78%', start: '36%', size: '2px', dur: '6.5s', delay: '1.5s', drift: '-9px' },
        { x: '34%', start: '8%', size: '3px', dur: '5.9s', delay: '2.5s', drift: '-8px' },
        { x: '66%', start: '10%', size: '2.5px', dur: '6.1s', delay: '0.3s', drift: '7px' },
        { x: '50%', start: '6%', size: '3.5px', dur: '7.4s', delay: '1.9s', drift: '5px' },
        { x: '12%', start: '28%', size: '2px', dur: '6.6s', delay: '4.1s', drift: '12px' }
      ];
      const frag = document.createDocumentFragment();
      specs.forEach((p) => {
        const dot = document.createElement('span');
        dot.className = 'guardian-particle';
        dot.style.setProperty('--gp-x', p.x);
        dot.style.setProperty('--gp-start', p.start);
        dot.style.setProperty('--gp-size', p.size);
        dot.style.setProperty('--gp-dur', p.dur);
        dot.style.setProperty('--gp-delay', p.delay);
        dot.style.setProperty('--gp-drift', p.drift);
        frag.appendChild(dot);
      });
      particlesWrap.replaceChildren(frag);
    }

    // Cinematic entrance reveal once section enters viewport
    if (reducedMotion || !('IntersectionObserver' in window)) {
      figureWrap.classList.add('is-revealed');
      return;
    }

    document.documentElement.classList.add('guardian-hero-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            figureWrap.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    io.observe(stage);

    window.addEventListener(
      'pagehide',
      () => {
        io.disconnect();
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGuardianHero);
  } else {
    initGuardianHero();
  }
})();
