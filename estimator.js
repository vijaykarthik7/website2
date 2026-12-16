(function () {
  'use strict';

  const STANDARD_TIMELINES = [
    { id: 'asap', title: 'As Soon As Possible', desc: 'I would like to get started quickly.', maxWeeks: 4 },
    { id: 'within-one-month', title: 'Within 1 Month', desc: 'I need my project ready soon.', maxWeeks: 4 },
    { id: 'one-to-three-months', title: 'Within 1–3 Months', desc: 'I have some time to plan and develop my project.', maxWeeks: 12 },
    { id: 'three-to-six-months', title: 'Within 3–6 Months', desc: 'I am planning ahead.', maxWeeks: 24 },
    { id: 'no-fixed-date', title: 'No Fixed Date', desc: 'I am exploring my options.', maxWeeks: null }
  ];

  const BUDGET_BANDS = {
    below25: 'Below ₹25,000',
    from25to50: '₹25,000 – ₹50,000',
    from50to100: '₹50,000 – ₹1,00,000',
    from100to300: '₹1,00,000 – ₹3,00,000',
    above300: 'Above ₹3,00,000',
    undecided: "I haven't decided yet"
  };

  const SERVICE_CONFIGS = [
    {
      id: 'web-development',
      name: 'Web Development',
      icon: '🌐',
      description: 'Create a professional website to showcase your business, products and services and connect with customers online.',
      projectTypeQuestion: 'What kind of website do you need?',
      projectTypes: [
        'Business website',
        'Personal or portfolio website',
        'Booking website',
        'Educational website',
        'News or blog website',
        'Redesign my existing website',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How big is your website idea?',
      sizeOptions: [
        { id: 'simple', title: 'Something Simple', desc: 'I need only a few important pages or features.', band: 'Simple' },
        { id: 'small-business', title: 'For My Small Business', desc: 'I need a professional website for my business.', band: 'Medium' },
        { id: 'growing-business', title: 'For a Growing Business', desc: 'I need more pages and features as my business grows.', band: 'Advanced' },
        { id: 'large-business', title: 'For a Large Business', desc: 'I need a website for several teams, customers or locations.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Show my business information',
        'Display my products and services',
        'Receive customer enquiries',
        'Accept online bookings',
        'Accept online payments',
        'Allow customers to create accounts',
        'Connect with customers through WhatsApp',
        'Update website content myself',
        'Help customers find my website on Google',
        'Display customer reviews',
        'Show my business location on a map',
        'Support multiple languages'
      ],
      budgetQuestion: 'What budget would you prefer for your website?',
      budgetOptions: ['below25', 'from25to50', 'from50to100', 'from100to300', 'above300', 'undecided'],
      nextSteps: [
        'Discuss your business requirements.',
        'Prepare a website design.',
        'Build the website around your needs.',
        'Review and test the website together.',
        'Launch your website.'
      ]
    },
    {
      id: 'custom-software',
      name: 'Custom Software',
      icon: '🧩',
      description: 'Make your daily business activities easier by managing customers, employees, sales and records in one place.',
      projectTypeQuestion: 'What would you like to manage more easily in your business?',
      projectTypes: [
        'Customers and enquiries',
        'Employees and attendance',
        'Sales and billing',
        'Products and stock',
        'Daily business activities',
        'Business reports and records',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How much of your business would you like it to help manage?',
      sizeOptions: [
        { id: 'one-activity', title: 'A Few Important Tasks', desc: 'I want help with a small number of daily activities.', band: 'Simple' },
        { id: 'small-business', title: 'My Small Business', desc: 'I want to bring key business tasks together.', band: 'Medium' },
        { id: 'growing-business', title: 'A Growing Business', desc: 'I need more features for a growing team or customer base.', band: 'Advanced' },
        { id: 'multiple-teams', title: 'Several Teams or Locations', desc: 'I need to support different teams, customers or places.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Manage customer information',
        'Manage employees and attendance',
        'Track sales and expenses',
        'Create bills and invoices',
        'Manage stock and products',
        'Reduce repetitive manual work',
        'View business reports',
        'Manage appointments and bookings',
        'Control who can access information',
        'Send reminders and notifications',
        'Manage multiple business locations',
        'Download business records and reports'
      ],
      budgetQuestion: 'What budget would you prefer for your business software?',
      budgetOptions: ['from25to50', 'from50to100', 'from100to300', 'above300', 'undecided'],
      nextSteps: [
        'Discuss the parts of your business you want to make easier.',
        'Agree on the most useful features to start with.',
        'Plan how the solution should fit your daily work.',
        'Review and try the solution with your team.',
        'Prepare for your team to start using it.'
      ]
    },
    {
      id: 'mobile-app-development',
      name: 'Mobile App Development',
      icon: '📱',
      description: 'Create an easy-to-use mobile app that your customers or employees can access on their phones.',
      projectTypeQuestion: 'What would you like your mobile app to do?',
      projectTypes: [
        'Provide business services',
        'Accept customer bookings',
        'Sell products',
        'Deliver food or products',
        'Provide education or training',
        'Connect people',
        'Help employees manage their work',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How much would you like your app to do?',
      sizeOptions: [
        { id: 'simple-app', title: 'A Simple App', desc: 'I need a few important things in one easy-to-use app.', band: 'Simple' },
        { id: 'small-business', title: 'For My Small Business', desc: 'I need an app for my customers or employees.', band: 'Medium' },
        { id: 'growing-business', title: 'For a Growing Business', desc: 'I need more features as my app and business grow.', band: 'Advanced' },
        { id: 'large-business', title: 'For a Large Business', desc: 'I need to support several teams, services or locations.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Allow users to create accounts',
        'Accept online payments',
        'Send notifications to customers',
        'Show locations and maps',
        'Allow customers to chat',
        'Accept bookings and appointments',
        'Track orders and deliveries',
        'Manage customers and activities',
        'Allow users to upload photos',
        'Collect customer reviews',
        'Support multiple languages',
        'Allow some features to work without internet'
      ],
      budgetQuestion: 'What budget would you prefer for your mobile app?',
      budgetOptions: ['from50to100', 'from100to300', 'above300', 'undecided'],
      nextSteps: [
        'Discuss who will use your app and what they need to do.',
        'Choose the most important app features.',
        'Prepare the app design for phones.',
        'Review and try the app before release.',
        'Prepare your app for customers or employees to use.'
      ]
    },
    {
      id: 'ecommerce-solutions',
      name: 'E-Commerce Solutions',
      icon: '🛍️',
      description: 'Sell your products online, receive customer orders and accept payments through your own online store.',
      projectTypeQuestion: 'What kind of online store would you like to create?',
      projectTypes: [
        'Clothing and fashion store',
        'Food and grocery store',
        'Electronics store',
        'General product store',
        'Digital product store',
        'Store for handmade products',
        'Improve my existing online store',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How large is the store you have in mind?',
      sizeOptions: [
        { id: 'few-products', title: 'A Few Products', desc: 'I am starting with a small product range.', band: 'Simple' },
        { id: 'small-store', title: 'A Small Online Store', desc: 'I need a professional store for my business.', band: 'Medium' },
        { id: 'growing-store', title: 'A Growing Store', desc: 'I plan to add more products and serve more customers.', band: 'Advanced' },
        { id: 'large-store', title: 'A Large Store', desc: 'I need to manage many products, teams or locations.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Display and sell products',
        'Allow customers to add products to their cart',
        'Accept online payments',
        'Accept cash-on-delivery orders',
        'Manage customer orders',
        'Track product availability',
        'Offer discounts and coupons',
        'Track deliveries',
        'Collect customer reviews',
        'Manage products myself',
        'Allow customers to save favourite products',
        'Send order updates to customers'
      ],
      budgetQuestion: 'What budget would you prefer for your online store?',
      budgetOptions: ['from25to50', 'from50to100', 'from100to300', 'above300', 'undecided'],
      nextSteps: [
        'Discuss what you want to sell and who your customers are.',
        'Plan how customers will browse and order products.',
        'Prepare your store and product information.',
        'Review payments, orders and delivery details.',
        'Get your online store ready for customers.'
      ]
    },
    {
      id: 'game-development',
      name: 'Game Development',
      icon: '🎮',
      description: 'Build engaging games for entertainment, education, training or business promotions.',
      projectTypeQuestion: 'What kind of game would you like to create?',
      projectTypes: [
        'Mobile game',
        'Computer game',
        'Game that runs on a website',
        'Educational game',
        'Business promotional game',
        'Training game',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How big is the game you have in mind?',
      sizeOptions: [
        { id: 'simple-game', title: 'A Simple Game', desc: 'I have a straightforward game idea with a few key activities.', band: 'Simple' },
        { id: 'few-levels', title: 'A Game with Several Levels', desc: 'I want players to progress through more content.', band: 'Medium' },
        { id: 'growing-game', title: 'A Bigger Game Experience', desc: 'I want more characters, levels or ways to play.', band: 'Advanced' },
        { id: 'large-game', title: 'A Large Game', desc: 'I have a broad game idea for many players or platforms.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Allow one person to play',
        'Allow multiple people to play together',
        'Simple 2D game graphics',
        'Realistic 3D game graphics',
        'Different levels and challenges',
        'Scores and rewards',
        'Customisable game characters',
        'Background music and sound effects',
        'Save game progress',
        'Online player rankings',
        'In-game purchases',
        'Support mobile phones or computers'
      ],
      budgetQuestion: 'What budget would you prefer for your game?',
      budgetOptions: ['from25to50', 'from50to100', 'from100to300', 'above300', 'undecided'],
      nextSteps: [
        'Discuss the players and experience you have in mind.',
        'Choose the main activities, levels and rewards.',
        'Plan the look and feel of your game.',
        'Try the game and share your feedback.',
        'Prepare the game for its intended players.'
      ]
    },
    {
      id: 'ar-vr-development',
      name: 'AR/VR Development',
      icon: '🥽',
      description: 'Let customers explore places, products and experiences virtually, using their phones or special headsets.',
      projectTypeQuestion: 'What kind of virtual experience would you like to create?',
      projectTypes: [
        'Virtual property tour',
        'Virtual showroom',
        'Interactive product demonstration',
        'Virtual employee training',
        'Educational experience',
        'Virtual entertainment experience',
        'Let customers try products virtually',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How much of the experience would you like to create?',
      sizeOptions: [
        { id: 'single-experience', title: 'One Simple Experience', desc: 'I want to present one place, product or activity.', band: 'Simple' },
        { id: 'guided-experience', title: 'A Guided Experience', desc: 'I want people to explore several parts of one experience.', band: 'Medium' },
        { id: 'interactive-experience', title: 'An Interactive Experience', desc: 'I want people to explore and interact with more content.', band: 'Advanced' },
        { id: 'multiple-experiences', title: 'Several Experiences', desc: 'I want a broader experience for different products or places.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Explore places virtually',
        'View products in real surroundings',
        'Interact with virtual objects',
        'Explore surroundings in 360 degrees',
        'Participate in virtual training activities',
        'Use the experience on mobile phones',
        'Use the experience with VR headsets',
        'Follow guided virtual experiences',
        'Try products before buying',
        'View products from different angles',
        'Add voice guidance and instructions',
        'Include realistic surroundings'
      ],
      budgetQuestion: 'What budget would you prefer for your virtual experience?',
      budgetOptions: ['from50to100', 'from100to300', 'above300', 'undecided'],
      nextSteps: [
        'Discuss the places, products or activities people will explore.',
        'Choose how people will take part in the experience.',
        'Plan the content and visual direction.',
        'Try the experience on the intended devices.',
        'Prepare the experience for your audience.'
      ]
    },
    {
      id: 'ui-ux-design',
      name: 'UI/UX Design',
      icon: '🎨',
      description: 'Make your website or mobile app look attractive, professional and easier for customers to use.',
      projectTypeQuestion: 'What would you like us to design or improve?',
      projectTypes: [
        'New website design',
        'New mobile app design',
        'Improve my existing website',
        'Improve my existing mobile app',
        'Business management screen design',
        'Online store design',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How many screens would you like us to design?',
      sizeOptions: [
        { id: 'one-to-five', title: '1–5 Screens', desc: 'A small set of important pages or app screens.', band: 'Simple' },
        { id: 'six-to-fifteen', title: '6–15 Screens', desc: 'A complete set of screens for a focused experience.', band: 'Medium' },
        { id: 'sixteen-to-thirty', title: '16–30 Screens', desc: 'A larger experience with more customer journeys.', band: 'Advanced' },
        { id: 'more-than-thirty', title: 'More Than 30 Screens', desc: 'A broad experience with many pages or features.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Create a professional visual design',
        'Make navigation easier',
        'Improve the mobile experience',
        'Add smooth animations',
        'Create a consistent brand appearance',
        'Design individual website or app screens',
        'Create a clickable design preview',
        'Improve the customer experience',
        'Make content easier to read',
        'Improve the buying or booking process',
        'Design light and dark appearances',
        'Improve accessibility for different users'
      ],
      budgetQuestion: 'What budget would you prefer for design work?',
      budgetOptions: ['below25', 'from25to50', 'from50to100', 'undecided'],
      nextSteps: [
        'Discuss the people who will use your website or app.',
        'Agree on the screens and tasks to focus on.',
        'Prepare a visual direction for your project.',
        'Review a clickable design preview together.',
        'Prepare the approved designs for the next stage.'
      ]
    },
    {
      id: '3d-modeling',
      name: '3D Modeling',
      icon: '🧊',
      description: 'Create realistic digital models of products, buildings, characters and other objects.',
      projectTypeQuestion: 'What would you like us to create in 3D?',
      projectTypes: [
        'Product models',
        'Buildings and interiors',
        'Characters',
        'Furniture',
        'Product animations',
        'Promotional visuals',
        'Models for games',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How many models or visuals do you need?',
      sizeOptions: [
        { id: 'one-to-three', title: '1–3 Models', desc: 'A few important products or objects.', band: 'Simple' },
        { id: 'four-to-ten', title: '4–10 Models', desc: 'A small collection of products or objects.', band: 'Medium' },
        { id: 'eleven-to-twenty-five', title: '11–25 Models', desc: 'A larger collection with several variations.', band: 'Advanced' },
        { id: 'more-than-twenty-five', title: 'More Than 25 Models', desc: 'A broad collection of models or visuals.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Create realistic product appearances',
        'Add realistic colours and materials',
        'Create detailed object models',
        'Create product animations',
        'Allow products to be viewed in 360 degrees',
        'Add realistic lighting',
        'Create models for websites or games',
        'Create promotional images and videos',
        'Create realistic building interiors',
        'Create different product variations',
        'Allow customers to interact with models',
        'Prepare models for virtual experiences'
      ],
      budgetQuestion: 'What budget would you prefer for your 3D models and visuals?',
      budgetOptions: ['below25', 'from25to50', 'from50to100', 'from100to300', 'undecided'],
      nextSteps: [
        'Discuss the products, places or objects you want to show.',
        'Confirm the number of models and any variations.',
        'Agree on the visual style and level of detail.',
        'Review the models and share your feedback.',
        'Prepare the final visuals for their intended use.'
      ]
    },
    {
      id: 'digital-marketing',
      name: 'Digital Marketing',
      icon: '📣',
      description: 'Reach more customers, promote your products and services, and grow your business online.',
      projectTypeQuestion: 'What would you like to achieve for your business?',
      projectTypes: [
        'Reach more customers',
        'Increase online sales',
        'Appear higher in Google search results',
        'Grow my social media presence',
        'Promote products or services',
        'Receive more customer enquiries',
        'Improve brand awareness',
        'Something else',
        "I'm not sure yet"
      ],
      sizeQuestion: 'How much marketing support would you like?',
      sizeOptions: [
        { id: 'one-campaign', title: 'One Promotion', desc: 'I want to promote one offer, product or event.', band: 'Simple' },
        { id: 'regular-support', title: 'Regular Support', desc: 'I want help promoting my business over time.', band: 'Medium' },
        { id: 'multiple-channels', title: 'Several Ways to Reach Customers', desc: 'I want to promote through several channels.', band: 'Advanced' },
        { id: 'ongoing-growth', title: 'Ongoing Business Promotion', desc: 'I want continued support across products or locations.', band: 'Large' },
        { id: 'unsure', title: "I'm Not Sure", desc: 'I need help deciding.', band: null }
      ],
      features: [
        'Improve Google search visibility',
        'Manage social media accounts',
        'Run online advertisements',
        'Create promotional content',
        'Promote products through email',
        'Generate customer enquiries',
        'Improve brand awareness',
        'Provide monthly performance reports',
        'Promote products through videos',
        'Reach customers in specific locations',
        'Promote new product launches',
        'Improve website traffic'
      ],
      timelineQuestion: 'How long would you like us to promote your business?',
      timelineOptions: [
        { id: 'one-time', title: 'One-time campaign', desc: 'I have one promotion or launch in mind.' },
        { id: 'one-month', title: '1 month', desc: 'I would like a short campaign.' },
        { id: 'three-months', title: '3 months', desc: 'I would like a focused campaign over several months.' },
        { id: 'six-months', title: '6 months', desc: 'I am planning a longer campaign.' },
        { id: 'ongoing', title: 'Ongoing monthly support', desc: 'I would like continued help promoting my business.' },
        { id: 'unsure', title: "I'm not sure yet", desc: 'I would like help choosing a suitable duration.' }
      ],
      marketingBudgetOptions: ['below25', 'from25to50', 'from50to100', 'from100to300', 'above300', 'undecided'],
      advertisingBudgetOptions: ['below25', 'from25to50', 'from50to100', 'from100to300', 'above300', 'undecided'],
      nextSteps: [
        'Understand your business goals.',
        'Identify the customers you want to reach.',
        'Prepare a marketing plan that fits your preferences.',
        'Start promoting your business after you approve the plan.',
        'Review results and discuss improvements.'
      ]
    }
  ];

  const GUIDANCE_OPTIONS = [
    { id: 'online', title: 'Get my business online', serviceId: 'web-development' },
    { id: 'sell', title: 'Sell products online', serviceId: 'ecommerce-solutions' },
    { id: 'daily-work', title: 'Make my daily business work easier', serviceId: 'custom-software' },
    { id: 'mobile', title: 'Create something for mobile phones', serviceId: 'mobile-app-development' },
    { id: 'improve', title: 'Improve my existing website or app', serviceId: 'ui-ux-design' },
    { id: 'reach-customers', title: 'Reach more customers', serviceId: 'digital-marketing' },
    { id: 'game-virtual', title: 'Create a game or virtual experience', serviceId: 'game-development' },
    { id: 'visuals', title: 'Create realistic product visuals', serviceId: '3d-modeling' },
    { id: 'team', title: 'I would like to speak with your team', serviceId: null }
  ];

  const ESTIMATOR_STEPS = [
    { id: 'service', name: 'What You Need', category: 'WHAT YOU NEED', question: 'What would you like us to help you with?' },
    { id: 'details', name: 'Project Details', category: 'PROJECT DETAILS' },
    { id: 'features', name: 'What It Should Do', category: 'WHAT IT SHOULD DO', question: 'What would you like your project to include?' },
    { id: 'timeline', name: 'When You Need It', category: 'WHEN YOU NEED IT' },
    { id: 'budget', name: 'Your Budget', category: 'YOUR BUDGET' },
    { id: 'estimate', name: 'Your Estimate', category: 'YOUR ESTIMATE' }
  ];

  const PREFERRED_BUDGET_OPTIONS = ['below25', 'from25to50', 'from50to100', 'from100to300', 'above300', 'undecided'];

  // Approved values are intentionally empty until the company supplies them.
  const APPROVED_ESTIMATOR_RULES = {
    'web-development': { cost: null, duration: null },
    'custom-software': { cost: null, duration: null },
    'mobile-app-development': { cost: null, duration: null },
    'ecommerce-solutions': { cost: null, duration: null },
    'game-development': { cost: null, duration: null },
    'ar-vr-development': { cost: null, duration: null },
    'ui-ux-design': { cost: null, duration: null },
    '3d-modeling': { cost: null, duration: null },
    'digital-marketing': { cost: null, duration: null }
  };

  const ESTIMATED_COST_FALLBACK = 'Get a personalised quote from our team.';
  const COMPLETION_FALLBACK = 'To be confirmed after reviewing your requirements.';
  const state = {
    capability: null,
    guidanceAnswer: null,
    projectType: null,
    projectTypeOther: '',
    projectSize: null,
    features: [],
    otherFeature: '',
    timeline: null,
    budget: null,
    marketingBudget: null,
    advertisingBudget: null,
    contact: { name: '', email: '', phone: '', company: '' },
    submitted: false,
    submitting: false
  };

  const estimatorStepsData = ESTIMATOR_STEPS;
  const section = document.getElementById('estimator');
  if (!section) return;

  const stepperList = document.getElementById('estimatorStepperList');
  const trackProgress = document.getElementById('stepperTrackProgress');
  const stepCounter = document.getElementById('estimatorStepCounter');
  const stepCategory = document.getElementById('estimatorStepCategory');
  const progressBar = document.getElementById('qProgressBarFill');
  const slideContainer = document.getElementById('qSlideContainer');
  const backButton = document.getElementById('estimatorPrevBtn');
  const nextButton = document.getElementById('estimatorNextBtn');
  const footerBar = document.getElementById('estimatorFooterBar');
  const gaugeRing = document.getElementById('bpGaugeFillRing');
  const gaugeLabel = document.getElementById('bpComplexityNum');
  const completionLabel = document.getElementById('bpWeeksVal');
  const statusPill = document.getElementById('bpStatusPill');
  const valueService = document.getElementById('bpValCapability');
  const valueDetails = document.getElementById('bpValScale');
  const valueFeatures = document.getElementById('bpValFeatures');
  const valueTimeline = document.getElementById('bpValTimeline');
  const valueBudget = document.getElementById('bpValApproach');
  const valueCost = document.getElementById('bpValCost');
  const circumference = 301.59;
  let currentStep = 0;
  let estimateReference = createEstimateReference();

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createEstimateReference() {
    const now = new Date();
    const datePart = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    return `EST-${datePart}-${String(Math.floor(1000 + Math.random() * 9000))}`;
  }

  function getService() {
    if (!state.capability || state.capability.id === 'not-sure') return null;
    return SERVICE_CONFIGS.find(service => service.id === state.capability.id) || null;
  }

  function makeOption(title, desc, index, icon) {
    return {
      id: String(index),
      title,
      desc: desc || '',
      icon: icon || '✦'
    };
  }

  function toFeatureOptions(service) {
    const serviceFeatures = service ? service.features : [];
    const features = serviceFeatures.map((title, index) => makeOption(title, '', `feature-${index}`, service ? service.icon : '✦'));
    features.push(makeOption('Something Else', 'Tell us about another thing you would like to include.', 'other', '＋'));
    features.push(makeOption('Help Me Decide', 'Our team can help you choose what will be useful.', 'help', '?'));
    return features;
  }

  function renderOptionCards(group, options, selectedIds, multiple) {
    const selected = new Set(selectedIds || []);
    const role = multiple ? 'checkbox' : 'radio';
    const groupRole = multiple ? 'group' : 'radiogroup';
    return `
      <div class="estimator-options-grid" role="${groupRole}" aria-label="${escapeHtml(group)}">
        ${options.map(option => {
          const isSelected = selected.has(option.id);
          return `
            <button type="button" class="est-option-card ${isSelected ? 'selected' : ''}"
              role="${role}" aria-checked="${isSelected}" data-estimator-group="${escapeHtml(group)}"
              data-option-id="${escapeHtml(option.id)}">
              <span class="opt-icon-tile" aria-hidden="true">${escapeHtml(option.icon || '✦')}</span>
              <span class="opt-text-wrap">
                <span class="opt-title">${escapeHtml(option.title)}</span>
                ${option.desc ? `<span class="opt-desc">${escapeHtml(option.desc)}</span>` : ''}
              </span>
              <span class="opt-check-circle" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderTextField(id, label, value, placeholder, type) {
    return `
      <div class="est-field-group">
        <label class="est-field-label" for="${id}">${escapeHtml(label)}</label>
        <input type="${type || 'text'}" id="${id}" class="est-input" value="${escapeHtml(value)}"
          placeholder="${escapeHtml(placeholder)}" autocomplete="off">
      </div>
    `;
  }

  function getBudgetOptions(service, group) {
    const optionIds = service
      ? group === 'marketing' ? service.marketingBudgetOptions
        : group === 'advertising' ? service.advertisingBudgetOptions
          : service.budgetOptions
      : PREFERRED_BUDGET_OPTIONS;

    return optionIds.map((id, index) => {
      let title = BUDGET_BANDS[id];
      if (group === 'marketing' && id !== 'undecided') title += ' / month';
      if (group === 'advertising' && id !== 'undecided') title += ' advertising budget';
      return makeOption(title, 'Your planning preference only, not a project quote.', `budget-${group}-${index}`, '₹');
    });
  }

  function getSelectedBudgetTitle(choice) {
    return choice ? choice.title : '';
  }

  function formatMoney(value, currency) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return '';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency || 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  }

  function getApprovedCost() {
    const service = getService();
    const rules = service ? APPROVED_ESTIMATOR_RULES[service.id] : null;
    if (!rules || !rules.cost) return ESTIMATED_COST_FALLBACK;
    const rule = typeof rules.cost === 'function' ? rules.cost({ service, selections: state }) : rules.cost;
    if (typeof rule === 'string' && rule.trim()) return rule;
    if (rule && rule.minimum != null && rule.maximum != null) {
      return `${formatMoney(rule.minimum, rule.currency)} – ${formatMoney(rule.maximum, rule.currency)}${rule.period ? ` ${rule.period}` : ''}`;
    }
    return ESTIMATED_COST_FALLBACK;
  }

  function getApprovedDuration() {
    const service = getService();
    const rules = service ? APPROVED_ESTIMATOR_RULES[service.id] : null;
    if (!rules || !rules.duration) return COMPLETION_FALLBACK;
    const rule = typeof rules.duration === 'function' ? rules.duration({ service, selections: state }) : rules.duration;
    if (typeof rule === 'string' && rule.trim()) return rule;
    if (rule && rule.minimumWeeks != null && rule.maximumWeeks != null) {
      return `${rule.minimumWeeks}–${rule.maximumWeeks} weeks`;
    }
    if (rule && rule.label) return String(rule.label);
    return COMPLETION_FALLBACK;
  }

  function getTimelineNotice() {
    const service = getService();
    if (!service || service.id === 'digital-marketing' || !state.timeline) return '';
    const rule = APPROVED_ESTIMATOR_RULES[service.id] && APPROVED_ESTIMATOR_RULES[service.id].duration;
    if (!rule || typeof rule === 'function' || rule.minimumWeeks == null) return '';
    if (state.timeline.maxWeeks != null && state.timeline.maxWeeks < rule.minimumWeeks) {
      return 'Your preferred timeline may require additional planning. Our team can help you find the best possible solution.';
    }
    return '';
  }

  function getBudgetSummary() {
    const service = getService();
    if (service && service.id === 'digital-marketing') {
      const marketing = getSelectedBudgetTitle(state.marketingBudget) || 'Not Selected Yet';
      const advertising = getSelectedBudgetTitle(state.advertisingBudget) || 'Not Selected Yet';
      return `Marketing: ${marketing} · Advertising: ${advertising}`;
    }
    return state.budget ? state.budget.title : 'Not Selected Yet';
  }

  function getDetailsSummary() {
    const parts = [];
    if (state.projectType) parts.push(state.projectType.title);
    if (state.projectTypeOther) parts.push(state.projectTypeOther);
    if (state.projectSize) parts.push(state.projectSize.title);
    return parts.join(' · ') || 'Not Selected Yet';
  }

  function updateGauge() {
    if (!gaugeRing || !gaugeLabel) return;
    const band = state.projectSize && state.projectSize.band;
    const progressByBand = { Simple: 0.25, Medium: 0.5, Advanced: 0.75, Large: 1 };
    const progress = progressByBand[band] || 0;
    gaugeRing.style.strokeDashoffset = circumference * (1 - progress);
    gaugeLabel.textContent = band || '—';
  }

  function flashSummaryRow(id) {
    const row = document.getElementById(id);
    if (!row) return;
    row.classList.remove('row-flash');
    void row.offsetWidth;
    row.classList.add('row-flash');
  }

  function setSummaryValue(element, value, pending) {
    if (!element) return;
    element.textContent = value;
    element.classList.toggle('pending', Boolean(pending));
  }

  function updateLiveBlueprint(flashId) {
    const service = getService();
    const serviceTitle = service ? service.name
      : state.capability && state.capability.id === 'not-sure' ? 'I’m Not Sure Yet' : 'Choose what you need';
    setSummaryValue(valueService, serviceTitle, !service && !(state.capability && state.capability.id === 'not-sure'));
    setSummaryValue(valueDetails, getDetailsSummary(), !state.projectType && !state.projectSize);

    const featureCount = state.features.length;
    setSummaryValue(valueFeatures, featureCount ? `${featureCount} selected` : currentStep > 2 ? 'No features selected' : 'Not Selected Yet',
      !featureCount && currentStep <= 2);
    setSummaryValue(valueTimeline, state.timeline ? state.timeline.title : 'Not Selected Yet', !state.timeline);
    setSummaryValue(valueBudget, getBudgetSummary(), service && service.id === 'digital-marketing'
      ? !state.marketingBudget && !state.advertisingBudget
      : !state.budget);

    const cost = getApprovedCost();
    if (valueCost) valueCost.textContent = cost === ESTIMATED_COST_FALLBACK ? 'Personalised quote' : cost;
    if (completionLabel) {
      const duration = getApprovedDuration();
      completionLabel.textContent = duration === COMPLETION_FALLBACK ? 'To be confirmed' : duration;
    }
    updateGauge();

    if (statusPill) {
      statusPill.className = 'status-pill status-neutral';
      statusPill.textContent = !state.capability ? 'Choose what you need'
        : state.capability.id === 'not-sure' && !state.guidanceAnswer ? 'Let’s find the right service'
          : currentStep === 5 ? 'Project overview ready'
            : 'Overview updates as you answer';
    }

    if (flashId) flashSummaryRow(flashId);
  }

  function renderStepper() {
    if (!stepperList) return;
    stepperList.innerHTML = estimatorStepsData.map((step, index) => {
      const status = index < currentStep ? 'completed' : index === currentStep ? 'active' : 'pending';
      const icon = index < currentStep ? '&#10003;' : String(index + 1);
      return `
        <li>
          <button type="button" class="stepper-item-btn ${status}" data-step-index="${index}"
            ${index < currentStep ? '' : 'disabled'} ${index === currentStep ? 'aria-current="step"' : ''}>
            <span class="step-circle" aria-hidden="true">${icon}</span>
            <span class="step-name">${escapeHtml(step.name)}</span>
          </button>
        </li>
      `;
    }).join('');

    stepperList.querySelectorAll('.stepper-item-btn.completed').forEach(button => {
      button.addEventListener('click', () => {
        currentStep = Number(button.dataset.stepIndex);
        renderEstimatorStep(currentStep);
      });
    });

    if (trackProgress) trackProgress.style.height = `${(currentStep / (estimatorStepsData.length - 1)) * 100}%`;
  }

  function getGuidanceRecommendation() {
    const answer = GUIDANCE_OPTIONS.find(option => option.id === state.guidanceAnswer);
    return answer && answer.serviceId ? SERVICE_CONFIGS.find(service => service.id === answer.serviceId) : null;
  }

  function renderGuidanceStep() {
    const guidanceCards = GUIDANCE_OPTIONS.map((option, index) => makeOption(option.title, '', option.id, ['🌐', '🛍️', '🧩', '📱', '🎨', '📣', '🎮', '🧊', '✉️'][index]));
    const selectedIds = state.guidanceAnswer ? [state.guidanceAnswer] : [];
    const recommendation = getGuidanceRecommendation();
    const note = state.guidanceAnswer
      ? recommendation
        ? `<div class="q-hint-text" role="status">Based on your choice, we recommend <strong>${escapeHtml(recommendation.name)}</strong>. Continue to use this recommendation, or choose another service.</div>`
        : '<div class="q-hint-text" role="status">We recommend talking with our team before choosing a service. You can continue with a general project overview and request a detailed quote at the end.</div>'
      : '';
    return `
      <h3 class="estimator-step-question">What would you like to achieve?</h3>
      <p class="q-hint-text">Choose the result that sounds closest to your idea. We’ll suggest a service you can accept or change.</p>
      ${renderOptionCards('guidance', guidanceCards, selectedIds, false)}
      ${note}
      ${state.guidanceAnswer ? '<button type="button" class="btn-est-back" data-estimator-action="change-service">Choose a different service</button>' : ''}
    `;
  }

  function renderProjectDetailsStep(service) {
    const projectTypes = service.projectTypes.map((title, index) => makeOption(title, '', `type-${index}`, service.icon));
    const typeOtherSelected = state.projectType && state.projectType.title === 'Something else';
    const customTypeField = typeOtherSelected ? renderTextField('estProjectTypeOther', 'TELL US A LITTLE MORE', state.projectTypeOther,
      'Describe the kind of project you have in mind.') : '';
    const sizeOptions = service.sizeOptions.map(option => ({ ...option, icon: '◈' }));
    return `
      <h3 class="estimator-step-question">${escapeHtml(service.projectTypeQuestion)}</h3>
      <p class="q-hint-text">Choose the option that best describes your idea.</p>
      ${renderOptionCards('project-type', projectTypes, state.projectType ? [state.projectType.id] : [], false)}
      ${customTypeField}
      <h3 class="estimator-step-question">${escapeHtml(service.sizeQuestion)}</h3>
      <p class="q-hint-text">This helps us understand what you have in mind. You can choose “I’m Not Sure” if you would like help.</p>
      ${renderOptionCards('project-size', sizeOptions, state.projectSize ? [state.projectSize.id] : [], false)}
      ${state.guidanceAnswer ? '<button type="button" class="btn-est-back" data-estimator-action="change-service">Choose a different service</button>' : ''}
    `;
  }

  function renderFeaturesStep(service) {
    const options = toFeatureOptions(service);
    const selected = state.features.map(feature => feature.id);
    const hasOther = state.features.some(feature => feature.id === 'other');
    return `
      <h3 class="estimator-step-question">What would you like your project to include?</h3>
      <p class="q-hint-text">Choose the things you would like us to help with. You can select more than one option.</p>
      ${renderOptionCards('features', options, selected, true)}
      <div class="est-field-group" id="estOtherFeatureGroup" style="display:${hasOther ? 'flex' : 'none'};">
        <label class="est-field-label" for="estAdditionalFeatureInput">ANYTHING ELSE TO INCLUDE?</label>
        <input type="text" id="estAdditionalFeatureInput" class="est-input" maxlength="240"
          placeholder="Tell us what else you would like to include." value="${escapeHtml(state.otherFeature)}">
      </div>
    `;
  }

  function renderTimelineStep(service) {
    const isMarketing = service && service.id === 'digital-marketing';
    const options = (isMarketing ? service.timelineOptions : STANDARD_TIMELINES)
      .map((option, index) => ({ ...option, icon: ['⏱️', '📅', '🗓️', '📆', '🎯', '✦'][index % 6] }));
    const question = isMarketing ? service.timelineQuestion : 'When would you like your project to be ready?';
    const hint = isMarketing
      ? 'Choose how long you would like to promote your business. This is your preference, not a confirmed campaign duration.'
      : 'Choose a time that works best for you. We will help you understand what is realistically possible. Your preferred timeline is not a confirmed delivery date.';
    const warning = getTimelineNotice();
    return `
      <h3 class="estimator-step-question">${escapeHtml(question)}</h3>
      <p class="q-hint-text">${escapeHtml(hint)}</p>
      ${renderOptionCards('timeline', options, state.timeline ? [state.timeline.id] : [], false)}
      ${warning ? `<p class="q-hint-text" role="status">${escapeHtml(warning)}</p>` : ''}
    `;
  }

  function renderBudgetStep(service) {
    if (service && service.id === 'digital-marketing') {
      const marketingOptions = getBudgetOptions(service, 'marketing');
      const adOptions = getBudgetOptions(service, 'advertising');
      return `
        <h3 class="estimator-step-question">What budget are you considering?</h3>
        <p class="q-hint-text">These are your preferences only, not company pricing. Advertising money is paid to advertising platforms and is separate from our marketing service charges.</p>
        <h4 class="est-field-label">PREFERRED MONTHLY MARKETING SERVICE BUDGET</h4>
        ${renderOptionCards('budget-marketing', marketingOptions, state.marketingBudget ? [state.marketingBudget.id] : [], false)}
        <h4 class="est-field-label">PREFERRED ADVERTISING BUDGET</h4>
        ${renderOptionCards('budget-advertising', adOptions, state.advertisingBudget ? [state.advertisingBudget.id] : [], false)}
      `;
    }

    const options = getBudgetOptions(service, 'project');
    const question = service ? service.budgetQuestion : 'What budget would you prefer for your idea?';
    return `
      <h3 class="estimator-step-question">${escapeHtml(question)}</h3>
      <p class="q-hint-text">This is your planning preference, not a price or quote from our team. It's completely fine if you haven't decided yet.</p>
      ${renderOptionCards('budget', options, state.budget ? [state.budget.id] : [], false)}
    `;
  }

  function getProjectOverview() {
    const service = getService();
    const name = service ? service.name
      : state.capability && state.capability.id === 'not-sure' ? 'I’m Not Sure Yet' : 'Not selected yet';
    const nextSteps = service ? service.nextSteps : [
      'Tell us more about the idea you have in mind.',
      'Discuss the people you want to help and the result you want.',
      'Our team will help you choose a suitable service.',
      'Review a personalised plan and quotation.',
      'Decide what you would like to do next.'
    ];
    const featureNames = state.features
      .filter(feature => feature.id !== 'other' && feature.id !== 'help')
      .map(feature => feature.title);
    if (state.features.some(feature => feature.id === 'other')) {
      featureNames.push(state.otherFeature.trim() || 'Something else (details to be provided)');
    }
    if (state.features.some(feature => feature.id === 'help')) featureNames.push('Help choosing suitable features');
    const businessRequirements = [state.projectType ? state.projectType.title : '', state.projectTypeOther.trim(),
      state.projectSize ? state.projectSize.title : ''].filter(Boolean).join(' · ') || 'Not selected yet';
    return {
      service,
      serviceName: name,
      businessRequirements,
      size: state.projectSize ? state.projectSize.title : 'Not selected yet',
      features: featureNames,
      timeline: state.timeline ? state.timeline.title : 'Not selected yet',
      budget: getBudgetSummary(),
      cost: getApprovedCost(),
      duration: getApprovedDuration(),
      nextSteps
    };
  }

  function renderEstimateStep() {
    const overview = getProjectOverview();
    const featuresText = overview.features.length ? overview.features.join(', ') : 'Not selected yet. Our team can help you decide.';
    const nextStepsHtml = overview.nextSteps.map(step => `<li>${escapeHtml(step)}</li>`).join('');
    const timelineNotice = getTimelineNotice();
    const budgetHeading = overview.service && overview.service.id === 'digital-marketing'
      ? 'Preferred monthly marketing and advertising budgets'
      : "Customer's preferred budget";
    const expectedDuration = overview.duration === COMPLETION_FALLBACK
      ? 'To be confirmed after reviewing your requirements.'
      : overview.duration;
    const estimatedCost = overview.cost === ESTIMATED_COST_FALLBACK
      ? 'Get a personalised quote from our team.'
      : overview.cost;

    const estimateContact = state.submitted
      ? `
        <div class="est-success-state" role="status">
          <h3 class="est-success-title">Your Project Request Has Been Received!</h3>
          <p class="est-success-text">Thank you for sharing your idea with Riyadvi. Our team will review your requirements and contact you to discuss the next steps.</p>
          <button type="button" class="btn-est-reset" data-estimator-action="reset">Start Again</button>
        </div>
      `
      : `
        <h3 class="estimator-step-question">Would You Like to Discuss Your Project?</h3>
        <p class="q-hint-text">Our team can help you refine your idea, answer your questions and prepare a detailed proposal. You can review your estimate without sharing contact details.</p>
        <form class="est-contact-form" id="estContactForm" novalidate>
          ${renderTextField('estNameInput', 'YOUR NAME *', state.contact.name, 'Your name')}
          ${renderTextField('estEmailInput', 'EMAIL ADDRESS *', state.contact.email, 'you@example.com', 'email')}
          ${renderTextField('estPhoneInput', 'PHONE NUMBER', state.contact.phone, 'Your phone number', 'tel')}
          ${renderTextField('estCompanyInput', 'COMPANY NAME (OPTIONAL)', state.contact.company, 'Your company')}
          <p class="q-hint-text" id="estFormError" role="alert" style="display:none;"></p>
          <button type="submit" class="btn-est-next" id="estDiscussButton">DISCUSS MY PROJECT &rarr;</button>
        </form>
        <button type="button" class="btn-est-reset" data-estimator-action="reset">Start Again</button>
      `;

    return `
      <h3 class="estimator-step-question">Here's What Your Project Could Look Like</h3>
      <p class="q-hint-text">Based on your answers, we've prepared an initial overview to help you understand your project and what comes next.</p>
      <div class="blueprint-spec-list">
        <div class="spec-row"><span class="spec-label">WHAT YOU NEED</span><span class="spec-val">${escapeHtml(overview.serviceName)}</span></div>
        <div class="spec-row"><span class="spec-label">PROJECT DETAILS</span><span class="spec-val">${escapeHtml(overview.businessRequirements)}</span></div>
        <div class="spec-row"><span class="spec-label">PROJECT SIZE</span><span class="spec-val">${escapeHtml(overview.size)}</span></div>
        <div class="spec-row"><span class="spec-label">PREFERRED TIMELINE</span><span class="spec-val">${escapeHtml(overview.timeline)}</span></div>
        <div class="spec-row"><span class="spec-label">YOUR BUDGET</span><span class="spec-val">${escapeHtml(overview.budget)}</span></div>
      </div>
      <p class="q-hint-text"><strong>Selected features:</strong> ${escapeHtml(featuresText)}</p>
      <p class="q-hint-text"><strong>Expected Completion Time:</strong> ${escapeHtml(expectedDuration)}</p>
      ${timelineNotice ? `<p class="q-hint-text" role="status">${escapeHtml(timelineNotice)}</p>` : ''}
      <p class="q-hint-text"><strong>Estimated Cost:</strong> ${escapeHtml(estimatedCost)}</p>
      <h4 class="est-field-label">RECOMMENDED NEXT STEPS</h4>
      <ol class="q-hint-text">${nextStepsHtml}</ol>
      <p class="q-hint-text">This is an initial estimate based on your selections. The final cost and delivery time will be confirmed after discussing your requirements with our team.</p>
      ${estimateContact}
    `;
  }

  function renderEstimatorStep(stepIndex) {
    if (stepIndex < 0 || stepIndex >= estimatorStepsData.length || !slideContainer) return;
    currentStep = stepIndex;
    const step = estimatorStepsData[stepIndex];
    if (stepCounter) stepCounter.textContent = `STEP ${stepIndex + 1} OF ${estimatorStepsData.length}`;
    if (stepCategory) stepCategory.textContent = step.category;
    if (progressBar) progressBar.style.width = `${((stepIndex + 1) / estimatorStepsData.length) * 100}%`;

    renderStepper();
    slideContainer.classList.remove('slide-in-right');
    void slideContainer.offsetWidth;
    slideContainer.classList.add('slide-in-right');

    if (stepIndex === 0) {
      const serviceOptions = SERVICE_CONFIGS.map(service => ({
        id: service.id,
        title: service.name,
        desc: service.description,
        icon: service.icon
      }));
      serviceOptions.push(makeOption('I’m Not Sure Yet', 'I have an idea but need help choosing the right service.', 'not-sure', '?'));
      slideContainer.innerHTML = `
        <h3 class="estimator-step-question">${escapeHtml(step.question)}</h3>
        <p class="q-hint-text">Choose the service that best matches your idea. If you're not sure which one to choose, we can help you decide.</p>
        ${renderOptionCards('service', serviceOptions, state.capability ? [state.capability.id] : [], false)}
      `;
    } else if (stepIndex === 1) {
      const service = getService();
      slideContainer.innerHTML = service ? renderProjectDetailsStep(service) : renderGuidanceStep();
    } else if (stepIndex === 2) {
      slideContainer.innerHTML = renderFeaturesStep(getService());
    } else if (stepIndex === 3) {
      slideContainer.innerHTML = renderTimelineStep(getService());
    } else if (stepIndex === 4) {
      slideContainer.innerHTML = renderBudgetStep(getService());
    } else {
      slideContainer.innerHTML = renderEstimateStep();
      bindEstimateForm();
    }

    if (backButton) {
      backButton.style.display = stepIndex > 0 ? 'inline-flex' : 'none';
      backButton.disabled = state.submitted;
    }
    if (nextButton) {
      nextButton.style.display = stepIndex === 5 ? 'none' : 'inline-flex';
      nextButton.textContent = stepIndex === 4 ? 'VIEW MY ESTIMATE →' : 'CONTINUE →';
      nextButton.disabled = !canContinue();
    }
    updateLiveBlueprint();
  }

  function canContinue() {
    if (currentStep === 0) return Boolean(state.capability);
    if (currentStep === 1) {
      if (!getService()) return Boolean(state.guidanceAnswer);
      return Boolean(state.projectType && state.projectSize);
    }
    if (currentStep === 3) return Boolean(state.timeline);
    if (currentStep === 4) {
      const service = getService();
      return service && service.id === 'digital-marketing'
        ? Boolean(state.marketingBudget && state.advertisingBudget)
        : Boolean(state.budget);
    }
    return currentStep === 2;
  }

  function updateCardSelection(group, selectedIds) {
    if (!slideContainer) return;
    const selected = new Set(selectedIds);
    slideContainer.querySelectorAll('.est-option-card').forEach(card => {
      if (card.dataset.estimatorGroup !== group) return;
      const isSelected = selected.has(card.dataset.optionId);
      card.classList.toggle('selected', isSelected);
      card.setAttribute('aria-checked', String(isSelected));
    });
  }

  function clearDependentSelections() {
    state.guidanceAnswer = null;
    state.projectType = null;
    state.projectTypeOther = '';
    state.projectSize = null;
    state.features = [];
    state.otherFeature = '';
    state.timeline = null;
    state.budget = null;
    state.marketingBudget = null;
    state.advertisingBudget = null;
  }

  function selectService(serviceId) {
    const nextService = serviceId === 'not-sure'
      ? { id: 'not-sure', title: 'I’m Not Sure Yet' }
      : SERVICE_CONFIGS.find(service => service.id === serviceId);
    if (!nextService) return;
    if (!state.capability || state.capability.id !== nextService.id) clearDependentSelections();
    state.capability = nextService;
    updateCardSelection('service', [nextService.id]);
    updateLiveBlueprint('bpRowCapability');
    updateNextButton();
  }

  function updateNextButton() {
    if (nextButton && currentStep !== 5) nextButton.disabled = !canContinue();
  }

  function handleOptionClick(card) {
    const group = card.dataset.estimatorGroup;
    const optionId = card.dataset.optionId;

    if (group === 'service') {
      selectService(optionId);
      return;
    }

    if (group === 'guidance') {
      state.guidanceAnswer = optionId;
      renderEstimatorStep(1);
      return;
    }

    if (group === 'project-type') {
      const service = getService();
      const index = Number(optionId.replace('type-', ''));
      const title = service && service.projectTypes[index];
      if (!title) return;
      state.projectType = { id: optionId, title };
      if (title !== 'Something else') state.projectTypeOther = '';
      updateCardSelection(group, [optionId]);
      renderProjectTypeOtherInput();
      updateLiveBlueprint('bpRowScale');
      updateNextButton();
      return;
    }

    if (group === 'project-size') {
      const service = getService();
      const option = service && service.sizeOptions.find(size => size.id === optionId);
      if (!option) return;
      state.projectSize = option;
      updateCardSelection(group, [optionId]);
      updateLiveBlueprint('bpRowScale');
      updateNextButton();
      return;
    }

    if (group === 'features') {
      const options = toFeatureOptions(getService());
      const option = options.find(feature => feature.id === optionId);
      if (!option) return;
      const existing = state.features.findIndex(feature => feature.id === optionId);
      if (existing >= 0) state.features.splice(existing, 1);
      else state.features.push(option);
      updateCardSelection('features', state.features.map(feature => feature.id));
      const otherGroup = document.getElementById('estOtherFeatureGroup');
      if (otherGroup) otherGroup.style.display = state.features.some(feature => feature.id === 'other') ? 'flex' : 'none';
      updateLiveBlueprint('bpRowFeatures');
      updateNextButton();
      return;
    }

    if (group === 'timeline') {
      const service = getService();
      const choices = service && service.id === 'digital-marketing' ? service.timelineOptions : STANDARD_TIMELINES;
      state.timeline = choices.find(option => option.id === optionId) || null;
      updateCardSelection(group, [optionId]);
      updateLiveBlueprint('bpRowTimeline');
      updateNextButton();
      const warning = getTimelineNotice();
      const existingNotice = slideContainer.querySelector('[data-timeline-notice]');
      if (existingNotice) existingNotice.remove();
      if (warning) {
        const note = document.createElement('p');
        note.className = 'q-hint-text';
        note.dataset.timelineNotice = 'true';
        note.setAttribute('role', 'status');
        note.textContent = warning;
        slideContainer.appendChild(note);
      }
      return;
    }

    if (group.indexOf('budget') === 0) {
      const options = card.parentElement.querySelectorAll('.est-option-card');
      const option = Array.from(options).find(item => item.dataset.optionId === optionId);
      if (!option) return;
      const selection = {
        id: optionId,
        title: option.querySelector('.opt-title') ? option.querySelector('.opt-title').textContent.trim() : ''
      };
      if (group === 'budget-marketing') state.marketingBudget = selection;
      else if (group === 'budget-advertising') state.advertisingBudget = selection;
      else state.budget = selection;
      updateCardSelection(group, [optionId]);
      updateLiveBlueprint('bpRowApproach');
      updateNextButton();
    }
  }

  function renderProjectTypeOtherInput() {
    const existing = document.getElementById('estProjectTypeOther');
    const isNeeded = state.projectType && state.projectType.title === 'Something else';
    if (!isNeeded && existing) {
      const wrapper = existing.closest('.est-field-group');
      if (wrapper) wrapper.remove();
      return;
    }
    if (isNeeded && !existing) {
      const field = document.createElement('div');
      field.innerHTML = renderTextField('estProjectTypeOther', 'TELL US A LITTLE MORE', state.projectTypeOther,
        'Describe the kind of project you have in mind.');
      const sizeHeading = Array.from(slideContainer.querySelectorAll('.estimator-step-question'))
        .find(heading => heading.textContent === (getService() && getService().sizeQuestion));
      if (sizeHeading) sizeHeading.before(field.firstElementChild);
    }
  }

  function resetEstimator() {
    state.capability = null;
    state.guidanceAnswer = null;
    state.projectType = null;
    state.projectTypeOther = '';
    state.projectSize = null;
    state.features = [];
    state.otherFeature = '';
    state.timeline = null;
    state.budget = null;
    state.marketingBudget = null;
    state.advertisingBudget = null;
    state.contact = { name: '', email: '', phone: '', company: '' };
    state.submitted = false;
    state.submitting = false;
    estimateReference = createEstimateReference();
    if (footerBar) footerBar.style.display = 'flex';
    renderEstimatorStep(0);
  }

  function handleNext() {
    if (!canContinue()) return;

    if (currentStep === 1 && !getService()) {
      const recommendation = getGuidanceRecommendation();
      if (recommendation) {
        state.capability = recommendation;
        clearDependentSelections();
        renderEstimatorStep(1);
        return;
      }
      currentStep = 2;
    } else {
      currentStep += 1;
    }
    renderEstimatorStep(currentStep);
  }

  function renderSuccessMessage() {
    state.submitted = true;
    state.submitting = false;
    renderEstimatorStep(5);
    if (backButton) backButton.disabled = true;
  }

  function saveContactField(event) {
    const input = event.target;
    if (!input || !input.id) return;
    if (input.id === 'estNameInput') state.contact.name = input.value;
    if (input.id === 'estEmailInput') state.contact.email = input.value;
    if (input.id === 'estPhoneInput') state.contact.phone = input.value;
    if (input.id === 'estCompanyInput') state.contact.company = input.value;
  }

  async function submitProjectRequest(event) {
    event.preventDefault();
    if (state.submitting || state.submitted) return;

    const form = event.currentTarget;
    const nameInput = form.querySelector('#estNameInput');
    const emailInput = form.querySelector('#estEmailInput');
    const phoneInput = form.querySelector('#estPhoneInput');
    const companyInput = form.querySelector('#estCompanyInput');
    const errorEl = form.querySelector('#estFormError');
    const submitButton = form.querySelector('#estDiscussButton');
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const company = companyInput ? companyInput.value.trim() : '';
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneValid = /^[+]?[\d\s\-()]{7,20}$/.test(phone);

    if (!name || !emailValid || (phone && !phoneValid)) {
      if (errorEl) {
        errorEl.textContent = !name ? 'Please enter your name.' : !emailValid ? 'Please enter a valid email address.' : 'Please enter a valid phone number.';
        errorEl.style.display = 'block';
      }
      const invalid = !name ? nameInput : !emailValid ? emailInput : phoneInput;
      if (invalid) invalid.focus();
      return;
    }

    state.contact = { name, email, phone, company };
    state.submitting = true;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
    }

    const overview = getProjectOverview();
    const otherFeatureSelected = state.features.some(feature => feature.id === 'other');
    const payload = {
      source: 'Project Estimator',
      estimate_reference: estimateReference,
      selected_service: overview.serviceName,
      selected_project_type: state.projectType ? state.projectType.title : 'Not selected',
      project_size: state.projectSize ? state.projectSize.title : 'Not selected',
      selected_features: overview.features,
      additional_requirements: [
        state.projectTypeOther.trim(),
        otherFeatureSelected ? state.otherFeature.trim() : ''
      ].filter(Boolean).join('\n') || 'None provided',
      preferred_timeline: state.timeline ? state.timeline.title : 'Not selected',
      expected_completion_time: overview.duration,
      preferred_budget: state.budget ? state.budget.title : 'Not selected',
      preferred_monthly_marketing_budget: state.marketingBudget ? state.marketingBudget.title : 'Not applicable',
      preferred_advertising_budget: state.advertisingBudget ? state.advertisingBudget.title : 'Not applicable',
      estimated_cost: overview.cost,
      customer_name: name,
      email_address: email,
      phone_number: phone,
      company_name: company,
      submitted_at: new Date().toISOString(),
      enquiry_status: 'New',
      _replyto: email,
      _subject: `[${estimateReference}] Project request: ${overview.serviceName}`
    };

    try {
      if (typeof window.riyadviSendLeadEmail !== 'function') {
        throw new Error('The project request service is unavailable.');
      }
      const response = await window.riyadviSendLeadEmail(payload);
      if (!response || (response.success !== true && response.success !== 'true')) {
        throw new Error('The project request service did not confirm receipt.');
      }
      if (typeof AudioEngine !== 'undefined' && AudioEngine.playBeep) {
        AudioEngine.playBeep(780, 'sine', 0.08, 0.02);
      }
      renderSuccessMessage();
    } catch (error) {
      console.error('Project Estimator submission failed:', error);
      if (errorEl) {
        errorEl.textContent = 'We could not send your request right now. Your answers are saved here—please try again.';
        errorEl.style.display = 'block';
      }
      state.submitting = false;
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
      }
    }
  }

  function bindEstimateForm() {
    if (state.submitted) return;
    const form = document.getElementById('estContactForm');
    if (!form) return;
    form.addEventListener('input', event => {
      saveContactField(event);
      const errorEl = form.querySelector('#estFormError');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.style.display = 'none';
      }
    });
    form.addEventListener('submit', submitProjectRequest);
  }

  function handleActionClick(action) {
    if (action === 'change-service') {
      state.capability = null;
      clearDependentSelections();
      currentStep = 0;
      renderEstimatorStep(0);
    } else if (action === 'reset') {
      resetEstimator();
    }
  }

  if (slideContainer) {
    slideContainer.addEventListener('click', event => {
      const actionButton = event.target.closest('[data-estimator-action]');
      if (actionButton) {
        handleActionClick(actionButton.dataset.estimatorAction);
        return;
      }
      const card = event.target.closest('.est-option-card');
      if (card) handleOptionClick(card);
    });

    slideContainer.addEventListener('input', event => {
      if (event.target.id === 'estProjectTypeOther') {
        state.projectTypeOther = event.target.value;
        updateLiveBlueprint('bpRowScale');
      } else if (event.target.id === 'estAdditionalFeatureInput') {
        state.otherFeature = event.target.value;
        updateLiveBlueprint('bpRowFeatures');
      }
    });
  }

  if (nextButton) nextButton.addEventListener('click', handleNext);
  if (backButton) {
    backButton.addEventListener('click', () => {
      if (state.submitted || currentStep === 0) return;
      renderEstimatorStep(currentStep - 1);
    });
  }

  renderEstimatorStep(0);
})();
