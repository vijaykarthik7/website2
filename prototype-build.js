(() => {
  'use strict';
  const root = document.querySelector('#build.rb');
  if (!root || root.dataset.rp3Init === '1') return;
  root.dataset.rp3Init = '1';

  const $ = (s) => root.querySelector(s);
  const $$ = (s) => [...root.querySelectorAll(s)];
  const pin = $('.rb-pin');
  const stepsWrap = $('.rb-steps');
  const buttons = $$('.rb-step');
  const progressBar = $('.rb-progress i');
  const header = document.querySelector('#topNavbar, .top');
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const stages = [
    ['Requirement gathering', 'Understand the customer first. We define the goals, users, pages and features before any code is written.', 'Understand & plan'],
    ['Design', 'Turn the approved plan into wireframes, then bring the same layout to life with a modern visual design.', 'Wireframe to real design'],
    ['Development', 'Build the approved design into responsive website screens, working navigation and interactive features.', 'Design to working interface'],
    ['Backend connection', 'Connect the site to server-side software and a database so enquiries and products are handled reliably.', 'Connect interface, API & data'],
    ['Testing', 'Try the site across desktop and mobile. Check layout, functionality and forms, and fix issues before delivery.', 'Verify across devices'],
    ['Deployment', 'Prepare the finished product for launch, publish it securely and monitor its availability.', 'Publish the finished experience']
  ];
  const win = $('#rb-window');
  const frame = $('#rb-frame');
  const brief = $('#rb-brief');
  const wire = $('#rb-wire');
  const content = $('#rb-site');
  const code = $('#rb-code');
  const backend = $('#rb-backend');
  const test = $('#rb-test');
  const deploy = $('#rb-deploy');
  const siteRect = $('#rb-site-reveal');
  const codeRect = $('#rb-code-reveal');
  const phone = $('#rb-phone');
  const notes = $$('#rb-checks .rb-check');
  const lines = $$('.rb-code-line');
  const packets = $$('.rb-packet');
  const fillNodes = $$('.rb-fill');
  const colors = { paper: [238, 232, 219], dark: [28, 35, 30], sage: [111, 134, 116] };
  const clamp = (x, l = 0, h = 1) => Math.max(l, Math.min(h, x));
  const smooth = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };
  const interp = (t, values) => {
    const ix = Math.min(values.length - 2, Math.max(0, Math.floor(t)));
    const k = smooth(t - ix);
    return values[ix] + (values[ix + 1] - values[ix]) * k;
  };
  const range = (t, a, b) => smooth((t - a) / (b - a));
  const alpha = (elem, value) => (elem.style.opacity = String(clamp(value)));
  const transform = (el, x, y, s = 1) => el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(4)})`);
  const color = (a, b, f) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',') + ')';

  let lastStage = -1;
  let current = 0;
  let target = 0;
  let raf = 0;
  let pos = 0;
  let travel = 1;
  let lastTime = 0;

  function layout() {
    const h = header ? header.getBoundingClientRect().height : 0;
    root.style.setProperty('--rb-header', h + 'px');
    pos = root.getBoundingClientRect().top + window.scrollY - h;
    travel = Math.max(1, root.offsetHeight - pin.offsetHeight);
    sync();
  }

  function sync() {
    if (!mq.matches) {
      target = clamp((window.scrollY - pos) / travel) * 5;
      if (!raf) raf = requestAnimationFrame(tick);
    }
  }

  function render(t) {
    const idx = Math.round(t);
    if (idx !== lastStage) {
      lastStage = idx;
      $('.rb-stage-tag').textContent = String(idx + 1).padStart(2, '0') + ' / ' + stages[idx][0].toUpperCase();
      $('.rb-description').textContent = stages[idx][1];
      $('.rb-scene-label').textContent = stages[idx][2];
      buttons.forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-pressed', String(i === idx));
      });
      const activeBtn = buttons[idx];
      if (stepsWrap && activeBtn && stepsWrap.scrollWidth > stepsWrap.clientWidth) {
        const targetLeft = activeBtn.offsetLeft - (stepsWrap.clientWidth - activeBtn.offsetWidth) / 2;
        stepsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: mq.matches ? 'auto' : 'smooth' });
      }
    }
    progressBar.style.width = (t / 5) * 100 + '%';
    transform(win, interp(t, [118, 62, 48, 40, 58, 112]), interp(t, [78, 62, 118, 147, 131, 76]), interp(t, [1.02, 1.22, 0.87, 0.73, 0.96, 1.04]));
    const briefing = 1 - range(t, 0.06, 0.49);
    alpha(brief, briefing);
    brief.setAttribute('transform', `translate(${(-60 * range(t, 0.08, 0.52)).toFixed(1)} 0)`);
    const w = range(t, 0.11, 0.48) * (1 - range(t, 0.82, 1.04));
    alpha(wire, w);
    const morph = range(t, 0.43, 1.04);
    frame.setAttribute('fill', color(colors.dark, colors.paper, morph));
    fillNodes.forEach((n) => n.setAttribute('fill', color(colors.dark, colors.sage, morph)));
    alpha(content, range(t, 0.35, 0.8));
    siteRect.setAttribute('width', (680 * range(t, 0.4, 0.98)).toFixed(2));
    const devIn = range(t, 1.17, 1.95);
    const devOut = range(t, 2.08, 2.86);
    alpha(code, devIn * (1 - devOut));
    transform(code, 630 + 115 * (1 - devIn) + 90 * devOut, 134 - 22 * devIn, 0.96);
    codeRect.setAttribute('height', (390 * devIn).toFixed(1));
    lines.forEach((el, i) => {
      alpha(el, range(t, 1.19 + i * 0.07, 1.38 + i * 0.07));
      el.setAttribute('transform', `translate(${(25 * (1 - range(t, 1.19 + i * 0.07, 1.38 + i * 0.07))).toFixed(1)} 0)`);
    });
    const backIn = range(t, 2.15, 2.98);
    const backOut = range(t, 3.08, 3.9);
    alpha(backend, backIn * (1 - backOut));
    transform(backend, 95 * (1 - backIn), -15 + 15 * backIn, 1);
    const backendPath = $('#rb-data-path');
    backendPath.style.strokeDashoffset = String(470 * (1 - backIn));
    packets.forEach((el, i) => {
      const q = clamp((t - 2.32 - i * 0.08) / 0.67);
      const pathLen = backendPath.getTotalLength();
      const point = backendPath.getPointAtLength(q * pathLen);
      el.setAttribute('cx', point.x);
      el.setAttribute('cy', point.y);
      alpha(el, q > 0 && q < 1 ? 1 : 0);
    });
    const testIn = range(t, 3.18, 3.98);
    const testOut = range(t, 4.08, 4.93);
    alpha(test, testIn * (1 - testOut));
    transform(test, 75 * (1 - testIn) + 80 * testOut, 0, 1);
    transform(phone, 670 + 110 * (1 - testIn), 275 - 65 * testIn, 0.88 + 0.12 * testIn);
    notes.forEach((el, i) => {
      const f = range(t, 3.36 + i * 0.09, 3.55 + i * 0.1);
      el.style.opacity = String(f);
      el.setAttribute('transform', `translate(0 ${((1 - f) * 10).toFixed(1)})`);
    });
    const launch = range(t, 4.13, 4.98);
    alpha(deploy, launch);
    transform(deploy, 144, 576 + 45 * (1 - launch), 1);
    $('.rb-ready-dot').style.opacity = String(launch);
  }

  function tick(ts) {
    raf = 0;
    const elapsed = Math.min(70, lastTime ? ts - lastTime : 16.7);
    lastTime = ts;
    const f = 1 - Math.pow(0.2, elapsed / 37);
    current += (target - current) * f;
    if (Math.abs(target - current) < 0.0015) current = target;
    render(current);
    if (Math.abs(target - current) > 0.0015) raf = requestAnimationFrame(tick);
    else lastTime = 0;
  }

  const clickHandlers = [];
  buttons.forEach((b, i) => {
    const handler = () => {
      if (mq.matches) {
        target = current = i;
        render(i);
        return;
      }
      window.scrollTo({ top: Math.max(0, pos + (travel * i) / 5), behavior: 'smooth' });
    };
    b.addEventListener('click', handler);
    clickHandlers.push({ b, handler });
  });

  const onMqChange = () => {
    layout();
    if (mq.matches) render(Math.round(current));
  };

  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', layout, { passive: true });
  mq.addEventListener?.('change', onMqChange);
  let resize = null;
  if ('ResizeObserver' in window) {
    resize = new ResizeObserver(layout);
    resize.observe(pin);
    if (header) resize.observe(header);
  }
  layout();
  current = target;
  render(current);

  function cleanup() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    window.removeEventListener('scroll', sync);
    window.removeEventListener('resize', layout);
    mq.removeEventListener?.('change', onMqChange);
    clickHandlers.forEach(({ b, handler }) => b.removeEventListener('click', handler));
    if (resize) {
      resize.disconnect();
      resize = null;
    }
    delete root.dataset.rp3Init;
  }

  window.addEventListener('pagehide', cleanup, { once: true });
})();
