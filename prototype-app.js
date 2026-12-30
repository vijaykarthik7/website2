/* Prototype Proof of Impact + Business Solution Finder controller */
(function () {
  'use strict';
  const getEl = (id) => document.getElementById(id);
  const art = getEl('impact-art');
  const scene = getEl('impact-scene');
  const impactSection = getEl('impact');
  const finderSection = getEl('finder');
  if (!art || !scene || !impactSection || !finderSection || art.dataset.rp3Init === '1') return;
  art.dataset.rp3Init = '1';

  const motionPref = matchMedia('(prefers-reduced-motion: reduce)');
  const wideScreen = matchMedia('(min-width: 901px)');
  const tabs = [...impactSection.querySelectorAll('.service-tabs button')];
  const impactProgress = art.querySelector('.motion-line i');
  const impactPhase = getEl('impact-phase');

  const modelSvg1 = '<svg viewBox="0 0 320 240" role="img" aria-label="Wireframe product chair"><g transform="translate(18 10)" stroke="#D2B473" stroke-width="1.3" fill="none"><path d="M50 147L90 99 186 102 222 150 128 175Z M50 147V165L128 194V175 M128 194L222 165V150 M90 99L77 35 169 37 186 102 M77 35L91 26 184 27 198 98 186 102 M169 37L184 27 M50 165L43 211 52 216 68 171 M128 194L125 228 135 231 144 190 M222 165L234 211 226 214 210 169 M90 99L83 142 M186 102L177 153"/><path d="M62 137L142 167M76 121L164 160M96 103L190 151M106 100L120 41M130 102L144 40M153 103L166 39 M57 150L143 118 210 145" opacity=".55"/><path d="M15 219H255M29 215L29 222M248 215V222" stroke-dasharray="4 4" opacity=".55"/></g></svg>';
  const modelSvg2 = '<svg viewBox="0 0 320 240" role="img" aria-label="Original rendered wooden lounge chair"><defs><linearGradient id="chairWood" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9A783C"/><stop offset=".46" stop-color="#D2B473"/><stop offset="1" stop-color="#514631"/></linearGradient><linearGradient id="chairFabric" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#2E2920"/><stop offset=".51" stop-color="#1C1A17"/><stop offset="1" stop-color="#101010"/></linearGradient></defs><ellipse cx="160" cy="220" rx="119" ry="12" fill="#000000" opacity=".55"/><g transform="translate(18 10)" stroke-linejoin="round" stroke-linecap="round"><path d="M50 164L43 211 52 216 68 170Z M128 194L125 228 135 231 144 190Z M222 165L234 211 226 214 210 169Z" fill="url(#chairWood)" stroke="#514631"/><path d="M77 35Q80 26 93 26L184 28 198 103 186 107 90 101Z" fill="url(#chairWood)" stroke="#514631"/><path d="M85 40Q87 35 96 35L167 38 181 96 96 94Z" fill="url(#chairFabric)" stroke="#D2B473"/><path d="M50 147L90 99 186 102 222 150 128 175Z" fill="url(#chairFabric)" stroke="#D2B473"/><path d="M50 147V165L128 194V175Z" fill="#1C1A17" stroke="#514631"/><path d="M128 175L222 150V166L128 194Z" fill="#2A241A" stroke="#514631"/><path d="M61 146L95 106 182 109 210 148 128 166Z" fill="none" stroke="#F0DBA7" opacity=".35"/><path d="M54 165L128 193 222 166" fill="none" stroke="url(#chairWood)" stroke-width="7"/><path d="M76 37L90 99M185 29L199 102" fill="none" stroke="url(#chairWood)" stroke-width="8"/></g></svg>';

  const demos = {
    marketing: {
      name: 'Digital Marketing',
      n: '01',
      label: 'AUDIENCE & CAMPAIGN DEMO',
      problem: 'A business posts online, but the right customers do not discover its products or services.',
      solution: 'We create relevant content, improve online visibility and target campaigns toward people likely to be interested.',
      scene: `<div class="scene-label">FROM BROAD REACH TO RELEVANT AUDIENCE</div><div class="marketing-stage"><div class="ad-card"><h4>Brand campaign</h4><p>Present the right message clearly.</p><div class="ad-image">Discover more.</div><div class="ad-audience"><span>Local buyers</span><span>Product interest</span><span>Relevant search</span></div></div><div class="ad-result"><h4>Potential audience</h4><div class="target-grid">${Array(16).fill('<i></i>').join('')}</div><div class="target-copy"><span class="target-bad">Showing the same message to everyone.</span><span class="target-good">Focus on people with relevant interests and intent.</span></div></div></div><div class="error-chip">! Generic content misses the right audience</div><div class="success-chip">✓ Relevant content for likely customers</div>`
    },
    web: {
      name: 'Web Development',
      n: '02',
      label: 'RESPONSIVE WEBSITE DEMO',
      problem: 'Customers struggle to use an outdated website on their phones, and important enquiries are missed.',
      solution: 'We build a fast, mobile-friendly website with clear services and a simple enquiry flow.',
      scene: `<div class="scene-label">CUSTOMER EXPERIENCE / WEB</div><div class="scene-card old-site"><div class="bar"><span>● ● ●</span><span>Older website</span></div><div class="old-heading">Business Company</div><div class="old-menu">HOME ABOUT PRODUCTS SERVICES CONTACT</div><div class="old-content"><div><b>Welcome to our website</b><p>We provide a broad range of solutions to clients across different areas. Read more here. Click the link for details.</p></div><div class="old-image"></div></div></div><div class="old-phone"><div>Business Company</div><p>HOME ABOUT PRODUCTS SERVICES CONTACT</p><div class="old-image"></div><p>Text too small to read</p></div><div class="error-chip">! Hard to read on mobile</div><div class="scene-card new-site"><div class="bar"><span>● ● ●</span><span>Responsive website</span></div><div class="new-nav"><b>NOVA STUDIO</b><span>Services &nbsp; About &nbsp; Contact</span></div><div class="new-hero"><h4>Clear design.<br>Better business.</h4><p>Discover exactly what you need.</p><strong>Get in touch</strong><div class="sun-disc"></div></div><div class="new-row"><span>Easy navigation</span><span>Mobile-ready</span><span>Clear enquiry</span></div></div><div class="new-phone"><b>NOVA</b><div></div><h4>Better<br>business.</h4><span>Get in touch</span></div><div class="success-chip">✓ Clear experience on every screen</div>`
    },
    app: {
      name: 'App Development',
      n: '03',
      label: 'CUSTOMER ORDER APP DEMO',
      problem: 'A small business receives orders through calls and messages. Staff lose track of requests, and customers have to ask for updates.',
      solution: 'We create a customer app where people can place an order, see its status and receive a confirmation in one place.',
      scene: `<div class="scene-label">FROM MESSAGES TO MOBILE APP</div><div class="app-notes"><div class="paper-note"><b>Phone call</b>Order for tomorrow<i></i>Need to confirm</div><div class="paper-note"><b>New message</b>Where is my order?<i></i>Waiting for reply</div><div class="paper-note"><b>Handwritten note</b>Customer details<i></i>Where is the receipt?</div></div><div class="app-device"><div class="app-notch"></div><div class="app-old"><h4>Messages</h4><div class="app-row">New order <span>?</span></div><div class="app-row">Order status <span>?</span></div><div class="app-row">Check details <span>?</span></div><div class="app-action">Call the store</div></div><div class="app-new"><h4>My orders</h4><div class="app-row">Placed <span>✓</span></div><div class="app-row">Preparing <span>✓</span></div><div class="app-row">Delivery <span>→</span></div><div class="app-action">View order details</div></div></div><div class="app-card"><h4>Order dashboard</h4><span>Order received <b>✓</b></span><span>Customer notified <b>✓</b></span><span>Track progress <b>✓</b></span></div><div class="error-chip">! Requests are scattered</div><div class="success-chip">✓ Customers and staff see the same order</div>`
    },
    design: {
      name: 'UI/UX Design',
      n: '04',
      label: 'SIMPLIFIED INTERFACE DEMO',
      problem: 'Visitors cannot find the right action or get frustrated by a complicated form, even when the software works.',
      solution: 'We redesign the customer journey: fewer unnecessary steps, clear buttons, readable content and a simple layout.',
      scene: `<div class="scene-label">FROM CONFUSING TO INTUITIVE</div><div class="ux-panel"><div class="bar"><span>● ● ●</span><span>Customer enquiry flow</span></div><div class="ux-contained"><div><h4>Enter details</h4><label>Account ID</label><input disabled><label>Customer code</label><input disabled><label>Other identifier</label><input disabled><div class="ux-actions"><span>Back</span><span>Next</span><span>Save</span></div></div><div class="ux-lines"><h4>Additional step</h4><i></i><i></i><i></i><i></i><h4>More options</h4><div class="ux-actions"><span>Details</span><span>Proceed</span><span>Verify</span></div></div></div><svg class="ux-path" viewBox="0 0 100 60" aria-hidden="true"><path d="M3 4L40 10 25 20 75 30 43 40 95 55"/></svg><div class="ux-new"><div><h4>Let's talk.</h4><p>Tell us how to reach you.</p><label>Your name</label><label>Email address</label><span class="action">Send enquiry</span></div><div class="ux-check"><div><b>✓</b>Simple, clear<br>customer journey</div></div></div></div><div class="error-chip">! Too many choices and steps</div><div class="success-chip">✓ One clear task, one obvious action</div>`
    },
    modeling: {
      name: '3D Modeling',
      n: '05',
      label: 'PRODUCT VISUALIZATION DEMO',
      problem: 'Customers struggle to understand the shape, material and details of a product from a sketch or a flat picture.',
      solution: 'We turn ideas into detailed 3D models and realistic renders, so customers can visualize a product or space before it is made.',
      scene: `<div class="scene-label">FROM SKETCH TO PRODUCT VISUAL</div><div class="model-stage"><div class="model-notes"><b>Product study</b><div class="m-bad"><span>Basic dimensions</span><span>Wireframe only</span><span>Material unclear</span></div><div class="m-good"><span>Defined shape</span><span>Material preview</span><span>Realistic lighting</span></div></div><div class="object-view"><div class="wire-object">${modelSvg1}</div><div class="rendered-object">${modelSvg2}</div><span class="object-tag">DESIGN CONCEPT</span></div></div><div class="error-chip">! Hard to picture the finished product</div><div class="success-chip">✓ See the product before production</div>`
    }
  };

  const CYCLE = 6800;
  let impactInView = false;
  let userPaused = false;
  let frameId = null;
  let lastFrame = null;
  let elapsed = 0;
  let currentPhase = '';
  let pausedAnimations = [];

  function setPhase() {
    const phase = elapsed < 1350 ? 'BEFORE' : elapsed < 2550 ? 'SOLUTION IN ACTION' : elapsed < 5400 ? 'AFTER' : 'RETURNING TO START';
    if (phase !== currentPhase) {
      currentPhase = phase;
      scene.classList.toggle('fixed', phase === 'SOLUTION IN ACTION' || phase === 'AFTER');
      impactPhase.textContent = phase;
    }
    impactProgress.style.transform = 'scaleX(' + Math.min(1, elapsed / CYCLE) + ')';
  }

  function shouldPlay() {
    return impactInView && !document.hidden && !userPaused && !motionPref.matches;
  }

  function tickImpact(stamp) {
    frameId = null;
    if (!shouldPlay()) return;
    if (lastFrame !== null) elapsed = (elapsed + Math.max(0, stamp - lastFrame)) % CYCLE;
    lastFrame = stamp;
    setPhase();
    frameId = requestAnimationFrame(tickImpact);
  }

  function freezeImpact() {
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    lastFrame = null;
    if (typeof scene.getAnimations === 'function') {
      for (const animation of scene.getAnimations({ subtree: true })) {
        if (animation.playState === 'running') {
          animation.pause();
          pausedAnimations.push(animation);
        }
      }
    }
  }

  function unfreezeImpact() {
    for (const animation of pausedAnimations) {
      try {
        if (animation.playState === 'paused') animation.play();
      } catch (_) {}
    }
    pausedAnimations = [];
  }

  function syncImpact() {
    const running = shouldPlay();
    art.classList.toggle('playing', running);
    if (motionPref.matches) {
      freezeImpact();
      unfreezeImpact();
      scene.classList.add('fixed');
      impactPhase.textContent = 'AFTER';
      impactProgress.style.transform = 'scaleX(1)';
      return;
    }
    if (running) {
      unfreezeImpact();
      if (frameId === null) {
        lastFrame = null;
        frameId = requestAnimationFrame(tickImpact);
      }
    } else {
      freezeImpact();
    }
  }

  function resetImpact() {
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    lastFrame = null;
    elapsed = 0;
    currentPhase = '';
    unfreezeImpact();
    scene.classList.remove('fixed');
    setPhase();
    syncImpact();
  }

  function selectService(value) {
    const d = demos[value];
    if (!d) return;
    getEl('impact-number').textContent = 'SERVICE / ' + d.n;
    getEl('impact-name').textContent = d.name;
    getEl('impact-demo-name').textContent = d.label;
    getEl('impact-problem').textContent = d.problem;
    getEl('impact-solution').textContent = d.solution;
    scene.innerHTML = '<div class="scene ' + value + '-scene">' + d.scene + '</div>';
    tabs.forEach((b) => {
      const active = b.dataset.service === value;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
      b.tabIndex = active ? 0 : -1;
    });
    resetImpact();
  }

  const tabClickHandlers = [];
  const tabKeyHandlers = [];
  tabs.forEach((b, i) => {
    const onClick = () => selectService(b.dataset.service);
    const onKey = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        selectService(tabs[next].dataset.service);
      }
    };
    b.addEventListener('click', onClick);
    b.addEventListener('keydown', onKey);
    tabClickHandlers.push({ b, onClick });
    tabKeyHandlers.push({ b, onKey });
  });

  document.addEventListener('visibilitychange', syncImpact);
  if (typeof motionPref.addEventListener === 'function') {
    motionPref.addEventListener('change', resetImpact);
  }

  selectService('marketing');

  let observer = null;
  let fallbackCheck = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        impactInView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        syncImpact();
      },
      { threshold: [0, 0.25, 0.55] }
    );
    observer.observe(art);
  } else {
    fallbackCheck = () => {
      const r = art.getBoundingClientRect();
      impactInView = r.bottom > 0 && r.top < window.innerHeight;
      syncImpact();
    };
    window.addEventListener('scroll', fallbackCheck, { passive: true });
    window.addEventListener('resize', fallbackCheck, { passive: true });
    fallbackCheck();
  }

  // Solution Finder
  const recommendations = {
    web: {
      title: 'A business website',
      service: 'Web Development',
      why: 'A clear, mobile-friendly website helps customers find your information, browse your services and contact you directly.',
      items: ['Modern, responsive website for your business', 'Clear product or service pages', 'Contact or enquiry forms']
    },
    app: {
      title: 'An ordering or booking app',
      service: 'App Development',
      why: 'A customer app helps people place orders or request bookings and see updates without repeatedly calling or messaging your team.',
      items: ['Easy mobile ordering or booking screens', 'Confirmation and status updates', 'A management view for your staff']
    },
    system: {
      title: 'A business management dashboard',
      service: 'Custom Software Development',
      why: 'A tailored software dashboard can bring your records, tasks and requests into one place, reducing repeated manual work.',
      items: ['A secure dashboard for daily operations', 'Organized records, tasks or inventory', 'Reporting and workflow automation']
    },
    design: {
      title: 'A simpler, clearer website or app',
      service: 'UI/UX Design',
      why: 'Improving how customers move through the experience can make your existing website or app easier to understand, use and trust.',
      items: ['Review the current customer journey', 'Design clear screens and useful actions', 'Test an interactive prototype before development']
    },
    marketing: {
      title: 'An online growth plan',
      service: 'Digital Marketing',
      why: 'Better online visibility, relevant content and targeted campaigns can help interested customers discover your business.',
      items: ['Search and social media presence', 'Relevant content and campaigns', 'Track engagement and enquiries to improve the strategy']
    },
    modeling: {
      title: 'A realistic product or space visual',
      service: '3D Modeling',
      why: 'Detailed 3D visuals can make your ideas easier to understand before the product is manufactured or the space is built.',
      items: ['Detailed digital model of the product or space', 'Realistic material, lighting and color studies', 'Clear renders for your website or presentation']
    }
  };

  const existingText = {
    new: 'Nothing online yet',
    basic: 'Social media or a basic online listing',
    existing: 'A website or app that needs improvement',
    manual: 'Calls, notes or spreadsheets',
    idea: 'An idea, sketch or product concept'
  };

  const goals = {
    visibility: 'Help more people discover my business',
    easy: 'Make things easier for my customers',
    operations: 'Save time and reduce manual work',
    sales: 'Get more enquiries, orders or sales',
    looks: 'Make my business look more professional',
    visuals: 'Show a product or space before it is made'
  };

  const problems = {
    web: 'People cannot find business information online',
    app: 'Orders or bookings rely on repeated calls and messages',
    system: 'The team tracks work or stock manually',
    design: 'Customers find the website or app confusing',
    marketing: 'Not enough people know about the business',
    modeling: 'It is hard to visualize the product or space',
    unsure: 'Unsure which problem to start with'
  };

  function pickSolution(need, existing, priority) {
    if (need !== 'unsure') return need;
    if (priority === 'visuals') return 'modeling';
    if (priority === 'operations') return 'system';
    if (priority === 'visibility') return ['new', 'basic'].includes(existing) ? 'web' : 'marketing';
    if (priority === 'looks') return existing === 'existing' ? 'design' : 'web';
    if (priority === 'easy') return existing === 'existing' ? 'design' : 'app';
    return ['new', 'basic', 'manual'].includes(existing) ? 'web' : 'marketing';
  }

  function suggestedAddon(key, existing, priority) {
    if (key === 'marketing' && ['new', 'basic'].includes(existing)) return 'web';
    if (priority === 'visibility' || priority === 'sales') return key === 'marketing' ? 'web' : 'marketing';
    if (priority === 'operations') return key === 'system' ? null : 'system';
    if (priority === 'visuals') return key === 'modeling' ? null : 'modeling';
    if (priority === 'looks' || priority === 'easy') {
      if (key === 'design' || key === 'modeling') return null;
      return 'design';
    }
    return null;
  }

  let summary = '';
  const form = getEl('solution-form');
  const copyBtn = getEl('copy-summary');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    const need = getEl('need').value;
    const existing = getEl('existing').value;
    const priority = getEl('priority').value;
    const key = pickSolution(need, existing, priority);
    const r = recommendations[key];
    const context = {
      new: 'We can start from the ground up, without unnecessary complexity.',
      basic: 'We can build on the digital presence you already have.',
      existing: 'We can first review what you have and only change what needs improvement.',
      manual: 'We can replace repetitive steps gradually, using your current way of working.',
      idea: 'We can first clarify the concept, then design and build an appropriate solution.'
    }[existing];

    getEl('solution-initial').hidden = true;
    getEl('solution-output').hidden = false;
    getEl('solution-title').textContent = r.title;
    getEl('solution-copy').textContent = r.why + ' ' + context;
    getEl('solution-output').querySelector('.recommended-label').textContent = r.service.toUpperCase();
    getEl('solution-list').replaceChildren(
      ...r.items.map((x) => {
        const d = document.createElement('div');
        d.textContent = x;
        return d;
      })
    );

    const addonKey = suggestedAddon(key, existing, priority);
    const addon = addonKey && addonKey !== key ? recommendations[addonKey] : null;
    const notes = {
      marketing: 'to help relevant customers find your business',
      design: 'to make the experience more intuitive and professional',
      web: 'to provide a clear online home for your business',
      app: 'to make repeat customer tasks easier on mobile',
      modeling: 'to show products or spaces more realistically',
      system: 'to reduce repeated manual work'
    };
    getEl('solution-addon').hidden = !addon;
    getEl('solution-addon').textContent = addon ? 'Also consider ' + addon.service + ' ' + notes[addonKey] + '.' : '';
    getEl('copy-message').textContent = '';

    summary = [
      'Recommended solution: ' + r.title,
      'Service: ' + r.service,
      'Business problem: ' + problems[need],
      'Current situation: ' + existingText[existing],
      'Goal: ' + goals[priority],
      'Suggested work: ' + r.items.join('; '),
      addon ? 'Also consider: ' + addon.service : ''
    ]
      .filter(Boolean)
      .join('\n');

    if (!wideScreen.matches && !motionPref.matches) {
      getEl('solution-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const onReset = () => {
    getEl('solution-initial').hidden = false;
    getEl('solution-output').hidden = true;
    getEl('copy-message').textContent = '';
    summary = '';
  };

  const onCopy = async () => {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(summary);
      getEl('copy-message').textContent = 'Copied. You can share this with Riyadvi.';
    } catch (_) {
      const input = document.createElement('textarea');
      input.value = summary;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.append(input);
      input.select();
      const copied = document.execCommand('copy');
      input.remove();
      getEl('copy-message').textContent = copied ? 'Copied. You can share this with Riyadvi.' : 'Copy unavailable. You can select the recommendation above.';
    }
  };

  form.addEventListener('submit', onSubmit);
  form.addEventListener('reset', onReset);
  copyBtn.addEventListener('click', onCopy);

  // Typewriter + backspace animation with blinking cursor for #solution-initial-heading
  const typeHeading = getEl('solution-initial-heading');
  let typeTimer = null;
  let typeObserver = null;
  let typeInView = false;
  const fullText = 'Your business. The right technology.';
  const totalLen = fullText.length;
  let typePos = totalLen;
  let typeDir = -1;

  function renderTypedText(len) {
    if (!typeHeading) return;
    typeHeading.textContent = fullText.slice(0, len);
    const cursor = document.createElement('span');
    cursor.className = 'rp3-type-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    typeHeading.appendChild(cursor);
  }

  function stepTypewriter() {
    typeTimer = null;
    const initialEl = getEl('solution-initial');
    if (!typeHeading || motionPref.matches || !typeInView || document.hidden || (initialEl && initialEl.hidden)) return;

    typePos += typeDir;
    if (typePos >= totalLen) {
      typePos = totalLen;
      renderTypedText(typePos);
      typeDir = -1;
      typeTimer = setTimeout(stepTypewriter, 1600);
      return;
    }
    if (typePos <= 0) {
      typePos = 0;
      renderTypedText(typePos);
      typeDir = 1;
      typeTimer = setTimeout(stepTypewriter, 420);
      return;
    }
    renderTypedText(typePos);
    typeTimer = setTimeout(stepTypewriter, typeDir > 0 ? 68 : 40);
  }

  function syncTypewriter() {
    if (!typeHeading) return;
    if (motionPref.matches) {
      if (typeTimer) {
        clearTimeout(typeTimer);
        typeTimer = null;
      }
      typeHeading.textContent = fullText;
      return;
    }
    const initialEl = getEl('solution-initial');
    if (typeInView && !document.hidden && (!initialEl || !initialEl.hidden)) {
      if (!typeTimer) {
        typeTimer = setTimeout(stepTypewriter, 400);
      }
    } else if (typeTimer) {
      clearTimeout(typeTimer);
      typeTimer = null;
    }
  }

  if (typeHeading && !motionPref.matches) {
    renderTypedText(totalLen);
    if ('IntersectionObserver' in window) {
      typeObserver = new IntersectionObserver(
        ([entry]) => {
          typeInView = entry.isIntersecting;
          syncTypewriter();
        },
        { threshold: 0.1 }
      );
      typeObserver.observe(typeHeading);
    } else {
      typeInView = true;
      syncTypewriter();
    }
    document.addEventListener('visibilitychange', syncTypewriter);
  }

  function cleanup() {
    if (typeTimer) {
      clearTimeout(typeTimer);
      typeTimer = null;
    }
    if (typeObserver) {
      typeObserver.disconnect();
      typeObserver = null;
    }
    document.removeEventListener('visibilitychange', syncTypewriter);
    freezeImpact();
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (fallbackCheck) {
      window.removeEventListener('scroll', fallbackCheck);
      window.removeEventListener('resize', fallbackCheck);
    }
    tabClickHandlers.forEach(({ b, onClick }) => b.removeEventListener('click', onClick));
    tabKeyHandlers.forEach(({ b, onKey }) => b.removeEventListener('keydown', onKey));
    document.removeEventListener('visibilitychange', syncImpact);
    if (typeof motionPref.removeEventListener === 'function') {
      motionPref.removeEventListener('change', resetImpact);
    }
    form.removeEventListener('submit', onSubmit);
    form.removeEventListener('reset', onReset);
    copyBtn.removeEventListener('click', onCopy);
    delete art.dataset.rp3Init;
  }

  window.addEventListener('pagehide', cleanup, { once: true });
})();
