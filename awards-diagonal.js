/**
 * DIAGONAL AWARDS EXHIBITION — ANIMATED ZIGZAG SCRIPT
 * Calculates true full-width diagonal S-curves between Left and Right anchors.
 * Drives real-time path drawing and glowing tracer head on scroll down.
 * Manages All Awards & Certificates Gallery Modal (12 authentic recognitions).
 */

(function () {
  'use strict';

  function initDiagonalExhibition() {
    const timeline = document.querySelector('.aw-zigzag-timeline');
    if (!timeline) return;

    const svgCanvas = document.querySelector('.aw-zigzag-svg-canvas');
    const pathBg = document.getElementById('awZigzagPathBg');
    const pathActive = document.getElementById('awZigzagPathActive');
    const tracerGroup = document.getElementById('awTracerGroup');

    let totalLength = 0;
    let isTicking = false;

    // -----------------------------------------------------------------
    // 1. CALCULATE TRUE WIDE S-CURVE DIAGONAL PATH
    // -----------------------------------------------------------------
    function calculateZigzagPath() {
      if (!svgCanvas || !pathActive || !timeline) return;

      const timelineRect = timeline.getBoundingClientRect();
      const width = timelineRect.width;
      const height = timelineRect.height;

      if (width <= 0 || height <= 0) return;

      svgCanvas.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svgCanvas.setAttribute('width', width);
      svgCanvas.setAttribute('height', height);

      // Collect anchor markers in exact DOM order
      const anchorPoints = [];

      // Start: Top Center
      anchorPoints.push({ x: width / 2, y: 10 });

      // Gather all milestone anchors and intermediate waypoint anchors
      const allAnchors = timeline.querySelectorAll('.aw-anchor-point, .aw-waypoint-anchor');
      allAnchors.forEach(el => {
        const rect = el.getBoundingClientRect();
        const x = (rect.left - timelineRect.left) + rect.width / 2;
        const y = (rect.top - timelineRect.top) + rect.height / 2;
        anchorPoints.push({ x, y });
      });

      // End: Bottom Center
      anchorPoints.push({ x: width / 2, y: height - 10 });

      if (anchorPoints.length < 3) return;

      // Construct smooth continuous cubic bezier curve
      let d = `M ${anchorPoints[0].x} ${anchorPoints[0].y}`;

      for (let i = 0; i < anchorPoints.length - 1; i++) {
        const p1 = anchorPoints[i];
        const p2 = anchorPoints[i + 1];

        const dy = p2.y - p1.y;

        // Smooth vertical tension for natural organic sweeps across the screen
        const cp1x = p1.x;
        const cp1y = p1.y + dy * 0.52;
        const cp2x = p2.x;
        const cp2y = p2.y - dy * 0.52;

        d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
      }

      // Apply to background guide and active drawing paths
      if (pathBg) pathBg.setAttribute('d', d);
      pathActive.setAttribute('d', d);

      // Cache total path length
      totalLength = pathActive.getTotalLength();
      pathActive.style.strokeDasharray = `${totalLength} ${totalLength}`;
      pathActive.style.strokeDashoffset = `${totalLength}`;

      updatePathOnScroll();
    }

    // -----------------------------------------------------------------
    // 2. SCROLL PROGRESS & PATH DRAWING ENGINE
    // -----------------------------------------------------------------
    function updatePathOnScroll() {
      if (!pathActive || totalLength <= 0) return;

      const timelineRect = timeline.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start drawing when the top of the awards section enters 75% of viewport
      const startTrigger = windowHeight * 0.75;
      // Complete drawing when bottom reaches 35% of viewport
      const endTrigger = windowHeight * 0.35;

      const totalDist = timelineRect.height + (startTrigger - endTrigger);
      const currentScroll = startTrigger - timelineRect.top;

      const progress = Math.max(0, Math.min(1, currentScroll / totalDist));
      const drawnLength = totalLength * progress;

      // Draw active golden stroke
      pathActive.style.strokeDashoffset = `${totalLength - drawnLength}`;

      // Move glowing tracer head along tip of drawn stroke
      if (tracerGroup) {
        if (drawnLength > 8 && drawnLength < totalLength - 4) {
          const point = pathActive.getPointAtLength(drawnLength);
          tracerGroup.setAttribute('transform', `translate(${point.x}, ${point.y})`);
          tracerGroup.style.opacity = '1';
        } else {
          tracerGroup.style.opacity = '0';
        }
      }

      // Activate milestone items as the line passes through them
      const items = timeline.querySelectorAll('.aw-zigzag-item');
      items.forEach(item => {
        const itemRect = item.getBoundingClientRect();
        if (itemRect.top < windowHeight * 0.7) {
          item.classList.add('aw-passed');
        } else {
          item.classList.remove('aw-passed');
        }
      });
    }

    function onScrollThrottled() {
      if (!isTicking) {
        requestAnimationFrame(() => {
          updatePathOnScroll();
          isTicking = false;
        });
        isTicking = true;
      }
    }

    // -----------------------------------------------------------------
    // 3. SCROLL LISTENERS (Lenis, Window Scroll, GSAP, Resize)
    // -----------------------------------------------------------------
    window.addEventListener('scroll', onScrollThrottled, { passive: true });

    if (window.lenis) {
      window.lenis.on('scroll', onScrollThrottled);
    } else {
      setTimeout(() => {
        if (window.lenis) window.lenis.on('scroll', onScrollThrottled);
      }, 500);
    }

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.create({
        trigger: timeline,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 0.2,
        onUpdate: () => onScrollThrottled()
      });
    }

    window.addEventListener('resize', debounce(calculateZigzagPath, 150));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(calculateZigzagPath);
    }

    setTimeout(calculateZigzagPath, 150);
    setTimeout(calculateZigzagPath, 600);

    // -----------------------------------------------------------------
    // 4. MULTI-CREDENTIAL TABS SWITCHER
    // -----------------------------------------------------------------
    const credTabs = document.querySelectorAll('.aw-cred-tab');
    credTabs.forEach(tab => {
      tab.addEventListener('click', function (e) {
        e.preventDefault();
        const parent = this.closest('.aw-cred-tabs');
        if (parent) {
          parent.querySelectorAll('.aw-cred-tab').forEach(t => t.classList.remove('active'));
        }
        this.classList.add('active');

        const itemId = this.getAttribute('data-item');
        const newImg = this.getAttribute('data-img');
        const newLabel = this.getAttribute('data-label');
        const newDesc = this.getAttribute('data-desc');

        const itemEl = document.getElementById(itemId);
        if (!itemEl) return;

        const subcaption = itemEl.querySelector('.aw-year-subcaption');
        if (subcaption && newLabel) {
          subcaption.textContent = newLabel;
        }

        const thumbBox = itemEl.querySelector('.aw-media-peek-thumb');
        const thumbImg = itemEl.querySelector('.aw-media-peek-thumb img');
        if (thumbImg && newImg) {
          thumbImg.src = newImg;
        }
        if (thumbBox && newImg) {
          thumbBox.classList.remove('is-tb-badge', 'is-poster', 'is-certificate', 'is-banner', 'is-designrush');
          if (newImg.includes('_2025_badge')) {
            thumbBox.classList.add('is-tb-badge');
          } else if (newImg.includes('banner')) {
            thumbBox.classList.add('is-banner');
          } else if (newImg.includes('certificate')) {
            thumbBox.classList.add('is-certificate');
          } else if (newImg.includes('poster') || newImg.includes('laurel')) {
            thumbBox.classList.add('is-poster');
          } else if (newImg.includes('designrush')) {
            thumbBox.classList.add('is-designrush');
          }
        }

        const descEl = itemEl.querySelector('.aw-info-desc');
        if (descEl && newDesc) {
          descEl.textContent = newDesc;
        }

        const visualCluster = itemEl.querySelector('.aw-visual-cluster');
        if (visualCluster && newImg) {
          visualCluster.setAttribute('data-modal-img', newImg);
        }
      });
    });

    // -----------------------------------------------------------------
    // 5. ALL AWARDS GALLERY MODAL (DIAGONAL ZIGZAG EXHIBITION)
    // -----------------------------------------------------------------
    const galleryModal = document.getElementById('awAllAwardsModal');
    const modal = document.getElementById('awDiagonalModal');
    const btnViewAll = document.getElementById('btnViewAllAwards');
    const galleryCloseBtn = galleryModal ? galleryModal.querySelector('.aw-gallery-close-btn') : null;
    const galleryScrollBody = galleryModal ? galleryModal.querySelector('.aw-gallery-scroll-body') : null;

    // Portal modals to document.body so fixed z-index is above navbar stacking context
    if (galleryModal && galleryModal.parentElement !== document.body) {
      document.body.appendChild(galleryModal);
    }
    if (modal && modal.parentElement !== document.body) {
      document.body.appendChild(modal);
    }

    function classifyAwardThumb(src) {
      if (!src) return '';
      if (src.includes('_2025_badge')) return 'is-tb-badge';
      if (src.includes('designrush')) return 'is-designrush';
      if (src.includes('banner')) return 'is-banner';
      if (src.includes('certificate')) return 'is-certificate';
      if (src.includes('poster') || src.includes('laurel')) return 'is-poster';
      return '';
    }

    function escapeHtml(str) {
      return String(str || '').replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    // Build alternating zigzag timeline inside All Recognitions modal
    let galleryTimeline = null;
    let gallerySvg = null;
    let galleryPathBg = null;
    let galleryPathActive = null;
    let galleryTracerGroup = null;
    let galleryTotalLength = 0;

    function buildGalleryZigzagTimeline() {
      if (!galleryScrollBody) return;
      const oldGrid = galleryScrollBody.querySelector('.aw-gallery-grid');
      if (!oldGrid) return;
      const sourceCards = Array.from(oldGrid.querySelectorAll('.aw-gcard')).sort((a, b) => {
        const ya = parseInt((a.querySelector('.aw-gcard-pill')?.textContent || '').match(/\b(20\d{2})\b/)?.[1] || '2025', 10);
        const yb = parseInt((b.querySelector('.aw-gcard-pill')?.textContent || '').match(/\b(20\d{2})\b/)?.[1] || '2025', 10);
        return ya - yb;
      });
      if (!sourceCards.length) return;

      const wrap = document.createElement('div');
      wrap.className = 'aw-zigzag-timeline aw-gallery-zigzag-timeline';
      wrap.innerHTML = `
        <svg class="aw-zigzag-svg-canvas" aria-hidden="true">
          <defs>
            <linearGradient id="awGalleryGoldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9" />
              <stop offset="15%" stop-color="#E8CE91" />
              <stop offset="50%" stop-color="#D4AF37" />
              <stop offset="85%" stop-color="#E8CE91" />
              <stop offset="100%" stop-color="#D4AF37" />
            </linearGradient>
            <filter id="awGalleryTracerGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path id="awGalleryPathBg" class="aw-zigzag-path-bg" d="" />
          <path id="awGalleryPathActive" class="aw-zigzag-path-active" d="" />
          <g id="awGalleryTracerGroup" class="aw-tracer-group" style="opacity: 0;">
            <circle cx="0" cy="0" r="10" fill="rgba(212, 175, 55, 0.25)" />
            <circle cx="0" cy="0" r="5" fill="#F8E19A" filter="url(#awGalleryTracerGlow)" />
          </g>
        </svg>
      `;

      sourceCards.forEach((card, idx) => {
        const cat = card.getAttribute('data-cat') || 'all';
        const pillRaw = (card.querySelector('.aw-gcard-pill')?.textContent || '2025 RECOGNITION').trim();
        const yearMatch = pillRaw.match(/\b(20\d{2})\b/);
        const year = yearMatch ? yearMatch[1] : '2025';
        const subRaw = pillRaw.replace(year, '').trim() || 'Recognition';
        const subcaption = subRaw.charAt(0).toUpperCase() + subRaw.slice(1).toLowerCase();

        const imgEl = card.querySelector('.aw-gcard-media img');
        const imgSrc = imgEl ? imgEl.getAttribute('src') : '';
        const imgAlt = imgEl ? imgEl.getAttribute('alt') : '';
        const title = card.querySelector('.aw-gcard-title')?.textContent?.trim() || '';
        const org = card.querySelector('.aw-gcard-org')?.textContent?.trim() || '';
        const desc = card.querySelector('.aw-gcard-desc')?.textContent?.trim() || '';
        const linkEl = card.querySelector('.aw-gcard-link');
        const href = linkEl ? linkEl.getAttribute('href') : '#';
        const isExternal = linkEl && linkEl.getAttribute('target') === '_blank';
        const linkLabel = (linkEl ? linkEl.textContent : 'View recognition').replace(/[→↗]/g, '').trim();
        const isPdf = cat === 'pdf';
        const isPhotoModal = cat === 'star-excellence' || isPdf;
        const numLabel = String(idx + 1).padStart(2, '0');
        const thumbClass = classifyAwardThumb(imgSrc);

        const article = document.createElement('article');
        article.className = 'aw-zigzag-item ' + (idx % 2 === 0 ? 'aw-item-odd' : 'aw-item-even');
        article.setAttribute('data-cat', cat);
        article.innerHTML = `
          <div class="aw-visual-cluster"
            data-modal-img="${escapeHtml(imgSrc)}"
            ${isPdf ? `data-is-pdf="true" data-pdf-url="${escapeHtml(href)}"` : ''}
            title="Click to preview award">
            <div class="aw-anchor-point"></div>
            <div class="aw-halo-glow"></div>
            <div class="aw-symbol-icon-wrap">
              <svg class="aw-symbol-icon aw-star-sparkle" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.7 9.3L24 12L14.7 14.7L12 24L9.3 14.7L0 12L9.3 9.3L12 0Z" />
              </svg>
            </div>
            <div class="aw-big-year">${escapeHtml(year)}</div>
            <div class="aw-year-subcaption">${escapeHtml(subcaption)}</div>
            <div class="aw-media-peek-thumb ${thumbClass}">
              <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(imgAlt)}" loading="lazy" />
            </div>
          </div>
          <div class="aw-text-cluster">
            <span class="aw-info-tag">${numLabel} &mdash; ${escapeHtml(subRaw.toUpperCase())}</span>
            <h3 class="aw-info-title">${escapeHtml(title)}</h3>
            <div class="aw-info-org">${escapeHtml(org)}</div>
            <p class="aw-info-desc">${escapeHtml(desc)}</p>
            <div>
              <a href="${escapeHtml(href)}"
                ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}
                ${isPhotoModal ? 'data-modal="true"' : ''}
                class="aw-link-primary">
                <span>${escapeHtml(linkLabel)}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"></path>
                </svg>
              </a>
            </div>
          </div>
        `;
        wrap.appendChild(article);

        if (idx < sourceCards.length - 1) {
          const wp = document.createElement('div');
          wp.className = 'aw-waypoint-container';
          wp.innerHTML = `<div class="aw-waypoint-badge">&darr;</div><div class="aw-waypoint-anchor"></div>`;
          wrap.appendChild(wp);
        }
      });

      oldGrid.replaceWith(wrap);
      galleryTimeline = wrap;
      gallerySvg = wrap.querySelector('.aw-zigzag-svg-canvas');
      galleryPathBg = wrap.querySelector('#awGalleryPathBg');
      galleryPathActive = wrap.querySelector('#awGalleryPathActive');
      galleryTracerGroup = wrap.querySelector('#awGalleryTracerGroup');
      applyGalleryFilter('all');
    }

    function updateGalleryPathOnScroll() {
      if (!galleryTimeline || !galleryPathActive || !galleryScrollBody || galleryTotalLength <= 0) return;

      const sbRect = galleryScrollBody.getBoundingClientRect();
      const tlRect = galleryTimeline.getBoundingClientRect();
      const sbH = galleryScrollBody.clientHeight || sbRect.height;

      const startTrigger = sbRect.top + sbH * 0.72;
      const endTrigger = sbRect.top + sbH * 0.30;
      const totalDist = Math.max(1, tlRect.height + (startTrigger - endTrigger));
      const currentScroll = startTrigger - tlRect.top;

      const progress = Math.max(0.08, Math.min(1, currentScroll / totalDist));
      const drawnLength = galleryTotalLength * progress;

      galleryPathActive.style.strokeDashoffset = `${galleryTotalLength - drawnLength}`;

      if (galleryTracerGroup) {
        if (drawnLength > 8 && drawnLength < galleryTotalLength - 4) {
          const pt = galleryPathActive.getPointAtLength(drawnLength);
          galleryTracerGroup.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
          galleryTracerGroup.style.opacity = '1';
        } else {
          galleryTracerGroup.style.opacity = '0';
        }
      }
    }

    function calculateGalleryZigzagPath() {
      if (!galleryTimeline || !gallerySvg || !galleryPathActive) return;
      const rect = galleryTimeline.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) return;

      gallerySvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      gallerySvg.setAttribute('width', w);
      gallerySvg.setAttribute('height', h);

      const pts = [{ x: w / 2, y: 10 }];
      const anchors = galleryTimeline.querySelectorAll('.aw-anchor-point, .aw-waypoint-anchor');
      anchors.forEach(a => {
        const parentItem = a.closest('.aw-zigzag-item, .aw-waypoint-container');
        if (parentItem && parentItem.classList.contains('aw-gallery-hidden')) return;
        const ar = a.getBoundingClientRect();
        if (ar.width === 0 && ar.height === 0 && ar.top === 0) return;
        pts.push({
          x: (ar.left - rect.left) + ar.width / 2,
          y: (ar.top - rect.top) + ar.height / 2
        });
      });
      pts.push({ x: w / 2, y: Math.max(20, h - 10) });

      if (pts.length < 3) {
        if (galleryPathBg) galleryPathBg.setAttribute('d', '');
        galleryPathActive.setAttribute('d', '');
        galleryTotalLength = 0;
        return;
      }

      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const dy = p2.y - p1.y;
        d += ` C ${p1.x} ${p1.y + dy * 0.52}, ${p2.x} ${p2.y - dy * 0.52}, ${p2.x} ${p2.y}`;
      }

      if (galleryPathBg) galleryPathBg.setAttribute('d', d);
      galleryPathActive.setAttribute('d', d);
      galleryTotalLength = galleryPathActive.getTotalLength();
      galleryPathActive.style.strokeDasharray = `${galleryTotalLength} ${galleryTotalLength}`;
      updateGalleryPathOnScroll();
    }

    function applyGalleryFilter(cat) {
      if (!galleryTimeline) return;
      const items = Array.from(galleryTimeline.querySelectorAll('.aw-zigzag-item'));
      const waypoints = Array.from(galleryTimeline.querySelectorAll('.aw-waypoint-container'));

      let visibleCount = 0;
      const visibleItems = [];
      items.forEach(item => {
        const match = (cat === 'all' || item.getAttribute('data-cat') === cat);
        item.classList.toggle('aw-gallery-hidden', !match);
        if (match) {
          const isOdd = visibleCount % 2 === 0;
          item.classList.toggle('aw-item-odd', isOdd);
          item.classList.toggle('aw-item-even', !isOdd);
          const vis = item.querySelector('.aw-visual-cluster');
          const txt = item.querySelector('.aw-text-cluster');
          if (vis && txt) {
            if (isOdd) {
              item.appendChild(vis);
              item.appendChild(txt);
            } else {
              item.appendChild(txt);
              item.appendChild(vis);
            }
          }
          visibleItems.push(item);
          visibleCount++;
        }
      });

      // Only keep waypoints directly preceding a second-or-later visible item
      waypoints.forEach(wp => wp.classList.add('aw-gallery-hidden'));
      visibleItems.forEach((vItem, vIdx) => {
        if (vIdx > 0 && vItem.previousElementSibling && vItem.previousElementSibling.classList.contains('aw-waypoint-container')) {
          vItem.previousElementSibling.classList.remove('aw-gallery-hidden');
        }
      });

      if (galleryScrollBody) galleryScrollBody.scrollTop = 0;
      requestAnimationFrame(calculateGalleryZigzagPath);
    }

    buildGalleryZigzagTimeline();

    if (galleryScrollBody) {
      let galleryTick = false;
      galleryScrollBody.addEventListener('scroll', function () {
        if (!galleryTick) {
          requestAnimationFrame(() => {
            updateGalleryPathOnScroll();
            galleryTick = false;
          });
          galleryTick = true;
        }
      }, { passive: true });
    }
    window.addEventListener('resize', debounce(calculateGalleryZigzagPath, 150));

    function syncModalScrollLock() {
      const anyOpen =
        (galleryModal && galleryModal.classList.contains('active')) ||
        (modal && modal.classList.contains('active'));
      if (anyOpen) {
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        if (window.lenis) window.lenis.stop();
      } else {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        if (window.lenis) window.lenis.start();
      }
    }

    if (btnViewAll && galleryModal) {
      btnViewAll.addEventListener('click', function () {
        galleryModal.classList.add('active');
        if (galleryScrollBody) galleryScrollBody.scrollTop = 0;
        syncModalScrollLock();
        requestAnimationFrame(() => {
          setTimeout(calculateGalleryZigzagPath, 60);
        });
      });
    }

    function closeGalleryModal() {
      if (!galleryModal) return;
      galleryModal.classList.remove('active');
      syncModalScrollLock();
    }

    if (galleryCloseBtn) galleryCloseBtn.addEventListener('click', closeGalleryModal);
    if (galleryModal) {
      galleryModal.addEventListener('click', function (e) {
        if (e.target === galleryModal) closeGalleryModal();
      });
    }

    // Filter pills inside All Awards Gallery
    const galleryFilterPills = document.querySelectorAll('.aw-gallery-pill');
    galleryFilterPills.forEach(pill => {
      pill.addEventListener('click', function () {
        galleryFilterPills.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        applyGalleryFilter(this.getAttribute('data-filter'));
      });
    });

    // -----------------------------------------------------------------
    // 6. SINGLE ITEM LIGHTBOX MODAL
    // -----------------------------------------------------------------
    const modalClose = modal ? modal.querySelector('.aw-modal-close-btn') : null;
    const modalImg = modal ? modal.querySelector('.aw-modal-img') : null;
    const modalPdf = modal ? modal.querySelector('.aw-modal-pdf-frame') : null;
    const modalTitle = modal ? modal.querySelector('.aw-modal-title') : null;
    const modalSub = modal ? modal.querySelector('.aw-modal-subtitle') : null;
    const modalCta = modal ? modal.querySelector('.aw-modal-cta') : null;

    function openModal(data) {
      if (!modal) return;

      if (modalTitle) modalTitle.textContent = data.title || 'Official Recognition';
      if (modalSub) modalSub.textContent = data.org || 'Riyadvi Software Technologies';

      if (data.isPdf) {
        if (modalImg) modalImg.style.display = 'none';
        if (modalPdf) {
          modalPdf.style.display = 'block';
          modalPdf.src = data.pdfUrl || '/assets/awards/Official_Certificate_of_Excellence_TechBehemoths_Global_Awards_2025.pdf';
        }
        if (modalCta) {
          modalCta.href = data.pdfUrl || '/assets/awards/Official_Certificate_of_Excellence_TechBehemoths_Global_Awards_2025.pdf';
          modalCta.textContent = 'Download Official Certificate (PDF) ↗';
        }
      } else {
        if (modalPdf) {
          modalPdf.style.display = 'none';
          modalPdf.src = '';
        }
        if (modalImg) {
          modalImg.style.display = 'block';
          modalImg.src = data.imgSrc || '';
          modalImg.alt = data.title || 'Award Image';
        }
        if (modalCta) {
          modalCta.href = data.verifyUrl || 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited';
          modalCta.textContent = 'Verify Official Recognition ↗';
        }
      }

      modal.classList.add('active');
      syncModalScrollLock();
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('active');
      syncModalScrollLock();
      if (modalPdf) modalPdf.src = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (modal && modal.classList.contains('active')) {
          closeModal();
        } else if (galleryModal && galleryModal.classList.contains('active')) {
          closeGalleryModal();
        }
      }
    });

    // Click on milestone visual clusters to open preview modal
    document.querySelectorAll('.aw-visual-cluster').forEach(cluster => {
      cluster.addEventListener('click', function () {
        const item = this.closest('.aw-zigzag-item');
        const imgSrc = this.getAttribute('data-modal-img') || (this.querySelector('.aw-media-peek-thumb img') ? this.querySelector('.aw-media-peek-thumb img').src : '');
        const title = item ? (item.querySelector('.aw-info-title') ? item.querySelector('.aw-info-title').textContent : '') : '';
        const org = item ? (item.querySelector('.aw-info-org') ? item.querySelector('.aw-info-org').textContent : '') : '';
        const isPdf = this.getAttribute('data-is-pdf') === 'true';
        const pdfUrl = this.getAttribute('data-pdf-url') || '';
        const linkEl = item ? item.querySelector('.aw-link-primary') : null;

        openModal({
          title,
          org,
          imgSrc,
          isPdf,
          pdfUrl,
          verifyUrl: linkEl ? linkEl.href : ''
        });
      });
    });

    // Click on gallery card media to inspect in full resolution
    document.querySelectorAll('.aw-gcard-media').forEach(cardMedia => {
      cardMedia.addEventListener('click', function () {
        const card = this.closest('.aw-gcard');
        const img = this.querySelector('img');
        const title = card ? (card.querySelector('.aw-gcard-title') ? card.querySelector('.aw-gcard-title').textContent : '') : '';
        const org = card ? (card.querySelector('.aw-gcard-org') ? card.querySelector('.aw-gcard-org').textContent : '') : '';
        const link = card ? card.querySelector('.aw-gcard-link') : null;
        const isPdf = card && card.getAttribute('data-cat') === 'pdf';

        openModal({
          title,
          org,
          imgSrc: img ? img.src : '',
          isPdf,
          pdfUrl: isPdf ? '/assets/awards/Official_Certificate_of_Excellence_TechBehemoths_Global_Awards_2025.pdf' : '',
          verifyUrl: link ? link.href : ''
        });
      });
    });

    // Click on primary link or view recognition
    document.querySelectorAll('.aw-link-primary[data-modal="true"]').forEach(link => {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const item = this.closest('.aw-zigzag-item');
        if (!item) return;
        const visual = item.querySelector('.aw-visual-cluster');
        if (visual) visual.click();
      });
    });

    // Scroll cue
    const cueBtn = document.querySelector('.aw-diag-cue');
    if (cueBtn) {
      cueBtn.addEventListener('click', function (e) {
        e.preventDefault();
        const first = document.querySelector('.aw-zigzag-item');
        if (first) {
          if (window.lenis) {
            window.lenis.scrollTo(first, { offset: -60, duration: 1.2 });
          } else {
            first.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });
    }
  }

  function debounce(fn, wait) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDiagonalExhibition);
  } else {
    initDiagonalExhibition();
  }
})();
