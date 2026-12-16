/* ==========================================================================
   AWARDS & RECOGNITION — 3D DEEP-SPACE FLY-THROUGH ENGINE
   Uses existing GSAP + ScrollTrigger (synced with Lenis in script.js).
   ========================================================================== */
(function () {
  'use strict';

  /**
   * Data-driven Awards catalog.
   * Add new awards to this array: outer section height, scroll range `pos`,
   * alternating image/text placement, and HUD step labels scale automatically.
   */
  const AWARDS_DATA = [
    {
      year: '2021',
      title: 'Star of Excellence Award',
      organisation: 'National Integrity Cultural Academy & The Peaks',
      description:
        'Prestigious stage presentation at TR Rajarathinam Kalai Arangam honoring Thiru. R. Bhoopathy and Riyadvi Software Solutions leadership in enterprise software innovation, entrepreneurship, and community impact.',
      image: '/assets/awards/award_star_excellence_ceremony_2021.jpg',
      imageAlt: 'Star of Excellence Award Ceremony Photo 2021',
      mediaStyle: 'photo',
      tabs: [
        {
          label: 'Ceremony Photo',
          image: '/assets/awards/award_star_excellence_ceremony_2021.jpg',
          mediaStyle: 'photo',
          description:
            'Prestigious stage presentation at TR Rajarathinam Kalai Arangam honoring Thiru. R. Bhoopathy and Riyadvi Software Solutions leadership in enterprise software innovation, entrepreneurship, and community impact.'
        },
        {
          label: 'Plaque & Medal',
          image: '/assets/awards/award_star_excellence_plaque.jpg',
          mediaStyle: 'dark-contain',
          description:
            'Official gold honor plaque and medal awarded for outstanding technology innovation and community impact.'
        }
      ],
      links: [
        {
          label: 'View recognition',
          href: '/assets/awards/award_star_excellence_ceremony_2021.jpg',
          modal: true
        }
      ]
    },
    {
      year: '2025',
      title: 'Top Web Development Company',
      organisation: 'DesignRush Global Network',
      description:
        '\u201CWe are proud to be featured on DesignRush for our outstanding work.\u201D Accredited as a premier agency delivering high-performance enterprise web architectures and digital growth systems.',
      image: '/assets/awards/award_designrush_2025.png',
      imageAlt: 'DesignRush Top Web Development Company 2025',
      mediaStyle: 'seal',
      links: [
        {
          label: 'View recognition',
          href: 'https://www.designrush.com',
          external: true
        }
      ]
    },
    {
      year: '2025',
      title: 'ReactJS Award Winner',
      organisation: 'TechBehemoths Berlin, Germany',
      description:
        'Official 2025 Winner in India for excellence in ReactJS web engineering, high-performance web applications, enterprise component systems, and 99+ Lighthouse speed scores.',
      image: '/assets/awards/award_tb_reactjs_2025_badge.png',
      imageAlt: 'TechBehemoths 2025 Winner ReactJS Badge',
      mediaStyle: 'tb-badge',
      tabs: [
        {
          label: 'Badge',
          image: '/assets/awards/award_tb_reactjs_2025_badge.png',
          mediaStyle: 'tb-badge',
          description:
            'Official 2025 Winner badge in India for excellence in ReactJS web engineering, modern component architecture, and top Lighthouse scores.'
        },
        {
          label: 'Laurel',
          image: '/assets/awards/award_tb_reactjs_laurel.png',
          mediaStyle: 'dark-contain',
          description:
            'Gold laurel insignia certifying Riyadvi Software Technologies as a premier ReactJS engineering company across India.'
        },
        {
          label: 'Certificate',
          image: '/assets/awards/award_tb_reactjs_winner_poster.png',
          mediaStyle: 'dark-contain',
          description:
            'Official celebration poster certificate proclaiming Riyadvi Software Technologies an Award-Winning Company in India for ReactJS Services.'
        }
      ],
      links: [
        {
          label: 'View recognition',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    },
    {
      year: '2025',
      title: 'WordPress Award Winner',
      organisation: 'TechBehemoths Berlin, Germany',
      description:
        'Awarded top honors in India for enterprise WordPress development, custom headless CMS architectures, ultra-fast WooCommerce platforms, and rock-solid code security.',
      image: '/assets/awards/award_tb_wordpress_2025_badge.png',
      imageAlt: 'TechBehemoths 2025 Winner WordPress Badge',
      mediaStyle: 'tb-badge',
      tabs: [
        {
          label: 'Badge',
          image: '/assets/awards/award_tb_wordpress_2025_badge.png',
          mediaStyle: 'tb-badge',
          description:
            'Official 2025 Winner badge in India for enterprise WordPress solutions, tailored plugin development, and speed optimization.'
        },
        {
          label: 'Laurel',
          image: '/assets/awards/award_tb_wordpress_laurel.png',
          mediaStyle: 'dark-contain',
          description:
            'Gold laurel seal celebrating Riyadvi Software Technologies as a verified leader in WordPress technologies.'
        },
        {
          label: 'Certificate',
          image: '/assets/awards/award_tb_wordpress_winner_poster.png',
          mediaStyle: 'dark-contain',
          description:
            'Official celebration certificate honoring Riyadvi Software Technologies as a top-ranked WordPress agency.'
        }
      ],
      links: [
        {
          label: 'View recognition',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    },
    {
      year: '2025',
      title: 'Social Media Marketing Winner',
      organisation: 'TechBehemoths Berlin, Germany',
      description:
        'Recognized for high-impact growth campaigns, omni-channel audience engagement, data-driven lead generation architectures, and exceptional ROI for enterprise clients across industries.',
      image: '/assets/awards/award_tb_smm_2025_badge.png',
      imageAlt: 'TechBehemoths 2025 Winner Social Media Marketing Badge',
      mediaStyle: 'tb-badge',
      tabs: [
        {
          label: 'Badge',
          image: '/assets/awards/award_tb_smm_2025_badge.png',
          mediaStyle: 'tb-badge',
          description:
            'Official 2025 Winner badge in India for high-converting social media marketing and brand campaigns.'
        },
        {
          label: 'Laurel',
          image: '/assets/awards/award_tb_smm_laurel.png',
          mediaStyle: 'dark-contain',
          description:
            'Gold laurel seal celebrating excellence and leadership in social media growth.'
        },
        {
          label: 'Certificate',
          image: '/assets/awards/award_tb_smm_winner_poster.png',
          mediaStyle: 'dark-contain',
          description:
            'Official winner certificate honoring Riyadvi Software Technologies for excellence in Social Media Marketing.'
        }
      ],
      links: [
        {
          label: 'View recognition',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    },
    {
      year: '2025',
      title: 'Official Certificate of Excellence',
      organisation: 'TechBehemoths Berlin, Germany',
      description:
        'Complete official verified PDF certification document and tri-vertical recognition banner honoring Riyadvi Software Technologies as the 2025 award-winning company in India for WordPress, ReactJS, and Social Media Marketing (SMM).',
      image: '/assets/awards/award_tb_official_certificate_2025.png',
      imageAlt: 'TechBehemoths 2025 Official Certificate of Excellence',
      mediaStyle: 'certificate',
      tabs: [
        {
          label: 'PDF Document',
          image: '/assets/awards/award_tb_official_certificate_2025.png',
          mediaStyle: 'certificate',
          description:
            'Complete verified PDF document issued by TechBehemoths Berlin validating Riyadvi\u2019s engineering credentials across WordPress, ReactJS, and SMM.'
        },
        {
          label: 'Tri-Vertical Banner',
          image: '/assets/awards/award_tb_banner_2025.png',
          mediaStyle: 'dark-contain',
          description:
            'Official tri-vertical award recognition banner validating Riyadvi across WordPress, ReactJS, and Social Media Marketing (SMM).'
        }
      ],
      links: [
        {
          label: 'Open Official Certificate (PDF)',
          href: '/assets/awards/Official_Certificate_of_Excellence_TechBehemoths_Global_Awards_2025.pdf',
          external: true
        },
        {
          label: 'Verify TechBehemoths Profile',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    },
    {
      year: '2026',
      title: 'Web Development Winner 2026',
      organisation: 'TechBehemoths Global Awards 2026 \u2022 India',
      description:
        'Selected as a 2026 Winner in India for Web Development under the TechBehemoths Global Excellence Awards 2026 (Berlin, Germany), recognizing operational excellence and enterprise engineering.',
      image: '/assets/awards/F%20web.png',
      imageAlt: 'TechBehemoths 2026 Winner Web Development India',
      mediaStyle: 'tb-laurel-2026',
      tabs: [
        {
          label: '2026 Laurel',
          image: '/assets/awards/F%20web.png',
          mediaStyle: 'tb-laurel-2026',
          description:
            'Selected as a 2026 Winner in India for Web Development under the TechBehemoths Global Excellence Awards 2026 (Berlin, Germany), recognizing operational excellence and enterprise engineering.'
        },
        {
          label: '2026 Winner Badge',
          image: '/assets/awards/Batch%202026.png',
          mediaStyle: 'dark-contain',
          description:
            'Official TechBehemoths Global Awards 2026 Winner badge honoring Riyadvi Software Technologies across India.'
        }
      ],
      links: [
        {
          label: 'Open 2026 Certificate (PDF)',
          href: '/assets/awards/Official%20Certificate%20of%20Excellence%20TechBehemoths%20Global%20Awards%202026.pdf',
          external: true
        },
        {
          label: 'Verify TechBehemoths Profile',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    },
    {
      year: '2026',
      title: 'WordPress Award Winner 2026',
      organisation: 'TechBehemoths Global Awards 2026 \u2022 India',
      description:
        'Selected as a 2026 Winner in India for WordPress under the TechBehemoths Global Excellence Awards 2026, validating custom enterprise CMS and WooCommerce delivery.',
      image: '/assets/awards/F%20word.png',
      imageAlt: 'TechBehemoths 2026 Winner WordPress India',
      mediaStyle: 'tb-laurel-2026',
      tabs: [
        {
          label: '2026 Laurel',
          image: '/assets/awards/F%20word.png',
          mediaStyle: 'tb-laurel-2026',
          description:
            'Selected as a 2026 Winner in India for WordPress under the TechBehemoths Global Excellence Awards 2026, validating custom enterprise CMS and WooCommerce delivery.'
        },
        {
          label: '2026 Winner Badge',
          image: '/assets/awards/Batch%202026.png',
          mediaStyle: 'dark-contain',
          description:
            'Official TechBehemoths Global Awards 2026 Winner badge honoring Riyadvi Software Technologies.'
        }
      ],
      links: [
        {
          label: 'Open 2026 Certificate (PDF)',
          href: '/assets/awards/Official%20Certificate%20of%20Excellence%20TechBehemoths%20Global%20Awards%202026.pdf',
          external: true
        },
        {
          label: 'Verify TechBehemoths Profile',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    },
    {
      year: '2026',
      title: 'Social Media Marketing Winner 2026',
      organisation: 'TechBehemoths Global Awards 2026 \u2022 India',
      description:
        'Selected as a 2026 Winner in India for Social Media Marketing (SMM) under the TechBehemoths Global Excellence Awards 2026 for measurable growth impact.',
      image: '/assets/awards/F%20smm.png',
      imageAlt: 'TechBehemoths 2026 Winner SMM India',
      mediaStyle: 'tb-laurel-2026',
      tabs: [
        {
          label: '2026 Laurel',
          image: '/assets/awards/F%20smm.png',
          mediaStyle: 'tb-laurel-2026',
          description:
            'Selected as a 2026 Winner in India for Social Media Marketing (SMM) under the TechBehemoths Global Excellence Awards 2026 for measurable growth impact.'
        },
        {
          label: '2026 Winner Badge',
          image: '/assets/awards/Batch%202026.png',
          mediaStyle: 'dark-contain',
          description:
            'Official TechBehemoths Global Awards 2026 Winner badge honoring Riyadvi Software Technologies.'
        }
      ],
      links: [
        {
          label: 'Open 2026 Certificate (PDF)',
          href: '/assets/awards/Official%20Certificate%20of%20Excellence%20TechBehemoths%20Global%20Awards%202026.pdf',
          external: true
        },
        {
          label: 'Verify TechBehemoths Profile',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    },
    {
      year: '2026',
      title: 'Official Certificate of Excellence 2026',
      organisation: 'TechBehemoths Berlin, Germany \u2022 Dec 15, 2026',
      description:
        'Official Certificate of Excellence formally acknowledging Riyadvi Software Technologies \u00B7 India as a Winner in SMM, Web Development, and WordPress under the TechBehemoths Global Excellence Awards 2026.',
      image: '/assets/awards/award_tb_official_certificate_2026.png',
      imageAlt: 'TechBehemoths 2026 Official Certificate of Excellence',
      mediaStyle: 'certificate',
      tabs: [
        {
          label: 'PDF Document 2026',
          image: '/assets/awards/award_tb_official_certificate_2026.png',
          mediaStyle: 'certificate',
          description:
            'Official Certificate of Excellence formally acknowledging Riyadvi Software Technologies \u00B7 India as a Winner in SMM, Web Development, and WordPress under the TechBehemoths Global Excellence Awards 2026.'
        },
        {
          label: 'Winner 2026 Badge',
          image: '/assets/awards/Batch%202026.png',
          mediaStyle: 'dark-contain',
          description:
            'Official TechBehemoths Global Awards 2026 Winner crest displayed on the homepage Hero.'
        }
      ],
      links: [
        {
          label: 'Open Official Certificate 2026 (PDF)',
          href: '/assets/awards/Official%20Certificate%20of%20Excellence%20TechBehemoths%20Global%20Awards%202026.pdf',
          external: true
        },
        {
          label: 'Verify TechBehemoths Profile',
          href: 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited',
          external: true
        }
      ]
    }
  ];

  const HOLD_ZONE = 0.18;
  const OUTSIDE_SCALE = 1 - HOLD_ZONE * 2; // 0.64

  function buildArrowIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7V17"></path></svg>';
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function renderScenes(scenesContainer, awards) {
    const fragments = [];

    // Scene 0: Intro
    fragments.push(`
      <article class="awft-scene awft-scene-intro" data-scene-index="0" data-hud-label="READY">
        <div class="awft-intro-wrap">
          <div class="awft-eyebrow">AWARDS &amp; RECOGNITION</div>
          <h1 class="awft-intro-title">Fly through <span class="awft-title-gold">our journey</span></h1>
          <p class="awft-intro-sub">Scroll down to launch</p>
          <div class="awft-launch-cue" aria-hidden="true">
            <span class="awft-launch-line"></span>
          </div>
        </div>
      </article>
    `);

    // Scenes 1..N: Data-driven Awards (alternating photo left / text left)
    awards.forEach((award, idx) => {
      const sceneIdx = idx + 1;
      const hudLabel = `${String(idx + 1).padStart(2, '0')} / ${award.year}`;
      const isTextLeft = idx % 2 === 1;
      const plateClass =
        award.mediaStyle === 'seal'
          ? 'is-seal-plate'
          : award.mediaStyle === 'certificate'
            ? 'is-certificate-plate'
            : award.mediaStyle === 'tb-badge'
              ? 'is-tb-badge-plate'
              : award.mediaStyle === 'tb-laurel-2026'
                ? 'is-tb-laurel-2026'
                : award.mediaStyle === 'dark-contain'
                  ? 'is-dark-contain-plate'
                  : '';

      const tabsMarkup = Array.isArray(award.tabs) && award.tabs.length > 0
        ? `<div class="awft-cred-tabs" role="tablist">${award.tabs
            .map(
              (tab, tIdx) =>
                `<button type="button" class="awft-cred-tab${tIdx === 0 ? ' is-active' : ''}" data-awft-award="${idx}" data-awft-tab="${tIdx}" role="tab" aria-selected="${tIdx === 0 ? 'true' : 'false'}">${escapeHtml(tab.label)}</button>`
            )
            .join('')}</div>`
        : '';

      const linksMarkup = (award.links || [])
        .map((lnk) => {
          const targetAttrs = lnk.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          const modalAttrs = lnk.modal ? ' data-awft-modal="true"' : '';
          return `<a href="${escapeHtml(lnk.href)}" class="awft-link"${targetAttrs}${modalAttrs}><span>${escapeHtml(lnk.label)}</span>${buildArrowIcon()}</a>`;
        })
        .join('');

      fragments.push(`
        <article class="awft-scene awft-scene-award" data-scene-index="${sceneIdx}" data-hud-label="${escapeHtml(hudLabel)}">
          <div class="awft-award-grid${isTextLeft ? ' is-text-left' : ''}">
            <div class="awft-media-col">
              <button type="button" class="awft-media-card ${plateClass}" data-awft-inspect="${idx}" aria-label="Inspect ${escapeHtml(award.title)}">
                <img src="${escapeHtml(award.image)}" alt="${escapeHtml(award.imageAlt || award.title)}" loading="eager" />
              </button>
            </div>
            <div class="awft-text-col">
              <div class="awft-year">${escapeHtml(award.year)}</div>
              <h2 class="awft-title">${escapeHtml(award.title)}</h2>
              <div class="awft-org">${escapeHtml(award.organisation)}</div>
              <p class="awft-desc">${escapeHtml(award.description)}</p>
              ${tabsMarkup}
              <div class="awft-links-row">${linksMarkup}</div>
            </div>
          </div>
        </article>
      `);
    });

    // Final Scene: Outro
    const outroIdx = awards.length + 1;
    fragments.push(`
      <article class="awft-scene awft-scene-outro" data-scene-index="${outroIdx}" data-hud-label="WHAT IS NEXT">
        <div class="awft-outro-wrap">
          <div class="awft-next-word">NEXT</div>
          <p class="awft-outro-sub">We&rsquo;re just getting started</p>
        </div>
      </article>
    `);

    scenesContainer.innerHTML = fragments.join('');
  }

  function initAwardsFlythrough() {
    const section = document.getElementById('awards');
    const stage = document.getElementById('awftStage');
    const scenesEl = document.getElementById('awftScenes');
    const ringsEl = document.getElementById('awftRings');
    const hudLabelEl = document.getElementById('awftHudLabel');
    const hudFillEl = document.getElementById('awftHudFill');
    if (!section || !stage || !scenesEl) return null;

    // Tear down any previous instance first
    if (typeof window.__destroyAwardsFlythrough === 'function') {
      window.__destroyAwardsFlythrough();
    }

    const totalScenes = AWARDS_DATA.length + 2; // Intro + N awards + Outro
    const maxStep = totalScenes - 1; // 3 for 2 awards

    // Scale outer section height with number of awards (520vh for 4 scenes / 3 steps)
    const sectionHeightVh = 100 + maxStep * 140;
    section.style.height = `${sectionHeightVh}vh`;

    renderScenes(scenesEl, AWARDS_DATA);

    // Lightbox Modal wiring
    const modal = document.getElementById('awftModal');
    const modalImg = document.getElementById('awftModalImg');
    const modalTitle = document.getElementById('awftModalTitle');
    const modalOrg = document.getElementById('awftModalOrg');
    const modalClose = document.getElementById('awftModalClose');

    function openLightbox(awardIdx) {
      const award = AWARDS_DATA[awardIdx];
      if (!modal || !award) return;
      const activeScene = scenesEl.querySelector(`.awft-scene[data-scene-index="${awardIdx + 1}"]`);
      const activeImgEl = activeScene ? activeScene.querySelector('.awft-media-card img') : null;
      if (modalImg) {
        modalImg.src = (activeImgEl && activeImgEl.getAttribute('src')) || award.image;
        modalImg.alt = award.imageAlt || award.title;
      }
      if (modalTitle) modalTitle.textContent = `${award.title} (${award.year})`;
      if (modalOrg) modalOrg.textContent = award.organisation;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }

    scenesEl.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.awft-cred-tab');
      if (tabBtn) {
        const scene = tabBtn.closest('.awft-scene');
        if (scene && !scene.classList.contains('is-active-scene') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          return;
        }
        const aIdx = parseInt(tabBtn.getAttribute('data-awft-award'), 10);
        const tIdx = parseInt(tabBtn.getAttribute('data-awft-tab'), 10);
        const award = AWARDS_DATA[aIdx];
        const tab = award && award.tabs && award.tabs[tIdx];
        if (!tab || !scene) return;

        scene.querySelectorAll('.awft-cred-tab').forEach((btn, i) => {
          btn.classList.toggle('is-active', i === tIdx);
          btn.setAttribute('aria-selected', i === tIdx ? 'true' : 'false');
        });
        const card = scene.querySelector('.awft-media-card');
        const img = card ? card.querySelector('img') : null;
        if (card) {
          card.classList.remove('is-seal-plate', 'is-certificate-plate', 'is-dark-contain-plate', 'is-tb-badge-plate', 'is-tb-laurel-2026');
          if (tab.mediaStyle === 'seal') card.classList.add('is-seal-plate');
          else if (tab.mediaStyle === 'certificate') card.classList.add('is-certificate-plate');
          else if (tab.mediaStyle === 'tb-badge') card.classList.add('is-tb-badge-plate');
          else if (tab.mediaStyle === 'tb-laurel-2026') card.classList.add('is-tb-laurel-2026');
          else if (tab.mediaStyle === 'dark-contain') card.classList.add('is-dark-contain-plate');
        }
        if (img) {
          img.src = tab.image;
          img.alt = `${award.title} — ${tab.label}`;
        }
        const descEl = scene.querySelector('.awft-desc');
        if (descEl && tab.description) descEl.textContent = tab.description;
        return;
      }

      const inspectBtn = e.target.closest('[data-awft-inspect]');
      if (inspectBtn) {
        const scene = inspectBtn.closest('.awft-scene');
        if (scene && !scene.classList.contains('is-active-scene') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          return;
        }
        const idx = parseInt(inspectBtn.getAttribute('data-awft-inspect'), 10);
        if (!Number.isNaN(idx)) openLightbox(idx);
        return;
      }

      const modalLink = e.target.closest('[data-awft-modal="true"]');
      if (modalLink) {
        e.preventDefault();
        const scene = modalLink.closest('.awft-scene');
        const idxAttr = scene ? parseInt(scene.getAttribute('data-scene-index'), 10) - 1 : -1;
        if (idxAttr >= 0) openLightbox(idxAttr);
      }
    });

    if (modalClose) modalClose.addEventListener('click', closeLightbox);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
      });
    }
    const onEsc = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onEsc);

    const sceneNodes = Array.from(scenesEl.querySelectorAll('.awft-scene'));
    const hudLabels = sceneNodes.map((el) => el.getAttribute('data-hud-label') || '');
    const ringNodes = ringsEl ? Array.from(ringsEl.querySelectorAll('.awft-warp-ring')) : [];

    // Reduced-motion fallback: static vertical list with intersection fade-in
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      let io = null;
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-reduced-visible');
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        sceneNodes.forEach((node) => io.observe(node));
      } else {
        sceneNodes.forEach((node) => node.classList.add('is-reduced-visible'));
      }

      window.__destroyAwardsFlythrough = () => {
        if (io) io.disconnect();
        window.removeEventListener('keydown', onEsc);
      };
      return window.__destroyAwardsFlythrough;
    }

    // Track cached values to avoid redundant style writes and layout thrash
    let lastActiveIdx = -1;
    let isMobile = window.innerWidth <= 860;
    const onResize = () => {
      isMobile = window.innerWidth <= 860;
    };
    window.addEventListener('resize', onResize, { passive: true });

    function applyProgress(rawProgress) {
      const progress = Math.max(0, Math.min(1, rawProgress));
      const pos = progress * maxStep;

      const zApproach = isMobile ? 1250 : 2600;
      const zLeave = isMobile ? 420 : 850;
      const maxRot = isMobile ? 6 : 14;

      // Pick nearest scene as active interactive scene while visible
      let nearestIdx = Math.round(pos);
      if (nearestIdx < 0) nearestIdx = 0;
      if (nearestIdx > maxStep) nearestIdx = maxStep;

      for (let k = 0; k < sceneNodes.length; k++) {
        const el = sceneNodes[k];
        const rawD = pos - k;
        let d;
        if (Math.abs(rawD) < HOLD_ZONE) {
          d = 0;
        } else {
          d = (rawD - Math.sign(rawD) * HOLD_ZONE) / OUTSIDE_SCALE;
        }

        let z = 0;
        let opacity = 1;
        if (d < 0) {
          z = d * zApproach;
          opacity = 1 + d * 1.15;
        } else if (d > 0) {
          z = d * zLeave;
          opacity = 1 - d * 1.5;
        }

        const clampedOpacity = Math.max(0, Math.min(1, opacity));
        // Odd scenes (1-based: 1,3,... OR 0-based: k%2===1): alternate +14deg / -14deg cleanly
        const rotSign = k % 2 === 0 ? -1 : 1;
        const rotZ = d * rotSign * maxRot;

        el.style.transform = `translate3d(0, 0, ${z.toFixed(1)}px) rotateZ(${rotZ.toFixed(3)}deg)`;
        el.style.opacity = clampedOpacity.toFixed(4);
        el.style.visibility = clampedOpacity <= 0 ? 'hidden' : 'visible';

        const isActive = k === nearestIdx && clampedOpacity > 0.25 && Math.abs(rawD) < 0.48;
        el.classList.toggle('is-active-scene', isActive);
      }

      // 4 background gold warp tunnel rings
      const ringCount = ringNodes.length || 4;
      for (let n = 0; n < ringNodes.length; n++) {
        const ring = ringNodes[n];
        const t = (((pos * 0.5 + n / ringCount) % 1) + 1) % 1;
        const scale = 0.08 + t * t * 2.6;
        const ringOpacity = Math.sin(t * Math.PI) * 0.35;
        ring.style.transform = `translate3d(-50%, -50%, 0) scale(${scale.toFixed(4)})`;
        ring.style.opacity = Math.max(0, Math.min(1, ringOpacity)).toFixed(4);
      }

      // HUD update
      if (hudLabelEl && nearestIdx !== lastActiveIdx) {
        lastActiveIdx = nearestIdx;
        hudLabelEl.textContent = hudLabels[nearestIdx] || '';
      }
      if (hudFillEl) {
        hudFillEl.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    }

    // Bind cleanly via existing GSAP + ScrollTrigger (scrubbed to scroll, integrated with Lenis in script.js)
    let stInstance = null;
    let fallbackScrollListener = null;

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      stInstance = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          applyProgress(self.progress);
        }
      });
      applyProgress(stInstance.progress || 0);
    } else {
      fallbackScrollListener = () => {
        const rect = section.getBoundingClientRect();
        const scrollable = section.offsetHeight - window.innerHeight;
        const p = scrollable > 0 ? Math.max(0, Math.min(1, -rect.top / scrollable)) : 0;
        applyProgress(p);
      };
      window.addEventListener('scroll', fallbackScrollListener, { passive: true });
      fallbackScrollListener();
    }

    const cleanup = () => {
      if (stInstance) {
        stInstance.kill();
        stInstance = null;
      }
      if (fallbackScrollListener) {
        window.removeEventListener('scroll', fallbackScrollListener);
        fallbackScrollListener = null;
      }
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onEsc);
    };

    window.__destroyAwardsFlythrough = cleanup;
    window.addEventListener('pagehide', cleanup, { once: true });
    return cleanup;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAwardsFlythrough);
  } else {
    initAwardsFlythrough();
  }
})();
