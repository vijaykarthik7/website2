/**
 * RIYADVI AI CHATBOT — INTERACTIVE CONCIERGE & PROJECT ASSISTANT
 * Works site-wide across the landing page and all service/insight subpages.
 */
(function () {
  'use strict';

  if (window.__riyadviChatbotInitialized) return;
  window.__riyadviChatbotInitialized = true;

  const STORAGE_KEY = 'riyadvi_chatbot_history_v1';
  const PHONE_DISPLAY = '+91 8072487427';
  const PHONE_TEL = 'tel:+918072487427';
  const WHATSAPP_BASE = 'https://wa.me/918072487427';
  const EMAIL = 'info@riyadvisoftwaretechnologies.com';

  function sectionHref(hash) {
    const p = window.location.pathname || '/';
    const isHome = p === '/' || p === '/index.html' || p.endsWith('/index.html') && !p.includes('/services/');
    return isHome ? hash : `/index.html${hash}`;
  }

  function scrollToSection(hash, closeChatOnMobile) {
    const target = document.querySelector(hash);
    if (target) {
      if (window.lenis && typeof window.lenis.scrollTo === 'function') {
        window.lenis.scrollTo(target, { offset: -70, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (closeChatOnMobile && window.innerWidth <= 680) {
        toggleChat(false);
      }
    } else {
      window.location.href = `/index.html${hash}`;
    }
  }

  function nowTime() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  const QUICK_CHIPS = [
    { label: 'Services', query: 'What services do you offer?' },
    { label: 'Project Estimate', query: 'How much does a project cost?' },
    { label: 'Riyadvi Guardian', query: 'What is Riyadvi Guardian?' },
    { label: 'Awards', query: 'Tell me about your awards' },
    { label: 'WhatsApp / Call', query: 'How can I contact or talk to your team?' },
    { label: 'Start Brief', query: 'I want to start a project brief' }
  ];

  const KNOWLEDGE_BASE = [
    {
      keywords: ['price', 'cost', 'budget', 'estimate', 'how much', 'quote', 'pricing', 'rate'],
      reply: () =>
        `Project investment depends on scope, tech stack, and integrations. You can configure modules and get an instant ballpark estimate using our interactive <strong>Project Estimator</strong>, or chat with us directly at <strong>${PHONE_DISPLAY}</strong> for a tailored proposal.`,
      actions: [
        { label: 'Open Project Estimator →', type: 'scroll', target: '#estimator' },
        { label: 'Get Quote on WhatsApp ↗', type: 'link', href: `${WHATSAPP_BASE}?text=${encodeURIComponent('Hi Riyadvi team, I would like to discuss a project estimate.')}` }
      ]
    },
    {
      keywords: ['brief', 'start a project', 'hire', 'build', 'develop', 'proposal', 'start project'],
      reply: () =>
        `We'd love to build with you! You can submit your requirements in our <strong>Project Brief</strong> console right below, or message our engineering desk directly on WhatsApp.`,
      actions: [
        { label: 'Go to Project Brief →', type: 'scroll', target: '#contact' },
        { label: 'Start WhatsApp Chat ↗', type: 'link', href: `${WHATSAPP_BASE}?text=${encodeURIComponent('Hi Riyadvi team, I want to start a new project brief.')}` }
      ]
    },
    {
      keywords: ['guardian', 'protector', 'growth system', 'protect', 'monitor'],
      reply: () =>
        `<strong>Riyadvi Guardian</strong> is our proprietary 6-stage business growth system: <strong>PROTECT → MONITOR → ATTRACT → ENGAGE → CONVERT → GROW</strong>. It safeguards digital assets while converting traffic into a predictable sales pipeline.`,
      actions: [
        { label: 'View Guardian System →', type: 'scroll', target: '#guardian' }
      ]
    },
    {
      keywords: ['award', 'recognition', 'techbehemoths', 'designrush', 'certificate', 'star of excellence', 'winner'],
      reply: () =>
        `Riyadvi Software Technologies is recognized globally: <strong>TechBehemoths Global Awards 2025 Winner in India</strong> across <strong>ReactJS, WordPress, and Social Media Marketing (SMM)</strong>, <strong>DesignRush Top Web Development Company 2025</strong>, and the <strong>Star of Excellence Award 2021</strong>.`,
      actions: [
        { label: 'View Awards & Certificates →', type: 'scroll', target: '#awards' }
      ]
    },
    {
      keywords: ['contact', 'phone', 'call', 'whatsapp', 'email', 'address', 'location', 'chennai', 'office', 'talk', 'number'],
      reply: () =>
        `You can reach our studio directly:<br>• <strong>Phone & WhatsApp:</strong> <a href="${PHONE_TEL}">${PHONE_DISPLAY}</a><br>• <strong>Email:</strong> <a href="mailto:${EMAIL}">${EMAIL}</a><br>• <strong>Studio:</strong> 17, Aarti Arcade, Dr. Radha Krishnan Salai, Mylapore, Chennai 600004.`,
      actions: [
        { label: 'Chat on WhatsApp ↗', type: 'link', href: WHATSAPP_BASE },
        { label: `Call ${PHONE_DISPLAY}`, type: 'link', href: PHONE_TEL },
        { label: 'Contact Section →', type: 'scroll', target: '#contact' }
      ]
    },
    {
      keywords: ['web', 'website', 'react', 'next', 'wordpress', 'frontend', 'backend', 'fullstack'],
      reply: () =>
        `Our <strong>Web Development</strong> practice builds ultra-fast web applications using <strong>Next.js, React, TypeScript, Node.js</strong>, custom headless WordPress architectures, and WebGL experiences.`,
      actions: [
        { label: 'Web Development Page →', type: 'link', href: '/services/web-development', sameTab: true }
      ]
    },
    {
      keywords: ['mobile', 'app', 'ios', 'android', 'flutter', 'react native'],
      reply: () =>
        `Our <strong>Mobile App Development</strong> team builds native and cross-platform iOS/Android applications using <strong>Flutter & React Native</strong> with offline sync, push pipelines, and smooth 60fps UI.`,
      actions: [
        { label: 'Mobile Apps Page →', type: 'link', href: '/services/mobile-app-development', sameTab: true }
      ]
    },
    {
      keywords: ['ai', 'chatbot', 'automation', 'llm', 'agent', 'custom software', 'erp', 'crm', 'saas'],
      reply: () =>
        `We engineer <strong>Custom Software, SaaS Platforms & AI Agents</strong>—including custom LLM knowledge assistants, workflow automation, API ecosystems, and enterprise dashboards.`,
      actions: [
        { label: 'Custom Software Page →', type: 'link', href: '/services/custom-software-development', sameTab: true }
      ]
    },
    {
      keywords: ['ui', 'ux', 'design', 'figma', 'prototype', 'brand'],
      reply: () =>
        `Our <strong>UI/UX Design</strong> studio crafts conversion-focused design systems, interactive prototypes, and high-trust luxury digital brand interfaces.`,
      actions: [
        { label: 'UI/UX Design Page →', type: 'link', href: '/services/ui-ux-design', sameTab: true }
      ]
    },
    {
      keywords: ['marketing', 'seo', 'geo', 'ads', 'smm', 'social media', 'lead', 'funnel', 'growth'],
      reply: () =>
        `Our <strong>Digital Marketing</strong> team engineers full-funnel acquisition via SEO, Generative Engine Optimization (GEO), Meta/Google performance ads, and conversion analytics.`,
      actions: [
        { label: 'Digital Marketing Page →', type: 'link', href: '/services/digital-marketing', sameTab: true }
      ]
    },
    {
      keywords: ['ar', 'vr', '3d', 'modeling', 'spatial', 'metaverse', 'unity', 'unreal', 'game'],
      reply: () =>
        `We deliver <strong>3D Modeling, Interactive AR/VR Experiences, WebGL Configurators, and Game Development</strong> using Three.js, Unity, Blender, and Unreal Engine.`,
      actions: [
        { label: 'Explore 3D & AR/VR →', type: 'link', href: '/services/ar-vr-development', sameTab: true }
      ]
    },
    {
      keywords: ['ecommerce', 'e-commerce', 'shopify', 'woocommerce', 'store', 'shop', 'checkout'],
      reply: () =>
        `We architect scalable <strong>E-Commerce Solutions</strong> across custom Next.js storefronts, Shopify Plus, and ultra-fast WooCommerce setups with frictionless checkout flows.`,
      actions: [
        { label: 'E-Commerce Solutions →', type: 'link', href: '/services/ecommerce-solutions', sameTab: true }
      ]
    },
    {
      keywords: ['service', 'offer', 'capability', 'what do you do', 'capabilities', 'solutions'],
      reply: () =>
        `We offer 8 core digital engineering & growth verticals:<br>• <strong>Web & Custom Software</strong> (Next.js, React, AI Agents)<br>• <strong>Mobile Apps</strong> (Flutter, React Native)<br>• <strong>UI/UX Design & E-Commerce</strong><br>• <strong>3D Modeling, AR/VR & Game Dev</strong><br>• <strong>Digital Marketing & Riyadvi Guardian</strong>`,
      actions: [
        { label: 'View All Services →', type: 'link', href: '/services/', sameTab: true },
        { label: 'Project Estimator →', type: 'scroll', target: '#estimator' }
      ]
    },
    {
      keywords: ['portfolio', 'case study', 'case studies', 'projects', 'work', 'clients'],
      reply: () =>
        `We've partnered on <strong>80+ digital projects</strong> across FinTech, HealthTech, Retail, Real Estate, and SaaS. Explore featured builds in our Portfolio Showcase.`,
      actions: [
        { label: 'View Portfolio →', type: 'scroll', target: '#portfolio' }
      ]
    },
    {
      keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'],
      wordBoundary: true,
      reply: () =>
        `Hello! Welcome to <strong>Riyadvi Software Technologies</strong>. I can help you explore our services, estimate timelines & scope, learn about our <strong>Riyadvi Guardian</strong> growth system, or connect directly with our Chennai studio.`,
      actions: [
        { label: 'Explore Services', type: 'scroll', target: '#services' },
        { label: 'WhatsApp Team ↗', type: 'link', href: WHATSAPP_BASE }
      ]
    },
    {
      keywords: ['thank', 'thanks', 'bye', 'goodbye', 'ok', 'okay', 'cool', 'great'],
      wordBoundary: true,
      reply: () =>
        `You're welcome! Whenever you're ready to scope a project or ask anything else, I'm right here — or reach us anytime on WhatsApp at <strong>${PHONE_DISPLAY}</strong>.`
    }
  ];

  function matchesKeyword(queryLower, kw, useBoundary) {
    if (useBoundary || kw.length <= 3) {
      const esc = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${esc}\\b`, 'i').test(queryLower);
    }
    return queryLower.includes(kw);
  }

  function matchReply(query) {
    const q = query.toLowerCase();
    for (const entry of KNOWLEDGE_BASE) {
      if (entry.keywords.some(k => matchesKeyword(q, k, entry.wordBoundary))) {
        return {
          html: entry.reply(),
          actions: entry.actions || []
        };
      }
    }
    return {
      html: `I can help with <strong>Services</strong> (Web, Mobile, UI/UX, AI/Custom Software, AR/VR, Marketing), <strong>Project Estimates</strong>, <strong>Awards</strong>, <strong>Riyadvi Guardian</strong>, or connecting directly at <strong>${PHONE_DISPLAY}</strong>.`,
      actions: [
        { label: 'Chat on WhatsApp ↗', type: 'link', href: `${WHATSAPP_BASE}?text=${encodeURIComponent(query)}` },
        { label: 'Open Project Brief →', type: 'scroll', target: '#contact' }
      ]
    };
  }

  // Build Root UI
  const root = document.createElement('div');
  root.className = 'rcb-root';
  root.id = 'riyadviChatbotRoot';
  root.innerHTML = `
    <div class="rcb-window" id="rcbWindow" role="dialog" aria-label="Riyadvi AI Assistant" aria-hidden="true" data-lenis-prevent>
      <div class="rcb-header">
        <div class="rcb-brand">
          <div class="rcb-avatar">
            <img src="/assets/riyadvilogo.png" alt="Riyadvi" />
          </div>
          <div class="rcb-title-wrap">
            <h4 class="rcb-title">Riyadvi AI Assistant</h4>
            <div class="rcb-status">
              <span class="rcb-status-dot"></span>
              <span>Online &bull; Digital Concierge</span>
            </div>
          </div>
        </div>
        <div class="rcb-header-actions">
          <button type="button" class="rcb-icon-btn" id="rcbResetBtn" title="Reset conversation" aria-label="Reset conversation">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 4 23 10 17 10"></polyline>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
            </svg>
          </button>
          <button type="button" class="rcb-icon-btn" id="rcbCloseBtn" title="Minimize chat" aria-label="Close chat">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <div class="rcb-messages" id="rcbMessages" data-lenis-prevent></div>

      <div class="rcb-chips" id="rcbChips" data-lenis-prevent></div>

      <form class="rcb-input-bar" id="rcbForm" autocomplete="off">
        <input type="text" class="rcb-input" id="rcbInput" placeholder="Ask about services, quotes, Guardian..." aria-label="Chat message" />
        <button type="submit" class="rcb-send-btn" aria-label="Send message">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
    </div>

    <button type="button" class="rcb-launcher" id="rcbLauncher" aria-label="Open Riyadvi AI Chatbot" aria-expanded="false">
      <span class="rcb-launcher-icon-wrap">
        <span class="rcb-pulse-dot"></span>
        <svg class="rcb-launcher-chat-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <svg class="rcb-launcher-close-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </span>
      <span class="rcb-launcher-label">Ask Riyadvi AI</span>
    </button>
  `;

  document.body.appendChild(root);

  const winEl = document.getElementById('rcbWindow');
  const launcher = document.getElementById('rcbLauncher');
  const closeBtn = document.getElementById('rcbCloseBtn');
  const resetBtn = document.getElementById('rcbResetBtn');
  const messagesEl = document.getElementById('rcbMessages');
  const chipsEl = document.getElementById('rcbChips');
  const formEl = document.getElementById('rcbForm');
  const inputEl = document.getElementById('rcbInput');

  let history = [];

  function saveHistory() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-30)));
    } catch (_) {}
  }

  function renderActions(actions) {
    if (!actions || !actions.length) return '';
    return `<div class="rcb-actions">${actions.map((act, i) => {
      if (act.type === 'scroll') {
        return `<button type="button" class="rcb-action-btn" data-rcb-scroll="${act.target}">${act.label}</button>`;
      }
      const tgt = act.sameTab ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `<a href="${act.href}" ${tgt} class="rcb-action-btn">${act.label}</a>`;
    }).join('')}</div>`;
  }

  function appendMessageEl(item) {
    const row = document.createElement('div');
    row.className = `rcb-msg-row ${item.role === 'user' ? 'is-user' : 'is-bot'}`;
    row.innerHTML = `
      <div class="rcb-bubble">
        <div>${item.html}</div>
        ${item.role === 'bot' ? renderActions(item.actions) : ''}
      </div>
      <span class="rcb-time">${item.time}</span>
    `;
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function seedWelcome() {
    history = [
      {
        role: 'bot',
        html: `Welcome to <strong>Riyadvi Software Technologies</strong>! I'm your AI studio concierge. How can I assist you with web engineering, mobile apps, AI solutions, or growth today?`,
        actions: [
          { label: 'Explore Services →', type: 'scroll', target: '#services' },
          { label: 'Project Estimator →', type: 'scroll', target: '#estimator' }
        ],
        time: nowTime()
      }
    ];
    saveHistory();
    messagesEl.innerHTML = '';
    history.forEach(appendMessageEl);
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          history = parsed;
          messagesEl.innerHTML = '';
          history.forEach(appendMessageEl);
          return;
        }
      }
    } catch (_) {}
    seedWelcome();
  }

  function renderChips() {
    chipsEl.innerHTML = QUICK_CHIPS.map(c =>
      `<button type="button" class="rcb-chip" data-rcb-query="${c.query}">${c.label}</button>`
    ).join('');
  }

  function toggleChat(forceOpen) {
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !root.classList.contains('is-open');
    root.classList.toggle('is-open', shouldOpen);
    launcher.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    winEl.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
    if (shouldOpen) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
      setTimeout(() => {
        if (window.innerWidth > 680) inputEl.focus();
      }, 180);
    }
  }

  function escapeText(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  function submitQuery(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;

    const userItem = { role: 'user', html: escapeText(text), actions: [], time: nowTime() };
    history.push(userItem);
    appendMessageEl(userItem);
    saveHistory();

    // Typing indicator
    const typingRow = document.createElement('div');
    typingRow.className = 'rcb-msg-row is-bot';
    typingRow.innerHTML = `<div class="rcb-bubble rcb-typing"><span></span><span></span><span></span></div>`;
    messagesEl.appendChild(typingRow);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    const result = matchReply(text);
    setTimeout(() => {
      typingRow.remove();
      const botItem = { role: 'bot', html: result.html, actions: result.actions, time: nowTime() };
      history.push(botItem);
      appendMessageEl(botItem);
      saveHistory();
    }, 360);
  }

  launcher.addEventListener('click', () => toggleChat());
  closeBtn.addEventListener('click', () => toggleChat(false));
  resetBtn.addEventListener('click', () => seedWelcome());

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    submitQuery(val);
  });

  chipsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.rcb-chip');
    if (!btn) return;
    submitQuery(btn.getAttribute('data-rcb-query'));
  });

  messagesEl.addEventListener('click', (e) => {
    const scrollBtn = e.target.closest('[data-rcb-scroll]');
    if (!scrollBtn) return;
    const target = scrollBtn.getAttribute('data-rcb-scroll');
    scrollToSection(target, true);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-open')) {
      toggleChat(false);
    }
  });

  renderChips();
  loadHistory();
})();
