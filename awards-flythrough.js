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
      type: 'announcement',
      year: '2025',
      fireworks: true,
      eyebrow: 'GLOBAL RECOGNITION \u00B7 2025',
      headlineLead: 'We Are Proud to Have Won the 2025',
      headlineAccent: 'Official Certificate of Excellence',
      organisation: 'TechBehemoths Berlin, Germany',
      description:
        'Riyadvi Software Technologies has been officially recognized as a 2025 Award Winner in India for excellence in WordPress, ReactJS, and Social Media Marketing.',
      cue: 'Scroll down to unveil the certificate'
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
      celebration: true,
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
      type: 'announcement',
      year: '2026',
      fireworks: true,
      eyebrow: 'GLOBAL RECOGNITION \u00B7 2026',
      headlineLead: 'We Are Proud to Have Won the 2026',
      headlineAccent: 'Official Certificate of Excellence',
      organisation: 'TechBehemoths Berlin, Germany \u2022 Dec 15, 2026',
      description:
        'Riyadvi Software Technologies has once again been honored as a 2026 Award Winner in India for excellence in SMM, Web Development, and WordPress.',
      cue: 'Scroll down to unveil the certificate'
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
      celebration: true,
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

  const HOLD_ZONE = 0.24;
  const OUTSIDE_SCALE = 1 - HOLD_ZONE * 2; // 0.52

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

    // Scenes 1..N: Data-driven Awards + Winner Announcements (preserving alternating award layout)
    let awardDisplayIdx = 0;
    awards.forEach((award, idx) => {
      const sceneIdx = idx + 1;

      if (award.type === 'announcement') {
        const hudLabel = `WINNER \u00B7 ${award.year}`;
        const fwAttr = award.fireworks ? ` data-award-fireworks="${escapeHtml(award.year)}"` : '';
        fragments.push(`
          <article class="awft-scene awft-scene-announcement" data-scene-index="${sceneIdx}" data-hud-label="${escapeHtml(hudLabel)}" data-announcement="true"${fwAttr}>
            <div class="awft-announce-wrap">
              <div class="awft-eyebrow">${escapeHtml(award.eyebrow)}</div>
              <h2 class="awft-announce-title">
                <span class="awft-announce-lead">${escapeHtml(award.headlineLead)}</span>
                <span class="awft-announce-accent">${escapeHtml(award.headlineAccent)}</span>
              </h2>
              <div class="awft-announce-org">${escapeHtml(award.organisation)}</div>
              <p class="awft-announce-desc">${escapeHtml(award.description)}</p>
              <div class="awft-announce-cue" aria-hidden="true">
                <span>${escapeHtml(award.cue || 'Scroll down to unveil the certificate')}</span>
                <span class="awft-launch-line"></span>
              </div>
            </div>
          </article>
        `);
        return;
      }

      const displayNum = awardDisplayIdx + 1;
      const hudLabel = `${String(displayNum).padStart(2, '0')} / ${award.year}`;
      const isTextLeft = awardDisplayIdx % 2 === 1;
      awardDisplayIdx++;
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

      const celebrationClass = award.celebration ? ' is-celebration-scene' : '';
      fragments.push(`
        <article class="awft-scene awft-scene-award${celebrationClass}" data-scene-index="${sceneIdx}" data-hud-label="${escapeHtml(hudLabel)}"${award.celebration ? ' data-celebration="true"' : ''}>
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

  function createCelebrationEngine(canvas, stage) {
    if (!canvas || !stage) {
      return { setActive: () => {}, destroy: () => {} };
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { setActive: () => {}, destroy: () => {} };
    }

    // Palette inspired by the TechBehemoths gold/amber winner confetti reference
    const FOIL_COLORS = [
      { r: 235, g: 196, b: 92 },  // satin gold
      { r: 247, g: 226, b: 148 }, // bright champagne foil
      { r: 212, g: 175, b: 55 },  // classic brand gold
      { r: 176, g: 126, b: 36 },  // deep metallic bronze-gold
      { r: 224, g: 123, b: 40 }   // subtle warm amber accent
    ];
    const WEIGHTED_COLORS = [0, 0, 1, 1, 2, 2, 2, 3, 3, 4];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    let lastTime = 0;
    let isActive = false;
    let activeSceneKey = null;
    let fadeOutTimer = null;

    function pickColor() {
      return FOIL_COLORS[WEIGHTED_COLORS[(Math.random() * WEIGHTED_COLORS.length) | 0]];
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = stage.clientWidth || window.innerWidth;
      height = stage.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnRibbon(opts) {
      const col = pickColor();
      const fromSide = opts && opts.fromSide;
      const isBurst = opts && opts.burst;
      let x, y, vx, vy;
      if (isBurst && fromSide === 'left') {
        x = width * (-0.03 + Math.random() * 0.14);
        y = height * (0.28 + Math.random() * 0.45);
        vx = 180 + Math.random() * 240;
        vy = -(220 + Math.random() * 260);
      } else if (isBurst && fromSide === 'right') {
        x = width * (0.89 + Math.random() * 0.14);
        y = height * (0.28 + Math.random() * 0.45);
        vx = -(180 + Math.random() * 240);
        vy = -(220 + Math.random() * 260);
      } else {
        x = Math.random() * width;
        y = opts && opts.seedY !== undefined ? opts.seedY : -40 - Math.random() * 140;
        vx = (Math.random() - 0.5) * 48;
        vy = 52 + Math.random() * 68;
      }
      const depth = 0.55 + Math.random() * 0.85;
      return {
        kind: 'ribbon',
        x, y, vx, vy,
        gravity: isBurst ? 210 + Math.random() * 90 : 0,
        drag: isBurst ? 0.985 : 1,
        length: (46 + Math.random() * 44) * depth,
        amp: (7 + Math.random() * 10) * depth,
        thickness: (5.2 + Math.random() * 4.8) * depth,
        freq: 1.35 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: (Math.random() > 0.5 ? 1 : -1) * (1.8 + Math.random() * 1.8),
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 1.4,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.9 + Math.random() * 1.3,
        swayAmp: 22 + Math.random() * 28,
        alpha: (0.58 + Math.random() * 0.4) * (depth > 1.15 ? 0.86 : 1),
        color: col,
        driftSpeed: 42 + Math.random() * 58
      };
    }

    function spawnFlake(opts) {
      const col = pickColor();
      const fromSide = opts && opts.fromSide;
      const isBurst = opts && opts.burst;
      let x, y, vx, vy;
      if (isBurst && fromSide === 'left') {
        x = width * (-0.02 + Math.random() * 0.12);
        y = height * (0.2 + Math.random() * 0.56);
        vx = 210 + Math.random() * 320;
        vy = -(240 + Math.random() * 290);
      } else if (isBurst && fromSide === 'right') {
        x = width * (0.9 + Math.random() * 0.12);
        y = height * (0.2 + Math.random() * 0.56);
        vx = -(210 + Math.random() * 320);
        vy = -(240 + Math.random() * 290);
      } else {
        x = Math.random() * width;
        y = opts && opts.seedY !== undefined ? opts.seedY : -20 - Math.random() * 100;
        vx = (Math.random() - 0.5) * 42;
        vy = 54 + Math.random() * 88;
      }
      const depth = 0.5 + Math.random() * 0.9;
      return {
        kind: 'flake',
        x, y, vx, vy,
        gravity: isBurst ? 240 + Math.random() * 120 : 0,
        drag: isBurst ? 0.984 : 1,
        w: (6 + Math.random() * 8) * depth,
        h: (10 + Math.random() * 10) * depth,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 3.8,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 2.8 + Math.random() * 4.2,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 1.2 + Math.random() * 1.8,
        swayAmp: 18 + Math.random() * 24,
        alpha: 0.48 + Math.random() * 0.48,
        color: col,
        driftSpeed: 48 + Math.random() * 76
      };
    }

    function spawnDust(opts) {
      const col = Math.random() > 0.25 ? FOIL_COLORS[1] : FOIL_COLORS[0];
      return {
        kind: 'dust',
        x: Math.random() * width,
        y: opts && opts.seedY !== undefined ? opts.seedY : -10 - Math.random() * 60,
        vx: (Math.random() - 0.5) * 18,
        vy: 18 + Math.random() * 34,
        radius: 0.9 + Math.random() * 2.2,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 1.8 + Math.random() * 3.2,
        alpha: 0.26 + Math.random() * 0.52,
        color: col
      };
    }

    function seedBurst() {
      resize();
      const mobile = width <= 860;
      const sideRibbons = mobile ? 7 : 13;
      const sideFlakes = mobile ? 18 : 34;
      const driftRibbons = mobile ? 10 : 20;
      const driftFlakes = mobile ? 18 : 34;
      const dustCount = mobile ? 24 : 46;

      particles = [];
      for (let i = 0; i < sideRibbons; i++) {
        particles.push(spawnRibbon({ burst: true, fromSide: 'left' }));
        particles.push(spawnRibbon({ burst: true, fromSide: 'right' }));
      }
      for (let i = 0; i < sideFlakes; i++) {
        particles.push(spawnFlake({ burst: true, fromSide: 'left' }));
        particles.push(spawnFlake({ burst: true, fromSide: 'right' }));
      }
      for (let i = 0; i < driftRibbons; i++) {
        particles.push(spawnRibbon({ seedY: Math.random() * height * 0.85 - height * 0.15 }));
      }
      for (let i = 0; i < driftFlakes; i++) {
        particles.push(spawnFlake({ seedY: Math.random() * height * 0.9 - height * 0.15 }));
      }
      for (let i = 0; i < dustCount; i++) {
        particles.push(spawnDust({ seedY: Math.random() * height }));
      }
    }

    function drawRibbon(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      const segs = 18;
      const topPts = [];
      const botPts = [];
      for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        const angle = u * Math.PI * p.freq + p.phase;
        const cx = (u - 0.5) * p.length;
        const cy = Math.sin(angle) * p.amp;
        // 3D foil twist: flat ribbon narrows smoothly where viewed edge-on
        const twist = 0.24 + 0.76 * Math.abs(Math.cos(angle * 0.85));
        const hw = p.thickness * 0.5 * twist;
        topPts.push([cx, cy - hw]);
        botPts.push([cx, cy + hw]);
      }

      const grad = ctx.createLinearGradient(-p.length * 0.5, 0, p.length * 0.5, 0);
      const r = p.color.r, g = p.color.g, b = p.color.b;
      const hiR = Math.min(255, r + 52);
      const hiG = Math.min(255, g + 44);
      const hiB = Math.min(255, b + 24);
      const loR = Math.max(0, Math.round(r * 0.62));
      const loG = Math.max(0, Math.round(g * 0.56));
      const loB = Math.max(0, Math.round(b * 0.42));
      grad.addColorStop(0, `rgba(${loR}, ${loG}, ${loB}, ${(p.alpha * 0.88).toFixed(3)})`);
      grad.addColorStop(0.32, `rgba(${r}, ${g}, ${b}, ${p.alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${hiR}, ${hiG}, ${hiB}, ${Math.min(1, p.alpha * 1.08).toFixed(3)})`);
      grad.addColorStop(0.82, `rgba(${r}, ${g}, ${b}, ${p.alpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${loR}, ${loG}, ${loB}, ${(p.alpha * 0.86).toFixed(3)})`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(topPts[0][0], topPts[0][1]);
      for (let i = 1; i <= segs; i++) ctx.lineTo(topPts[i][0], topPts[i][1]);
      for (let i = segs; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1]);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawFlake(p) {
      const flip = Math.cos(p.tilt);
      const scaleX = 0.2 + 0.8 * Math.abs(flip);
      const shine = flip > 0 ? 1.12 : 0.76;
      const r = Math.min(255, Math.round(p.color.r * shine));
      const g = Math.min(255, Math.round(p.color.g * shine));
      const b = Math.min(255, Math.round(p.color.b * shine));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(scaleX, 1);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha.toFixed(3)})`;
      ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
      ctx.restore();
    }

    function drawDust(p) {
      const tw = 0.45 + 0.55 * Math.sin(p.twinklePhase);
      const a = p.alpha * tw;
      ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function step(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind === 'dust') {
          p.twinklePhase += p.twinkleSpeed * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y > height + 16) {
            p.y = -12;
            p.x = Math.random() * width;
          }
          if (p.x < -16) p.x = width + 12;
          else if (p.x > width + 16) p.x = -12;
          drawDust(p);
          continue;
        }

        if (p.gravity > 0) {
          p.vy += p.gravity * dt;
          const damp = Math.pow(p.drag, dt * 60);
          p.vx *= damp;
          if (p.vy > p.driftSpeed) {
            p.gravity = 0;
            p.vy = p.driftSpeed;
          }
        }
        p.swayPhase += p.swaySpeed * dt;
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * dt;
        p.y += p.vy * dt;
        p.rot += p.rotSpeed * dt;
        if (p.kind === 'ribbon') {
          p.phase += p.phaseSpeed * dt;
          drawRibbon(p);
        } else {
          p.tilt += p.tiltSpeed * dt;
          drawFlake(p);
        }

        if (p.y > height + 70 || p.x < -140 || p.x > width + 140) {
          particles[i] = p.kind === 'ribbon'
            ? spawnRibbon({ seedY: -35 - Math.random() * 90 })
            : spawnFlake({ seedY: -20 - Math.random() * 70 });
        }
      }

      if (isActive || fadeOutTimer) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    }

    function setActive(nextActive, sceneKey) {
      if (nextActive) {
        if (fadeOutTimer) {
          clearTimeout(fadeOutTimer);
          fadeOutTimer = null;
        }
        if (!isActive || sceneKey !== activeSceneKey) {
          isActive = true;
          activeSceneKey = sceneKey;
          stage.classList.add('is-celebrating');
          seedBurst();
          lastTime = 0;
          if (!rafId) rafId = requestAnimationFrame(step);
        }
      } else if (isActive) {
        isActive = false;
        activeSceneKey = null;
        stage.classList.remove('is-celebrating');
        // Keep gliding smoothly during the 0.45s CSS fade-out, then stop rAF & clear
        fadeOutTimer = setTimeout(() => {
          fadeOutTimer = null;
          if (!isActive) {
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
            ctx.clearRect(0, 0, width, height);
            particles = [];
          }
        }, 480);
      }
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();

    function destroy() {
      isActive = false;
      activeSceneKey = null;
      stage.classList.remove('is-celebrating');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (fadeOutTimer) {
        clearTimeout(fadeOutTimer);
        fadeOutTimer = null;
      }
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
      particles = [];
    }

    return { setActive, destroy };
  }

  /* ========================================================================
     2025 AWARD RECOGNITION GOLDEN FIREWORKS CONTROLLER
     Grand luxury celebration: 5-7 simultaneous large chrysanthemum bursts
     (180-280px desktop radius) across upper-left, center & upper-right,
     rising golden launch rockets, long double-glow trails, cascading sparks
     and dense champagne-gold dust strictly in the luxury gold palette.
     ======================================================================== */
  function createFireworksController(stage) {
    const canvas = document.getElementById('awftFireworksCanvas');
    const noop = { setActive: () => {}, setInView: () => {}, destroy: () => {} };
    if (!canvas || !stage) return noop;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return noop;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return noop;

    // Strict luxury gold palette (#F5D98A, #FFD34E, #D99A20, #B87916)
    const GOLD_PALETTE = [
      { r: 245, g: 217, b: 138 }, // Champagne gold #F5D98A
      { r: 255, g: 211, b: 78 },  // Bright gold #FFD34E
      { r: 217, g: 154, b: 32 },  // Deep gold #D99A20
      { r: 184, g: 121, b: 22 }   // Warm amber #B87916
    ];

    // 7 distributed upper zones covering 65-75% of the upper background + sides
    const ZONES = [
      { x: 0.13, y: 0.18, major: false, scale: 0.80 }, // Far upper-left
      { x: 0.24, y: 0.17, major: true,  scale: 1.00 }, // Prominent upper-left
      { x: 0.36, y: 0.20, major: false, scale: 0.62 }, // Mid-left secondary
      { x: 0.51, y: 0.08, major: true,  scale: 1.12 }, // Very large top-centre
      { x: 0.71, y: 0.10, major: false, scale: 0.68 }, // Upper-right secondary
      { x: 0.83, y: 0.27, major: true,  scale: 1.04 }, // Prominent upper-right
      { x: 0.64, y: 0.16, major: false, scale: 0.72 }  // Right-of-centre filler
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let fadeOutTimer = null;
    let lastTime = 0;
    let sceneActive = false;
    let sectionInView = true;
    let nextBurstIn = 0;
    let nextRocketIn = 0;
    let zoneCursor = 0;
    let rocketSide = 0;
    let bursts = [];
    let rockets = [];
    let sparks = [];
    let cascades = [];
    let dust = [];

    function resize() {
      const isMob = window.innerWidth <= 860;
      const rect = stage.getBoundingClientRect();
      width = Math.max(320, Math.round(isMob ? window.innerWidth : (rect.width || window.innerWidth)));
      height = Math.max(320, Math.round(isMob ? window.innerHeight : (rect.height || window.innerHeight)));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (sceneActive && dust.length === 0) seedDust();
    }

    function seedDust() {
      const isMob = width < 768;
      const count = isMob ? 90 : 190;
      dust = [];
      for (let i = 0; i < count; i++) {
        const col = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 9,
          vy: 5 + Math.random() * 14,
          radius: 0.7 + Math.random() * 1.9,
          alpha: 0.28 + Math.random() * 0.62,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 2.0 + Math.random() * 3.4,
          color: col
        });
      }
    }

    function spawnBurstAt(tx, ty, isMajor, zoneScale) {
      const isMob = width < 768;
      const viewportScale = isMob ? Math.min(width, height) / 720 : Math.min(1.12, width / 1400);
      // 180-280px radius on desktop for major explosions
      const targetRadius = (isMajor ? (200 + Math.random() * 80) : (105 + Math.random() * 55)) * zoneScale * viewportScale;

      const outerCount = isMajor
        ? (isMob ? 54 + Math.floor(Math.random() * 14) : 96 + Math.floor(Math.random() * 28))
        : (isMob ? 30 + Math.floor(Math.random() * 10) : 48 + Math.floor(Math.random() * 16));
      const innerCount = isMajor ? (isMob ? 24 : 44) : (isMob ? 12 : 20);

      const baseSpeed = targetRadius * 2.15;

      bursts.push({
        x: tx,
        y: ty,
        life: 0,
        maxLife: 1.25,
        radius: targetRadius * 0.95
      });

      // Outer long radial chrysanthemum rays
      for (let i = 0; i < outerCount; i++) {
        const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.085;
        const speed = baseSpeed * (0.68 + Math.random() * 0.42);
        const col = GOLD_PALETTE[Math.floor(Math.random() * 3)];
        sparks.push({
          x: tx,
          y: ty,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          trail: [{ x: tx, y: ty }],
          maxTrail: isMajor ? 28 : 20,
          size: isMajor ? (1.45 + Math.random() * 1.35) : (1.1 + Math.random() * 1.0),
          life: 0,
          maxLife: isMajor ? (1.85 + Math.random() * 0.75) : (1.35 + Math.random() * 0.6),
          gravity: 34 + Math.random() * 18,
          color: col,
          twinklePhase: Math.random() * Math.PI * 2
        });
      }

      // Inner dense starburst rays for rich full-center chrysanthemum depth
      for (let i = 0; i < innerCount; i++) {
        const angle = (Math.PI * 2 * i) / innerCount + (Math.random() - 0.5) * 0.14;
        const speed = baseSpeed * (0.30 + Math.random() * 0.34);
        const col = GOLD_PALETTE[Math.floor(Math.random() * 2)]; // #F5D98A / #FFD34E
        sparks.push({
          x: tx,
          y: ty,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          trail: [{ x: tx, y: ty }],
          maxTrail: 18,
          size: 1.2 + Math.random() * 1.1,
          life: 0,
          maxLife: 1.25 + Math.random() * 0.55,
          gravity: 22 + Math.random() * 12,
          color: col,
          twinklePhase: Math.random() * Math.PI * 2
        });
      }

      // Falling cascading golden sparks & glitter from explosion
      const cascadeCount = isMajor ? (isMob ? 8 : 16) : 6;
      for (let c = 0; c < cascadeCount; c++) {
        const cx = tx + (Math.random() - 0.5) * targetRadius * 1.15;
        const cy = ty + (Math.random() - 0.25) * targetRadius * 0.65;
        const col = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];
        cascades.push({
          x: cx,
          y: cy,
          vx: (Math.random() - 0.5) * 14,
          vy: 48 + Math.random() * 62,
          trail: [{ x: cx, y: cy }],
          size: 1.15 + Math.random() * 1.25,
          life: 0,
          maxLife: 1.65 + Math.random() * 1.0,
          color: col
        });
      }
    }

    function spawnZoneBurst(zoneIdx) {
      const z = ZONES[zoneIdx % ZONES.length];
      const jx = (Math.random() - 0.5) * width * 0.04;
      const jy = (Math.random() - 0.5) * height * 0.035;
      spawnBurstAt(width * z.x + jx, height * z.y + jy, z.major, z.scale);
    }

    function spawnRocket(sideIdx) {
      const isLeft = sideIdx % 2 === 0;
      const startX = width * (isLeft ? (0.14 + Math.random() * 0.05) : (0.78 + Math.random() * 0.06));
      const startY = height * (0.78 + Math.random() * 0.10);
      const targetY = height * (0.24 + Math.random() * 0.16);
      const vy = -(260 + Math.random() * 90);
      const vx = (Math.random() - 0.5) * 28;
      rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        targetY,
        trail: [{ x: startX, y: startY }],
        exploded: false
      });
    }

    function seedInitialCelebration() {
      bursts = [];
      rockets = [];
      sparks = [];
      cascades = [];
      seedDust();
      // Immediate 6-burst grand opening across upper-left, left-of-center, top-center, right-of-center & upper-right
      spawnZoneBurst(0);
      spawnZoneBurst(1);
      spawnZoneBurst(2);
      spawnZoneBurst(3);
      spawnZoneBurst(4);
      spawnZoneBurst(5);
      // Launch two rising golden rockets on left & right
      spawnRocket(0);
      spawnRocket(1);
      zoneCursor = 6;
      rocketSide = 0;
      nextBurstIn = 0.52;
      nextRocketIn = 1.6;
    }

    function isRunning() {
      return (sceneActive && sectionInView && !document.hidden) || !!fadeOutTimer;
    }

    function syncLoop() {
      if (isRunning()) {
        stage.classList.add('is-fireworks-active');
        if (!rafId) {
          lastTime = 0;
          rafId = requestAnimationFrame(step);
        }
      } else {
        stage.classList.remove('is-fireworks-active');
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    }

    function step(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const isMob = width < 768;
      const maxSparks = isMob ? 420 : 920;

      if (sceneActive && sectionInView && !document.hidden) {
        nextBurstIn -= dt;
        if (nextBurstIn <= 0 && sparks.length < maxSparks) {
          spawnZoneBurst(zoneCursor);
          zoneCursor = (zoneCursor + 1) % ZONES.length;
          if (sparks.length < maxSparks * 0.72) {
            spawnZoneBurst((zoneCursor + 2) % ZONES.length);
            zoneCursor = (zoneCursor + 1) % ZONES.length;
          }
          nextBurstIn = 0.55 + Math.random() * 0.55;
        }

        nextRocketIn -= dt;
        if (nextRocketIn <= 0 && rockets.length < 3) {
          spawnRocket(rocketSide++);
          nextRocketIn = 1.45 + Math.random() * 1.1;
        }
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 1. Floating golden dust & glitter across background
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.twinklePhase += d.twinkleSpeed * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y > height + 12) {
          d.y = -8;
          d.x = Math.random() * width;
        }
        if (d.x < -12) d.x = width + 8;
        else if (d.x > width + 12) d.x = -8;
        const tw = 0.35 + 0.65 * Math.sin(d.twinklePhase);
        ctx.fillStyle = `rgba(${d.color.r}, ${d.color.g}, ${d.color.b}, ${(d.alpha * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Rising golden rockets with glowing tails
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rk = rockets[i];
        rk.x += rk.vx * dt;
        rk.y += rk.vy * dt;
        rk.trail.push({ x: rk.x, y: rk.y });
        if (rk.trail.length > 22) rk.trail.shift();

        if (rk.trail.length > 1) {
          const len = rk.trail.length;
          for (let k = 1; k < len; k++) {
            const prog = k / len;
            ctx.strokeStyle = `rgba(255, 211, 78, ${(prog * prog * 0.85).toFixed(3)})`;
            ctx.lineWidth = 1.1 + 1.8 * prog;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(rk.trail[k - 1].x, rk.trail[k - 1].y);
            ctx.lineTo(rk.trail[k].x, rk.trail[k].y);
            ctx.stroke();
          }
        }

        // Rocket head glow
        const hg = ctx.createRadialGradient(rk.x, rk.y, 0, rk.x, rk.y, 14);
        hg.addColorStop(0, 'rgba(245, 217, 138, 0.95)');
        hg.addColorStop(0.4, 'rgba(255, 211, 78, 0.45)');
        hg.addColorStop(1, 'rgba(217, 154, 32, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(rk.x, rk.y, 14, 0, Math.PI * 2);
        ctx.fill();

        if (rk.y <= rk.targetY) {
          if (sparks.length < maxSparks) {
            spawnBurstAt(rk.x, rk.y, false, 0.78);
          }
          rockets.splice(i, 1);
        }
      }

      // 3. Bright golden core light bloom at each explosion origin
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt;
        if (b.life >= b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        const t = b.life / b.maxLife;
        const alpha = Math.pow(1 - t, 1.65) * 0.52;
        const curR = b.radius * (0.16 + 0.84 * Math.sin(t * Math.PI * 0.5));
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, curR);
        g.addColorStop(0, `rgba(245, 217, 138, ${Math.min(1, alpha * 1.6).toFixed(3)})`);
        g.addColorStop(0.24, `rgba(255, 211, 78, ${(alpha * 0.85).toFixed(3)})`);
        g.addColorStop(0.58, `rgba(217, 154, 32, ${(alpha * 0.34).toFixed(3)})`);
        g.addColorStop(1, 'rgba(184, 121, 22, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, curR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Radial firework particles with double-pass golden glow trails
      const dampBase = Math.pow(0.956, dt * 60);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        s.vx *= dampBase;
        s.vy = s.vy * dampBase + s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.twinklePhase += dt * 11;

        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > s.maxTrail) s.trail.shift();

        const p = s.life / s.maxLife;
        const fade = p < 0.08 ? p / 0.08 : Math.pow(1 - (p - 0.08) / 0.92, 1.32);
        const twinkle = 0.78 + 0.22 * Math.sin(s.twinklePhase);
        const alpha = Math.max(0, Math.min(1, fade * twinkle * 0.95));

        if (s.trail.length > 1) {
          const len = s.trail.length;
          for (let k = 1; k < len; k++) {
            const prog = k / len;
            const curveAlpha = alpha * Math.pow(prog, 1.35);
            // Soft outer amber/deep-gold glow pass
            ctx.strokeStyle = `rgba(217, 154, 32, ${(curveAlpha * 0.28).toFixed(3)})`;
            ctx.lineWidth = s.size * (0.7 + 1.8 * prog);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(s.trail[k - 1].x, s.trail[k - 1].y);
            ctx.lineTo(s.trail[k].x, s.trail[k].y);
            ctx.stroke();

            // Crisp bright gold inner ray
            ctx.strokeStyle = `rgba(${s.color.r}, ${s.color.g}, ${s.color.b}, ${(curveAlpha * 0.85).toFixed(3)})`;
            ctx.lineWidth = s.size * (0.25 + 0.78 * prog);
            ctx.beginPath();
            ctx.moveTo(s.trail[k - 1].x, s.trail[k - 1].y);
            ctx.lineTo(s.trail[k].x, s.trail[k].y);
            ctx.stroke();
          }
        }

        // Bright champagne-gold spark tip
        ctx.fillStyle = `rgba(245, 217, 138, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.95, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Cascading falling golden light trails & embers
      for (let i = cascades.length - 1; i >= 0; i--) {
        const c = cascades[i];
        c.life += dt;
        if (c.life >= c.maxLife) {
          cascades.splice(i, 1);
          continue;
        }
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vy *= Math.pow(0.986, dt * 60);
        c.trail.push({ x: c.x, y: c.y });
        if (c.trail.length > 20) c.trail.shift();

        const p = c.life / c.maxLife;
        const alpha = (p < 0.12 ? p / 0.12 : Math.pow(1 - (p - 0.12) / 0.88, 1.35)) * 0.85;
        if (c.trail.length > 1) {
          const len = c.trail.length;
          for (let k = 1; k < len; k++) {
            const prog = k / len;
            ctx.strokeStyle = `rgba(${c.color.r}, ${c.color.g}, ${c.color.b}, ${(alpha * prog * 0.74).toFixed(3)})`;
            ctx.lineWidth = c.size * (0.28 + 0.85 * prog);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(c.trail[k - 1].x, c.trail[k - 1].y);
            ctx.lineTo(c.trail[k].x, c.trail[k].y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(255, 211, 78, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (isRunning()) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
      }
    }

    function setActive(nextActive) {
      if (nextActive) {
        if (fadeOutTimer) {
          clearTimeout(fadeOutTimer);
          fadeOutTimer = null;
        }
        if (!sceneActive) {
          sceneActive = true;
          seedInitialCelebration();
        }
        syncLoop();
      } else if (sceneActive) {
        sceneActive = false;
        stage.classList.remove('is-fireworks-active');
        fadeOutTimer = setTimeout(() => {
          fadeOutTimer = null;
          if (!sceneActive) {
            syncLoop();
            ctx.clearRect(0, 0, width, height);
            bursts = [];
            rockets = [];
            sparks = [];
            cascades = [];
            dust = [];
          }
        }, 560);
      }
    }

    function setInView(inView) {
      sectionInView = !!inView;
      if (!sectionInView && !sceneActive) {
        ctx.clearRect(0, 0, width, height);
      }
      syncLoop();
    }

    function onVisibilityChange() {
      syncLoop();
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    resize();

    function destroy() {
      sceneActive = false;
      sectionInView = false;
      stage.classList.remove('is-fireworks-active');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (fadeOutTimer) {
        clearTimeout(fadeOutTimer);
        fadeOutTimer = null;
      }
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ctx.clearRect(0, 0, width, height);
      bursts = [];
      rockets = [];
      sparks = [];
      cascades = [];
      dust = [];
    }

    return { setActive, setInView, destroy };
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

    // Scale outer section height generously so scrolling through awards feels unhurried
    const sectionHeightVh = 100 + maxStep * 260;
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

    // Celebration canvas engine (runs ONLY on 2025 & 2026 Official Certificate scenes)
    const celebrationCanvas = document.getElementById('awftCelebrationCanvas');
    const celebration = createCelebrationEngine(celebrationCanvas, stage);
    const fireworks = createFireworksController(stage);

    let sectionObserver = null;
    if ('IntersectionObserver' in window) {
      sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          fireworks.setInView(entry.isIntersecting);
        });
      }, { threshold: 0.02 });
      sectionObserver.observe(section);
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

      const zApproach = isMobile ? 960 : 2200;
      const zLeave = isMobile ? 140 : 420;
      const approachFadeRate = isMobile ? 1.55 : 1.45;
      const leaveFadeRate = isMobile ? 2.15 : 1.8;

      // Pick nearest scene as active interactive scene while visible
      let nearestIdx = Math.round(pos);
      if (nearestIdx < 0) nearestIdx = 0;
      if (nearestIdx > maxStep) nearestIdx = maxStep;

      let shouldCelebrate = false;
      let shouldFireworks = false;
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
          opacity = 1 + d * approachFadeRate;
        } else if (d > 0) {
          z = d * zLeave;
          opacity = 1 - d * leaveFadeRate;
        }

        const clampedOpacity = Math.max(0, Math.min(1, opacity));

        // Straight fly-through along Z-axis (no sideways rotateZ tilt)
        el.style.transform = `translate3d(0, 0, ${z.toFixed(1)}px)`;
        el.style.opacity = clampedOpacity.toFixed(4);
        el.style.visibility = clampedOpacity <= 0 ? 'hidden' : 'visible';

        const isActive = k === nearestIdx && clampedOpacity > 0.25 && Math.abs(rawD) < 0.48;
        el.classList.toggle('is-active-scene', isActive);
        if (isActive && el.classList.contains('is-celebration-scene')) {
          shouldCelebrate = true;
        }
        if (isActive && el.hasAttribute('data-award-fireworks')) {
          shouldFireworks = true;
        }
      }

      // Trigger celebration strictly on the two Official Certificate scenes (2025 & 2026)
      celebration.setActive(shouldCelebrate, shouldCelebrate ? nearestIdx : null);
      // Trigger luxury golden fireworks strictly on the 2025 Award Recognition hero scene
      fireworks.setActive(shouldFireworks);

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
        scrub: 0.45,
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
      celebration.destroy();
      fireworks.destroy();
      if (sectionObserver) {
        sectionObserver.disconnect();
        sectionObserver = null;
      }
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
