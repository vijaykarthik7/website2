/**
 * SECTION 3 — BUSINESS SOLUTION FINDER (#solutionFinder)
 * 3-question plain-language consultation wizard recommending the best-fit
 * Riyadvi service and prefilling /contact without auto-submitting.
 */
(function () {
  'use strict';

  const QUESTIONS = [
    {
      id: 'problem',
      title: 'What problem are you facing in your business?',
      options: [
        'Customers cannot find my business online',
        'Managing orders or daily work takes too much time',
        'My existing website/app is difficult to use',
        'I need more customer enquiries or sales',
        'I want to show how my product or space will look',
        'I am not sure'
      ]
    },
    {
      id: 'stage',
      title: 'Where are you currently?',
      options: [
        'Starting a new business or project',
        'Already running a business',
        'I have a website or app that needs improvement'
      ]
    },
    {
      id: 'goal',
      title: 'What would you like to achieve?',
      options: [
        'Reach more customers',
        'Make work easier',
        'Improve customer experience',
        'Build a more professional brand',
        'Present my product visually'
      ]
    }
  ];

  const RECOMMENDATIONS = {
    'Web Development': {
      why: 'A well-structured website gives your business a credible home online, helps customers discover what you offer, and makes contacting you effortless.',
      features: [
        'Clear mobile-friendly pages built around your services',
        'Fast loading speed and search-ready page structure',
        'Direct enquiry and consultation forms'
      ]
    },
    'App Development': {
      why: 'A dedicated mobile app puts orders, bookings, and updates directly in your customers’ or team’s hands without messy chat threads.',
      features: [
        'Smooth iOS and Android experience',
        'Real-time order tracking and status notifications',
        'Simple customer login and repeat-order flow'
      ]
    },
    'Custom Software Development': {
      why: 'When daily work, approvals, or order handling eat up hours, tailored software brings your operations into one organized workflow.',
      features: [
        'Role-based dashboards for your team',
        'Automated order, billing, or task tracking',
        'Built around your exact business process'
      ]
    },
    'UI/UX Design': {
      why: 'If visitors get confused or drop off before finishing, refining the user journey turns existing traffic into clear, confident enquiries.',
      features: [
        'Simplified navigation and clearer page hierarchy',
        'Step-by-step guided user flows',
        'Consistent design system across desktop and mobile'
      ]
    },
    'Digital Marketing': {
      why: 'Focused search visibility and social campaigns bring your business in front of people actively looking for what you offer.',
      features: [
        'Search visibility and local discovery setup',
        'Targeted social media and ad campaigns',
        'Conversion-focused enquiry follow-up'
      ]
    },
    '3D Modeling': {
      why: 'Interactive 3D visuals let customers inspect your product or space from every angle before buying, reducing hesitation.',
      features: [
        'Realistic materials, lighting, and proportions',
        'Interactive web-ready 3D product views',
        'High-resolution visuals for web and presentations'
      ]
    }
  };

  function resolveRecommendation(answers) {
    const p = answers.problem || '';
    const s = answers.stage || '';
    const g = answers.goal || '';

    if (p.includes('product or space') || g === 'Present my product visually') {
      return '3D Modeling';
    }
    if (p.includes('difficult to use') || g === 'Improve customer experience') {
      return 'UI/UX Design';
    }
    if (p.includes('Managing orders or daily work') || g === 'Make work easier') {
      return s.includes('Starting') ? 'App Development' : 'Custom Software Development';
    }
    if (p.includes('cannot find') || p.includes('enquiries or sales') || g === 'Reach more customers') {
      return s.includes('Starting') ? 'Web Development' : 'Digital Marketing';
    }
    if (s.includes('needs improvement')) {
      return 'UI/UX Design';
    }
    return 'Web Development';
  }

  function initSolutionFinder() {
    const stepLabel = document.getElementById('sfStepLabel');
    const dotsEl = document.getElementById('sfStepDots');
    const qTitle = document.getElementById('sfQuestionTitle');
    const optionsEl = document.getElementById('sfOptions');
    const backBtn = document.getElementById('sfBackBtn');
    const restartBtn = document.getElementById('sfRestartBtn');
    const recTitle = document.getElementById('sfRecTitle');
    const recWhy = document.getElementById('sfRecWhy');
    const recFeatures = document.getElementById('sfRecFeatures');
    const ctaLink = document.getElementById('sfCtaLink');

    if (!qTitle || !optionsEl || !recTitle) return;

    let step = 0;
    const answers = { problem: null, stage: null, goal: null };

    function updateRecommendation() {
      const serviceName = resolveRecommendation(answers);
      const data = RECOMMENDATIONS[serviceName];
      recTitle.textContent = serviceName;
      if (recWhy) recWhy.textContent = data.why;
      if (recFeatures) {
        recFeatures.innerHTML = data.features.map((f) => `<li>${f}</li>`).join('');
      }
      if (ctaLink) {
        const params = new URLSearchParams();
        params.set('service', serviceName);
        if (answers.problem) params.set('problem', answers.problem);
        if (answers.stage) params.set('stage', answers.stage);
        if (answers.goal) params.set('goal', answers.goal);
        ctaLink.href = `/contact?${params.toString()}`;
      }
    }

    function renderStep() {
      const q = QUESTIONS[step];
      if (stepLabel) stepLabel.textContent = `Question ${step + 1} of ${QUESTIONS.length}`;
      if (dotsEl) {
        Array.from(dotsEl.children).forEach((dot, i) => {
          dot.classList.toggle('is-active', i <= step);
        });
      }
      qTitle.textContent = q.title;
      if (backBtn) backBtn.disabled = step === 0;

      const frag = document.createDocumentFragment();
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sf-option-btn';
        const isSelected = answers[q.id] === opt;
        btn.classList.toggle('is-selected', isSelected);
        btn.setAttribute('aria-pressed', String(isSelected));
        btn.innerHTML = `<span>${opt}</span><span aria-hidden="true">&rarr;</span>`;
        btn.addEventListener('click', () => {
          answers[q.id] = opt;
          updateRecommendation();
          if (step < QUESTIONS.length - 1) {
            step += 1;
          }
          renderStep();
        });
        frag.appendChild(btn);
      });
      optionsEl.replaceChildren(frag);
      updateRecommendation();
    }

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (step > 0) {
          step -= 1;
          renderStep();
        }
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        step = 0;
        answers.problem = null;
        answers.stage = null;
        answers.goal = null;
        renderStep();
      });
    }

    renderStep();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSolutionFinder);
  } else {
    initSolutionFinder();
  }
})();
