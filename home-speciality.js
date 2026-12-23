/**
 * RIYADVI HOME — COMPANY SPECIALITY "FOCUS RINGS" + FOCUS BARS
 * Single editable data array drives the concentric SVG rings, button rows,
 * center HTML readout, reserved-height description, and 3.2s auto-tour.
 * Zero scroll listeners. Respects prefers-reduced-motion. Cleans up on pagehide.
 */
(function () {
  'use strict';

  // Edit services, percentages, ring colors, or descriptions here.
  // NOTE: All descriptions below are editable placeholder copy.
  const SPECIALITIES = [
    {
      name: 'Digital Marketing',
      percent: 15,
      color: '#f6df9b',
      description: 'Campaign strategy, search visibility, and performance marketing focused on measurable business growth.'
    },
    {
      name: 'SMM',
      percent: 15,
      color: '#e5c887',
      description: 'Consistent social media management, creative posts, and audience engagement across major platforms.'
    },
    {
      name: 'B2B Lead Generation',
      percent: 10,
      color: '#d4af37',
      description: 'Targeted outreach funnels and enquiry systems designed to bring qualified business leads to your team.'
    },
    {
      name: '3D Design',
      percent: 10,
      color: '#b8902c',
      description: 'Interactive 3D product visuals, modeling, and web-ready spatial experiences built for clarity.'
    },
    {
      name: 'Web Development',
      percent: 10,
      color: '#a07a22',
      description: 'Fast, responsive websites, custom portals, and full-stack web applications tailored to your goals.'
    },
    {
      name: 'Other services',
      percent: 40,
      color: '#6b6354',
      description: 'Combined focus across mobile apps, custom software, e-commerce, UI/UX design, QA, and ongoing support.'
    }
  ];

  const CLIENT_FOCUS = [
    { pct: 30, label: 'Small Business ($500k - $1M)' },
    { pct: 30, label: 'Enterprise (>$10M)' },
    { pct: 20, label: 'General partnership ($200k - $500k)' },
    { pct: 10, label: 'Mid-market ($1M - $10M)' },
    { pct: 10, label: 'Starting to scale (<$200K)' }
  ];

  const INDUSTRY_FOCUS = [
    { label: 'Consumer products & services', pct: 15 },
    { label: 'Real estate', pct: 15 },
    { label: 'Business services', pct: 10 },
    { label: 'Dental', pct: 10 },
    { label: 'Education', pct: 10 },
    { label: 'Health Care & Medical', pct: 10 },
    { label: 'Hospitality & leisure', pct: 10 },
    { label: 'Manufacturing', pct: 10 },
    { label: 'Other industries', pct: 10, muted: true }
  ];

  const TOUR_INTERVAL_MS = 3200;

  function initSpeciality() {
    const widget = document.getElementById('frWidget');
    const listEl = document.getElementById('frList');
    const svgEl = document.getElementById('frSvg');
    const centerPctEl = document.getElementById('frCenterPct');
    const centerNameEl = document.getElementById('frCenterName');
    const descEl = document.getElementById('frActiveDesc');
    const tourBtn = document.getElementById('frTourBtn');
    const tourLabelEl = document.getElementById('frTourLabel');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIdx = 0;
    let userPaused = reducedMotion; // Never auto-start under reduced motion
    let inViewport = false;
    let tourTimer = null;
    let io = null;

    if (widget && listEl && svgEl && centerPctEl && centerNameEl && descEl) {
      // 1. Build interactive service <button> rows
      listEl.innerHTML = SPECIALITIES.map((item, idx) => {
        const activeWidth = Math.min(100, Math.round(item.percent * 1.35 + 14));
        return `
          <button type="button" class="fr-row${idx === 0 ? ' is-active' : ''}" data-fr-idx="${idx}" aria-pressed="${idx === 0 ? 'true' : 'false'}" style="--fr-color:${item.color}; --fr-pct:${item.percent}%; --fr-pct-active:${activeWidth}%;">
            <span class="fr-row-top">
              <span class="fr-row-name">${item.name}</span>
              <span class="fr-row-pct">${item.percent}%</span>
            </span>
            <span class="fr-bar-track" aria-hidden="true">
              <span class="fr-bar-fill"></span>
            </span>
          </button>
        `;
      }).join('');

      // 2. Build concentric SVG Focus Rings (viewBox 360x360, r = 168 - index * 22, strokeWidth = 15)
      const svgNS = 'http://www.w3.org/2000/svg';
      const cx = 180;
      const cy = 180;
      const strokeW = 15;
      const arcs = [];

      SPECIALITIES.forEach((item, idx) => {
        const r = 168 - idx * 22;
        const circ = 2 * Math.PI * r;
        const arcLen = (item.percent / 100) * circ;

        const track = document.createElementNS(svgNS, 'circle');
        track.setAttribute('cx', String(cx));
        track.setAttribute('cy', String(cy));
        track.setAttribute('r', String(r));
        track.setAttribute('fill', 'none');
        track.setAttribute('stroke', '#1c180f');
        track.setAttribute('stroke-width', String(strokeW));
        svgEl.appendChild(track);

        const arc = document.createElementNS(svgNS, 'circle');
        arc.setAttribute('cx', String(cx));
        arc.setAttribute('cy', String(cy));
        arc.setAttribute('r', String(r));
        arc.setAttribute('fill', 'none');
        arc.setAttribute('stroke', item.color);
        arc.setAttribute('stroke-width', String(strokeW));
        arc.setAttribute('stroke-linecap', 'round');
        arc.setAttribute('stroke-dasharray', `${reducedMotion ? arcLen.toFixed(2) : '0'} ${circ.toFixed(2)}`);
        arc.setAttribute('data-fr-idx', String(idx));
        arc.setAttribute('data-arc-len', arcLen.toFixed(2));
        arc.setAttribute('data-circ', circ.toFixed(2));
        arc.setAttribute('class', 'fr-ring-arc' + (idx === 0 ? ' is-active' : ''));
        svgEl.appendChild(arc);
        arcs.push(arc);
      });

      const rows = Array.from(listEl.querySelectorAll('.fr-row'));

      function animateArcsIn() {
        arcs.forEach((arc) => {
          arc.setAttribute('stroke-dasharray', `${arc.getAttribute('data-arc-len')} ${arc.getAttribute('data-circ')}`);
        });
      }

      function setActive(idx) {
        activeIdx = ((idx % SPECIALITIES.length) + SPECIALITIES.length) % SPECIALITIES.length;
        const current = SPECIALITIES[activeIdx];
        rows.forEach((row, i) => {
          const isAct = i === activeIdx;
          row.classList.toggle('is-active', isAct);
          row.setAttribute('aria-pressed', String(isAct));
        });
        arcs.forEach((arc, i) => {
          arc.classList.toggle('is-active', i === activeIdx);
        });
        centerPctEl.textContent = `${current.percent}%`;
        centerNameEl.textContent = current.name;
        descEl.textContent = current.description;
      }

      function updateTourButton() {
        if (!tourBtn || !tourLabelEl) return;
        tourBtn.classList.toggle('is-paused', userPaused);
        tourBtn.setAttribute('aria-pressed', String(userPaused));
        tourLabelEl.textContent = userPaused ? 'PLAY TOUR' : 'PAUSE TOUR';
      }

      function stopTimer() {
        if (tourTimer) {
          clearInterval(tourTimer);
          tourTimer = null;
        }
      }

      function syncTimer() {
        stopTimer();
        if (!userPaused && inViewport && !reducedMotion) {
          tourTimer = setInterval(() => {
            setActive(activeIdx + 1);
          }, TOUR_INTERVAL_MS);
        }
      }

      // Initialize default content
      setActive(0);
      updateTourButton();

      // Clicking a row activates it and pauses the auto tour
      rows.forEach((row, idx) => {
        row.addEventListener('click', () => {
          setActive(idx);
          userPaused = true;
          updateTourButton();
          syncTimer();
        });
      });

      // Clicking a ring arc selects that service and pauses the auto tour
      arcs.forEach((arc, idx) => {
        arc.addEventListener('click', () => {
          setActive(idx);
          userPaused = true;
          updateTourButton();
          syncTimer();
        });
      });

      if (tourBtn) {
        tourBtn.addEventListener('click', () => {
          userPaused = !userPaused;
          updateTourButton();
          if (!userPaused) {
            animateArcsIn();
            inViewport = true;
          }
          syncTimer();
        });
      }

      // Pause/resume tour strictly via IntersectionObserver (no scroll listeners)
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.target === widget) {
                inViewport = entry.isIntersecting;
                if (inViewport) animateArcsIn();
                syncTimer();
              } else if (entry.isIntersecting) {
                entry.target.classList.add('is-sp-in');
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15 }
        );
        io.observe(widget);
      } else {
        inViewport = true;
        animateArcsIn();
        syncTimer();
      }

      const cleanup = () => {
        stopTimer();
        if (io) {
          io.disconnect();
          io = null;
        }
      };
      window.addEventListener('pagehide', cleanup, { once: true });
    }

    // Client Focus & Industry Focus bar builders (unchanged sub-panels)
    const clientListEl = document.getElementById('spClientList');
    if (clientListEl) {
      clientListEl.innerHTML = CLIENT_FOCUS.map((item, idx) => `
        <li class="sp-client-row" style="--sp-delay: ${idx * 65}ms;">
          <div class="sp-client-label"><strong>${item.pct}%</strong> <span class="sp-row-dash">&ndash;</span> ${item.label}</div>
          <div class="sp-client-track" role="progressbar" aria-valuenow="${item.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${item.label} ${item.pct}%">
            <div class="sp-client-fill" style="width:${item.pct}%;"></div>
          </div>
        </li>
      `).join('');
    }

    const industryListEl = document.getElementById('spIndustryList');
    if (industryListEl) {
      industryListEl.innerHTML = INDUSTRY_FOCUS.map((item, idx) => `
        <div class="sp-ind-row${item.muted ? ' is-muted' : ''}" style="--sp-delay: ${idx * 50}ms;">
          <div class="sp-ind-label">${item.label}</div>
          <div class="sp-ind-track" role="progressbar" aria-valuenow="${item.pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${item.label} ${item.pct}%">
            <div class="sp-ind-gridlines" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
            <div class="sp-ind-bar-wrap" style="width:${item.pct}%;">
              <div class="sp-ind-fill"></div>
            </div>
            <span class="sp-ind-pct" style="left:calc(${item.pct}% + 8px);">${item.pct}%</span>
          </div>
        </div>
      `).join('');
    }

    const subTargets = [
      document.getElementById('spClientFocusBlock'),
      document.getElementById('spIndustryFocusBlock')
    ].filter(Boolean);

    if (reducedMotion || !('IntersectionObserver' in window)) {
      subTargets.forEach((el) => el.classList.add('is-sp-in'));
    } else if (io) {
      subTargets.forEach((el) => io.observe(el));
    } else {
      const subIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-sp-in');
            subIo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
      subTargets.forEach((el) => subIo.observe(el));
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSpeciality);
  } else {
    initSpeciality();
  }
})();
