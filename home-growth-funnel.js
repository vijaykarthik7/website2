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
  const canvas = document.getElementById('gfSpiralCanvas');
  const funnelWrap = document.getElementById('gfFunnel');
  const form = document.getElementById('gfConsultForm');
  const statusEl = document.getElementById('gfFormStatus');
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  let spiralCtrl = null;
  function initThreeSpiral() {
    if (!canvas || !funnelWrap || typeof THREE === 'undefined') return null;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.42, 7.9);
    camera.lookAt(0, -0.05, 0);

    // Sculpted metallic studio lighting
    const amb = new THREE.AmbientLight(0xf5f2e9, 0.85);
    const key = new THREE.DirectionalLight(0xffe7b0, 2.4);
    key.position.set(3.5, 5.5, 6);
    const rim = new THREE.DirectionalLight(0xd4af37, 1.6);
    rim.position.set(-5, 2.5, -3);
    const fill = new THREE.PointLight(0xe5c887, 1.5, 20);
    fill.position.set(0, 1.8, 5);
    scene.add(amb, key, rim, fill);

    const spiralGroup = new THREE.Group();
    scene.add(spiralGroup);

    // Continuous tapered conical helical ribbon (100% -> 80% -> 60% -> 40%)
    const SEGMENTS = 360;
    const TURNS = 4;
    const TOTAL_ANGLE = TURNS * Math.PI * 2;
    const R_TOP = 2.65;
    const R_BOT = 1.06;
    const Y_TOP = 1.56;
    const Y_BOT = -1.56;
    const BAND_HALF = 0.34;
    const CONE_SLANT = 0.11; // Tilts ribbon tangent to the inverted cone

    const positions = new Float32Array((SEGMENTS + 1) * 2 * 3);
    const indicesOut = [];
    const indicesIn = [];
    const topEdgePts = new Float32Array((SEGMENTS + 1) * 3);
    const botEdgePts = new Float32Array((SEGMENTS + 1) * 3);

    function taperCaps(t) {
      if (t < 0.025) return Math.sin((t / 0.025) * (Math.PI * 0.5));
      if (t > 0.975) return Math.sin(((1 - t) / 0.025) * (Math.PI * 0.5));
      return 1;
    }

    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      const theta = t * TOTAL_ANGLE - Math.PI * 0.5;
      const r = R_TOP + (R_BOT - R_TOP) * t;
      const yCenter = Y_TOP + (Y_BOT - Y_TOP) * t;
      const cap = taperCaps(t);
      const bh = BAND_HALF * cap;
      const sl = CONE_SLANT * cap;

      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      const xTop = cosT * (r + sl);
      const zTop = sinT * (r + sl);
      const xBot = cosT * (r - sl);
      const zBot = sinT * (r - sl);

      const idx = i * 2;
      positions[idx * 3] = xTop;
      positions[idx * 3 + 1] = yCenter + bh;
      positions[idx * 3 + 2] = zTop;

      positions[(idx + 1) * 3] = xBot;
      positions[(idx + 1) * 3 + 1] = yCenter - bh;
      positions[(idx + 1) * 3 + 2] = zBot;

      topEdgePts[i * 3] = xTop;
      topEdgePts[i * 3 + 1] = yCenter + bh;
      topEdgePts[i * 3 + 2] = zTop;

      botEdgePts[i * 3] = xBot;
      botEdgePts[i * 3 + 1] = yCenter - bh;
      botEdgePts[i * 3 + 2] = zBot;

      if (i < SEGMENTS) {
        const a = idx;
        const b = idx + 1;
        const c = idx + 2;
        const d = idx + 3;
        // Outward-facing winding (+r)
        indicesOut.push(a, c, b, b, c, d);
        // Inward-facing winding (-r) for brushed-gold interior
        indicesIn.push(a, b, c, b, d, c);
      }
    }

    const outerGeo = new THREE.BufferGeometry();
    outerGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    outerGeo.setIndex(indicesOut);
    outerGeo.computeVertexNormals();

    const innerGeo = new THREE.BufferGeometry();
    innerGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    innerGeo.setIndex(indicesIn);
    innerGeo.computeVertexNormals();

    // Satin black metallic exterior
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x22201c,
      roughness: 0.34,
      metalness: 0.78,
      side: THREE.FrontSide
    });
    // Muted brushed-gold interior
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x9e8246,
      roughness: 0.44,
      metalness: 0.85,
      side: THREE.FrontSide
    });

    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    spiralGroup.add(outerMesh, innerMesh);

    const topEdgeGeo = new THREE.BufferGeometry();
    topEdgeGeo.setAttribute('position', new THREE.BufferAttribute(topEdgePts, 3));
    const botEdgeGeo = new THREE.BufferGeometry();
    botEdgeGeo.setAttribute('position', new THREE.BufferAttribute(botEdgePts, 3));
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xf0dba7, transparent: true, opacity: 0.92 });
    const topEdgeLine = new THREE.Line(topEdgeGeo, edgeMat);
    const botEdgeLine = new THREE.Line(botEdgeGeo, edgeMat);
    spiralGroup.add(topEdgeLine, botEdgeLine);

    // Larger, natural-proportion UV-mapped label meshes locked to each turn's front-facing region
    const LABEL_H = BAND_HALF * 1.9;
    const STAGE_LABELS = [
      { title: 'Attract', sub: 'Targeted Traffic', tCenter: 0.125, arcW: 2.25, icon: 'attract' },
      { title: 'Engage', sub: 'Lead Capture', tCenter: 0.375, arcW: 2.15, icon: 'engage' },
      { title: 'Nurture', sub: 'Build Trust', tCenter: 0.625, arcW: 1.98, icon: 'nurture' },
      { title: 'Convert', sub: 'Drive Sales', tCenter: 0.875, arcW: 1.80, icon: 'convert' }
    ];

    function drawStageIcon(ctx, type, cx, cy, r) {
      ctx.save();
      ctx.strokeStyle = 'rgba(210, 180, 115, 0.78)';
      ctx.fillStyle = 'rgba(210, 180, 115, 0.12)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#f0dba7';
      ctx.lineWidth = 3.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.translate(cx, cy);

      if (type === 'attract') {
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.stroke();
        for (let a = 0; a < 8; a++) {
          const ang = (a * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * 14, Math.sin(ang) * 14);
          ctx.lineTo(Math.cos(ang) * 22, Math.sin(ang) * 22);
          ctx.stroke();
        }
      } else if (type === 'engage') {
        ctx.beginPath();
        ctx.arc(-4, -7, 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-17, 15);
        ctx.bezierCurveTo(-17, 4, 9, 4, 9, 15);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(11, -5, 5.5, -Math.PI * 0.4, Math.PI * 0.4);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(13, 7);
        ctx.quadraticCurveTo(20, 9, 20, 15);
        ctx.stroke();
      } else if (type === 'nurture') {
        ctx.beginPath();
        ctx.moveTo(0, 17);
        ctx.bezierCurveTo(-20, 5, -22, -15, -8, -15);
        ctx.bezierCurveTo(-2, -15, 0, -9, 0, -9);
        ctx.bezierCurveTo(0, -9, 2, -15, 8, -15);
        ctx.bezierCurveTo(22, -15, 20, 5, 0, 17);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(0, 1);
        ctx.lineTo(8, 7);
        ctx.stroke();
      }
      ctx.restore();
    }

    function createStageTexture(stage, aspect) {
      const c = document.createElement('canvas');
      c.width = 1024;
      c.height = Math.round(1024 / aspect);
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);

      ctx.font = '700 84px "Plus Jakarta Sans", Arial, sans-serif';
      const titleW = ctx.measureText(stage.title).width;
      ctx.font = '500 46px "Plus Jakarta Sans", Arial, sans-serif';
      const subW = ctx.measureText(stage.sub).width;
      const textBlockW = Math.max(titleW, subW);
      const iconR = 58;
      const gap = 36;
      const totalW = iconR * 2 + gap + textBlockW;
      const startX = (c.width - totalW) / 2;

      drawStageIcon(ctx, stage.icon, startX + iconR, c.height / 2, iconR);

      const textX = startX + iconR * 2 + gap;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 84px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(stage.title, textX, c.height / 2 - 28);

      ctx.fillStyle = '#e5c887';
      ctx.font = '500 46px "Plus Jakarta Sans", Arial, sans-serif';
      ctx.fillText(stage.sub, textX, c.height / 2 + 38);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4;
      return tex;
    }

    const labelEntries = STAGE_LABELS.map((stage) => {
      const SEGS = 36;
      const rCenter = R_TOP + (R_BOT - R_TOP) * stage.tCenter;
      const span = (stage.arcW * 0.5) / (TOTAL_ANGLE * rCenter);
      const tStart = stage.tCenter - span;
      const tEnd = stage.tCenter + span;
      const pos = new Float32Array((SEGS + 1) * 2 * 3);
      const uvs = new Float32Array((SEGS + 1) * 2 * 2);
      const idxArr = [];

      for (let i = 0; i <= SEGS; i++) {
        const u = i / SEGS;
        const t = tStart + (tEnd - tStart) * u;
        const theta = t * TOTAL_ANGLE - Math.PI * 0.5;
        const r = R_TOP + (R_BOT - R_TOP) * t + 0.018;
        const yCenter = Y_TOP + (Y_BOT - Y_TOP) * t;
        const bh = BAND_HALF * 0.95;

        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const xTop = cosT * (r + CONE_SLANT);
        const zTop = sinT * (r + CONE_SLANT);
        const xBot = cosT * (r - CONE_SLANT);
        const zBot = sinT * (r - CONE_SLANT);
        const vIdx = i * 2;

        pos[vIdx * 3] = xTop;
        pos[vIdx * 3 + 1] = yCenter + bh;
        pos[vIdx * 3 + 2] = zTop;

        pos[(vIdx + 1) * 3] = xBot;
        pos[(vIdx + 1) * 3 + 1] = yCenter - bh;
        pos[(vIdx + 1) * 3 + 2] = zBot;

        uvs[vIdx * 2] = 1 - u;
        uvs[vIdx * 2 + 1] = 1;
        uvs[(vIdx + 1) * 2] = 1 - u;
        uvs[(vIdx + 1) * 2 + 1] = 0;

        if (i < SEGS) {
          const a = vIdx;
          const b = vIdx + 1;
          const c = vIdx + 2;
          const d = vIdx + 3;
          idxArr.push(a, c, b, b, c, d);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setIndex(idxArr);

      const mat = new THREE.MeshBasicMaterial({
        map: createStageTexture(stage, stage.arcW / LABEL_H),
        transparent: true,
        opacity: 0,
        side: THREE.FrontSide,
        depthTest: true,
        depthWrite: false
      });

      const mesh = new THREE.Mesh(geo, mat);
      spiralGroup.add(mesh);
      return { mesh, mat };
    });

    funnelWrap.classList.add('has-3d-labels');

    function resize() {
      const w = funnelWrap.clientWidth || 720;
      const h = funnelWrap.clientHeight || 440;
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.z = aspect < 1.25 ? Math.min(13.5, 7.9 * (1.25 / Math.max(0.65, aspect))) : 7.9;
      camera.updateProjectionMatrix();
    }

    // Progressive top-to-bottom ribbon formation with stationary completed turns:
    // 0-15%: Form turn 1 | 15-25%: Reveal Attract
    // 25-40%: Form turn 2 | 40-50%: Reveal Engage
    // 50-65%: Form turn 3 | 65-75%: Reveal Nurture
    // 75-90%: Form turn 4 | 90-100%: Reveal Convert
    function setProgress(p) {
      const u = Math.max(0, Math.min(1, p));
      let drawT = 0.02;
      const opacities = [0, 0, 0, 0];

      for (let k = 0; k < 4; k++) {
        const formStart = k * 0.25;
        const formEnd = formStart + 0.15;
        const revEnd = formStart + 0.25;

        if (u >= revEnd) {
          drawT = (k + 1) * 0.25;
          opacities[k] = 1;
        } else if (u >= formEnd) {
          drawT = (k + 1) * 0.25;
          opacities[k] = (u - formEnd) / 0.10;
          break;
        } else if (u >= formStart) {
          const f = (u - formStart) / 0.15;
          drawT = k * 0.25 + f * 0.25;
          break;
        }
      }

      const drawSegs = Math.max(2, Math.floor(drawT * SEGMENTS));
      outerGeo.setDrawRange(0, drawSegs * 6);
      innerGeo.setDrawRange(0, drawSegs * 6);
      topEdgeGeo.setDrawRange(0, drawSegs + 1);
      botEdgeGeo.setDrawRange(0, drawSegs + 1);

      labelEntries.forEach((entry, idx) => {
        const op = Math.max(0, Math.min(1, opacities[idx]));
        entry.mat.opacity = op;
        entry.mesh.visible = op > 0.01;
      });
      renderer.render(scene, camera);
    }

    resize();
    window.addEventListener('resize', resize);
    setProgress(1);

    return {
      setProgress,
      resize,
      getLabelOpacities: () => labelEntries.map((e) => Number(e.mat.opacity.toFixed(2)))
    };
  }

  function initFunnelScroll() {
    spiralCtrl = initThreeSpiral();

    if (mqReduce.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      tiers.forEach((t) => {
        t.style.opacity = '1';
        t.style.transform = 'none';
      });
      if (glow) glow.style.opacity = '1';
      if (spiralCtrl) spiralCtrl.setProgress(1);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const pinEl = document.getElementById('gfPin') || section;
    const funnelCol = document.getElementById('gfFunnelCol');
    const formCol = document.getElementById('gfFormCol');
    const isMobile = window.matchMedia('(max-width: 900px)').matches;

    if (glow) gsap.set(glow, { opacity: 0, scaleX: 0.6 });
    if (!isMobile) {
      if (funnelCol) gsap.set(funnelCol, { x: 0, scale: 1 });
      if (formCol) gsap.set(formCol, { opacity: 0, x: 96, yPercent: 0, pointerEvents: 'none' });
    }
    if (spiralCtrl) spiralCtrl.setProgress(0.08);
    window.__gfSpiralCtrl = spiralCtrl;

    const spiralState = { p: 0.08 };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinEl,
        start: 'top top',
        end: () => '+=' + Math.round(window.innerHeight * (isMobile ? 1.5 : 2.4)),
        pin: pinEl,
        pinSpacing: true,
        scrub: 0.75,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    tl.to(
      spiralState,
      {
        p: 1,
        duration: 1.2,
        ease: 'none',
        onUpdate: () => {
          if (spiralCtrl) spiralCtrl.setProgress(spiralState.p);
        }
      },
      0
    );

    if (glow) {
      tl.to(
        glow,
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.25,
          ease: 'power2.out'
        },
        1.05
      );
    }

    // Phase 2 (Desktop): Funnel moves to the left, Consultation form slides in on the right
    if (!isMobile && funnelCol && formCol) {
      const phase2Start = 1.28;
      tl.to(
        funnelCol,
        {
          x: () => -Math.min(280, Math.round(window.innerWidth * 0.2)),
          scale: 1,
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
