/**
 * RIYADVI AI CHATBOT — INTERACTIVE CONCIERGE, ESTIMATOR & MEETING SCHEDULER
 * Features:
 * - Bilingual support (English / Tamil)
 * - Page-aware context greetings & quick chips
 * - Step-by-step meeting booking (Name -> Phone -> Service -> Date/Time Slot) -> email delivery
 * - Interactive in-chat Cost Estimator with direct meeting handoff
 * - Web Speech API voice input & proactive session-guarded nudge
 * - Exposes window.riyadviSendLeadEmail for site-wide form integrations
 */
(function () {
  'use strict';

  // Testing recipient — restore 'info@riyadvisoftwaretechnologies.com' before final production handoff
  const OFFICIAL_EMAIL = 'vijaykarthikeyanu77@gmail.com';
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${OFFICIAL_EMAIL}`;
  const PHONE_DISPLAY = '+91 8072487427';
  const PHONE_TEL = 'tel:+918072487427';
  const WHATSAPP_BASE = 'https://wa.me/918072487427';
  const EMAIL = 'info@riyadvisoftwaretechnologies.com';

  const STORAGE_KEY = 'riyadvi_chatbot_history_v2';
  const MEETING_STATE_KEY = 'riyadvi_chatbot_meeting_v2';
  const CALC_STATE_KEY = 'riyadvi_chatbot_calc_v2';
  const LANG_KEY = 'riyadvi_chatbot_lang_v1';
  const NUDGE_DISMISSED_KEY = 'riyadvi_chatbot_nudge_seen_v1';

  /**
   * Shared email dispatch helper used by Chatbot, Contact Brief Console, Estimator & Guardian form.
   */
  window.riyadviSendLeadEmail = async function sendLeadEmail(payload, opts) {
    // FormSubmit can take 10–25s to complete SMTP handoff; never abort prematurely
    const timeoutMs = (opts && Number(opts.timeoutMs) > 0) ? Number(opts.timeoutMs) : 45000;
    const body = Object.assign({
      source_page: window.location.href,
      submitted_at: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
      _template: 'table',
      _captcha: 'false'
    }, payload || {});

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

    let res;
    try {
      res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(body),
        keepalive: true,
        signal: controller ? controller.signal : undefined
      });
    } finally {
      if (timer) clearTimeout(timer);
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === 'false' || data.success === false) {
      throw new Error(data.message || 'Email dispatch failed');
    }
    return data;
  };

  if (window.__riyadviChatbotInitialized) return;
  window.__riyadviChatbotInitialized = true;

  const SERVICE_CHOICES = [
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'Custom Software & AI',
    'Digital Marketing',
    'E-Commerce Solutions',
    '3D Modeling & AR/VR',
    'Riyadvi Guardian'
  ];

  const SLOT_CHOICES = [
    'Today • Morning (10AM–1PM IST)',
    'Today • Afternoon (2PM–5PM IST)',
    'Tomorrow • Morning (10AM–1PM IST)',
    'Tomorrow • Afternoon (2PM–5PM IST)',
    'Tomorrow • Evening (6PM–8PM IST)'
  ];

  const CALC_PRICING = {
    'Website / Web App': { baseUsd: [2500, 6000], baseInr: ['₹1.5L', '₹4.5L'], stack: 'Next.js, React, Node.js' },
    'Mobile App': { baseUsd: [4000, 9500], baseInr: ['₹2.5L', '₹7.5L'], stack: 'Flutter / React Native + Cloud API' },
    'AI / Custom SaaS': { baseUsd: [5000, 14000], baseInr: ['₹3.5L', '₹10L+'], stack: 'LLM Agents, Next.js, PostgreSQL' },
    'E-Commerce Store': { baseUsd: [2000, 6500], baseInr: ['₹1.2L', '₹5L'], stack: 'Next.js / Shopify / WooCommerce' },
    'UI/UX & Brand System': { baseUsd: [1200, 3500], baseInr: ['₹75K', '₹2.5L'], stack: 'Figma Design System + Prototype' },
    '3D / AR-VR Experience': { baseUsd: [3500, 11000], baseInr: ['₹2.5L', '₹8.5L'], stack: 'Three.js, Unity, Blender WebGL' },
    'Digital Growth / GEO': { baseUsd: [800, 2500], baseInr: ['₹50K/mo', '₹1.8L/mo'], stack: 'SEO, GEO, Meta & Google Funnels' }
  };

  const SCALE_MULT = {
    'MVP / Launch': { mult: 1.0, weeks: '3–5 weeks' },
    'Business Growth': { mult: 1.6, weeks: '6–10 weeks' },
    'Enterprise Scale': { mult: 2.5, weeks: '12–20 weeks' }
  };

  const I18N = {
    en: {
      status: 'Online • Digital Concierge',
      placeholder: 'Ask about services, quotes, meetings...',
      nudge: 'Need a quick quote or meeting?',
      chips: [
        { label: 'Book a Meeting', action: 'start-meeting' },
        { label: 'Instant Estimate', action: 'start-calc' },
        { label: 'Services', query: 'What services do you offer?' },
        { label: 'Riyadvi Guardian', query: 'What is Riyadvi Guardian?' },
        { label: 'Awards', query: 'Tell me about your awards' },
        { label: 'WhatsApp / Call', query: 'How can I contact or talk to your team?' }
      ],
      btnBookMeeting: 'Book a Meeting →',
      btnEstimate: 'Instant Cost Estimate →',
      btnServices: 'Explore Services →',
      btnCancel: 'Cancel',
      askName: `I'd be happy to arrange a meeting with our team! First, what is your <strong>full name</strong>?`,
      invalidName: `Please enter your <strong>full name</strong> so we know who we're speaking with.`,
      askPhone: (name) => `Nice to meet you, <strong>${name}</strong>! Please share your <strong>phone number</strong> so our team can reach you.`,
      invalidPhone: `Please enter a valid <strong>7–15 digit phone number</strong> (e.g., +91 98765 43210).`,
      askService: `Got it! Which <strong>service or solution</strong> do you need for this meeting? Tap an option below or type your requirement:`,
      askSlot: `Great choice! Pick a convenient <strong>date &amp; time slot</strong> below (or type your preferred time):`,
      cancelled: `No problem—I've closed that flow cleanly. How else can I assist you today?`,
      sendingNow: (recipient, summary) => `<strong>Thank you! We have received your request.</strong> Our team will contact you shortly.${summary}`,
      sentSuccess: (recipient, summary) => `<strong>Thank you! We have received your meeting request.</strong> Our team will contact you at your chosen slot.${summary}`,
      sentFallback: (recipient, summary) => `<strong>Thank you! We have received your request.</strong> Our team will contact you shortly. You can also reach us directly on WhatsApp or add this slot to your calendar below.${summary}`,
      calcStep1: `Let's calculate an instant project estimate! First, choose your <strong>project type</strong>:`,
      calcStep2: (type) => `Nice — <strong>${type}</strong>. Next, choose your target <strong>scale / complexity</strong>:`,
      calcStep3: (scale) => `Got it (<strong>${scale}</strong>). What is your target <strong>delivery timeline</strong>?`,
      calcResult: (type, scale, timeline, usdRange, inrRange, weeks, stack) =>
        `<strong>Estimated Project Scope:</strong><div class="rcb-summary-card">` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">Type</span><span class="rcb-summary-val">${type}</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">Scale</span><span class="rcb-summary-val">${scale}</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">Timeline</span><span class="rcb-summary-val">${timeline} (${weeks})</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">Est. Budget</span><span class="rcb-summary-val">${usdRange} / ${inrRange}</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">Stack</span><span class="rcb-summary-val">${stack}</span></div>` +
        `</div>Want to lock in an exact quote with our lead architect?`
    },
    ta: {
      status: 'ஆன்லைன் • டிஜிட்டல் உதவியாளர்',
      placeholder: 'சேவைகள், மதிப்பீடு, சந்திப்பு பற்றி கேளுங்கள்...',
      nudge: 'சந்திப்பு அல்லது மதிப்பீடு வேண்டுமா?',
      chips: [
        { label: 'சந்திப்பு பதிவு', action: 'start-meeting' },
        { label: 'செலவு மதிப்பீடு', action: 'start-calc' },
        { label: 'சேவைகள்', query: 'What services do you offer?' },
        { label: 'Riyadvi Guardian', query: 'What is Riyadvi Guardian?' },
        { label: 'விருதுகள்', query: 'Tell me about your awards' },
        { label: 'WhatsApp / அழைப்பு', query: 'How can I contact or talk to your team?' }
      ],
      btnBookMeeting: 'சந்திப்பு பதிவு செய்க →',
      btnEstimate: 'செலவு மதிப்பீடு →',
      btnServices: 'சேவைகளைப் பார்க்க →',
      btnCancel: 'ரத்து செய்',
      askName: `எங்கள் குழுவுடன் சந்திப்பு ஏற்பாடு செய்ய மகிழ்ச்சி! முதலில் உங்கள் <strong>முழு பெயரை</strong> உள்ளிடவும்:`,
      invalidName: `தயவுசெய்து உங்கள் <strong>முழு பெயரை</strong> சரியாக உள்ளிடவும்.`,
      askPhone: (name) => `நன்றி <strong>${name}</strong>! உங்களைத் தொடர்பு கொள்ள உங்கள் <strong>தொலைபேசி எண்ணை</strong> பகிரவும்:`,
      invalidPhone: `தயவுசெய்து <strong>7–15 இலக்க சரியான தொலைபேசி எண்ணை</strong> உள்ளிடவும் (உதா: +91 98765 43210).`,
      askService: `சரி! எந்த <strong>சேவை (Service)</strong> தேவை என்பதைக் கீழே தேர்வு செய்யவும் அல்லது தட்டச்சு செய்யவும்:`,
      askSlot: `சிறப்பு! உங்களுக்கு வசதியான <strong>நாள் &amp; நேரத்தை</strong> தேர்வு செய்யவும் (அல்லது நேரத்தை தட்டச்சு செய்யவும்):`,
      cancelled: `சரி, இந்த செயல்முறை ரத்து செய்யப்பட்டது. வேறு எந்த வகையில் உதவலாம்?`,
      sendingNow: (recipient, summary) => `<strong>நன்றி! உங்கள் கோரிக்கையைப் பெற்றுள்ளோம்.</strong> எங்கள் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.${summary}`,
      sentSuccess: (recipient, summary) => `<strong>நன்றி! உங்கள் சந்திப்பு கோரிக்கையைப் பெற்றுள்ளோம்.</strong> நீங்கள் தேர்வு செய்த நேரத்தில் எங்கள் குழு உங்களைத் தொடர்பு கொள்ளும்.${summary}`,
      sentFallback: (recipient, summary) => `<strong>நன்றி! உங்கள் கோரிக்கையைப் பெற்றுள்ளோம்.</strong> எங்கள் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும். கீழே WhatsApp-இல் தொடர்பு கொள்ளலாம் அல்லது காலெண்டரில் சேர்க்கலாம்.${summary}`,
      calcStep1: `உடனடி திட்ட மதிப்பீட்டைக் கணக்கிடுவோம்! முதலில் <strong>திட்ட வகையை</strong> தேர்வு செய்யவும்:`,
      calcStep2: (type) => `தேர்வு: <strong>${type}</strong>. அடுத்து <strong>திட்ட அளவை</strong> தேர்வு செய்யவும்:`,
      calcStep3: (scale) => `சரி (<strong>${scale}</strong>). உங்கள் இலக்கு <strong>கால அளவு</strong> என்ன?`,
      calcResult: (type, scale, timeline, usdRange, inrRange, weeks, stack) =>
        `<strong>திட்ட மதிப்பீடு:</strong><div class="rcb-summary-card">` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">வகை</span><span class="rcb-summary-val">${type}</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">அளவு</span><span class="rcb-summary-val">${scale}</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">காலம்</span><span class="rcb-summary-val">${timeline} (${weeks})</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">மதிப்பீடு</span><span class="rcb-summary-val">${usdRange} / ${inrRange}</span></div>` +
        `<div class="rcb-summary-row"><span class="rcb-summary-label">தொழில்நுட்பம்</span><span class="rcb-summary-val">${stack}</span></div>` +
        `</div>துல்லியமான திட்ட விவரத்திற்கு சந்திப்பைப் பதிவு செய்யலாமா?`
    }
  };

  function getPageContext(lang) {
    const path = (window.location.pathname || '/').toLowerCase();
    const map = [
      { seg: 'web-development', en: 'Web Development (Next.js, React & Headless CMS)', ta: 'இணையதள உருவாக்கம் (Next.js & React)', service: 'Web Development' },
      { seg: 'mobile-app-development', en: 'Mobile App Engineering (Flutter & React Native)', ta: 'மொபைல் செயலி உருவாக்கம்', service: 'Mobile App Development' },
      { seg: 'ui-ux-design', en: 'UI/UX Design & Brand Systems', ta: 'UI/UX வடிவமைப்பு', service: 'UI/UX Design' },
      { seg: 'custom-software-development', en: 'Custom Software, SaaS & AI Agents', ta: 'மென்பொருள் & AI தீர்வுகள்', service: 'Custom Software & AI' },
      { seg: 'digital-marketing', en: 'Digital Marketing, SEO & GEO Funnels', ta: 'டிஜிட்டல் மார்க்கெட்டிங் & GEO', service: 'Digital Marketing' },
      { seg: 'ecommerce-solutions', en: 'E-Commerce Storefront Engineering', ta: 'இ-காமர்ஸ் தீர்வுகள்', service: 'E-Commerce Solutions' },
      { seg: 'ar-vr-development', en: 'AR/VR Spatial & WebGL Experiences', ta: 'AR/VR & முப்பரிமாண அனுபவங்கள்', service: '3D Modeling & AR/VR' },
      { seg: '3d-modeling', en: '3D Modeling & Real-Time Product Visualization', ta: '3D மாடலிங் & காட்சிப்படுத்தல்', service: '3D Modeling & AR/VR' },
      { seg: 'game-development', en: 'Interactive Game Development', ta: 'கேம் டெவலப்மென்ட்', service: '3D Modeling & AR/VR' }
    ];
    for (const item of map) {
      if (path.includes(item.seg)) {
        return {
          greeting: lang === 'ta'
            ? `வணக்கம்! நீங்கள் <strong>${item.ta}</strong> பக்கத்தைப் பார்க்கிறீர்கள். இதற்கான மதிப்பீடு பெற வேண்டுமா அல்லது சந்திப்பு பதிவு செய்ய வேண்டுமா?`
            : `Welcome! Viewing our <strong>${item.en}</strong> practice. Want an instant cost estimate or to book a consultation meeting for this service?`,
          serviceHint: item.service
        };
      }
    }
    return {
      greeting: lang === 'ta'
        ? `<strong>Riyadvi Software Technologies</strong>-க்கு நல்வரவு! சேவைகள், செலவு மதிப்பீடு அல்லது சந்திப்பு பதிவு செய்ய நான் உதவுகிறேன்.`
        : `Welcome to <strong>Riyadvi Software Technologies</strong>! I'm your AI studio concierge—I can calculate project estimates, answer questions, or schedule a meeting with our team.`,
      serviceHint: null
    };
  }

  function escapeText(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
  }

  function nowTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  const ROUTE_MAP = {
    '#home': '/',
    '#about': '/about',
    '#awards': '/awards',
    '#services': '/services',
    '#industries': '/industries',
    '#guardian': '/guardian',
    '#estimator': '/estimator',
    '#careers': '/careers',
    '#faq': '/faq',
    '#contact': '/contact'
  };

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
      window.location.href = ROUTE_MAP[hash] || `/${hash}`;
    }
  }

  function buildGoogleCalendarUrl(name, phone, service, slotStr) {
    const start = new Date();
    const s = slotStr.toLowerCase();
    if (s.includes('tomorrow')) start.setDate(start.getDate() + 1);
    let hour = 11;
    if (s.includes('afternoon')) hour = 15;
    else if (s.includes('evening')) hour = 18;
    else if (s.includes('morning')) hour = 11;

    // Interpret IST (+05:30) and format cleanly to UTC YYYYMMDDTHHMMSSZ
    const istYear = start.getFullYear();
    const istMonth = start.getMonth();
    const istDay = start.getDate();
    const utcStartMs = Date.UTC(istYear, istMonth, istDay, hour - 5, -30, 0);
    const utcEndMs = utcStartMs + 30 * 60 * 1000;
    const fmt = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

    const title = `Riyadvi Discovery Call — ${service}`;
    const details = `Client: ${name}\nPhone: ${phone}\nService: ${service}\nPreferred Slot: ${slotStr}\nStudio Phone: ${PHONE_DISPLAY}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${fmt(utcStartMs)}/${fmt(utcEndMs)}&details=${encodeURIComponent(details)}`;
  }

  function buildMailtoHref(name, phone, service, slot) {
    const subject = `Meeting Request from ${name} — ${service}`;
    const body = [
      'New Meeting Request (Riyadvi AI Chatbot)',
      '',
      `Name: ${name}`,
      `Phone Number: ${phone}`,
      `Service Needed: ${service}`,
      `Preferred Slot: ${slot || 'Flexible'}`,
      `Page: ${window.location.href}`
    ].join('\n');
    return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function buildWhatsappMeetingHref(name, phone, service, slot) {
    const msg = `Hi Riyadvi team, I'd like to schedule a meeting.\nName: ${name}\nPhone: ${phone}\nService: ${service}\nPreferred Slot: ${slot || 'Flexible'}`;
    return `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;
  }

  const MEETING_TRIGGERS = [
    'meeting', 'schedule', 'appointment', 'arrange a call', 'book a call',
    'book a meeting', 'set up a call', 'consultation', 'meet with', 'zoom', 'google meet',
    'சந்திப்பு'
  ];

  const CALC_TRIGGERS = [
    'cost', 'price', 'budget', 'estimate', 'how much', 'quote', 'pricing', 'rate', 'மதிப்பீடு', 'செலவு'
  ];

  function matchesAnyTrigger(query, list) {
    const q = query.toLowerCase();
    return list.some(t => q.includes(t));
  }

  const KNOWLEDGE_BASE = [
    {
      keywords: ['brief', 'start a project', 'hire', 'proposal', 'start project'],
      reply: () =>
        `We'd love to build with you! Submit your details in our <strong>Project Brief</strong> console (or book a direct meeting in 30 seconds right here).`,
      actions: [
        { label: 'Book a Meeting →', type: 'start-meeting' },
        { label: 'Go to Project Brief →', type: 'scroll', target: '#contact' }
      ]
    },
    {
      keywords: ['guardian', 'protector', 'growth system', 'protect', 'monitor'],
      reply: () =>
        `<strong>Riyadvi Guardian</strong> is our proprietary 6-stage business growth system: <strong>PROTECT → MONITOR → ATTRACT → ENGAGE → CONVERT → GROW</strong>.`,
      actions: [
        { label: 'View Guardian System →', type: 'scroll', target: '#guardian' },
        { label: 'Book a Meeting →', type: 'start-meeting' }
      ]
    },
    {
      keywords: ['award', 'recognition', 'techbehemoths', 'designrush', 'certificate', 'star of excellence', 'winner', 'விருது'],
      reply: () =>
        `Riyadvi Software Technologies is globally honored: <strong>TechBehemoths Global Awards 2026 Winner in India</strong> (SMM, Web Development, WordPress), <strong>TechBehemoths Global Awards 2025 Winner in India</strong> (WordPress, ReactJS, SMM), <strong>DesignRush Top Web Development Company 2025</strong>, and <strong>Star of Excellence Award 2021</strong>.`,
      actions: [{ label: 'View Awards & Certificates →', type: 'scroll', target: '#awards' }]
    },
    {
      keywords: ['contact', 'phone', 'call', 'whatsapp', 'email', 'address', 'location', 'chennai', 'office', 'talk', 'number', 'தொடர்பு', 'அழைப்பு'],
      reply: () =>
        `Reach our studio directly:<br>• <strong>Phone &amp; WhatsApp:</strong> <a href="${PHONE_TEL}">${PHONE_DISPLAY}</a><br>• <strong>Email:</strong> <a href="mailto:${EMAIL}">${EMAIL}</a><br>• <strong>Studio:</strong> 17, Aarti Arcade, Dr. Radha Krishnan Salai, Krishnapuram, Mylapore, Chennai 600004.`,
      actions: [
        { label: 'Book a Meeting →', type: 'start-meeting' },
        { label: 'Chat on WhatsApp ↗', type: 'link', href: WHATSAPP_BASE },
        { label: `Call ${PHONE_DISPLAY}`, type: 'link', href: PHONE_TEL }
      ]
    },
    {
      keywords: ['web', 'website', 'react', 'next', 'wordpress', 'frontend', 'backend', 'fullstack'],
      reply: () => `Our <strong>Web Development</strong> team builds high-converting Next.js, React, Node.js, and custom headless WordPress systems.`,
      actions: [
        { label: 'Web Development Page →', type: 'link', href: '/services/web-development', sameTab: true },
        { label: 'Estimate Website Cost →', type: 'start-calc' }
      ]
    },
    {
      keywords: ['mobile', 'app', 'ios', 'android', 'flutter', 'react native'],
      reply: () => `Our <strong>Mobile App</strong> practice crafts iOS &amp; Android apps using Flutter &amp; React Native with smooth 60fps UI and offline cloud sync.`,
      actions: [
        { label: 'Mobile Apps Page →', type: 'link', href: '/services/mobile-app-development', sameTab: true },
        { label: 'Book App Consultation →', type: 'start-meeting' }
      ]
    },
    {
      keywords: ['ai', 'chatbot', 'automation', 'llm', 'agent', 'custom software', 'erp', 'crm', 'saas'],
      reply: () => `We engineer <strong>Custom Software, SaaS Platforms &amp; AI Agents</strong>—including LLM knowledge assistants, workflow automation, and enterprise dashboards.`,
      actions: [
        { label: 'Custom Software Page →', type: 'link', href: '/services/custom-software-development', sameTab: true },
        { label: 'Book AI Consultation →', type: 'start-meeting' }
      ]
    },
    {
      keywords: ['ui', 'ux', 'design', 'figma', 'prototype', 'brand'],
      reply: () => `Our <strong>UI/UX Design</strong> studio crafts high-trust design systems, interactive prototypes, and modern digital brand interfaces.`,
      actions: [{ label: 'UI/UX Design Page →', type: 'link', href: '/services/ui-ux-design', sameTab: true }]
    },
    {
      keywords: ['marketing', 'seo', 'geo', 'ads', 'smm', 'social media', 'lead', 'funnel', 'growth'],
      reply: () => `Our <strong>Digital Marketing</strong> team drives measurable pipeline via SEO, Generative Engine Optimization (GEO), Meta/Google ads, and funnels.`,
      actions: [{ label: 'Digital Marketing Page →', type: 'link', href: '/services/digital-marketing', sameTab: true }]
    },
    {
      keywords: ['ar', 'vr', '3d', 'modeling', 'spatial', 'metaverse', 'unity', 'unreal', 'game'],
      reply: () => `We build <strong>3D Modeling, AR/VR Spaces, WebGL Configurators, and Games</strong> using Three.js, Unity, Blender, and Unreal Engine.`,
      actions: [{ label: 'Explore 3D & AR/VR →', type: 'link', href: '/services/ar-vr-development', sameTab: true }]
    },
    {
      keywords: ['ecommerce', 'e-commerce', 'shopify', 'woocommerce', 'store', 'shop', 'checkout'],
      reply: () => `We architect fast <strong>E-Commerce Solutions</strong> on Next.js, Shopify Plus, and custom WooCommerce stacks.`,
      actions: [{ label: 'E-Commerce Solutions →', type: 'link', href: '/services/ecommerce-solutions', sameTab: true }]
    },
    {
      keywords: ['service', 'offer', 'capability', 'what do you do', 'capabilities', 'solutions', 'சேவை'],
      reply: () =>
        `We offer 10 digital engineering &amp; growth verticals:<br>• <strong>Web &amp; Custom Software</strong> (Next.js, React, AI/ML)<br>• <strong>Mobile Apps</strong> (Flutter, React Native, Kotlin)<br>• <strong>UI/UX Design &amp; E-Commerce</strong><br>• <strong>Cloud/DevOps, Data Analytics &amp; QA</strong><br>• <strong>Game Dev, 3D/AR-VR, Digital Marketing &amp; Riyadvi Guardian</strong>`,
      actions: [
        { label: 'View All Services →', type: 'link', href: '/services/', sameTab: true },
        { label: 'Instant Estimate →', type: 'start-calc' }
      ]
    },
    {
      keywords: ['portfolio', 'case study', 'case studies', 'projects', 'work', 'clients'],
      reply: () => `Browse our 41 verified TechBehemoths projects (5,187+ reported leads across Web Development, SMM &amp; Marketing, 3D &amp; AR/VR, and Mobile Apps) on our Portfolio page.`,
      actions: [{ label: 'View Portfolio →', type: 'link', href: '/company#portfolio', sameTab: true }]
    },
    {
      keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings', 'வணக்கம்'],
      wordBoundary: true,
      reply: () => `Hello! How can our engineering &amp; growth team help you today? You can ask about services, get a quick estimate, or schedule a meeting.`,
      actions: [
        { label: 'Book a Meeting →', type: 'start-meeting' },
        { label: 'Instant Estimate →', type: 'start-calc' }
      ]
    },
    {
      keywords: ['thank', 'thanks', 'bye', 'goodbye', 'ok', 'okay', 'cool', 'great', 'நன்றி'],
      wordBoundary: true,
      reply: () => `You're welcome! Whenever you're ready to talk, tap <strong>Book a Meeting →</strong> or message us at <strong>${PHONE_DISPLAY}</strong>.`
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
        return { html: entry.reply(), actions: entry.actions || [] };
      }
    }
    return {
      html: `I can help with <strong>Services</strong>, an <strong>Instant Project Estimate</strong>, <strong>Awards</strong>, <strong>Riyadvi Guardian</strong>, or booking a <strong>Meeting</strong> with our team at <strong>${PHONE_DISPLAY}</strong>.`,
      actions: [
        { label: 'Book a Meeting →', type: 'start-meeting' },
        { label: 'Instant Estimate →', type: 'start-calc' },
        { label: 'Chat on WhatsApp ↗', type: 'link', href: `${WHATSAPP_BASE}?text=${encodeURIComponent(query)}` }
      ]
    };
  }

  let currentLang = 'en';
  try {
    const savedL = sessionStorage.getItem(LANG_KEY);
    if (savedL === 'ta' || savedL === 'en') currentLang = savedL;
  } catch (_) {}

  const t = () => I18N[currentLang];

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
              <span id="rcbStatusText"></span>
            </div>
          </div>
        </div>
        <div class="rcb-header-actions">
          <button type="button" class="rcb-lang-btn" id="rcbLangToggle" title="Switch Language (English / Tamil)">EN | TA</button>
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
        <input type="text" class="rcb-input" id="rcbInput" aria-label="Chat message" />
        <button type="button" class="rcb-mic-btn" id="rcbMicBtn" title="Voice input" aria-label="Voice input" style="display:none;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
            <line x1="12" y1="19" x2="12" y2="23"></line>
            <line x1="8" y1="23" x2="16" y2="23"></line>
          </svg>
        </button>
        <button type="submit" class="rcb-send-btn" aria-label="Send message">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
    </div>

    <div class="rcb-nudge" id="rcbNudge" role="status">
      <span class="rcb-nudge-badge"></span>
      <span id="rcbNudgeText"></span>
      <button type="button" class="rcb-nudge-close" id="rcbNudgeClose" aria-label="Dismiss">&times;</button>
    </div>

    <button type="button" class="rcb-launcher" id="rcbLauncher" title="Ask Riyadvi AI" aria-label="Open Riyadvi AI Chatbot" aria-expanded="false">
      <span class="rcb-pulse-dot"></span>
      <img src="/assets/riyadvilogo.png" alt="Riyadvi AI" class="rcb-launcher-logo" />
      <svg class="rcb-launcher-close-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  `;

  document.body.appendChild(root);

  const winEl = document.getElementById('rcbWindow');
  const launcher = document.getElementById('rcbLauncher');
  const closeBtn = document.getElementById('rcbCloseBtn');
  const resetBtn = document.getElementById('rcbResetBtn');
  const langBtn = document.getElementById('rcbLangToggle');
  const statusEl = document.getElementById('rcbStatusText');
  const messagesEl = document.getElementById('rcbMessages');
  const chipsEl = document.getElementById('rcbChips');
  const formEl = document.getElementById('rcbForm');
  const inputEl = document.getElementById('rcbInput');
  const micBtn = document.getElementById('rcbMicBtn');
  const nudgeEl = document.getElementById('rcbNudge');
  const nudgeTextEl = document.getElementById('rcbNudgeText');
  const nudgeCloseBtn = document.getElementById('rcbNudgeClose');

  let history = [];
  let meetingState = null;
  let calcState = null;

  function persistState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-30)));
      if (meetingState) sessionStorage.setItem(MEETING_STATE_KEY, JSON.stringify(meetingState));
      else sessionStorage.removeItem(MEETING_STATE_KEY);
      if (calcState) sessionStorage.setItem(CALC_STATE_KEY, JSON.stringify(calcState));
      else sessionStorage.removeItem(CALC_STATE_KEY);
    } catch (_) {}
  }

  function applyLangChrome() {
    statusEl.textContent = t().status;
    inputEl.placeholder = t().placeholder;
    nudgeTextEl.textContent = t().nudge;
    langBtn.textContent = currentLang === 'en' ? 'EN/த' : 'த/EN';
    renderChips();
  }

  function renderActions(actions) {
    if (!actions || !actions.length) return '';
    return `<div class="rcb-actions">${actions.map((act) => {
      if (act.type === 'scroll') return `<button type="button" class="rcb-action-btn" data-rcb-scroll="${act.target}">${act.label}</button>`;
      if (act.type === 'start-meeting') return `<button type="button" class="rcb-action-btn" data-rcb-start-meeting="${escapeText(act.prefillService || '')}">${act.label}</button>`;
      if (act.type === 'start-calc') return `<button type="button" class="rcb-action-btn" data-rcb-start-calc="true">${act.label}</button>`;
      if (act.type === 'pick-service') return `<button type="button" class="rcb-action-btn" data-rcb-service="${escapeText(act.value)}">${act.label}</button>`;
      if (act.type === 'pick-slot') return `<button type="button" class="rcb-action-btn" data-rcb-slot="${escapeText(act.value)}">${act.label}</button>`;
      if (act.type === 'pick-calc') return `<button type="button" class="rcb-action-btn" data-rcb-calc="${escapeText(act.value)}">${act.label}</button>`;
      if (act.type === 'cancel-flow') return `<button type="button" class="rcb-action-btn is-secondary" data-rcb-cancel-flow="true">${act.label}</button>`;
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
    return row;
  }

  function pushBotMessage(html, actions) {
    const botItem = { role: 'bot', html, actions: actions || [], time: nowTime() };
    history.push(botItem);
    const row = appendMessageEl(botItem);
    persistState();
    return { item: botItem, row };
  }

  function updateBotMessage(entry, html, actions) {
    if (!entry || !entry.item) return;
    entry.item.html = html;
    entry.item.actions = actions || [];
    if (entry.row && entry.row.isConnected) {
      const bubble = entry.row.querySelector('.rcb-bubble');
      if (bubble) {
        bubble.innerHTML = `<div>${html}</div>${renderActions(entry.item.actions)}`;
      }
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
    persistState();
  }

  function pushUserMessage(text) {
    const userItem = { role: 'user', html: escapeText(text), actions: [], time: nowTime() };
    history.push(userItem);
    appendMessageEl(userItem);
    persistState();
  }

  function seedWelcome() {
    meetingState = null;
    calcState = null;
    const ctx = getPageContext(currentLang);
    history = [
      {
        role: 'bot',
        html: ctx.greeting,
        actions: [
          { label: t().btnBookMeeting, type: 'start-meeting', prefillService: ctx.serviceHint || '' },
          { label: t().btnEstimate, type: 'start-calc' },
          { label: t().btnServices, type: 'scroll', target: '#services' }
        ],
        time: nowTime()
      }
    ];
    messagesEl.innerHTML = '';
    history.forEach(appendMessageEl);
    persistState();
  }

  function loadHistory() {
    try {
      const mRaw = sessionStorage.getItem(MEETING_STATE_KEY);
      if (mRaw) {
        const pm = JSON.parse(mRaw);
        if (pm && pm.step && pm.step !== 'submitting') meetingState = pm;
      }
      const cRaw = sessionStorage.getItem(CALC_STATE_KEY);
      if (cRaw) {
        const pc = JSON.parse(cRaw);
        if (pc && pc.step) calcState = pc;
      }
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
    chipsEl.innerHTML = t().chips.map(c => {
      if (c.action === 'start-meeting') return `<button type="button" class="rcb-chip" data-rcb-start-meeting="">${c.label}</button>`;
      if (c.action === 'start-calc') return `<button type="button" class="rcb-chip" data-rcb-start-calc="true">${c.label}</button>`;
      return `<button type="button" class="rcb-chip" data-rcb-query="${c.query}">${c.label}</button>`;
    }).join('');
  }

  function dismissNudge() {
    nudgeEl.classList.remove('is-visible');
    try { sessionStorage.setItem(NUDGE_DISMISSED_KEY, '1'); } catch (_) {}
  }

  function toggleChat(forceOpen) {
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !root.classList.contains('is-open');
    root.classList.toggle('is-open', shouldOpen);
    launcher.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    winEl.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
    if (shouldOpen) {
      dismissNudge();
      messagesEl.scrollTop = messagesEl.scrollHeight;
      setTimeout(() => {
        if (window.innerWidth > 680) inputEl.focus();
      }, 180);
    }
  }

  function createTypingIndicator() {
    const typingRow = document.createElement('div');
    typingRow.className = 'rcb-msg-row is-bot';
    typingRow.innerHTML = `<div class="rcb-bubble rcb-typing"><span></span><span></span><span></span></div>`;
    messagesEl.appendChild(typingRow);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return typingRow;
  }

  function cancelActiveFlow() {
    if (!meetingState && !calcState) return;
    meetingState = null;
    calcState = null;
    persistState();
    pushBotMessage(t().cancelled, [
      { label: t().btnBookMeeting, type: 'start-meeting' },
      { label: t().btnEstimate, type: 'start-calc' }
    ]);
  }

  function startMeetingFlow(showUserEcho, prefillService) {
    calcState = null;
    if (showUserEcho) {
      pushUserMessage(prefillService ? `Book a meeting (${prefillService})` : (currentLang === 'ta' ? 'சந்திப்பு பதிவு செய்ய விரும்புகிறேன்.' : 'I would like to schedule a meeting.'));
    }
    meetingState = { step: 'name', name: '', phone: '', service: prefillService || '', slot: '' };
    persistState();

    const typing = createTypingIndicator();
    setTimeout(() => {
      typing.remove();
      pushBotMessage(t().askName, [{ label: t().btnCancel, type: 'cancel-flow' }]);
      if (window.innerWidth > 680) inputEl.focus();
    }, 280);
  }

  function startCalculatorFlow(showUserEcho) {
    meetingState = null;
    if (showUserEcho) {
      pushUserMessage(currentLang === 'ta' ? 'திட்ட மதிப்பீடு கணக்கிடவும்.' : 'Calculate an instant project cost estimate.');
    }
    calcState = { step: 'type', type: '', scale: '', timeline: '' };
    persistState();

    const typing = createTypingIndicator();
    setTimeout(() => {
      typing.remove();
      pushBotMessage(t().calcStep1, [
        ...Object.keys(CALC_PRICING).map(k => ({ label: k, type: 'pick-calc', value: k })),
        { label: t().btnCancel, type: 'cancel-flow' }
      ]);
    }, 280);
  }

  function buildSummaryHtml(name, phone, service, slot, recipient) {
    return `
      <div class="rcb-summary-card">
        <div class="rcb-summary-row"><span class="rcb-summary-label">Name</span><span class="rcb-summary-val">${escapeText(name)}</span></div>
        <div class="rcb-summary-row"><span class="rcb-summary-label">Phone</span><span class="rcb-summary-val">${escapeText(phone)}</span></div>
        <div class="rcb-summary-row"><span class="rcb-summary-label">Service</span><span class="rcb-summary-val">${escapeText(service)}</span></div>
        <div class="rcb-summary-row"><span class="rcb-summary-label">Slot</span><span class="rcb-summary-val">${escapeText(slot)}</span></div>
        <div class="rcb-summary-row"><span class="rcb-summary-label">Recipient</span><span class="rcb-summary-val">${escapeText(recipient)}</span></div>
      </div>
    `;
  }

  async function finalizeMeetingDispatch(name, phone, service, slot) {
    const summaryHtml = buildSummaryHtml(name, phone, service, slot, OFFICIAL_EMAIL);
    const mailtoHref = buildMailtoHref(name, phone, service, slot);
    const waHref = buildWhatsappMeetingHref(name, phone, service, slot);
    const gcalHref = buildGoogleCalendarUrl(name, phone, service, slot);

    const instantActions = [
      { label: 'Add to Google Calendar ↗', type: 'link', href: gcalHref },
      { label: 'Chat on WhatsApp ↗', type: 'link', href: waHref },
      { label: t().btnBookMeeting, type: 'start-meeting' }
    ];

    // Show confirmation & summary immediately so the chat never stalls waiting on FormSubmit
    const entry = pushBotMessage(t().sendingNow(OFFICIAL_EMAIL, summaryHtml), instantActions);

    try {
      await window.riyadviSendLeadEmail({
        source: 'Riyadvi AI Chatbot Meeting Request',
        name,
        phone,
        service_needed: service,
        preferred_slot: slot,
        language: currentLang.toUpperCase(),
        _subject: `New Meeting Request: ${name} (${service})`
      }, { timeoutMs: 45000 });
      updateBotMessage(entry, t().sentSuccess(OFFICIAL_EMAIL, summaryHtml), instantActions);
    } catch (err) {
      console.warn('Chatbot meeting email dispatch issue:', err);
      updateBotMessage(entry, t().sentFallback(OFFICIAL_EMAIL, summaryHtml), [
        { label: 'Add to Google Calendar ↗', type: 'link', href: gcalHref },
        { label: 'Chat on WhatsApp ↗', type: 'link', href: waHref },
        { label: t().btnBookMeeting, type: 'start-meeting' }
      ]);
    }
  }

  async function handleMeetingStep(text) {
    const trimmed = text.trim();
    if (/^(cancel|stop|exit|never\s?mind|quit|ரத்து)$/i.test(trimmed)) {
      cancelActiveFlow();
      return;
    }

    if (meetingState.step === 'name') {
      if (trimmed.length < 2 || !/[a-zA-Z\u0B80-\u0BFF]/.test(trimmed)) {
        setTimeout(() => pushBotMessage(t().invalidName, [{ label: t().btnCancel, type: 'cancel-flow' }]), 220);
        return;
      }
      meetingState.name = trimmed;
      meetingState.step = 'phone';
      persistState();
      const typing = createTypingIndicator();
      setTimeout(() => {
        typing.remove();
        pushBotMessage(t().askPhone(escapeText(meetingState.name)), [{ label: t().btnCancel, type: 'cancel-flow' }]);
      }, 260);
      return;
    }

    if (meetingState.step === 'phone') {
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        setTimeout(() => pushBotMessage(t().invalidPhone, [{ label: t().btnCancel, type: 'cancel-flow' }]), 220);
        return;
      }
      meetingState.phone = trimmed;
      // Skip service prompt cleanly if prefilled from page context or cost estimator
      if (meetingState.service) {
        meetingState.step = 'slot';
        persistState();
        const typing = createTypingIndicator();
        setTimeout(() => {
          typing.remove();
          pushBotMessage(t().askSlot, [
            ...SLOT_CHOICES.map(s => ({ label: s, type: 'pick-slot', value: s })),
            { label: t().btnCancel, type: 'cancel-flow' }
          ]);
        }, 260);
        return;
      }
      meetingState.step = 'service';
      persistState();
      const typing = createTypingIndicator();
      setTimeout(() => {
        typing.remove();
        pushBotMessage(t().askService, [
          ...SERVICE_CHOICES.map(s => ({ label: s, type: 'pick-service', value: s })),
          { label: t().btnCancel, type: 'cancel-flow' }
        ]);
      }, 260);
      return;
    }

    if (meetingState.step === 'service') {
      if (trimmed.length < 2) return;
      meetingState.service = trimmed;
      meetingState.step = 'slot';
      persistState();
      const typing = createTypingIndicator();
      setTimeout(() => {
        typing.remove();
        pushBotMessage(t().askSlot, [
          ...SLOT_CHOICES.map(s => ({ label: s, type: 'pick-slot', value: s })),
          { label: t().btnCancel, type: 'cancel-flow' }
        ]);
      }, 260);
      return;
    }

    if (meetingState.step === 'slot') {
      const snapshot = Object.assign({}, meetingState, { slot: trimmed || 'Flexible' });
      meetingState = null;
      persistState();
      await finalizeMeetingDispatch(snapshot.name, snapshot.phone, snapshot.service, snapshot.slot);
    }
  }

  function handleCalculatorStep(text) {
    const trimmed = text.trim();
    if (/^(cancel|stop|exit|never\s?mind|quit|ரத்து)$/i.test(trimmed)) {
      cancelActiveFlow();
      return;
    }

    if (calcState.step === 'type') {
      calcState.type = CALC_PRICING[trimmed] ? trimmed : 'Website / Web App';
      calcState.step = 'scale';
      persistState();
      const typing = createTypingIndicator();
      setTimeout(() => {
        typing.remove();
        pushBotMessage(t().calcStep2(escapeText(calcState.type)), [
          ...Object.keys(SCALE_MULT).map(s => ({ label: s, type: 'pick-calc', value: s })),
          { label: t().btnCancel, type: 'cancel-flow' }
        ]);
      }, 240);
      return;
    }

    if (calcState.step === 'scale') {
      calcState.scale = SCALE_MULT[trimmed] ? trimmed : 'Business Growth';
      calcState.step = 'timeline';
      persistState();
      const typing = createTypingIndicator();
      setTimeout(() => {
        typing.remove();
        pushBotMessage(t().calcStep3(escapeText(calcState.scale)), [
          { label: 'Urgent (2–4 wks)', type: 'pick-calc', value: 'Urgent (2–4 wks)' },
          { label: 'Standard (1–3 mos)', type: 'pick-calc', value: 'Standard (1–3 mos)' },
          { label: 'Flexible (3+ mos)', type: 'pick-calc', value: 'Flexible (3+ mos)' },
          { label: t().btnCancel, type: 'cancel-flow' }
        ]);
      }, 240);
      return;
    }

    if (calcState.step === 'timeline') {
      const timeline = trimmed || 'Standard (1–3 mos)';
      const pInfo = CALC_PRICING[calcState.type] || CALC_PRICING['Website / Web App'];
      const sInfo = SCALE_MULT[calcState.scale] || SCALE_MULT['Business Growth'];
      const rushMult = timeline.toLowerCase().includes('urgent') ? 1.2 : 1.0;

      const uMin = Math.round((pInfo.baseUsd[0] * sInfo.mult * rushMult) / 100) * 100;
      const uMax = Math.round((pInfo.baseUsd[1] * sInfo.mult * rushMult) / 100) * 100;
      const usdRange = `$${uMin.toLocaleString()} – $${uMax.toLocaleString()}`;
      const inrRange = `${pInfo.baseInr[0]} – ${pInfo.baseInr[1]}`;
      const prefill = `${calcState.type} (${calcState.scale}, ${usdRange})`;
      const doneType = calcState.type;
      const doneScale = calcState.scale;

      calcState = null;
      persistState();

      const typing = createTypingIndicator();
      setTimeout(() => {
        typing.remove();
        pushBotMessage(
          t().calcResult(escapeText(doneType), escapeText(doneScale), escapeText(timeline), usdRange, inrRange, sInfo.weeks, pInfo.stack),
          [
            { label: 'Book Meeting with This Scope →', type: 'start-meeting', prefillService: prefill },
            { label: 'Full Estimator Section →', type: 'scroll', target: '#estimator' }
          ]
        );
      }, 280);
    }
  }

  function submitQuery(rawText) {
    const text = (rawText || '').trim();
    if (!text) return;

    pushUserMessage(text);

    if (meetingState && meetingState.step) {
      handleMeetingStep(text);
      return;
    }
    if (calcState && calcState.step) {
      handleCalculatorStep(text);
      return;
    }
    if (matchesAnyTrigger(text, MEETING_TRIGGERS)) {
      startMeetingFlow(false, '');
      return;
    }
    if (matchesAnyTrigger(text, CALC_TRIGGERS)) {
      startCalculatorFlow(false);
      return;
    }

    const typingRow = createTypingIndicator();
    const result = matchReply(text);
    setTimeout(() => {
      typingRow.remove();
      pushBotMessage(result.html, result.actions);
    }, 320);
  }

  // Voice Input Setup (Web Speech API)
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  if (SpeechRecognition) {
    micBtn.style.display = 'inline-flex';
    recognition = new SpeechRecognition();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => micBtn.classList.add('is-listening');
    recognition.onend = () => micBtn.classList.remove('is-listening');
    recognition.onerror = () => micBtn.classList.remove('is-listening');
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript.trim()) {
        submitQuery(transcript.trim());
      }
    };

    micBtn.addEventListener('click', () => {
      if (micBtn.classList.contains('is-listening')) {
        recognition.stop();
        return;
      }
      recognition.lang = currentLang === 'ta' ? 'ta-IN' : 'en-IN';
      try { recognition.start(); } catch (_) {}
    });
  }

  // Event Wiring
  launcher.addEventListener('click', () => toggleChat());
  closeBtn.addEventListener('click', () => toggleChat(false));
  resetBtn.addEventListener('click', () => seedWelcome());

  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ta' : 'en';
    try { sessionStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
    applyLangChrome();
    seedWelcome();
  });

  nudgeCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dismissNudge();
  });
  nudgeEl.addEventListener('click', () => {
    toggleChat(true);
    if (!meetingState && !calcState) startMeetingFlow(true, '');
  });

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    submitQuery(val);
  });

  chipsEl.addEventListener('click', (e) => {
    const startBtn = e.target.closest('[data-rcb-start-meeting]');
    if (startBtn) {
      startMeetingFlow(true, startBtn.getAttribute('data-rcb-start-meeting') || '');
      return;
    }
    const calcBtn = e.target.closest('[data-rcb-start-calc]');
    if (calcBtn) {
      startCalculatorFlow(true);
      return;
    }
    const btn = e.target.closest('.rcb-chip');
    if (!btn) return;
    meetingState = null;
    calcState = null;
    persistState();
    submitQuery(btn.getAttribute('data-rcb-query'));
  });

  messagesEl.addEventListener('click', (e) => {
    const scrollBtn = e.target.closest('[data-rcb-scroll]');
    if (scrollBtn) {
      scrollToSection(scrollBtn.getAttribute('data-rcb-scroll'), true);
      return;
    }
    const startBtn = e.target.closest('[data-rcb-start-meeting]');
    if (startBtn) {
      startMeetingFlow(true, startBtn.getAttribute('data-rcb-start-meeting') || '');
      return;
    }
    const calcStartBtn = e.target.closest('[data-rcb-start-calc]');
    if (calcStartBtn) {
      startCalculatorFlow(true);
      return;
    }
    const serviceBtn = e.target.closest('[data-rcb-service]');
    if (serviceBtn && meetingState && meetingState.step === 'service') {
      submitQuery(serviceBtn.getAttribute('data-rcb-service'));
      return;
    }
    const slotBtn = e.target.closest('[data-rcb-slot]');
    if (slotBtn && meetingState && meetingState.step === 'slot') {
      submitQuery(slotBtn.getAttribute('data-rcb-slot'));
      return;
    }
    const calcPickBtn = e.target.closest('[data-rcb-calc]');
    if (calcPickBtn && calcState && calcState.step) {
      submitQuery(calcPickBtn.getAttribute('data-rcb-calc'));
      return;
    }
    const cancelBtn = e.target.closest('[data-rcb-cancel-flow]');
    if (cancelBtn) {
      cancelActiveFlow();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-open')) {
      toggleChat(false);
    }
  });

  applyLangChrome();
  loadHistory();

  // Gentle once-per-session proactive nudge after 10s
  try {
    if (!sessionStorage.getItem(NUDGE_DISMISSED_KEY)) {
      setTimeout(() => {
        if (!root.classList.contains('is-open') && !sessionStorage.getItem(NUDGE_DISMISSED_KEY)) {
          nudgeEl.classList.add('is-visible');
        }
      }, 10000);
    }
  } catch (_) {}
})();
