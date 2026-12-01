/**
 * RIYADVI SOFTWARE TECHNOLOGIES — SERVICES COMMON ENGINE
 * Handles sticky subnav scrollspy, smooth scrolling, trending carousel dragging,
 * reading progress bar, and interactive components.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSubnavScrollSpy();
  initTrendingCarousel();
  initReadingProgressBar();
  initSmoothAnchorScrolling();
  initScrollFadeUp();
});

/* ==========================================================================
   1. SUBNAV SCROLLSPY & ACTIVE SECTION INDICATOR
   ========================================================================== */
function initSubnavScrollSpy() {
  const subnav = document.getElementById('serviceSubnav') || document.getElementById('svcSubnav');
  const navLinks = document.querySelectorAll('.svc-subnav-anchor, .svc-subnav-item');
  if (!navLinks.length) return;

  const sectionIds = Array.from(navLinks).map(link => {
    const href = link.getAttribute('href');
    return href && href.startsWith('#') ? href.substring(1) : null;
  }).filter(Boolean);

  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  function onScroll() {
    const scrollPos = window.scrollY + 90;

    let currentSectionId = null;
    for (let i = sections.length - 1; i >= 0; i--) {
      const sec = sections[i];
      if (sec.offsetTop <= scrollPos) {
        currentSectionId = sec.getAttribute('id');
        break;
      }
    }

    if (!currentSectionId && sections.length > 0) {
      currentSectionId = sections[0].getAttribute('id');
    }

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
        // Auto scroll subnav on mobile so active link is visible
        if (subnav) {
          const linksContainer = subnav.querySelector('.svc-subnav-links');
          if (linksContainer) {
            const linkLeft = link.offsetLeft;
            const containerScroll = linksContainer.scrollLeft;
            const containerWidth = linksContainer.clientWidth;
            if (linkLeft < containerScroll || linkLeft > containerScroll + containerWidth - 100) {
              linksContainer.scrollTo({ left: linkLeft - 40, behavior: 'smooth' });
            }
          }
        }
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   2. SMOOTH ANCHOR SCROLLING (OFFSET ADJUSTMENT)
   ========================================================================== */
function initSmoothAnchorScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href').substring(1);
      if (!targetId) return;

      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        // Calculate offset (Sticky Subnav = ~56px + breathing room)
        const headerOffset = 68;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Update URL hash without jumping
        history.pushState(null, null, `#${targetId}`);
      }
    });
  });
}

/* ==========================================================================
   3. WHAT'S TRENDING CAROUSEL (DRAG, ARROWS & SWIPE)
   ========================================================================== */
function initTrendingCarousel() {
  const viewport = document.getElementById('svcCarouselViewport');
  const prevBtn = document.getElementById('svcCarouselPrev');
  const nextBtn = document.getElementById('svcCarouselNext');

  if (!viewport) return;

  const cardWidth = 408; // 380px + 28px gap

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      viewport.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      viewport.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });
  }

  // Mouse drag functionality
  let isDown = false;
  let startX;
  let scrollLeft;

  viewport.addEventListener('mousedown', (e) => {
    isDown = true;
    viewport.classList.add('is-dragging');
    startX = e.pageX - viewport.offsetLeft;
    scrollLeft = viewport.scrollLeft;
  });

  viewport.addEventListener('mouseleave', () => {
    isDown = false;
    viewport.classList.remove('is-dragging');
  });

  viewport.addEventListener('mouseup', () => {
    isDown = false;
    viewport.classList.remove('is-dragging');
  });

  viewport.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - viewport.offsetLeft;
    const walk = (x - startX) * 1.6;
    viewport.scrollLeft = scrollLeft - walk;
  });
}

/* ==========================================================================
   4. ARTICLE READING PROGRESS BAR
   ========================================================================== */
function initReadingProgressBar() {
  const bar = document.getElementById('svcReadingProgress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      bar.style.width = Math.min(100, Math.max(0, progress)) + '%';
    }
  }, { passive: true });
}

/* ==========================================================================
   5. SCROLL-DRIVEN FADE-UP ANIMATION ENGINE (ALL SERVICE PAGES)
   ========================================================================== */
function initScrollFadeUp() {
  // Mark HTML ready so initial hiding styles kick in cleanly
  document.documentElement.classList.add('svc-scroll-ready');

  // Select all major service page sections, cards, and content blocks
  const targetSelectors = [
    '.svc-section-header',
    '.svc-narrative-card',
    '.svc-diagnostic-box',
    '.svc-insight-col',
    '.svc-capability-card',
    '.svc-expertise-box',
    '.svc-expertise-card',
    '.svc-article-card',
    '.svc-tech-card',
    '.svc-process-step',
    '.svc-cta-banner',
    '.svc-cta-box',
    '.svc-article-body > p',
    '.svc-article-body > h2',
    '.svc-article-body > ul',
    '.svc-article-body > ol',
    '.svc-article-body > blockquote',
    '.svc-article-callout',
    '.svc-article-references',
    '.svc-sidebar-card',
    '.svc-fade-up'
  ].join(', ');

  const elements = document.querySelectorAll(targetSelectors);
  if (!elements.length) return;

  // Stagger delays for horizontal grids and groups
  const gridContainers = document.querySelectorAll('.svc-insights-strip, .svc-expertise-grid, .svc-tech-grid, .svc-carousel-track');
  gridContainers.forEach(container => {
    const children = container.querySelectorAll('.svc-insight-col, .svc-expertise-box, .svc-expertise-card, .svc-tech-card, .svc-article-card');
    children.forEach((child, index) => {
      const delay = (index % 4) * 100; // 0ms, 100ms, 200ms, 300ms
      child.style.setProperty('--reveal-delay', `${delay}ms`);
    });
  });

  // Stagger for narrative challenge cards
  const narrativeCards = document.querySelectorAll('.svc-narrative-card');
  narrativeCards.forEach((card, index) => {
    card.style.setProperty('--reveal-delay', `${index * 110}ms`);
  });

  // Stagger for process steps
  const processSteps = document.querySelectorAll('.svc-process-step');
  processSteps.forEach((step, index) => {
    step.style.setProperty('--reveal-delay', `${Math.min(250, index * 60)}ms`);
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.02
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('is-revealed');

        // Once settled after transition, remove will-change and filters
        setTimeout(() => {
          el.classList.add('is-settled');
        }, 900);

        obs.unobserve(el);
      }
    });
  }, observerOptions);

  elements.forEach(el => {
    el.classList.add('svc-fade-up');

    // If already in the upper viewport on initial load, reveal immediately without jump
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('is-revealed', 'is-settled');
    } else {
      observer.observe(el);
    }
  });
}
