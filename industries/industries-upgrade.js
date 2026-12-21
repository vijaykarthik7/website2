/**
 * RIYADVI SOFTWARE TECHNOLOGIES — INDUSTRIES SOLUTIONS ENGINE
 * Strictly focused on industry understanding, challenges, digital transformation
 * workflows, real-world applications, and partnership — zero duplicated Services
 * tech logo/stack content. Preserves #earthScrollStage and global script.js.
 */
(function () {
  'use strict';

  const LUCIDE_ICONS = {
    workflow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'
  };

  /* 1. Interactive Industry Ecosystem — 10 Verticals */
  const INDUSTRIES = [
    {
      num: '01',
      slug: 'real-estate',
      name: 'Real Estate',
      image: '/assets/industries/ind-01-real-estate.jpg',
      x: 44,
      y: 7,
      title: 'Real Estate Digital Infrastructure',
      desc: 'Connected property platforms helping developers, brokers, and commercial portfolios turn online inquiries into qualified site visits and streamlined lease operations.',
      challenge: 'Fragmented broker spreadsheets, slow follow-ups, and limited remote viewing options stall buyer conversion.',
      opportunity: 'Interactive property showcases, automated enquiry routing, and self-service booking compress the sales cycle.',
      solutions: [
        '3D Virtual Property Walkthroughs',
        'Automated Enquiry & CRM Routing',
        'Online Site-Visit Booking Portals',
        'Tenant & Facility Management Hubs',
        'Live Unit Availability & Pricing Sync',
        'Broker Partner & Commission Tracking'
      ],
      useCase: 'A multi-site residential developer centralizes ad leads, automates WhatsApp viewing confirmations, and tracks site-visit conversions across every sales team in real time.',
      ctaLabel: 'CONSULT FOR REAL ESTATE',
      geo: 'LAT 13.0827° N // LON 80.2707° E'
    },
    {
      num: '02',
      slug: 'healthcare',
      name: 'Healthcare',
      image: '/assets/industries/ind-02-healthcare.jpg',
      x: 26,
      y: 9,
      title: 'Healthcare & Telemedicine Systems',
      desc: 'Privacy-conscious digital workflows built for clinics, diagnostics centers, and hospitals—reducing intake queues while giving patients and doctors dependable remote access.',
      challenge: 'Paper-based intake records, disconnected lab reports, and phone-only scheduling slow everyday patient care.',
      opportunity: 'Structured digital patient portals and real-time appointment triage keep clinics responsive and organized.',
      solutions: [
        'Digital Patient Intake & Consent Forms',
        'Online Appointment & Queue Management',
        'Remote Video Consultation Workflows',
        'Diagnostic Report & Record Access',
        'Automated Prescription Follow-Up Alerts',
        'Clinic Utilization & Scheduling Reports'
      ],
      useCase: 'A diagnostic network replaces manual reception registers with digital booking, automated report notifications, and doctor follow-up reminders across branches.',
      ctaLabel: 'CONSULT FOR HEALTHCARE',
      geo: 'LAT 37.7749° N // LON 122.4194° W'
    },
    {
      num: '03',
      slug: 'education',
      name: 'Education',
      image: '/assets/industries/ind-03-education.jpg',
      x: 15,
      y: 11,
      title: 'Connected Learning & EdTech Platforms',
      desc: 'Integrated academic portals, virtual classrooms, and assessment systems helping schools, colleges, and training institutes deliver consistent outcomes at scale.',
      challenge: 'Scattered student files, manual attendance logs, and static course portals limit visibility and learner engagement.',
      opportunity: 'Unified digital campuses connect educators, learners, and families around live progress and structured feedback.',
      solutions: [
        'Student Information & Enrollment Portals',
        'Interactive Course Delivery Systems',
        'Live Virtual Classroom Scheduling',
        'Online Assessments & Grading Workflows',
        'Parent & Educator Progress Dashboards',
        'Digital Certificate Issuance & Tracking'
      ],
      useCase: 'A vocational institute consolidates admissions, batch schedules, assignment grading, and completion certificates into one integrated student portal.',
      ctaLabel: 'CONSULT FOR EDUCATION',
      geo: 'LAT 51.5074° N // LON 0.1278° W'
    },
    {
      num: '04',
      slug: 'retail',
      name: 'Retail',
      image: '/assets/industries/ind-04-retail.jpg',
      x: 61,
      y: 5,
      title: 'Omnichannel Smart Retail Operations',
      desc: 'Unified retail workflows connecting physical branches, warehouse inventory, store teams, and repeat-customer loyalty programs into one live operational picture.',
      challenge: 'Stock mismatches between outlets, spreadsheet reorders, and siloed checkout data hurt margins and shopper trust.',
      opportunity: 'Real-time multi-store visibility and connected loyalty programs raise inventory turnover and customer retention.',
      solutions: [
        'Multi-Branch Stock Visibility Systems',
        'Connected Store & Warehouse Sync',
        'Click-and-Collect Order Workflows',
        'Customer Loyalty & Rewards Portals',
        'Digital Product Catalog & Lookbooks',
        'Branch Sales & Margin Reporting'
      ],
      useCase: 'A regional apparel chain eliminates overselling by synchronizing store counters, stockroom transfers, and replenishment alerts from one live dashboard.',
      ctaLabel: 'CONSULT FOR RETAIL',
      geo: 'LAT 40.7128° N // LON 74.0060° W'
    },
    {
      num: '05',
      slug: 'ecommerce',
      name: 'E-Commerce',
      image: '/assets/industries/ind-05-ecommerce.jpg',
      x: 78,
      y: 8,
      title: 'Direct-to-Consumer & Wholesale Commerce',
      desc: 'High-conversion digital commerce experiences built for smooth product discovery, reliable order processing, B2B wholesale portals, and steady repeat purchases.',
      challenge: 'Clunky mobile checkouts, manual order reconciliation, and delayed shipping updates drive cart abandonment.',
      opportunity: 'Fast mobile buying flows, automated dispatch syncing, and tailored merchandising convert peak demand cleanly.',
      solutions: [
        'B2C Brand Storefronts & Catalogs',
        'B2B Wholesale Ordering Portals',
        'Fast Filtering & Guided Product Discovery',
        'Order Tracking & Return Automation',
        'Inventory, Invoicing & Tax Sync',
        'Abandoned Cart & Retention Flows'
      ],
      useCase: 'A wholesale textile supplier moves repeat buyers from phone orders to a self-service digital catalog with live stock tiers and automated GST invoices.',
      ctaLabel: 'CONSULT FOR E-COMMERCE',
      geo: 'LAT 35.6762° N // LON 139.6503° E'
    },
    {
      num: '06',
      slug: 'sports-fitness',
      name: 'Sports & Fitness',
      image: '/assets/industries/ind-06-sports-fitness.jpg',
      x: 34,
      y: 5,
      title: 'Digital Sports & Facility Ecosystems',
      desc: 'Modern booking, membership, and coaching platforms built for turf arenas, fitness clubs, academies, and sports venues managing daily sessions and recurring members.',
      challenge: 'Manual phone bookings, double-booked courts, and missed renewals leave prime hours underutilized.',
      opportunity: '24/7 online slot reservations, automated billing, and member companion apps boost occupancy and retention.',
      solutions: [
        'Online Turf & Court Slot Booking',
        'Recurring Membership & Renewal Billing',
        'Coach & Personal Training Schedules',
        'Tournament & League Bracket Portals',
        'Attendance & Performance Check-Ins',
        'Venue Utilization & Revenue Dashboards'
      ],
      useCase: 'A multi-turf sports complex replaces phone spreadsheets with instant slot availability, split payments, and automated booking confirmations.',
      ctaLabel: 'CONSULT FOR SPORTS & FITNESS',
      geo: 'LAT 34.0522° N // LON 118.2437° W'
    },
    {
      num: '07',
      slug: 'professional-services',
      name: 'Professional Services',
      image: '/assets/industries/ind-07-professional-services.jpg',
      x: 19,
      y: 4,
      title: 'Digital Operations for Advisory Firms',
      desc: 'Organized client workspaces for consultancies, legal teams, accounting practices, and agencies—replacing email threads with structured onboarding, approvals, and billing.',
      challenge: 'Scattered client files, email-based sign-offs, and manual timesheets erode billable time and compliance clarity.',
      opportunity: 'Centralized client portals, audit trails, and automated invoicing elevate delivery speed and client trust.',
      solutions: [
        'Client Intake & Onboarding Portals',
        'Secure Document Exchange & Vaults',
        'Milestone Tracking & Sign-Off Flows',
        'Digital Agreements & Approval Logs',
        'Time Tracking & Retainer Invoicing',
        'Partner Utilization & Cashflow Views'
      ],
      useCase: 'A corporate advisory firm streamlines engagements through one branded client workspace covering document requests, milestone sign-offs, and monthly billing.',
      ctaLabel: 'CONSULT FOR ADVISORY FIRMS',
      geo: 'LAT 25.2048° N // LON 55.2708° E'
    },
    {
      num: '08',
      slug: 'startups',
      name: 'Startups',
      image: '/assets/industries/ind-08-startups.jpg',
      x: 9,
      y: 7,
      title: 'Product Launch & Venture Scaling',
      desc: 'Structured product engineering from early validation prototypes to dependable customer platforms—helping founders test real hypotheses without rebuilding from scratch later.',
      challenge: 'Short runways, shifting requirements, and fragile prototypes slow iteration when early customer traction arrives.',
      opportunity: 'Focused release milestones and clean product foundations let teams ship faster and respond to feedback.',
      solutions: [
        'Clickable Product Concepts & Validation',
        'Phased MVP Launch Execution',
        'Customer Onboarding & Account Systems',
        'Subscription Plans & Billing Workflows',
        'Usage Telemetry & Retention Views',
        'Investor-Ready Demo Environments'
      ],
      useCase: 'An early-stage B2B venture moves from idea to paying pilot customers with a focused core workflow, user feedback tracking, and scalable account controls.',
      ctaLabel: 'LAUNCH YOUR STARTUP IDEA',
      geo: 'LAT 1.3521° N // LON 103.8198° E'
    },
    {
      num: '09',
      slug: 'manufacturing',
      name: 'Manufacturing',
      image: '/assets/industries/ind-09-manufacturing.jpg',
      x: 52,
      y: 10,
      title: 'Smart Factory & Plant Operations',
      desc: 'Connected operations platforms giving plant managers live visibility into production runs, quality inspections, maintenance schedules, and supplier handoffs.',
      challenge: 'Unplanned downtime, paper QA logs, and delayed vendor updates disrupt shift targets and customer deliveries.',
      opportunity: 'Digital floor tracking, preventive maintenance alerts, and live dispatch visibility stabilize throughput.',
      solutions: [
        'Live Production Run & Shift Tracking',
        'Digital Quality Inspection Checklists',
        'Preventive Maintenance Scheduling',
        'Supplier & Raw Material Sync Portals',
        'Batch Traceability & Defect Logs',
        'Plant Output & Dispatch Dashboards'
      ],
      useCase: 'A precision components plant replaces end-of-shift paper sheets with tablet inspection logs and instant supervisor alerts when cycle defects rise.',
      ctaLabel: 'CONSULT FOR MANUFACTURING',
      geo: 'LAT 48.1351° N // LON 11.5820° E'
    },
    {
      num: '10',
      slug: 'banking-finance',
      name: 'Banking & Finance',
      image: '/assets/industries/ind-10-banking-finance.jpg',
      x: 68,
      y: 9,
      title: 'Secure Financial Service Platforms',
      desc: 'High-trust digital portals and verification workflows built for lending firms, financial advisors, and payment teams requiring clear auditability and dependable uptime.',
      challenge: 'Manual KYC reviews, fragmented verification steps, and opaque audit trails slow customer approvals.',
      opportunity: 'Automated onboarding checks, structured approval routing, and live reconciliation build speed and trust.',
      solutions: [
        'Digital Customer Onboarding & KYC',
        'Loan & Credit Application Portals',
        'Automated Payment Reconciliation',
        'Role-Based Approval & Audit Trails',
        'Anomaly & Exception Review Queues',
        'Portfolio & Cashflow Executive Views'
      ],
      useCase: 'A lending company shortens application turnaround by digitizing document collection, verification statuses, and multi-tier approval records.',
      ctaLabel: 'CONSULT FOR BANKING & FINANCE',
      geo: 'LAT 22.3193° N // LON 114.1694° E'
    }
  ];

  /* 2. Industry Challenges We Solve */
  const CHALLENGES = [
    {
      num: '01',
      icon: 'workflow',
      title: 'Operational Inefficiencies',
      desc: 'Manual handoffs, repetitive data entry, and email-based approvals slow down daily delivery across departments and introduce avoidable human error.',
      impact: 'Higher operating costs, missed customer response windows, and staff time locked inside routine administration.'
    },
    {
      num: '02',
      icon: 'database',
      title: 'Disconnected Data',
      desc: 'Critical records live inside isolated spreadsheets, branch files, and legacy tools that do not communicate with one another.',
      impact: 'Leadership waits days for consolidated reports, making forecasts unreliable and slowing time-sensitive business decisions.'
    },
    {
      num: '03',
      icon: 'trendingUp',
      title: 'Limited Scalability',
      desc: 'Rigid workflows designed for early-stage teams break under growing order volumes, new regional locations, or expanding service lines.',
      impact: 'Rising peak-hour bottlenecks, inconsistent customer experiences, and expensive emergency rework during growth phases.'
    },
    {
      num: '04',
      icon: 'shieldCheck',
      title: 'Security & Reliability',
      desc: 'Shared logins, unmonitored backups, and undocumented manual processes leave sensitive customer and financial records exposed.',
      impact: 'Compliance risk, eroded stakeholder trust, and costly operational downtime when critical systems fail unexpectedly.'
    }
  ];

  /* 3. Digital Transformation in Action (6 Interactive Before -> After Journeys) */
  const TRANSFORMATIONS = [
    {
      num: '01',
      tab: 'Real Estate',
      beforeTitle: 'Manual Property Enquiries',
      beforeItems: [
        'Leads scattered across call logs, chats, and personal spreadsheets',
        'Slow manual follow-ups causing missed buyer interest',
        'Phone-only site-visit scheduling with frequent clashes'
      ],
      afterTitle: 'Automated Property CRM',
      afterItems: [
        'Every portal, ad, and walk-in lead captured in one live pipeline',
        'Instant automated responses and broker assignment rules',
        'Self-service viewing slots with calendar reminders & tracking'
      ],
      outcome: 'Outcome: Faster lead response, clearer pipeline accountability, and higher visit-to-booking conversion.'
    },
    {
      num: '02',
      tab: 'Healthcare',
      beforeTitle: 'Paper-Based Hospital Records',
      beforeItems: [
        'Clipboards and physical files slowing reception queues',
        'Lab results manually printed, collected, and re-entered',
        'Limited history visibility during follow-up consultations'
      ],
      afterTitle: 'Digital Patient Management',
      afterItems: [
        'Structured online intake and unified patient profiles',
        'Instant digital lab sharing with automated alerts',
        'Seamless doctor scheduling, reminders, and consultation logs'
      ],
      outcome: 'Outcome: Shorter waiting times, fewer transcription errors, and smoother continuity of care.'
    },
    {
      num: '03',
      tab: 'Education',
      beforeTitle: 'Manual Student Administration',
      beforeItems: [
        'Paper admission forms and manual attendance registers',
        'Grades and announcements scattered across chat groups',
        'Delayed fee reconciliation and certificate preparation'
      ],
      afterTitle: 'Integrated Education Platforms',
      afterItems: [
        'Single digital hub for admissions, batches, and attendance',
        'Live coursework, assignments, and parent progress dashboards',
        'Automated fee receipts and verifiable certificate issuance'
      ],
      outcome: 'Outcome: Less clerical load for educators and transparent visibility for learners and parents.'
    },
    {
      num: '04',
      tab: 'Retail',
      beforeTitle: 'Spreadsheet Inventory',
      beforeItems: [
        'End-of-week manual stock counts across store branches',
        'Overselling popular items or running blind on low stock',
        'Disconnected warehouse transfers and purchase orders'
      ],
      afterTitle: 'Real-Time Inventory Systems',
      afterItems: [
        'Live branch-by-branch stock levels updated on every sale',
        'Automated reorder thresholds and vendor alerts',
        'Unified transfer tracking across stores and central warehouses'
      ],
      outcome: 'Outcome: Fewer stockouts, leaner carrying costs, and reliable fulfillment commitments.'
    },
    {
      num: '05',
      tab: 'Sports & Fitness',
      beforeTitle: 'Manual Sports Reservations',
      beforeItems: [
        'Constant phone calls and notebook slot logs at reception',
        'Double bookings during busy evenings and weekends',
        'Manual fee chasing and unrecorded cancellations'
      ],
      afterTitle: 'Online Facility Booking',
      afterItems: [
        '24/7 live slot grid showing real-time court and turf availability',
        'Instant online confirmation with integrated digital payments',
        'Automated cancellation rules, renewals, and peak-hour tracking'
      ],
      outcome: 'Outcome: Higher off-peak occupancy, zero booking clashes, and predictable recurring revenue.'
    },
    {
      num: '06',
      tab: 'Reporting',
      beforeTitle: 'Manual Business Reporting',
      beforeItems: [
        'Hours spent copying figures from separate weekly files',
        'Version mismatches across department review decks',
        'Outdated snapshots hiding emerging bottlenecks'
      ],
      afterTitle: 'Automated Analytics',
      afterItems: [
        'Consolidated live dashboards refreshed directly from operations',
        'Consistent KPI definitions shared across leadership teams',
        'Scheduled executive summaries and threshold exception alerts'
      ],
      outcome: 'Outcome: Faster, evidence-backed decisions with a single trusted view of business performance.'
    }
  ];

  /* 4. Industry Solutions & Applications (6 Alternating Cinematic Showcases) */
  const APPLICATIONS = [
    {
      num: '01',
      title: 'Smart Property Management',
      sectorLabel: 'REAL ESTATE',
      industryIndex: 0,
      image: '/assets/industries/ind-01-real-estate.jpg',
      scenario: 'Developers and commercial landlords managing inquiries, site tours, leases, and tenant requests across multiple properties.',
      solution: 'Unified digital property portals uniting interactive virtual showcases, automated broker routing, live inventory status, and structured tenant service tracking inside one clear platform.',
      linkText: 'Explore Real Estate in Ecosystem'
    },
    {
      num: '02',
      title: 'Connected Healthcare Platforms',
      sectorLabel: 'HEALTHCARE',
      industryIndex: 1,
      image: '/assets/industries/ind-02-healthcare.jpg',
      scenario: 'Multi-specialty clinics and diagnostic providers coordinating appointments, lab reports, and remote follow-ups across growing patient volumes.',
      solution: 'Secure patient-facing portals with digital intake, live doctor availability, remote video visits, and instant report notifications designed to protect privacy and shorten queues.',
      linkText: 'Explore Healthcare in Ecosystem'
    },
    {
      num: '03',
      title: 'Intelligent Learning Systems',
      sectorLabel: 'EDUCATION',
      industryIndex: 2,
      image: '/assets/industries/ind-03-education.jpg',
      scenario: 'Schools, universities, and training academies delivering blended in-person and online cohorts across campuses.',
      solution: 'Integrated campus and learning platforms connecting admissions, live schedules, coursework, assessments, attendance alerts, and verifiable credentials in one coherent experience.',
      linkText: 'Explore Education in Ecosystem'
    },
    {
      num: '04',
      title: 'Next-Generation Retail',
      sectorLabel: 'RETAIL',
      industryIndex: 3,
      image: '/assets/industries/ind-04-retail.jpg',
      scenario: 'Multi-store retail brands balancing branch stock, online orders, seasonal promotions, and repeat shopper loyalty.',
      solution: 'Synchronized retail operations hubs giving store teams and headquarters real-time inventory accuracy, click-and-collect readiness, unified customer histories, and clear margin tracking.',
      linkText: 'Explore Retail in Ecosystem'
    },
    {
      num: '05',
      title: 'Digital Sports Management',
      sectorLabel: 'SPORTS & FITNESS',
      industryIndex: 5,
      image: '/assets/industries/ind-06-sports-fitness.jpg',
      scenario: 'Turf arenas, clubs, and fitness studios running high-frequency hourly slots, coach schedules, and recurring member plans.',
      solution: 'Always-on booking and membership ecosystems offering live slot selection, digital payment confirmation, automated renewals, attendance tracking, and clear venue utilization metrics.',
      linkText: 'Explore Sports & Fitness in Ecosystem'
    },
    {
      num: '06',
      title: 'Smart Manufacturing Operations',
      sectorLabel: 'MANUFACTURING',
      industryIndex: 8,
      image: '/assets/industries/ind-09-manufacturing.jpg',
      scenario: 'Production plants coordinating shift targets, machine readiness, quality inspections, and supplier deliveries across busy shop floors.',
      solution: 'Connected factory dashboards replacing paper logs with real-time run visibility, tablet QA checklists, maintenance scheduling, batch traceability, and timely dispatch reporting.',
      linkText: 'Explore Manufacturing in Ecosystem'
    }
  ];

  /* 5. Why Businesses Choose Riyadvi (Editorial Ledger) */
  const WHY_ITEMS = [
    {
      num: '01',
      title: 'Industry-focused thinking',
      desc: 'We take time to learn your operational realities, customer habits, and regulatory context before recommending a single workflow.'
    },
    {
      num: '02',
      title: 'Business-driven engineering',
      desc: 'Every feature is tied to tangible outcomes—faster service delivery, clearer visibility, reduced manual work, or stronger conversion.'
    },
    {
      num: '03',
      title: 'Flexible digital solutions',
      desc: 'Instead of forcing your operations into rigid templates, we shape portals, automations, and applications around how your teams work.'
    },
    {
      num: '04',
      title: 'Scalable architecture',
      desc: 'Systems are organized cleanly from the start so new branches, user tiers, and workflow expansions integrate smoothly over time.'
    },
    {
      num: '05',
      title: 'Transparent collaboration',
      desc: 'Straightforward milestones, working previews, honest timelines, and direct communication keep stakeholders aligned every week.'
    },
    {
      num: '06',
      title: 'Long-term technical partnership',
      desc: 'Launch marks the beginning of steady measurement, proactive support, and thoughtful enhancements as your industry continues to evolve.'
    }
  ];

  function lucideSvg(name) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${LUCIDE_ICONS[name] || LUCIDE_ICONS.workflow}</svg>`;
  }

  function initIndustriesPage() {
    const indexCol = document.getElementById('indUpgIndexCol');
    const nodesLayer = document.getElementById('indUpgNodesLayer');
    const stageCol = document.getElementById('indUpgStageCol');
    const leaderSvg = document.getElementById('indUpgLeaderSvg');
    const leaderPath = document.getElementById('indUpgLeaderPath');
    const leaderDot = document.getElementById('indUpgLeaderEndDot');
    const hudCard = document.getElementById('indUpgHudCard');
    const hudInner = document.getElementById('indUpgHudInner');
    const hudVisualImg = document.getElementById('indHudVisualImg');

    if (!indexCol || !stageCol || !hudCard) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalStr = String(INDUSTRIES.length).padStart(2, '0');

    const sectorTag = document.getElementById('indHudSectorTag');
    const counterTag = document.getElementById('indHudCounterTag');
    const titleEl = document.getElementById('indHudTitle');
    const descEl = document.getElementById('indHudDesc');
    const challengeEl = document.getElementById('indHudChallenge');
    const opportunityEl = document.getElementById('indHudOpportunity');
    const solutionsEl = document.getElementById('indHudSolutions');
    const useCaseEl = document.getElementById('indHudUseCase');
    const ctaBtn = document.getElementById('indHudCtaBtn');
    const ctaText = document.getElementById('indHudCtaText');
    const geoEl = document.getElementById('indHudGeoCoords');

    let currentIdx = 0;
    let swapTimer = null;
    let tfTimer = null;
    const tabBtns = [];
    const nodeBtns = [];

    INDUSTRIES.forEach((item) => {
      const pre = new Image();
      pre.src = item.image;
    });

    function updateLeaderLine() {
      if (!stageCol || !leaderSvg || !leaderPath || !leaderDot || !hudCard) return;
      if (window.innerWidth <= 960) {
        leaderPath.setAttribute('d', '');
        leaderDot.setAttribute('cx', '-999');
        leaderDot.setAttribute('cy', '-999');
        return;
      }

      const activeNode = nodeBtns[currentIdx];
      if (!activeNode) return;

      const stageRect = stageCol.getBoundingClientRect();
      const cardRect = hudCard.getBoundingClientRect();
      const nodeRect = activeNode.getBoundingClientRect();
      if (!stageRect.width || !cardRect.width) return;

      const nx = Math.round(nodeRect.left + nodeRect.width / 2 - stageRect.left);
      const ny = Math.round(nodeRect.top + nodeRect.height / 2 - stageRect.top);
      const cardLeft = Math.round(cardRect.left - stageRect.left);
      const cardTop = Math.round(cardRect.top - stageRect.top);
      const entryX = Math.max(cardLeft + 38, Math.min(cardLeft + cardRect.width - 38, nx > cardLeft + 38 ? nx : cardLeft + 44));
      const entryY = cardTop;

      leaderPath.setAttribute('d', `M ${nx} ${ny} L ${entryX} ${ny} L ${entryX} ${entryY}`);
      leaderDot.setAttribute('cx', String(entryX));
      leaderDot.setAttribute('cy', String(entryY));
    }

    function renderPanelContent(ind) {
      if (sectorTag) sectorTag.textContent = `SECTOR ${ind.num} ${ind.name.toUpperCase()}`;
      if (counterTag) counterTag.textContent = `${ind.num} / ${totalStr}`;
      if (titleEl) titleEl.textContent = ind.title;
      if (descEl) descEl.textContent = ind.desc;
      if (challengeEl) challengeEl.textContent = ind.challenge;
      if (opportunityEl) opportunityEl.textContent = ind.opportunity;

      if (solutionsEl) {
        solutionsEl.replaceChildren(
          ...ind.solutions.map((s) => {
            const div = document.createElement('div');
            div.className = 'hud-solution-item';
            div.innerHTML = `<span class="hud-solution-dot" aria-hidden="true">&#10022;</span><span>${s}</span>`;
            return div;
          })
        );
      }

      if (useCaseEl) useCaseEl.textContent = ind.useCase;
      if (ctaBtn) ctaBtn.setAttribute('href', `/contact?industry=${encodeURIComponent(ind.slug)}`);
      if (ctaText) ctaText.textContent = ind.ctaLabel;
      if (geoEl) geoEl.textContent = ind.geo;
      if (hudVisualImg) {
        hudVisualImg.setAttribute('src', ind.image);
        hudVisualImg.setAttribute('alt', `${ind.name} application visual`);
      }
    }

    function selectIndustry(idx, options) {
      const opts = options || {};
      const target = ((idx % INDUSTRIES.length) + INDUSTRIES.length) % INDUSTRIES.length;
      currentIdx = target;
      const ind = INDUSTRIES[target];

      tabBtns.forEach((btn, i) => {
        const act = i === target;
        btn.classList.toggle('active', act);
        btn.setAttribute('aria-selected', String(act));
        btn.setAttribute('tabindex', act ? '0' : '-1');
      });

      nodeBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === target);
      });

      if (opts.scrollTab && window.innerWidth <= 960 && tabBtns[target]) {
        tabBtns[target].scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
      }
      if (opts.focus && tabBtns[target]) {
        tabBtns[target].focus({ preventScroll: true });
      }

      if (!opts.animate || reducedMotion || !hudInner) {
        renderPanelContent(ind);
        requestAnimationFrame(updateLeaderLine);
        return;
      }

      if (swapTimer) clearTimeout(swapTimer);
      hudInner.classList.add('animating');
      if (hudVisualImg) hudVisualImg.classList.add('is-swapping');

      swapTimer = window.setTimeout(() => {
        swapTimer = null;
        renderPanelContent(ind);
        requestAnimationFrame(() => {
          hudInner.classList.remove('animating');
          if (hudVisualImg) hudVisualImg.classList.remove('is-swapping');
          updateLeaderLine();
        });
      }, 170);
    }

    // Build 10 Left-Side Industry Tabs
    const tabFrag = document.createDocumentFragment();
    INDUSTRIES.forEach((ind, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'industry-index-row' + (i === 0 ? ' active' : '');
      btn.id = `indUpgTab-${i}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(i === 0));
      btn.setAttribute('tabindex', i === 0 ? '0' : '-1');
      btn.setAttribute('data-index', String(i));
      btn.setAttribute('data-slug', ind.slug);
      btn.innerHTML =
        `<div class="industry-index-left">` +
        `<span class="industry-index-num">${ind.num}</span>` +
        `<span class="industry-index-name">${ind.name}</span>` +
        `</div>` +
        `<span class="industry-index-arrow" aria-hidden="true">&rarr;</span>`;
      btn.addEventListener('click', () => {
        if (currentIdx !== i) selectIndustry(i, { animate: true, scrollTab: true });
      });
      tabBtns.push(btn);
      tabFrag.appendChild(btn);
    });
    indexCol.replaceChildren(tabFrag);

    indexCol.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        selectIndustry(currentIdx + 1, { animate: true, focus: true, scrollTab: true });
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectIndustry(currentIdx - 1, { animate: true, focus: true, scrollTab: true });
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectIndustry(0, { animate: true, focus: true, scrollTab: true });
      } else if (e.key === 'End') {
        e.preventDefault();
        selectIndustry(INDUSTRIES.length - 1, { animate: true, focus: true, scrollTab: true });
      }
    });

    // Build 10 Globe Signal Dots
    if (nodesLayer) {
      const nFrag = document.createDocumentFragment();
      INDUSTRIES.forEach((ind, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'industry-node-btn' + (i === 0 ? ' active' : '') + (ind.x > 64 ? ' flipped' : '');
        btn.id = `indUpgNode-${i}`;
        btn.setAttribute('data-index', String(i));
        btn.style.left = `${ind.x}%`;
        btn.style.top = `${ind.y}%`;
        btn.setAttribute('aria-label', `Select ${ind.name} signal node`);
        btn.innerHTML =
          `<span class="industry-node-pulse" aria-hidden="true"></span>` +
          `<span class="industry-node-dot" aria-hidden="true"></span>` +
          `<span class="industry-node-label" aria-hidden="true">${ind.name}</span>`;
        btn.addEventListener('click', () => {
          if (currentIdx !== i) selectIndustry(i, { animate: true });
        });
        nodeBtns.push(btn);
        nFrag.appendChild(btn);
      });
      nodesLayer.replaceChildren(nFrag);
    }

    // URL deep-link (?industry=<slug>)
    const params = new URLSearchParams(window.location.search);
    const wantedSlug = params.get('industry') || (window.location.hash ? window.location.hash.slice(1) : '');
    const initialIdx = wantedSlug ? INDUSTRIES.findIndex((it) => it.slug === wantedSlug) : -1;
    selectIndustry(initialIdx >= 0 ? initialIdx : 0, { animate: false });

    window.addEventListener('resize', updateLeaderLine);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateLeaderLine);
      ro.observe(stageCol);
      ro.observe(hudCard);
    }
    window.setTimeout(updateLeaderLine, 320);

    // 2. Render Industry Challenges We Solve
    const challengesEl = document.getElementById('indChallengesLedger');
    if (challengesEl) {
      const cFrag = document.createDocumentFragment();
      CHALLENGES.forEach((ch, idx) => {
        const row = document.createElement('div');
        row.className = 'ind-challenge-row ind-reveal';
        row.style.setProperty('--ind-delay', `${idx * 65}ms`);
        row.innerHTML =
          `<div class="ind-challenge-meta">` +
          `<span class="ind-challenge-num">${ch.num}</span>` +
          `<span class="ind-challenge-icon" aria-hidden="true">${lucideSvg(ch.icon)}</span>` +
          `</div>` +
          `<h3 class="ind-challenge-title">${ch.title}</h3>` +
          `<div class="ind-challenge-col-desc">` +
          `<span class="ind-col-eyebrow">THE CHALLENGE</span>` +
          `<p class="ind-challenge-desc">${ch.desc}</p>` +
          `</div>` +
          `<div class="ind-challenge-col-impact">` +
          `<span class="ind-col-eyebrow ind-col-eyebrow--impact">BUSINESS IMPACT</span>` +
          `<p class="ind-challenge-impact">${ch.impact}</p>` +
          `</div>`;
        cFrag.appendChild(row);
      });
      challengesEl.replaceChildren(cFrag);
    }

    // 3. Render Interactive Digital Transformation in Action
    const tfTabsEl = document.getElementById('indTransformTabs');
    const tfStageEl = document.getElementById('indTransformStage');
    if (tfTabsEl && tfStageEl) {
      const tfBtns = [];

      function renderTransform(tf) {
        const beforeList = tf.beforeItems.map((it) => `<li>${it}</li>`).join('');
        const afterList = tf.afterItems.map((it) => `<li>${it}</li>`).join('');
        tfStageEl.innerHTML =
          `<div class="ind-tf-panel ind-tf-panel--before">` +
          `<span class="ind-tf-state"><span class="ind-tf-state-dot" aria-hidden="true"></span>BEFORE &middot; TRADITIONAL WORKFLOW</span>` +
          `<h3 class="ind-tf-title">${tf.beforeTitle}</h3>` +
          `<ul class="ind-tf-list">${beforeList}</ul>` +
          `</div>` +
          `<div class="ind-tf-bridge" aria-hidden="true">` +
          `<span class="ind-tf-bridge-line"><span class="ind-tf-bridge-pulse"></span></span>` +
          `<span class="ind-tf-bridge-circle">&rarr;</span>` +
          `</div>` +
          `<div class="ind-tf-panel ind-tf-panel--after">` +
          `<span class="ind-tf-state ind-tf-state--after"><span class="ind-tf-state-dot ind-tf-state-dot--after" aria-hidden="true"></span>AFTER &middot; DIGITAL WORKFLOW</span>` +
          `<h3 class="ind-tf-title">${tf.afterTitle}</h3>` +
          `<ul class="ind-tf-list">${afterList}</ul>` +
          `<p class="ind-tf-outcome">${tf.outcome}</p>` +
          `</div>`;
      }

      function activateTransform(i, animate) {
        tfBtns.forEach((b, idx) => {
          const act = idx === i;
          b.classList.toggle('active', act);
          b.setAttribute('aria-selected', String(act));
        });
        if (!animate || reducedMotion) {
          renderTransform(TRANSFORMATIONS[i]);
          return;
        }
        if (tfTimer) clearTimeout(tfTimer);
        tfStageEl.classList.add('is-switching');
        tfTimer = window.setTimeout(() => {
          tfTimer = null;
          renderTransform(TRANSFORMATIONS[i]);
          tfStageEl.classList.remove('is-switching');
        }, 180);
      }

      const tfFrag = document.createDocumentFragment();
      TRANSFORMATIONS.forEach((tf, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ind-transform-tab' + (i === 0 ? ' active' : '');
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', String(i === 0));
        b.setAttribute('data-tf-index', String(i));
        b.innerHTML = `<span class="ind-transform-tab-num">${tf.num}</span><span>${tf.tab}</span>`;
        b.addEventListener('click', () => activateTransform(i, true));
        tfBtns.push(b);
        tfFrag.appendChild(b);
      });
      tfTabsEl.replaceChildren(tfFrag);
      activateTransform(0, false);
    }

    // 4. Render Industry Solutions & Applications (6 Alternating Showcases)
    const appsEl = document.getElementById('indAppsList');
    if (appsEl) {
      const aFrag = document.createDocumentFragment();
      APPLICATIONS.forEach((app, idx) => {
        const row = document.createElement('article');
        row.className = 'ind-app-row ind-reveal' + (idx % 2 === 1 ? ' is-reversed' : '');
        row.style.setProperty('--ind-delay', '60ms');
        row.innerHTML =
          `<div class="ind-app-media">` +
          `<img src="${app.image}" alt="${app.title}" loading="lazy">` +
          `<span class="ind-app-sector-pill">${app.sectorLabel}</span>` +
          `</div>` +
          `<div class="ind-app-content">` +
          `<span class="ind-app-num">APPLICATION ${app.num} / 06</span>` +
          `<h3 class="ind-app-title">${app.title}</h3>` +
          `<div class="ind-app-block">` +
          `<span class="ind-col-eyebrow">BUSINESS SCENARIO</span>` +
          `<p>${app.scenario}</p>` +
          `</div>` +
          `<div class="ind-app-block">` +
          `<span class="ind-col-eyebrow ind-col-eyebrow--impact">SOLUTION</span>` +
          `<p>${app.solution}</p>` +
          `</div>` +
          `<button type="button" class="ind-app-link" data-jump-industry="${app.industryIndex}">` +
          `<span>${app.linkText}</span> <span aria-hidden="true">&uarr;</span>` +
          `</button>` +
          `</div>`;

        const jumpBtn = row.querySelector('[data-jump-industry]');
        if (jumpBtn) {
          jumpBtn.addEventListener('click', () => {
            selectIndustry(app.industryIndex, { animate: true, scrollTab: true });
            const target = document.getElementById('industries');
            if (target) {
              target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
            }
          });
        }
        aFrag.appendChild(row);
      });
      appsEl.replaceChildren(aFrag);
    }

    // 5. Render Why Businesses Choose Riyadvi (Editorial Hairline Index)
    const whyEl = document.getElementById('indWhyList');
    if (whyEl) {
      const wFrag = document.createDocumentFragment();
      WHY_ITEMS.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'ind-why-row ind-reveal';
        row.style.setProperty('--ind-delay', `${idx * 55}ms`);
        row.innerHTML =
          `<span class="ind-why-num">${item.num}</span>` +
          `<div class="ind-why-body">` +
          `<h3>${item.title}</h3>` +
          `<p>${item.desc}</p>` +
          `</div>`;
        wFrag.appendChild(row);
      });
      whyEl.replaceChildren(wFrag);
    }

    // Scroll Reveals
    const reveals = Array.from(document.querySelectorAll('.ind-reveal'));
    let io = null;
    if (!reducedMotion && 'IntersectionObserver' in window && reveals.length) {
      document.documentElement.classList.add('ind-reveal-ready');
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-revealed'));
    }

    window.addEventListener(
      'pagehide',
      () => {
        if (swapTimer) clearTimeout(swapTimer);
        if (tfTimer) clearTimeout(tfTimer);
        if (ro) ro.disconnect();
        if (io) io.disconnect();
        window.removeEventListener('resize', updateLeaderLine);
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIndustriesPage);
  } else {
    initIndustriesPage();
  }
})();
