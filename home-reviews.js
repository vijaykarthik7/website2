/**
 * HOME CLIENT REVIEWS — ORBITAL RING CAROUSEL (ALL 16 VERIFIED REVIEWS)
 * Displays a 5-slot rotating orbital ring cycling smoothly across all 16 verified
 * TechBehemoths & Google reviews, plus Prev/Next controls and a complete 16-review
 * selector strip. Drives 7s SVG stroke progress bar, pauses on hover/hidden,
 * and respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  const REVIEWS = [
    {
      name: 'A.Pranav Yogidh',
      shortLabel: 'A.Pranav Yogidh',
      initials: 'PY',
      role: 'Pearl Housing · TechBehemoths (24 Nov 2026)',
      service: 'Web Development & SEO',
      quote:
        'We had a great experience working with Riyadvi Software Technologies Pvt. Ltd. for our Pearl Housing website development project. Their team understood our business requirements and transformed our ideas into a professional and user-friendly website that represents our brand and services effectively. The website features a modern design, well-organized content, smooth navigation, and a responsive layout that works seamlessly across different devices. We particularly appreciate the way they presented our residential and commercial projects, construction services, and company information in a clear and engaging manner. The team demonstrated creativity, technical expertise, attention to detail, and a professional approach throughout the project. Their communication, support, and willingness to understand our requirements made the overall development experience smooth and satisfactory. We are happy with the final outcome and appreciate Riyadvi Software Technologies for delivering a website that strengthens our online presence. We would highly recommend their website design and development services to other businesses.'
    },
    {
      name: 'Shiva srk',
      shortLabel: 'Shiva srk (Maple)',
      initials: 'SS',
      role: 'Owner, Maple Building Demolition · TechBehemoths (27 Nov 2026)',
      service: 'SMM & Digital Marketing',
      quote:
        'We had a great experience working with Riyadvi Software Technologies Pvt. Ltd. for our social media and digital marketing requirements. Their team created engaging promotional content, managed our social media presence, and executed effective advertising campaigns. We appreciate their creative ideas, consistent communication, and dedicated efforts in increasing our brand visibility and generating business enquiries. Highly recommended for professional digital marketing services!'
    },
    {
      name: 'Shiva srk',
      shortLabel: 'Shiva srk (SRK)',
      initials: 'SE',
      role: 'Owner, SRK Enterprises · TechBehemoths (27 Nov 2026)',
      service: 'Digital Marketing & B2B Lead Gen',
      quote:
        'We had a great experience working with Riyadvi Software Technologies Pvt. Ltd. for our digital marketing requirements. Their team handled our social media promotions and marketing activities with creativity and professionalism. We appreciate their consistent support, strategic approach, and dedication to improving our online visibility and reaching potential customers. Highly recommended for reliable digital marketing services!'
    },
    {
      name: 'YOGESH S',
      shortLabel: 'YOGESH S',
      initials: 'YS',
      role: 'Iniva Return Gifts & Jute Bags · TechBehemoths (25 Nov 2026)',
      service: 'Digital Strategy & Marketing',
      quote:
        'We had a great experience working with Riyadvi Software Technologies Pvt. Ltd. for our social media marketing requirements. Their team created attractive promotional content, engaging videos, and managed our social media presence professionally. We appreciate their creativity, consistent support, and dedication to improving our brand visibility and online reach. Highly recommended for reliable digital marketing services!'
    },
    {
      name: 'Rajeswari Bhoopathy',
      shortLabel: 'Rajeswari Bhoopathy',
      initials: 'RB',
      role: 'Haso Technology - CRM Software · TechBehemoths (24 Nov 2026)',
      service: 'SMM, PPC & Lead Gen',
      quote:
        'We had a great experience working with Riyadvi Software Technologies Pvt. Ltd. for our social media marketing and digital marketing requirements. Their team demonstrated a clear understanding of our business goals and helped strengthen our online presence through creative content and effective marketing strategies. The team maintained good communication, responded to our requirements promptly, and showed dedication throughout our engagement. Their efforts helped us improve our brand visibility and reach a wider audience. We are happy with their overall support and would highly recommend Riyadvi Software Technologies to businesses looking for reliable social media marketing and digital marketing solutions.'
    },
    {
      name: 'Murugesan',
      shortLabel: 'Murugesan',
      initials: 'MG',
      role: 'Owner, Turfon24 · TechBehemoths (24 Nov 2026)',
      service: 'Web Development',
      quote:
        'We had a great experience working with Riyadvi Software Technologies Pvt. Ltd. for the development of our TurfOn24 website. The website features an attractive design, smooth navigation, responsive functionality, and a well-structured layout that makes it easy for customers to explore our services and turf booking information. We particularly appreciate their creative approach, technical expertise, attention to detail, and commitment to delivering a solution that aligns with our business needs. The team maintained good communication throughout the project and was supportive in incorporating our feedback and requirements. We are pleased with the overall website and the professional service provided by Riyadvi Software Technologies. We would highly recommend them to businesses looking for reliable, creative, and quality website development services.'
    },
    {
      name: 'Vara Lakshmi',
      shortLabel: 'Vara Lakshmi',
      initials: 'VL',
      role: 'Sivam Physio Care Center · TechBehemoths (24 Nov 2026)',
      service: 'SMM, PPC & Lead Gen',
      quote:
        'Working with Riyadvi Software Technologies Pvt. Ltd. has been a great experience. Their team took the time to understand our business objectives and developed effective digital marketing strategies to improve our online presence and reach the right audience. We appreciate their professional approach to managing advertising campaigns, creating engaging marketing content, and implementing targeted promotional strategies. Their efforts towards improving brand visibility, attracting potential customers, and generating quality business enquiries have been valuable to our business. The team is creative, responsive, and dedicated to delivering results. Their consistent communication, strategic planning, and commitment to our marketing goals made the entire experience smooth and satisfactory. We highly recommend Riyadvi Software Technologies to businesses looking for reliable digital marketing services and effective online growth strategies.'
    },
    {
      name: 'Guru Kettavan',
      shortLabel: 'Guru Kettavan',
      initials: 'GK',
      role: 'Cube Dental Equipment · TechBehemoths (24 Nov 2026)',
      service: 'Web Development',
      quote:
        'We had a wonderful experience working with Riyadvi Software Technologies Pvt. Ltd. for our website development requirements. Their team delivered a professional, modern, and visually appealing website with a strong focus on user experience, functionality, and performance. The website is well-structured, easy to navigate, mobile-friendly, and effectively represents our brand online. We truly appreciate their creativity, technical expertise, attention to detail, and commitment to understanding our requirements. The entire development process was smooth, and the team was supportive and responsive throughout the project. We are very happy with the final outcome and would highly recommend Riyadvi Software Technologies to businesses looking for reliable and high-quality web development services.'
    },
    {
      name: 'Aadvi Signature',
      shortLabel: 'Aadvi Signature',
      initials: 'AS',
      role: 'IFORU Garments · TechBehemoths (24 Nov 2026)',
      service: 'SMM & Digital Marketing',
      quote:
        "We had an excellent experience working with Riyadvi Software Technologies Pvt. Ltd. for our social media marketing requirements. Their team consistently delivered creative and engaging content that helped strengthen our brand's online presence. From designing attractive social media posts and promotional videos to managing our profiles, maintaining regular updates, and implementing effective audience growth strategies, everything was handled professionally. We particularly appreciate their creativity, dedication, consistent communication, and attention to detail. Their strategic approach to social media management helped improve our brand visibility and audience engagement. We are happy with their services and would highly recommend Riyadvi Software Technologies to businesses looking for reliable and creative social media marketing solutions."
    },
    {
      name: 'Shanthi Sathiaseelan',
      shortLabel: 'Shanthi Sathiaseelan',
      initials: 'SH',
      role: 'D Fitness · TechBehemoths (24 Nov 2026)',
      service: 'Web Development',
      quote:
        'We had a positive experience working with Riyadvi Software Technologies Pvt. Ltd. for our website development project. Their team demonstrated a strong understanding of our requirements and transformed our ideas into a well-designed, professional website. The website features a modern layout, attractive design elements, smooth navigation, and responsive functionality across different devices. We particularly appreciate their attention to detail, creative approach, technical knowledge, and willingness to incorporate our feedback throughout the development process. We would definitely recommend Riyadvi Software Technologies to businesses looking for professional, reliable, and innovative website development services.'
    },
    {
      name: 'VIJAY KARTHIKEYAN U',
      shortLabel: 'Vijay Karthikeyan U',
      initials: 'VK',
      role: 'Verified Client · TechBehemoths (23 Nov 2026)',
      service: 'Web Development',
      quote:
        "Riyadvi Software Technologies Pvt. Ltd. delivered an excellent website with a modern design, smooth navigation, and a user-friendly experience and was a great experience. Their team understood our requirements and delivered a professional, user-friendly website that effectively represents our physiotherapy and healthcare services. We were impressed with their creative approach, attention to detail, responsive design, and commitment to delivering a smooth user experience across devices. The team was supportive throughout the development process and ensured the website aligned with our business needs. We appreciate Riyadvi's dedication, technical expertise, and timely support. We would recommend their web development services to businesses looking for reliable and professional digital solutions."
    },
    {
      name: 'Kavita Sathiaseelan',
      shortLabel: 'Kavita Sathiaseelan',
      initials: 'KS',
      role: 'Verified Client · TechBehemoths (23 Nov 2026)',
      service: 'Web Design & Development',
      quote:
        'We are very satisfied with the website developed by Riyadvi Software Technologies Pvt. Ltd. Their team did an excellent job creating a modern, attractive, and functional website that meets our expectations. The overall design is clean and professional, with smooth navigation and a seamless browsing experience across desktop and mobile devices. We particularly appreciate their understanding of our vision, creative suggestions, and attention to every detail throughout the project. The team maintained good communication, responded promptly to our feedback, and ensured the final website reflected our brand identity. It was a pleasure working with them, and we would gladly recommend Riyadvi Software Technologies for professional website design and development services.'
    },
    {
      name: 'Kavita',
      shortLabel: 'Kavita',
      initials: 'KV',
      role: 'Verified Client · TechBehemoths (09 Oct 2025)',
      service: 'WordPress & WooCommerce',
      quote:
        "We partnered with Riyadvi for our WooCommerce website revamp, and the results were impressive. The site's performance, user experience, and security improved significantly. Their team was professional, proactive, and technically sound — a reliable partner for long-term collaboration."
    },
    {
      name: 'Deva Kumar',
      shortLabel: 'Deva Kumar',
      initials: 'DK',
      role: 'Founder-CEO, Riyadvi Software Technologies Pvt. Ltd. · TechBehemoths (30 Sep 2025)',
      service: 'Web, Mobile & Marketing',
      quote:
        'Working with Riyadvi Software Technologies has been a highly positive experience. The team demonstrates professionalism, creativity, and a strong commitment to delivering results. They take the time to understand business needs and provide tailored solutions that align perfectly with project goals. Their expertise spans across web development, mobile applications, e-commerce, and digital marketing, making them a versatile partner for businesses of all sizes. Throughout our collaboration, I found the team to be proactive in communication, transparent in processes, and highly responsive to feedback, which ensured projects were delivered on time and within scope. One of the standout aspects of Riyadvi is their ability to balance technical excellence with user-friendly design. They focus not just on building functional products but also on creating solutions that add measurable value to clients. Their digital marketing services, including SEO, social media management, and lead generation, have also proven effective in enhancing online visibility and driving growth. I would strongly recommend Riyadvi Software Technologies Pvt Ltd to startups, SMEs, and enterprises looking for a reliable technology partner. Their dedication, problem-solving skills, and customer-centric approach make them a trusted choice for long-term collaboration.'
    },
    {
      name: 'geetha lakshmi selvaraj',
      shortLabel: 'Geetha Lakshmi',
      initials: 'GL',
      role: 'Verified Client · Google Reviews (14 Dec 2026)',
      service: 'Web Development',
      quote:
        'Best website development company.. they always focus on 100 percentage customer satisfaction. Good service.'
    },
    {
      name: 'Paramaguru Sriram (Guru)',
      shortLabel: 'Paramaguru Sriram',
      initials: 'PS',
      role: 'Verified Client · Google Reviews (14 Dec 2022)',
      service: 'AR / VR & App Design',
      quote:
        'Strongly recommend Riyadvi Software Technology. They are providing good application design, support and they have very skilled employees who familiar with AR & VR'
    }
  ];

  const ORBIT_SLOTS = 5;
  const STEP_DEG = 360 / ORBIT_SLOTS; // 72deg per visible slot
  const DURATION_MS = 7000;
  const FADE_MS = 260;

  function wrapIdx(i) {
    return ((i % REVIEWS.length) + REVIEWS.length) % REVIEWS.length;
  }

  function initOrbitalReviews() {
    const section = document.getElementById('homeReviews');
    const hoverZone = document.getElementById('hrHoverZone');
    const orbitRing = document.getElementById('hrOrbitRing');
    const progressCircle = document.getElementById('hrOrbitProgress');
    const quoteStage = document.getElementById('hrQuoteStage');
    const quoteText = document.getElementById('hrQuoteText');
    const authorName = document.getElementById('hrAuthorName');
    const authorMeta = document.getElementById('hrAuthorMeta');
    const serviceTag = document.getElementById('hrServiceTag');
    const sampleFlag = document.getElementById('hrSampleFlag');
    const prevBtn = document.getElementById('hrPrevBtn');
    const nextBtn = document.getElementById('hrNextBtn');
    const navCounter = document.getElementById('hrNavCounter');
    const directoryList = document.getElementById('hrDirectoryList');

    if (!section || !orbitRing || !quoteText) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeIdx = 0;
    let activeSlot = 0;
    let ringAngleDeg = 0;
    let elapsedMs = 0;
    let lastTs = null;
    let inView = false;
    let hovered = false;
    let rafId = null;
    let fadeTimer = null;
    const slotButtons = [];
    const slotReviewIdx = new Array(ORBIT_SLOTS).fill(0);
    const directoryButtons = [];

    function setProgress(ratio) {
      if (!progressCircle) return;
      if (reducedMotion) {
        progressCircle.style.strokeDashoffset = '1000';
        return;
      }
      const clamped = Math.max(0, Math.min(1, ratio));
      progressCircle.style.strokeDashoffset = (1000 * (1 - clamped)).toFixed(2);
    }

    function applyReviewContent(item, idx) {
      quoteText.textContent = '\u201C' + item.quote + '\u201D';
      quoteText.classList.toggle('is-long', item.quote.length > 420);
      quoteText.classList.toggle('is-xl', item.quote.length > 750);
      if (authorName) authorName.textContent = item.name;
      if (authorMeta) authorMeta.textContent = item.role;
      if (serviceTag) serviceTag.textContent = item.service;
      if (sampleFlag) sampleFlag.hidden = true;
      if (navCounter) {
        navCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(REVIEWS.length).padStart(2, '0')}`;
      }
    }

    function syncOrbitSlots(targetIdx, targetSlot) {
      // Map the 5 visible ring slots around the active slot so adjacent slots hold
      // the previous/next reviews in the complete 16-review cycle.
      for (let s = 0; s < ORBIT_SLOTS; s++) {
        let rel = s - targetSlot;
        while (rel > 2) rel -= ORBIT_SLOTS;
        while (rel < -2) rel += ORBIT_SLOTS;
        const rIdx = wrapIdx(targetIdx + rel);
        slotReviewIdx[s] = rIdx;
        const rev = REVIEWS[rIdx];
        const btn = slotButtons[s];
        btn.textContent = rev.initials;
        btn.setAttribute('aria-label', `${rev.name} — ${rev.service}`);
        btn.setAttribute('aria-selected', String(s === targetSlot));
      }
    }

    function selectReview(nextIdx, animate, preferredSlot) {
      const target = wrapIdx(nextIdx);
      const prevIdx = activeIdx;
      const forward = wrapIdx(target - prevIdx) <= REVIEWS.length / 2;

      if (typeof preferredSlot === 'number') {
        activeSlot = preferredSlot;
      } else if (target !== prevIdx) {
        activeSlot = (activeSlot + (forward ? 1 : -1) + ORBIT_SLOTS) % ORBIT_SLOTS;
      }
      activeIdx = target;
      elapsedMs = 0;
      setProgress(0);

      // Rotate ring shortest-path so activeSlot lands at 3 o'clock (0deg)
      const targetMod = (((-activeSlot * STEP_DEG) % 360) + 360) % 360;
      const currentMod = ((ringAngleDeg % 360) + 360) % 360;
      let delta = targetMod - currentMod;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      ringAngleDeg += delta;

      orbitRing.style.setProperty('--hr-ring-rot', `${ringAngleDeg}deg`);
      syncOrbitSlots(activeIdx, activeSlot);

      directoryButtons.forEach((btn, idx) => {
        const isCurrent = idx === activeIdx;
        btn.setAttribute('aria-selected', String(isCurrent));
        btn.classList.toggle('is-active', isCurrent);
      });

      const item = REVIEWS[target];
      if (!animate || reducedMotion || !quoteStage) {
        if (quoteStage) quoteStage.classList.remove('is-changing');
        applyReviewContent(item, target);
        return;
      }

      if (fadeTimer) clearTimeout(fadeTimer);
      quoteStage.classList.add('is-changing');
      fadeTimer = window.setTimeout(() => {
        fadeTimer = null;
        applyReviewContent(item, target);
        quoteStage.classList.remove('is-changing');
      }, FADE_MS);
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTs = null;
    }

    function isAutoRunning() {
      return !reducedMotion && inView && !hovered && !document.hidden;
    }

    function tick(now) {
      if (!isAutoRunning()) {
        stopLoop();
        return;
      }
      if (lastTs === null) lastTs = now;
      const dt = Math.min(120, Math.max(0, now - lastTs));
      lastTs = now;
      elapsedMs += dt;
      setProgress(elapsedMs / DURATION_MS);

      if (elapsedMs >= DURATION_MS) {
        selectReview(activeIdx + 1, true);
      }
      rafId = requestAnimationFrame(tick);
    }

    function syncLoop() {
      if (isAutoRunning()) {
        if (rafId === null) {
          lastTs = null;
          rafId = requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    }

    // Build 5 evenly spaced avatar tab slots around the orbital ring
    const frag = document.createDocumentFragment();
    for (let s = 0; s < ORBIT_SLOTS; s++) {
      const arm = document.createElement('div');
      arm.className = 'hr-orbit-arm';
      arm.style.setProperty('--hr-base-deg', `${s * STEP_DEG}deg`);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hr-avatar-btn';
      btn.setAttribute('role', 'tab');

      btn.addEventListener('click', () => {
        const targetReview = slotReviewIdx[s];
        if (targetReview !== activeIdx) {
          selectReview(targetReview, true, s);
        } else {
          elapsedMs = 0;
          setProgress(0);
        }
        syncLoop();
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          selectReview(activeIdx + 1, true);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          selectReview(activeIdx - 1, true);
        }
      });

      slotButtons.push(btn);
      arm.appendChild(btn);
      frag.appendChild(arm);
    }
    orbitRing.replaceChildren(frag);

    // Build complete 16-review selector directory strip
    if (directoryList) {
      const dFrag = document.createDocumentFragment();
      REVIEWS.forEach((rev, idx) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'hr-dir-pill';
        pill.setAttribute('role', 'tab');
        pill.setAttribute('aria-selected', String(idx === 0));
        pill.innerHTML = `<span class="hr-dir-num">${String(idx + 1).padStart(2, '0')}</span><span class="hr-dir-name"></span>`;
        pill.querySelector('.hr-dir-name').textContent = rev.shortLabel || rev.name;

        pill.addEventListener('click', () => {
          if (idx !== activeIdx) {
            selectReview(idx, true);
          } else {
            elapsedMs = 0;
            setProgress(0);
          }
          syncLoop();
        });

        directoryButtons.push(pill);
        dFrag.appendChild(pill);
      });
      directoryList.replaceChildren(dFrag);
    }

    const onPrev = () => {
      selectReview(activeIdx - 1, true);
      syncLoop();
    };
    const onNext = () => {
      selectReview(activeIdx + 1, true);
      syncLoop();
    };
    if (prevBtn) prevBtn.addEventListener('click', onPrev);
    if (nextBtn) nextBtn.addEventListener('click', onNext);

    const onEnter = () => {
      hovered = true;
      syncLoop();
    };
    const onLeave = () => {
      hovered = false;
      syncLoop();
    };

    const hoverTarget = hoverZone || section;
    hoverTarget.addEventListener('mouseenter', onEnter);
    hoverTarget.addEventListener('mouseleave', onLeave);
    if (directoryList) {
      directoryList.addEventListener('mouseenter', onEnter);
      directoryList.addEventListener('mouseleave', onLeave);
    }
    document.addEventListener('visibilitychange', syncLoop);

    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
            syncLoop();
          });
        },
        { threshold: 0.15 }
      );
      io.observe(section);
    } else {
      inView = true;
    }

    selectReview(0, false, 0);
    syncLoop();

    window.addEventListener(
      'pagehide',
      () => {
        stopLoop();
        if (fadeTimer) clearTimeout(fadeTimer);
        if (io) io.disconnect();
        if (prevBtn) prevBtn.removeEventListener('click', onPrev);
        if (nextBtn) nextBtn.removeEventListener('click', onNext);
        hoverTarget.removeEventListener('mouseenter', onEnter);
        hoverTarget.removeEventListener('mouseleave', onLeave);
        if (directoryList) {
          directoryList.removeEventListener('mouseenter', onEnter);
          directoryList.removeEventListener('mouseleave', onLeave);
        }
        document.removeEventListener('visibilitychange', syncLoop);
      },
      { once: true }
    );
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOrbitalReviews);
  } else {
    initOrbitalReviews();
  }
})();
