/**
 * SECTION 2 — PROOF OF IMPACT (#proofOfImpact)
 * 5-tab infinite-looping before-and-after service demonstrations:
 * Web Development, App Development, UI/UX Design, Digital Marketing, 3D Modeling.
 * Pauses offscreen via IntersectionObserver; supports Play/Pause & Replay.
 */
(function () {
  'use strict';

  const SERVICES = [
    {
      id: 'web',
      label: 'Web Development',
      problem: 'An outdated, non-responsive website forces visitors to pinch, zoom, and hunt for basic contact details.',
      solution: 'Riyadvi engineers a fast, responsive desktop and mobile site with clear navigation, structured services, and friction-free enquiry options.'
    },
    {
      id: 'app',
      label: 'App Development',
      problem: 'Scattered orders across chats, calls, and paper notes cause missed updates and slow daily coordination.',
      solution: 'Riyadvi builds a streamlined mobile app that organizes incoming orders, status updates, and customer notifications in one place.'
    },
    {
      id: 'ux',
      label: 'UI/UX Design',
      problem: 'A cluttered, confusing interface overwhelms visitors with crowded fields and unclear next steps.',
      solution: 'Riyadvi restructures the journey into a calm, guided step-by-step flow with clear hierarchy and effortless actions.'
    },
    {
      id: 'marketing',
      label: 'Digital Marketing',
      problem: 'A capable business stays unnoticed online when search presence, social content, and enquiry paths are disconnected.',
      solution: 'Riyadvi aligns search visibility, structured social campaigns, and clear enquiry touchpoints so relevant customers can find and reach you.'
    },
    {
      id: '3d',
      label: '3D Modeling',
      problem: 'Flat sketches and static angles make it hard for buyers to judge proportions, materials, and finish before ordering.',
      solution: 'Riyadvi crafts detailed, rotatable 3D product models with realistic lighting and materials so customers can inspect every angle.'
    }
  ];

  const LOOP_MS = 6800;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function initProofOfImpact() {
    const section = document.getElementById('proofOfImpact');
    const tabsEl = document.getElementById('poiTabs');
    const titleEl = document.getElementById('poiServiceTitle');
    const problemEl = document.getElementById('poiProblemText');
    const solutionEl = document.getElementById('poiSolutionText');
    const stageEl = document.getElementById('poiDemoStage');
    const phaseEl = document.getElementById('poiPhasePill');
    const playBtn = document.getElementById('poiPlayPauseBtn');
    const replayBtn = document.getElementById('poiReplayBtn');

    if (!section || !tabsEl || !stageEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIdx = 0;
    let isPlaying = !reducedMotion;
    let inView = false;
    let elapsedMs = reducedMotion ? LOOP_MS * 0.72 : 0;
    let lastTs = null;
    let rafId = null;
    let dragAngle = 0;
    let dragging = false;
    let dragStartX = 0;
    const tabBtns = [];

    // Build 5 horizontal tabs
    const frag = document.createDocumentFragment();
    SERVICES.forEach((svc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'poi-tab';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.textContent = svc.label;
      btn.addEventListener('click', () => selectService(idx));
      tabBtns.push(btn);
      frag.appendChild(btn);
    });
    tabsEl.replaceChildren(frag);

    function renderDemoMarkup(svcId) {
      if (svcId === 'web') {
        return `
          <div style="position:absolute;inset:14px;display:flex;gap:12px;align-items:stretch;">
            <div id="poiWebBefore" style="position:absolute;inset:0;padding:16px;border:1px dashed rgba(245,242,233,0.22);border-radius:10px;background:#191614;display:flex;flex-direction:column;gap:8px;">
              <div style="font:700 11px 'Space Mono',monospace;color:#aba495;">LEGACY SITE · NON-RESPONSIVE</div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
                <span style="height:10px;background:rgba(245,242,233,0.16);"></span>
                <span style="height:10px;background:rgba(245,242,233,0.16);"></span>
                <span style="height:10px;background:rgba(245,242,233,0.16);"></span>
                <span style="height:10px;background:rgba(245,242,233,0.16);"></span>
              </div>
              <div style="height:78px;border:1px solid rgba(245,242,233,0.14);padding:10px;font-size:11px;color:#8e887b;">Tiny unscaled text · Broken mobile layout · Hidden contact</div>
            </div>
            <div id="poiWebAfter" style="position:relative;flex:1;display:flex;gap:12px;opacity:0;">
              <div style="flex:1;border-radius:10px;border:1px solid rgba(209,180,121,0.38);background:#1a1915;padding:14px;display:flex;flex-direction:column;justify-content:space-between;">
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(245,242,233,0.08);padding-bottom:8px;">
                  <span style="font:700 12px 'Space Grotesk',sans-serif;color:#d1b479;">BRAND STUDIO</span>
                  <span style="font-size:10px;color:#aba495;">Work · Services · Contact</span>
                </div>
                <div>
                  <div style="font:700 17px 'Space Grotesk',sans-serif;color:#f5f2e9;margin-bottom:6px;">Clear, responsive desktop &amp; mobile web experience</div>
                  <div style="display:inline-block;padding:6px 12px;border-radius:6px;background:#d1b479;color:#121210;font:700 10.5px 'Space Grotesk',sans-serif;">Request Quote &rarr;</div>
                </div>
              </div>
              <div style="width:94px;border-radius:14px;border:1px solid rgba(209,180,121,0.4);background:#161512;padding:10px 8px;display:flex;flex-direction:column;justify-content:space-between;">
                <span style="width:28px;height:3px;border-radius:9px;background:rgba(245,242,233,0.22);margin:0 auto;"></span>
                <div style="font:700 10px 'Space Grotesk',sans-serif;color:#f5f2e9;">Mobile Ready</div>
                <span style="display:block;height:18px;border-radius:4px;background:#d1b479;"></span>
              </div>
            </div>
          </div>`;
      }

      if (svcId === 'app') {
        return `
          <div style="position:absolute;inset:14px;display:flex;align-items:center;justify-content:center;">
            <div id="poiAppBefore" style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:16px;">
              <div style="align-self:flex-start;padding:9px 12px;border-radius:10px;border:1px dashed rgba(245,242,233,0.25);font-size:11.5px;color:#aba495;">Chat message: "Did you receive my order?"</div>
              <div style="align-self:flex-end;padding:9px 12px;border-radius:10px;border:1px dashed rgba(245,242,233,0.25);font-size:11.5px;color:#aba495;">Paper note: "Call customer back at 4 PM"</div>
              <div style="align-self:flex-start;padding:9px 12px;border-radius:10px;border:1px dashed rgba(245,242,233,0.25);font-size:11.5px;color:#aba495;">Missed update · Scattered manual tracking</div>
            </div>
            <div id="poiAppAfter" style="width:236px;border-radius:20px;border:1px solid rgba(209,180,121,0.45);background:#181713;padding:14px;display:flex;flex-direction:column;gap:8px;opacity:0;">
              <div style="display:flex;justify-content:space-between;font:700 10px 'Space Mono',monospace;color:#d1b479;"><span>ORDERS HUB</span><span>LIVE</span></div>
              <div style="padding:8px 10px;border-radius:8px;background:#201e18;border:1px solid rgba(209,180,121,0.25);font-size:11px;color:#f5f2e9;">Order #1042 · Confirmed</div>
              <div style="padding:8px 10px;border-radius:8px;background:#201e18;border:1px solid rgba(209,180,121,0.25);font-size:11px;color:#f5f2e9;">Order #1043 · Ready for Dispatch</div>
              <div style="padding:7px 10px;border-radius:8px;background:rgba(209,180,121,0.14);font-size:10.5px;color:#d1b479;">Notification sent to customer</div>
            </div>
          </div>`;
      }

      if (svcId === 'ux') {
        return `
          <div style="position:absolute;inset:14px;">
            <div id="poiUxBefore" style="position:absolute;inset:0;padding:14px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-content:center;">
              <div style="padding:10px;border:1px dashed rgba(245,242,233,0.24);font-size:10px;color:#9a9385;">Field 1 *</div>
              <div style="padding:10px;border:1px dashed rgba(245,242,233,0.24);font-size:10px;color:#9a9385;">Field 2 *</div>
              <div style="padding:10px;border:1px dashed rgba(245,242,233,0.24);font-size:10px;color:#9a9385;">Popup?</div>
              <div style="padding:10px;border:1px dashed rgba(245,242,233,0.24);font-size:10px;color:#9a9385;">Unclear CTA</div>
              <div style="padding:10px;border:1px dashed rgba(245,242,233,0.24);font-size:10px;color:#9a9385;">Field 5 *</div>
              <div style="padding:10px;border:1px dashed rgba(245,242,233,0.24);font-size:10px;color:#9a9385;">Drop-off</div>
            </div>
            <div id="poiUxAfter" style="position:absolute;inset:0;padding:16px;display:flex;flex-direction:column;justify-content:center;gap:10px;opacity:0;">
              <div style="font:700 10.5px 'Space Mono',monospace;color:#d1b479;">GUIDED 3-STEP FLOW</div>
              <div style="padding:10px 14px;border-radius:10px;border:1px solid rgba(209,180,121,0.35);background:#1b1a16;font-size:12px;color:#f5f2e9;">1. Choose Service &rarr; 2. Share Goal &rarr; 3. Book Call</div>
              <div style="align-self:flex-start;padding:8px 14px;border-radius:6px;background:#d1b479;color:#121210;font:700 11px 'Space Grotesk',sans-serif;">Continue Smoothly &rarr;</div>
            </div>
          </div>`;
      }

      if (svcId === 'marketing') {
        return `
          <div style="position:absolute;inset:14px;">
            <div id="poiMktBefore" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
              <div style="padding:18px 22px;border-radius:12px;border:1px dashed rgba(245,242,233,0.22);text-align:center;">
                <div style="font:700 13px 'Space Grotesk',sans-serif;color:#9e9788;">Unnoticed Online Presence</div>
                <div style="font-size:11px;color:#787266;margin-top:4px;">No search structure · Irregular posts</div>
              </div>
            </div>
            <div id="poiMktAfter" style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-content:center;opacity:0;">
              <div style="padding:12px;border-radius:10px;border:1px solid rgba(209,180,121,0.35);background:#1a1915;">
                <div style="font:700 9.5px 'Space Mono',monospace;color:#d1b479;margin-bottom:6px;">SEARCH VISIBILITY</div>
                <div style="font-size:11.5px;color:#f5f2e9;">Structured service pages &amp; local discovery</div>
              </div>
              <div style="padding:12px;border-radius:10px;border:1px solid rgba(209,180,121,0.35);background:#1a1915;">
                <div style="font:700 9.5px 'Space Mono',monospace;color:#d1b479;margin-bottom:6px;">SOCIAL CONTENT</div>
                <div style="font-size:11.5px;color:#f5f2e9;">Consistent visual brand campaigns</div>
              </div>
              <div style="padding:12px;border-radius:10px;border:1px solid rgba(209,180,121,0.35);background:#1a1915;">
                <div style="font:700 9.5px 'Space Mono',monospace;color:#d1b479;margin-bottom:6px;">DIRECT ENQUIRIES</div>
                <div style="font-size:11.5px;color:#f5f2e9;">Clear call-to-action &amp; lead capture</div>
              </div>
            </div>
          </div>`;
      }

      // 3D Modeling (sketch -> rotatable lit 3D object)
      return `
        <div id="poi3dWrap" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:grab;user-select:none;">
          <svg id="poi3dSvg" viewBox="0 0 260 190" style="width:240px;height:175px;overflow:visible;">
            <defs>
              <linearGradient id="poi3dGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f5e3b3"/>
                <stop offset="50%" stop-color="#d1b479"/>
                <stop offset="100%" stop-color="#6b562d"/>
              </linearGradient>
            </defs>
            <g id="poi3dGroup" transform="translate(130,95)">
              <ellipse cx="0" cy="64" rx="58" ry="11" fill="rgba(209,180,121,0.12)"/>
              <path id="poi3dWire" d="M-38,-48 L38,-48 L44,8 L-44,8 Z M-44,8 L-44,58 M44,8 L44,58" fill="none" stroke="rgba(209,180,121,0.55)" stroke-width="1.6" stroke-dasharray="4 4"/>
              <g id="poi3dSolid" opacity="0">
                <path d="M-40,-50 C-18,-58 18,-58 40,-50 L46,6 C20,14 -20,14 -46,6 Z" fill="url(#poi3dGold)"/>
                <ellipse cx="0" cy="10" rx="46" ry="10" fill="#b89858"/>
                <rect x="-42" y="10" width="6" height="46" rx="3" fill="#d1b479"/>
                <rect x="36" y="10" width="6" height="46" rx="3" fill="#9a7d44"/>
              </g>
            </g>
          </svg>
          <div style="font:700 10px 'Space Mono',monospace;color:#aba495;letter-spacing:0.1em;">DRAG TO ROTATE 3D MODEL</div>
        </div>`;
    }

    function applyDemoFrame(p) {
      const svc = SERVICES[activeIdx];
      let phaseText = 'PROBLEM';
      if (p >= 0.28 && p < 0.60) phaseText = 'TRANSFORMING';
      else if (p >= 0.60) phaseText = 'SOLUTION';
      if (phaseEl) phaseEl.textContent = phaseText;

      const t = clamp01((p - 0.24) / 0.36);

      if (svc.id === 'web') {
        const b = document.getElementById('poiWebBefore');
        const a = document.getElementById('poiWebAfter');
        if (b) { b.style.opacity = (1 - t).toFixed(3); b.style.transform = `scale(${(1 - t * 0.06).toFixed(3)})`; }
        if (a) { a.style.opacity = t.toFixed(3); a.style.transform = `translateY(${((1 - t) * 14).toFixed(1)}px)`; }
      } else if (svc.id === 'app') {
        const b = document.getElementById('poiAppBefore');
        const a = document.getElementById('poiAppAfter');
        if (b) { b.style.opacity = (1 - t).toFixed(3); b.style.transform = `scale(${(1 - t * 0.06).toFixed(3)})`; }
        if (a) { a.style.opacity = t.toFixed(3); a.style.transform = `translateY(${((1 - t) * 14).toFixed(1)}px)`; }
      } else if (svc.id === 'ux') {
        const b = document.getElementById('poiUxBefore');
        const a = document.getElementById('poiUxAfter');
        if (b) { b.style.opacity = (1 - t).toFixed(3); }
        if (a) { a.style.opacity = t.toFixed(3); a.style.transform = `translateY(${((1 - t) * 14).toFixed(1)}px)`; }
      } else if (svc.id === 'marketing') {
        const b = document.getElementById('poiMktBefore');
        const a = document.getElementById('poiMktAfter');
        if (b) { b.style.opacity = (1 - t).toFixed(3); }
        if (a) { a.style.opacity = t.toFixed(3); a.style.transform = `translateY(${((1 - t) * 14).toFixed(1)}px)`; }
      } else if (svc.id === '3d') {
        const wire = document.getElementById('poi3dWire');
        const solid = document.getElementById('poi3dSolid');
        const grp = document.getElementById('poi3dGroup');
        if (wire) wire.style.opacity = (1 - t * 0.75).toFixed(3);
        if (solid) solid.style.opacity = t.toFixed(3);
        if (grp) {
          const rotScaleX = Math.cos(dragAngle + p * Math.PI * 1.6);
          grp.setAttribute('transform', `translate(130,95) scale(${(0.75 + 0.25 * Math.abs(rotScaleX)).toFixed(3)}, 1) skewY(${(Math.sin(dragAngle + p * Math.PI * 1.6) * 5).toFixed(2)})`);
        }
      }
    }

    function selectService(idx) {
      activeIdx = idx;
      const svc = SERVICES[idx];
      tabBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      if (titleEl) titleEl.textContent = svc.label;
      if (problemEl) problemEl.textContent = svc.problem;
      if (solutionEl) solutionEl.textContent = svc.solution;

      stageEl.innerHTML = renderDemoMarkup(svc.id);

      if (svc.id === '3d') {
        const wrap = document.getElementById('poi3dWrap');
        if (wrap) {
          wrap.addEventListener('pointerdown', (e) => {
            dragging = true;
            dragStartX = e.clientX;
            wrap.style.cursor = 'grabbing';
          });
          window.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            dragAngle += (e.clientX - dragStartX) * 0.015;
            dragStartX = e.clientX;
            applyDemoFrame(elapsedMs / LOOP_MS);
          });
          window.addEventListener('pointerup', () => {
            dragging = false;
            if (wrap) wrap.style.cursor = 'grab';
          });
        }
      }

      elapsedMs = reducedMotion ? LOOP_MS * 0.72 : 0;
      applyDemoFrame(elapsedMs / LOOP_MS);
      syncLoop();
    }

    function tick(now) {
      if (!isPlaying || !inView || document.hidden || reducedMotion) {
        rafId = null;
        lastTs = null;
        return;
      }
      if (lastTs === null) lastTs = now;
      const dt = Math.min(80, Math.max(0, now - lastTs));
      lastTs = now;
      elapsedMs = (elapsedMs + dt) % LOOP_MS;
      applyDemoFrame(elapsedMs / LOOP_MS);
      rafId = requestAnimationFrame(tick);
    }

    function syncLoop() {
      if (isPlaying && inView && !document.hidden && !reducedMotion) {
        if (!rafId) {
          lastTs = null;
          rafId = requestAnimationFrame(tick);
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTs = null;
      }
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        playBtn.textContent = isPlaying ? 'Pause' : 'Play';
        playBtn.setAttribute('aria-pressed', String(!isPlaying));
        syncLoop();
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        elapsedMs = 0;
        isPlaying = !reducedMotion;
        if (playBtn) {
          playBtn.textContent = isPlaying ? 'Pause' : 'Play';
          playBtn.setAttribute('aria-pressed', 'false');
        }
        applyDemoFrame(0);
        syncLoop();
      });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          inView = entry.isIntersecting;
          syncLoop();
        });
      }, { threshold: 0.12 });
      io.observe(section);
    } else {
      inView = true;
    }

    document.addEventListener('visibilitychange', syncLoop);
    selectService(0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProofOfImpact);
  } else {
    initProofOfImpact();
  }
})();
