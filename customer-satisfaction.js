/**
 * CUSTOMER SATISFACTION SECTION
 * Renders Mission, Vision, and Goal from CUSTOMER_PILLARS and runs scroll-down fade-in reveal.
 */
(function () {
  'use strict';

  const CUSTOMER_PILLARS = [
    {
      id: 'mission',
      title: 'Mission',
      text: 'Our mission is to deliver exceptional service and products that consistently exceed customer expectations.',
      xPct: '18.0556%',
      yPct: '18.6441%',
      placement: 'below',
      maxWidth: '300px',
      iconMarkup:
        '<circle cx="18" cy="7.5" r="2.2" />' +
        '<line x1="18" y1="9.7" x2="18" y2="16.5" />' +
        '<path d="M 8 23.5 V 16.5 H 28 V 23.5" />' +
        '<line x1="18" y1="16.5" x2="18" y2="23.5" />' +
        '<circle cx="8" cy="26" r="2.2" />' +
        '<circle cx="18" cy="26" r="2.2" />' +
        '<circle cx="28" cy="26" r="2.2" />'
    },
    {
      id: 'vision',
      title: 'Vision',
      text: 'We aim to be the most trusted and customer-centric company, creating long-lasting relationships with our clients.',
      xPct: '50%',
      yPct: '79.6610%',
      placement: 'above',
      maxWidth: '320px',
      iconMarkup:
        '<path d="M 4 18 C 8.5 10.5 13.5 9.5 18 9.5 C 22.5 9.5 27.5 10.5 32 18 C 27.5 25.5 22.5 26.5 18 26.5 C 13.5 26.5 8.5 25.5 4 18 Z" />' +
        '<circle cx="18" cy="18" r="4.5" />'
    },
    {
      id: 'goal',
      title: 'Goal',
      text: 'Our goal is to continuously improve and innovate, ensuring our customers always receive the best experience.',
      xPct: '81.9444%',
      yPct: '18.6441%',
      placement: 'below',
      maxWidth: '300px',
      iconMarkup:
        '<circle cx="16.5" cy="19.5" r="11" />' +
        '<circle cx="16.5" cy="19.5" r="7" />' +
        '<circle cx="16.5" cy="19.5" r="3" />' +
        '<line x1="16.5" y1="19.5" x2="29.5" y2="6.5" />' +
        '<polyline points="24 6.5 29.5 6.5 29.5 12" />'
    }
  ];

  function setupRevealAnimations(sectionEl) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    sectionEl.classList.add('cs-animate-ready');
    const heading = sectionEl.querySelector('.cs-heading');
    const intro = sectionEl.querySelector('.cs-intro');
    const wave = sectionEl.querySelector('.cs-wave-svg');
    const pillarWraps = sectionEl.querySelectorAll('.cs-pillar-reveal');

    const targets = [];
    if (heading) {
      heading.classList.add('cs-reveal');
      heading.style.setProperty('--cs-delay', '0ms');
      targets.push(heading);
    }
    if (intro) {
      intro.classList.add('cs-reveal');
      intro.style.setProperty('--cs-delay', '90ms');
      targets.push(intro);
    }
    if (wave) {
      wave.classList.add('cs-reveal');
      wave.style.setProperty('--cs-delay', '150ms');
      targets.push(wave);
    }
    pillarWraps.forEach((el, idx) => {
      el.classList.add('cs-reveal');
      el.style.setProperty('--cs-delay', `${200 + idx * 110}ms`);
      targets.push(el);
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('is-revealed'));
      return;
    }

    const revealIfVisible = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach((t) => {
        if (!t.classList.contains('is-revealed')) {
          const r = t.getBoundingClientRect();
          if (r.top < vh * 0.92 && r.bottom > 0) {
            t.classList.add('is-revealed');
          }
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            targets.forEach((t) => t.classList.add('is-revealed'));
            io.disconnect();
          }
        });
      },
      { threshold: 0.14 }
    );
    io.observe(sectionEl);
    revealIfVisible();
  }

  function renderCustomerSatisfaction() {
    const sectionEl = document.getElementById('customerSatisfaction');
    const listEl = document.getElementById('csPillarsList');
    if (!sectionEl || !listEl) return;

    const fragment = document.createDocumentFragment();

    CUSTOMER_PILLARS.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'cs-pillar';
      li.setAttribute('data-placement', item.placement);
      li.style.setProperty('--cs-x', item.xPct);
      li.style.setProperty('--cs-y', item.yPct);
      li.style.setProperty('--cs-copy-w', item.maxWidth);

      const nodeCircle = document.createElement('span');
      nodeCircle.className = 'cs-node-circle';
      nodeCircle.setAttribute('aria-hidden', 'true');
      nodeCircle.innerHTML =
        '<svg class="cs-node-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">' +
        item.iconMarkup +
        '</svg>';

      const copy = document.createElement('div');
      copy.className = 'cs-pillar-copy';

      const revealInner = document.createElement('div');
      revealInner.className = 'cs-pillar-reveal';

      const heading = document.createElement('h3');
      heading.className = 'cs-pillar-title';
      heading.textContent = item.title;

      const body = document.createElement('p');
      body.className = 'cs-pillar-body';
      body.textContent = item.text;

      revealInner.appendChild(heading);
      revealInner.appendChild(body);
      copy.appendChild(revealInner);
      li.appendChild(nodeCircle);
      li.appendChild(copy);
      fragment.appendChild(li);
    });

    listEl.replaceChildren(fragment);
    setupRevealAnimations(sectionEl);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderCustomerSatisfaction);
  } else {
    renderCustomerSatisfaction();
  }
})();
