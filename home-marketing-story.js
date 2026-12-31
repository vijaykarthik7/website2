/* ==========================================================================
   HOME MARKETING WATERFALL SECTION (#homeOverview)
   Pinned ONLY on the 3-service .ms-waterfall block (desktop > 720px),
   leaving the main heading static above and CTAs below.
   6-beat sequential storytelling:
   Slogan 1 -> Service 1 + Video -> Line -> Slogan 2 -> Service 2 + Video
   -> Line -> Slogan 3 -> Service 3 + Video (all 3 remain visible together).
   ========================================================================== */
(function () {
  'use strict';

  const section = document.getElementById('homeOverview');
  if (!section || section.dataset.msInit === '1') return;
  section.dataset.msInit = '1';

  const SCENES = [
    // 01 Poster Design Editor
    '<div style="position:absolute;inset:0"><div style="position:absolute;box-sizing:border-box;left:0px;top:8px;width:360px;height:444px;background:#1e1f22;border-radius:14px;box-shadow:0 30px 60px #000a"></div><div style="position:absolute;box-sizing:border-box;left:14px;top:20px;width:150px;height:28px;font-size:12px;color:#ccc;line-height:28px">poster-design</div><div class="exp" style="position:absolute;box-sizing:border-box;left:270px;top:20px;width:76px;height:28px;background:#0d99ff;border-radius:6px;color:#fff;font-size:12px;text-align:center;line-height:28px">Export</div><div style="position:absolute;box-sizing:border-box;left:12px;top:70px;width:34px;height:170px;background:#2b2d31;border-radius:8px;color:#ccc;text-align:center;font-size:16px;line-height:42px">&#8598;<br>&#9634;<br>T<br>&#9998;</div><div class="art" style="position:absolute;box-sizing:border-box;left:80px;top:70px;width:230px;height:320px;background:#c9a96a"></div><div style="position:absolute;box-sizing:border-box;left:100px;top:92px;width:190px;height:20px;font-size:10px;letter-spacing:3px;color:#111">RIYADVI</div><div class="head" style="position:absolute;box-sizing:border-box;left:96px;top:140px;width:198px;height:92px;font-size:38px;line-height:44px;font-weight:600;color:#111;padding:0 4px">Build.<br>Launch.</div><div class="head sel" style="position:absolute;box-sizing:border-box;left:96px;top:140px;width:198px;height:92px;border:1.5px solid #0d99ff;pointer-events:none"><i style="position:absolute;left:-4px;top:-4px;width:7px;height:7px;background:#fff;border:1px solid #0d99ff"></i><i style="position:absolute;right:-4px;bottom:-4px;width:7px;height:7px;background:#fff;border:1px solid #0d99ff"></i></div><div class="cta-btn" style="position:absolute;box-sizing:border-box;left:100px;top:330px;width:130px;height:36px;background:#111;color:#fff;border-radius:6px;font-size:12px;text-align:center;line-height:36px">Talk to us &rarr;</div><div style="position:absolute;box-sizing:border-box;left:110px;top:408px;width:26px;height:26px;border-radius:50%;background:#c9a96a;border:2px solid #fff3"></div><div style="position:absolute;box-sizing:border-box;left:146px;top:408px;width:26px;height:26px;border-radius:50%;background:#f2eee4;border:2px solid #fff3"></div><div style="position:absolute;box-sizing:border-box;left:182px;top:408px;width:26px;height:26px;border-radius:50%;background:#4f7cff;border:2px solid #fff3"></div><div style="position:absolute;box-sizing:border-box;left:218px;top:408px;width:26px;height:26px;border-radius:50%;background:#111;border:2px solid #fff3"></div><div class="t3" style="position:absolute;box-sizing:border-box;left:150px;top:392px;width:200px;height:54px;background:#fff;color:#111;border-radius:12px;box-shadow:0 12px 30px #0008;padding:9px 14px;font-size:12px;z-index:8"><b>poster.pdf exported</b><br><span style="color:#666">Ready for print</span></div><svg class="c3" width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#111" stroke-width="1.5" style="position:absolute;left:0;top:0;z-index:9;opacity:0"><path d="M4 2l16 11h-7l-4 7z"></path></svg></div>',
    // 02 Social Media Publishing (with exported gold poster)
    '<div style="position:absolute;inset:0;color:#111"><div style="position:absolute;box-sizing:border-box;left:20px;top:8px;width:320px;height:444px;background:#fff;color:#111;border-radius:14px;box-shadow:0 30px 60px #000a"></div><div style="position:absolute;box-sizing:border-box;left:34px;top:22px;width:36px;height:36px;border-radius:50%;background:#111;color:#c9a96a;text-align:center;line-height:36px;font-weight:600">R</div><div style="position:absolute;box-sizing:border-box;left:80px;top:22px;width:140px;height:36px;font-size:13px;line-height:18px"><b>riyadvi</b><br><span style="color:#777">Software &amp; Growth</span></div><div class="sch" style="position:absolute;box-sizing:border-box;left:232px;top:28px;width:94px;height:24px;border-radius:12px;background:#fff3d6;color:#8a6100;font-size:11px;text-align:center;line-height:24px">Scheduled</div><div class="pub" style="position:absolute;box-sizing:border-box;left:232px;top:28px;width:94px;height:24px;border-radius:12px;background:#e4f6e8;color:#17703a;font-size:11px;text-align:center;line-height:24px">&#10003; Published</div><div class="media" style="position:absolute;box-sizing:border-box;left:20px;top:70px;width:320px;height:230px;background:linear-gradient(135deg,#d8ba7c 0%,#c9a96a 55%,#a88746 100%);color:#111;padding:24px 28px"><div style="font-size:10px;letter-spacing:3px;font-weight:600;color:#111">RIYADVI</div><div style="font-size:34px;font-weight:700;line-height:1.05;margin-top:16px">Build.<br>Launch.</div><div style="margin-top:26px;display:inline-block;padding:7px 14px;border-radius:6px;background:#111;color:#fff;font-size:11px;font-weight:600">Talk to us &rarr;</div></div><div class="heart" style="position:absolute;box-sizing:border-box;left:34px;top:310px;width:30px;height:30px;font-size:24px;color:#e0245e">&#9829;</div><div style="position:absolute;box-sizing:border-box;left:68px;top:316px;width:200px;height:22px;font-size:13px;font-weight:600"><span class="num"></span> likes</div><div style="position:absolute;box-sizing:border-box;left:34px;top:346px;width:292px;height:36px;font-size:12px;line-height:18px"><b>riyadvi</b> From idea to launch with one team. #growth</div><div class="k1" style="position:absolute;box-sizing:border-box;left:34px;top:390px;width:292px;height:22px;font-size:12px;background:#f5f5f5;border-radius:6px;padding:3px 8px"><b>priya</b> This looks great!</div><div class="k2" style="position:absolute;box-sizing:border-box;left:34px;top:418px;width:292px;height:22px;font-size:12px;background:#f5f5f5;border-radius:6px;padding:3px 8px"><b>rahul</b> Can we get a demo?</div></div>',
    // 03 Advertising Search & Landing Page
    '<div style="position:absolute;inset:0"><div style="position:absolute;box-sizing:border-box;left:0px;top:20px;width:360px;height:410px;background:#fff;border-radius:14px;box-shadow:0 30px 60px #000a"></div><div style="position:absolute;box-sizing:border-box;left:14px;top:32px;width:332px;height:26px;background:#f1f3f4;border-radius:8px;font-size:11px;color:#555;text-align:center;line-height:26px">search</div><div style="position:absolute;box-sizing:border-box;left:20px;top:70px;width:320px;height:38px;border:1px solid #dfe1e5;border-radius:20px;box-shadow:0 2px 8px #0001;padding:9px 16px;font-size:13px;color:#202124"><span class="type">software development company</span></div><div class="result" style="position:absolute;box-sizing:border-box;left:20px;top:124px;width:320px;height:100px;border-radius:8px;padding:8px 6px"><div style="font-size:11px;color:#202124"><b>Sponsored</b> &middot; riyadvisoftwaretechnologies.com</div><div style="font-size:17px;color:#1a0dab;margin:4px 0">Custom Software &amp; App Development</div><div style="font-size:12px;color:#4d5156">Web, mobile and cloud from one team. Book a consultation.</div></div><div style="position:absolute;box-sizing:border-box;left:24px;top:244px;width:200px;height:9px;background:#e8eaed;border-radius:5px"></div><div style="position:absolute;box-sizing:border-box;left:24px;top:264px;width:300px;height:9px;background:#e8eaed;border-radius:5px"></div><div style="position:absolute;box-sizing:border-box;left:24px;top:280px;width:270px;height:9px;background:#e8eaed;border-radius:5px"></div><div style="position:absolute;box-sizing:border-box;left:24px;top:316px;width:180px;height:9px;background:#e8eaed;border-radius:5px"></div><div style="position:absolute;box-sizing:border-box;left:24px;top:336px;width:310px;height:9px;background:#e8eaed;border-radius:5px"></div><div style="position:absolute;box-sizing:border-box;left:24px;top:352px;width:240px;height:9px;background:#e8eaed;border-radius:5px"></div><div class="land" style="position:absolute;box-sizing:border-box;left:0px;top:62px;width:360px;height:368px;background:#0f1115;color:#fff;border-radius:0 0 14px 14px;padding:52px 30px"><div style="font-size:11px;letter-spacing:3px;color:#c9a96a">RIYADVI</div><div style="font-size:30px;font-weight:600;line-height:1.2;margin:16px 0">Software built around your business.</div><div style="font-size:13px;color:#aab">Web &middot; Mobile &middot; Cloud</div><div style="margin-top:36px;width:200px;line-height:46px;border-radius:8px;background:#c9a96a;color:#111;text-align:center;font-size:14px;font-weight:600">Book a consultation</div></div><div class="t1" style="position:absolute;box-sizing:border-box;left:150px;top:392px;width:200px;height:54px;background:#fff;color:#111;border-radius:12px;box-shadow:0 12px 30px #0008;padding:9px 14px;font-size:12px;z-index:8"><b>New enquiry received</b><br><span style="color:#666">Consultation request &middot; now</span></div><svg class="c1" width="22" height="22" viewBox="0 0 24 24" fill="#fff" stroke="#111" stroke-width="1.5" style="position:absolute;left:0;top:0;z-index:9;opacity:0"><path d="M4 2l16 11h-7l-4 7z"></path></svg></div>'
  ];

  try {
    const reg = document.createElement('style');
    reg.textContent = "@property --n{syntax:'<integer>';inherits:false;initial-value:1284}";
    document.head.appendChild(reg);
  } catch {}

  const waterfall = section.querySelector('.ms-waterfall');
  const services = [...section.querySelectorAll('.ms-service')];
  const demoWraps = [...section.querySelectorAll('.ms-demo-wrap')];
  const stages = [...section.querySelectorAll('.ms-stage')];
  const wfSvg = section.querySelector('#msWfSvg');
  const wfPath = section.querySelector('#msWfPath');
  const wfDots = [...section.querySelectorAll('.ms-wf-dot')];
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  stages.forEach((st, i) => {
    st.innerHTML = SCENES[i] || '';
  });

  function scaleDemos() {
    demoWraps.forEach((wrap) => {
      const stage = wrap.querySelector('.ms-stage');
      if (!stage) return;
      stage.style.transform = 'scale(' + wrap.clientWidth / 360 + ')';
    });
  }

  let pathLen = 0;
  function layoutWaterfallPath() {
    if (!waterfall || !wfSvg || !wfPath || services.length < 3) return;
    const wfRect = waterfall.getBoundingClientRect();
    if (!wfRect.width || !wfRect.height) return;

    wfSvg.setAttribute('viewBox', `0 0 ${Math.round(wfRect.width)} ${Math.round(wfRect.height)}`);

    const pts = services.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.left - wfRect.left + Math.min(28, r.width * 0.08)),
        bottom: Math.round(r.bottom - wfRect.top - 12),
        midY: Math.round((r.top + r.bottom) / 2 - wfRect.top)
      };
    });

    const p0x = pts[0].x + 24;
    const p0y = pts[0].bottom + 4;
    const p1x = pts[1].x - 14;
    const p1y = pts[1].midY;
    const p2x = pts[1].x + 24;
    const p2y = pts[1].bottom + 4;
    const p3x = pts[2].x - 14;
    const p3y = pts[2].midY;

    const d = [
      `M ${p0x} ${p0y}`,
      `Q ${p0x} ${p1y}, ${p1x} ${p1y}`,
      `M ${p2x} ${p2y}`,
      `Q ${p2x} ${p3y}, ${p3x} ${p3y}`
    ].join(' ');

    wfPath.setAttribute('d', d);
    pathLen = wfPath.getTotalLength ? wfPath.getTotalLength() : 600;

    if (wfDots[0]) { wfDots[0].setAttribute('cx', p0x); wfDots[0].setAttribute('cy', p0y); }
    if (wfDots[1]) { wfDots[1].setAttribute('cx', p1x); wfDots[1].setAttribute('cy', p1y); }
    if (wfDots[2]) { wfDots[2].setAttribute('cx', p3x); wfDots[2].setAttribute('cy', p3y); }
  }

  function splitWords(el) {
    if (!el || el.dataset.split === '1') return [];
    el.dataset.split = '1';
    const words = [];
    const text = el.textContent.trim();
    el.textContent = '';
    text.split(/\s+/).forEach((word, i) => {
      if (i > 0) el.appendChild(document.createTextNode(' '));
      const span = document.createElement('span');
      span.className = 'ms-w';
      span.textContent = word;
      el.appendChild(span);
      words.push(span);
    });
    return words;
  }

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      scaleDemos();
      layoutWaterfallPath();
    });
    demoWraps.forEach((w) => ro.observe(w));
    if (waterfall) ro.observe(waterfall);
  } else {
    window.addEventListener('resize', () => {
      scaleDemos();
      layoutWaterfallPath();
    });
  }
  scaleDemos();
  layoutWaterfallPath();

  if (mqReduce.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    stages.forEach((st) => st.classList.add('is-playing'));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const isMobile = window.matchMedia('(max-width: 720px)').matches;

  if (isMobile) {
    // Mobile: natural vertical scroll with separate slogan + answer ScrollTriggers
    services.forEach((serviceEl, idx) => {
      const slogan = serviceEl.querySelector('.ms-service-slogan');
      const answerTargets = [
        serviceEl.querySelector('.ms-kicker'),
        serviceEl.querySelector('.ms-service-heading'),
        serviceEl.querySelector('.ms-service-desc'),
        serviceEl.querySelector('.ms-demo-wrap')
      ].filter(Boolean);
      const stage = serviceEl.querySelector('.ms-stage');
      const sloganWords = splitWords(slogan);

      gsap.set(sloganWords, { opacity: 0, clipPath: 'inset(0 0 100% 0)' });
      gsap.set(answerTargets, { opacity: 0, clipPath: 'inset(0 0 100% 0)' });

      gsap.to(sloganWords, {
        opacity: 1,
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.8,
        stagger: 0.04,
        ease: 'power3.out',
        scrollTrigger: { trigger: serviceEl, start: 'top 85%', once: true }
      });

      gsap.to(answerTargets, {
        opacity: 1,
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: serviceEl,
          start: 'top 60%',
          once: true,
          onEnter: () => {
            if (stage) {
              stage.innerHTML = SCENES[idx];
              stage.classList.add('is-playing');
            }
          }
        }
      });
    });
    return;
  }

  // Desktop: pin ONLY .ms-waterfall and pan it upward smoothly as each service completes
  const wfRect = waterfall.getBoundingClientRect();
  const stageCenterX = wfRect.left + wfRect.width / 2;
  const s1Bottom = services[0].getBoundingClientRect().bottom;
  const s2Bottom = services[1].getBoundingClientRect().bottom;

  const availH = window.innerHeight - 120;
  const overflowH = Math.max(0, wfRect.height - availH);
  const shift1 = overflowH > 0 ? -Math.round(overflowH * 0.45) : 0;
  const shift2 = overflowH > 0 ? -Math.round(overflowH) : 0;

  const targetCentersY = [
    wfRect.top + Math.min(wfRect.height, availH) * 0.38,
    Math.max(s1Bottom + 48, wfRect.top + window.innerHeight * 0.48 - shift1),
    Math.max(s2Bottom + 36, wfRect.top + window.innerHeight * 0.54 - shift2)
  ];

  const sData = services.map((serviceEl, idx) => {
    const slogan = serviceEl.querySelector('.ms-service-slogan');
    const answerTargets = [
      serviceEl.querySelector('.ms-kicker'),
      serviceEl.querySelector('.ms-service-heading'),
      serviceEl.querySelector('.ms-service-desc'),
      serviceEl.querySelector('.ms-demo-wrap')
    ].filter(Boolean);
    const stage = serviceEl.querySelector('.ms-stage');

    const r = slogan.getBoundingClientRect();
    const cx = stageCenterX - (r.left + r.width / 2);
    const cy = targetCentersY[idx] - (r.top + r.height / 2);
    const maxW = idx === 0 ? wfRect.width * 0.76 : wfRect.width * 0.72;
    const maxScale = idx === 0 ? 1.9 : 1.52;
    const heroScale = Math.min(maxScale, maxW / Math.max(1, r.width));

    const sloganWords = splitWords(slogan);

    gsap.set(slogan, { x: cx, y: cy, scale: heroScale, transformOrigin: 'center center' });
    gsap.set(sloganWords, { opacity: 0, clipPath: 'inset(0 0 100% 0)' });
    gsap.set(answerTargets, { opacity: 0, y: 18 });
    return { slogan, sloganWords, answerTargets, stage, idx, played: false };
  });

  if (wfPath && pathLen > 0) {
    gsap.set(wfPath, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
  }
  gsap.set(wfDots, { opacity: 0, scale: 0.5 });

  // Reveal Slogan 1 immediately as the section enters below the heading (no empty wait)
  gsap.to(sData[0].sloganWords, {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    duration: 0.65,
    stagger: 0.035,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: waterfall,
      start: 'top 70%',
      once: true
    }
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: waterfall,
      start: 'top 140px',
      end: () => '+=' + Math.round(window.innerHeight * 1.8),
      pin: waterfall,
      pinSpacing: true,
      scrub: 0.45,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (p >= 0.08 && !sData[0].played) {
          sData[0].played = true;
          sData[0].stage.innerHTML = SCENES[0];
          sData[0].stage.classList.add('is-playing');
        }
        if (p >= 0.45 && !sData[1].played) {
          sData[1].played = true;
          sData[1].stage.innerHTML = SCENES[1];
          sData[1].stage.classList.add('is-playing');
        }
        if (p >= 0.80 && !sData[2].played) {
          sData[2].played = true;
          sData[2].stage.innerHTML = SCENES[2];
          sData[2].stage.classList.add('is-playing');
        }
      }
    }
  });

  // 1) Big Slogan 1 glides immediately into waterfall pos 1 -> Answer 1 + Video 1
  tl.to(sData[0].slogan, { x: 0, y: 0, scale: 1, duration: 0.45, ease: 'power3.inOut' }, 0)
    .to(sData[0].answerTargets, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out' }, 0.25)
    // 2) Move Service 01 up -> Line 1 -> Big centered Slogan 2 -> glides to waterfall pos 2 -> Answer 2 + Video 2
    .to(waterfall, { y: shift1, duration: 0.45, ease: 'power2.inOut' }, 0.75)
    .to(wfDots[0], { opacity: 1, scale: 1, duration: 0.18 }, 0.75)
    .to(wfPath, { strokeDashoffset: pathLen * 0.5, duration: 0.4, ease: 'none' }, 0.8)
    .to(wfDots[1], { opacity: 1, scale: 1, duration: 0.18 }, 1.15)
    .to(sData[1].sloganWords, { opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.4, stagger: 0.04, ease: 'power3.out' }, 1.2)
    .to({}, { duration: 0.2 }, 1.6)
    .to(sData[1].slogan, { x: 0, y: 0, scale: 1, duration: 0.5, ease: 'power3.inOut' }, 1.8)
    .to(sData[1].answerTargets, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out' }, 2.05)
    // 3) Move Service 02 up -> Line 2 -> Big centered Slogan 3 -> glides to waterfall pos 3 -> Answer 3 + Video 3
    .to(waterfall, { y: shift2, duration: 0.45, ease: 'power2.inOut' }, 2.55)
    .to(wfPath, { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, 2.55)
    .to(wfDots[2], { opacity: 1, scale: 1, duration: 0.18 }, 2.9)
    .to(sData[2].sloganWords, { opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 0.4, stagger: 0.04, ease: 'power3.out' }, 2.95)
    .to({}, { duration: 0.2 }, 3.35)
    .to(sData[2].slogan, { x: 0, y: 0, scale: 1, duration: 0.5, ease: 'power3.inOut' }, 3.55)
    .to(sData[2].answerTargets, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out' }, 3.8)
    .to({}, { duration: 0.3 });

  window.addEventListener('load', () => {
    scaleDemos();
    layoutWaterfallPath();
    ScrollTrigger.refresh();
  });
})();
