/* ==========================================================================
   HOME GROWTH FUNNEL (#growthFunnel)
   Scroll-down V-funnel animation: tiers enter one by one from left & right
   ========================================================================== */
(function () {
  'use strict';

  const section = document.getElementById('growthFunnel');
  if (!section || section.dataset.gfInit === '1') return;
  section.dataset.gfInit = '1';

  const tiers = [...section.querySelectorAll('.gf-tier')];
  const glow = section.querySelector('.gf-funnel-glow');
  const form = document.getElementById('gfConsultForm');
  const statusEl = document.getElementById('gfFormStatus');
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initFunnelScroll() {
    if (mqReduce.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      tiers.forEach((t) => {
        t.style.opacity = '1';
        t.style.transform = 'none';
      });
      if (glow) glow.style.opacity = '1';
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const pinEl = document.getElementById('gfPin') || section;
    const funnelCol = document.getElementById('gfFunnelCol');
    const formCol = document.getElementById('gfFormCol');
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    const xDist = isMobile ? 48 : 130;

    tiers.forEach((tier, i) => {
      const fromLeft = tier.dataset.side === 'left' || i % 2 === 0;
      gsap.set(tier, {
        opacity: 0,
        x: fromLeft ? -xDist : xDist,
        y: -26
      });
    });
    if (glow) gsap.set(glow, { opacity: 0, scaleX: 0.6 });
    if (!isMobile) {
      if (funnelCol) gsap.set(funnelCol, { x: 0, scale: 1 });
      if (formCol) gsap.set(formCol, { opacity: 0, x: 96, yPercent: 0, pointerEvents: 'none' });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinEl,
        start: 'top top',
        end: () => '+=' + Math.round(window.innerHeight * (isMobile ? 1.4 : 2.3)),
        pin: pinEl,
        pinSpacing: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    // Phase 1: Funnel tiers enter one by one from left & right in the center
    tiers.forEach((tier, i) => {
      tl.to(
        tier,
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.34,
          ease: 'power3.out'
        },
        i * 0.3
      );
    });

    if (glow) {
      tl.to(
        glow,
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.25,
          ease: 'power2.out'
        },
        tiers.length * 0.3 - 0.1
      );
    }

    // Phase 2 (Desktop): Funnel moves to the left, Consultation form slides in on the right
    if (!isMobile && funnelCol && formCol) {
      const phase2Start = tiers.length * 0.3 + 0.22;
      tl.to(
        funnelCol,
        {
          x: () => -Math.min(290, Math.round(window.innerWidth * 0.21)),
          scale: 0.78,
          duration: 0.6,
          ease: 'power2.inOut'
        },
        phase2Start
      );
      tl.set(formCol, { pointerEvents: 'auto' }, phase2Start + 0.12);
      tl.to(
        formCol,
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          ease: 'power3.out'
        },
        phase2Start + 0.12
      );
      tl.to({}, { duration: 0.35 });
    } else {
      tl.to({}, { duration: 0.35 });
    }
  }

  const CONSULT_ENDPOINT = 'https://formsubmit.co/ajax/info@riyadvisoftwaretechnologies.com';

  if (form && statusEl) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nameVal = (form.elements.name?.value || '').trim();
      const phoneVal = (form.elements.phone?.value || '').trim();
      const emailVal = (form.elements.email?.value || '').trim();
      const messageVal = (form.elements.message?.value || '').trim();
      const submitBtn = form.querySelector('button[type="submit"]');
      const btnLabel = submitBtn ? submitBtn.querySelector('span') : null;

      if (!nameVal || !phoneVal || !emailVal) {
        statusEl.textContent = 'Please fill in your name, mobile number, and email.';
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-busy', 'true');
      }
      if (btnLabel) btnLabel.textContent = 'Sending...';
      statusEl.textContent = 'Sending your request...';

      const payload = {
        source: 'Home Page — Free Consultation Funnel Form',
        name: nameVal,
        phone: phoneVal,
        email: emailVal,
        message: messageVal || 'No message provided',
        _replyto: emailVal,
        _subject: 'New Free Consultation Request from ' + nameVal,
        _template: 'table',
        _captcha: 'false',
        source_page: window.location.href,
        submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'
      };

      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), 45000) : null;

      try {
        const res = await fetch(CONSULT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload),
          keepalive: true,
          signal: controller ? controller.signal : undefined
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false' || data.success === false) {
          throw new Error('Submission failed');
        }
        statusEl.textContent = 'Thank you, ' + nameVal + '! Your request has been sent. Our experts will connect with you shortly.';
        form.reset();
      } catch (err) {
        console.error('Consultation form dispatch failed:', err);
        statusEl.textContent = 'Could not send your request right now. Please try again.';
      } finally {
        if (timer) clearTimeout(timer);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-busy');
        }
        if (btnLabel) btnLabel.textContent = 'Request Callback';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFunnelScroll, { once: true });
  } else {
    initFunnelScroll();
  }
})();
