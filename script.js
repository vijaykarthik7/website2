/**
 * RIYADVI SOFTWARE TECHNOLOGIES — Core Application Engine
 * Combines 150-Frame 3D Proximity Tracking, Particle Preloader,
 * Interactive Guardian System, Project Estimator & AI Assistant.
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================================
  // 1. Web Audio Synthesizer (Cybernetic Micro-Haptics & SFX)
  // =========================================================================
  const AudioEngine = {
    ctx: null,
    init() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.ctx = new AudioContext();
        }
      }
    },
    playBeep(freq = 880, type = 'sine', duration = 0.08, gainVal = 0.04) {
      try {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
      } catch (e) { }
    },
    playScanHum() {
      try {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(380, this.ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.03, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.38);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.38);
      } catch (e) { }
    }
  };

  // =========================================================================
  // 1B. Lenis Smooth Inertial Scroll Physics & Card Stacking Integration
  // =========================================================================
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    const isAwardsFlythrough = document.body.classList.contains('awards-flythrough-page');
    lenis = new Lenis({
      duration: isAwardsFlythrough ? 1.55 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: isAwardsFlythrough ? 0.72 : 1,
      touchMultiplier: isAwardsFlythrough ? 1.05 : 1.5,
    });

    if (typeof ScrollTrigger !== 'undefined' && typeof gsap !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    // Smooth navigation anchor scrolling
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: 0, duration: 1.4 });
          }
        }
      });
    });

    window.lenis = lenis;
  }

  // =========================================================================
  // 1C. Flow Art Story Scroll Animation (Disabled for clean natural scrolling)
  // =========================================================================


  // =========================================================================
  // 2. Preloader Animation (1.5s Gold Particle & Emblem Sequence)
  // =========================================================================
  const preloader = document.getElementById('riyadviPreloader');
  const preloaderCanvas = document.getElementById('preloaderCanvas');
  const preloaderBar = document.getElementById('preloaderBar');

  if (preloader) {
    const isSubpage = document.body.classList.contains('multipage-body') && (document.body.dataset.page || '') !== 'home';
    const preloaderSeen = (() => { try { return sessionStorage.getItem('riyadvi_preloader_seen') === '1'; } catch (e) { return false; } })();
    if (isSubpage || preloaderSeen) {
      preloader.classList.add('preloader-hidden');
      preloader.style.display = 'none';
    } else if (preloaderCanvas) {
      try { sessionStorage.setItem('riyadvi_preloader_seen', '1'); } catch (e) { }
      const pCtx = preloaderCanvas.getContext('2d');
      let pWidth = (preloaderCanvas.width = window.innerWidth);
      let pHeight = (preloaderCanvas.height = window.innerHeight);

      window.addEventListener('resize', () => {
        pWidth = preloaderCanvas.width = window.innerWidth;
        pHeight = preloaderCanvas.height = window.innerHeight;
      });

      const particles = [];
      const NUM_PARTICLES = 50;
      const centerX = pWidth / 2;
      const centerY = pHeight / 2;

      for (let i = 0; i < NUM_PARTICLES; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 120 + Math.random() * (Math.min(pWidth, pHeight) * 0.4);
        particles.push({
          x: centerX + Math.cos(angle) * dist,
          y: centerY + Math.sin(angle) * dist,
          targetX: centerX,
          targetY: centerY,
          size: Math.random() * 2 + 1,
          speed: 0.02 + Math.random() * 0.03,
          alpha: Math.random() * 0.7 + 0.3
        });
      }

      let pAnimId;
      function animatePreloaderParticles() {
        if (!pCtx) return;
        pCtx.clearRect(0, 0, pWidth, pHeight);

        particles.forEach((p) => {
          p.x += (p.targetX - p.x) * p.speed;
          p.y += (p.targetY - p.y) * p.speed;

          pCtx.beginPath();
          p.x !== undefined && pCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          pCtx.fillStyle = `rgba(244, 211, 107, ${p.alpha})`;
          pCtx.shadowBlur = 8;
          pCtx.shadowColor = '#D4AF37';
          pCtx.fill();
        });

        pAnimId = requestAnimationFrame(animatePreloaderParticles);
      }
      animatePreloaderParticles();

      // Trigger progress bar
      setTimeout(() => {
        if (preloaderBar) preloaderBar.style.width = '100%';
      }, 50);

      let preloaderDismissed = false;
      function dismissPreloader() {
        if (preloaderDismissed) return;
        preloaderDismissed = true;
        cancelAnimationFrame(pAnimId);
        preloader.classList.add('preloader-hidden');
        try { AudioEngine.playBeep(980, 'sine', 0.12, 0.02); } catch (e) { }
      }

      // Dismiss early on window load (400ms) or at 800ms max for instant perceived speed
      window.addEventListener('load', () => {
        setTimeout(dismissPreloader, 400);
      });
      setTimeout(dismissPreloader, 800);
    } else {
      preloader.classList.add('preloader-hidden');
    }
  }

  // =========================================================================
  // 3. VideoHero Scroll-Bound Canvas Animation Engine
  //    Scrub-controls 175 cinema frames of human & robot hand reaching and touching.
  //    Locked strictly within heroScrollContainer, completing at About Us section.
  // =========================================================================
  const canvas = document.getElementById('videoHeroCanvas');
  const heroSection = document.getElementById('home');
  const aboutSection = document.getElementById('about');
  const videoHeroStage = document.getElementById('videoHeroStage');
  const videoHeroAmbient = document.getElementById('videoHeroAmbient');
  const scrollDownHint = document.getElementById('scrollDownHint');
  const heroEditorialCenter = document.getElementById('heroEditorialCenter');
  const heroTypographyLayer = document.getElementById('heroTypographyLayer');
  const heroLeftColumn = document.getElementById('heroLeftColumn');
  const heroRightColumn = document.getElementById('heroRightColumn');

  if (canvas && (heroSection || aboutSection)) {
    const ctx = canvas.getContext('2d');
    const isAboutOnly = Boolean(aboutSection && !heroSection);
    const TOTAL_FRAMES = isAboutOnly ? 191 : 175;
    const frames = new Array(TOTAL_FRAMES + 1);
    const isLoaded = new Array(TOTAL_FRAMES + 1).fill(false);

    let targetFrame = 1;
    let currentFrame = 1;
    let renderedFrame = -1;
    let hasPlayedTouchChime = false;

    function getFrameSrc(index) {
      const num = String(index).padStart(3, '0');
      if (isAboutOnly) {
        return `/assets/fall/ezgif-frame-${num}.webp`;
      }
      return `/assets/HeroAbout/VideoHero_frames/frame_${num}.webp`;
    }

    function getFallbackFrameSrc(index) {
      const num = String(index).padStart(3, '0');
      if (isAboutOnly) {
        return `/assets/fall/ezgif-frame-${num}.webp`;
      }
      return `/assets/HeroAbout/VideoHero_frames/frame_${num}.png`;
    }

    function resizeCanvas() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      renderedFrame = -1;
      render();
    }

    function getNearestLoadedImage(targetIdx) {
      const rounded = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(targetIdx)));
      if (isLoaded[rounded] && frames[rounded]) return frames[rounded];
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const left = rounded - offset;
        if (left >= 1 && isLoaded[left] && frames[left]) return frames[left];
        const right = rounded + offset;
        if (right <= TOTAL_FRAMES && isLoaded[right] && frames[right]) return frames[right];
      }
      return frames[1] || null;
    }

    function render() {
      const frameIdx = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(currentFrame)));
      const img = getNearestLoadedImage(frameIdx);
      if (!ctx || !img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      // Identify portrait or narrow viewports (e.g. mobile, portrait tablets) — Home robotic-hands sequence fits width
      const isNarrowOrPortrait = !isAboutOnly && ((cw / ch) < (iw / ih) * 0.92 || window.innerWidth <= 900);

      let nw, nh, cx, cy;
      if (isNarrowOrPortrait) {
        // Fit 100% of the image width inside the viewport so BOTH human hand (left) and robot hand (right) fit completely inside the frame
        const r = cw / iw;
        nw = Math.round(cw);
        nh = Math.round(ih * r);
        cx = 0;
        // Position hands in the focal area with tight, balanced spacing between CTA and timeline
        cy = Math.round(ch * 0.47 - nh * 0.5);
      } else {
        // Aspect ratio cover scale to immerse the viewport
        const r = Math.max(cw / iw, ch / ih);
        nw = Math.round(iw * r);
        nh = Math.round(ih * r);
        cx = Math.round((cw - nw) * 0.5);
        cy = isAboutOnly
          ? Math.round((ch - nh) * 0.5)
          : Math.round((ch - nh) * 0.5 + Math.min(45, Math.max(0, (nh - ch) * 0.28)));
      }

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, 0, 0, iw, ih, cx, cy, nw, nh);
      renderedFrame = frameIdx;
    }

    function loadFrame(idx, onComplete) {
      if (frames[idx] && isLoaded[idx]) {
        if (onComplete) onComplete(frames[idx]);
        return;
      }
      const img = new Image();
      img.onload = () => {
        frames[idx] = img;
        isLoaded[idx] = true;
        if (onComplete) onComplete(img);
        if (Math.round(currentFrame) === idx || renderedFrame === -1) {
          render();
        }
      };
      img.onerror = () => {
        if (isAboutOnly) return;
        const fallback = new Image();
        fallback.onload = () => {
          frames[idx] = fallback;
          isLoaded[idx] = true;
          if (onComplete) onComplete(fallback);
          if (Math.round(currentFrame) === idx || renderedFrame === -1) {
            render();
          }
        };
        fallback.src = getFallbackFrameSrc(idx);
      };
      img.src = getFrameSrc(idx);
    }

    // Step 1: Immediately load and render Frame 1 (Zero lag on page load)
    loadFrame(1, () => {
      render();
    });

    // Step 1B: On Home robotic-hands sequence, preload peak connection frame 105 immediately
    if (!isAboutOnly) {
      loadFrame(105);
    }

    // Step 2: Progressive keyframe stride across the full sequence
    const keyframes = isAboutOnly
      ? [16, 32, 48, 64, 80, 96, 112, 128, 144, 160, 176, 191]
      : [15, 30, 45, 60, 75, 80, 85, 90, 95, 100, 105, 115, 125, 135, 145, 155, 165, 175];
    keyframes.forEach(k => loadFrame(k));

    // Step 3: Stream all remaining frames progressively in background without skipping
    let nextIdxToLoad = 2;
    function loadNextBatch() {
      let count = 0;
      while (nextIdxToLoad <= TOTAL_FRAMES && count < 6) {
        if (!frames[nextIdxToLoad]) {
          loadFrame(nextIdxToLoad);
          count++;
        }
        nextIdxToLoad += 1;
      }
      if (nextIdxToLoad <= TOTAL_FRAMES) {
        setTimeout(loadNextBatch, 25);
      }
    }
    setTimeout(loadNextBatch, 60);

    // Scroll progress smoothly spans the entire Home page through #homeCta (or About Us on combined pages)
    const homeOverviewSection = document.getElementById('homeCta') || document.getElementById('industryFocus') || document.getElementById('homeOverview') || document.getElementById('customerSatisfaction');

    function updateScrollProgress(forcedProgress) {
      let progress;
      if (typeof forcedProgress === 'number') {
        progress = Math.max(0, Math.min(1, forcedProgress));
      } else if (aboutSection && heroSection) {
        const startY = 0;
        const totalDist = (aboutSection.offsetTop + aboutSection.offsetHeight) - window.innerHeight * 0.95;
        const currentY = window.scrollY || window.pageYOffset || 0;
        progress = Math.max(0, Math.min(1, (currentY - startY) / Math.max(1, totalDist - startY)));
      } else if (aboutSection) {
        const whoWeAreEl = document.getElementById('whoWeAre');
        const startTop = whoWeAreEl ? whoWeAreEl.offsetTop : aboutSection.offsetTop;
        const endBottom = aboutSection.offsetTop + aboutSection.offsetHeight;
        const totalDist = Math.max(1, (endBottom - startTop) - window.innerHeight * 0.9);
        const currentY = Math.max(0, (window.scrollY || window.pageYOffset || 0) - startTop);
        progress = Math.max(0, Math.min(1, currentY / totalDist));
      } else {
        const endEl = homeOverviewSection || heroSection;
        const currentY = window.scrollY || window.pageYOffset || 0;
        const totalDist = Math.max(1, (endEl.offsetTop + endEl.offsetHeight) - window.innerHeight * 0.9);
        progress = Math.max(0, Math.min(1, currentY / totalDist));
      }

      if (isAboutOnly) {
        // Dedicated About page: scrub full assets/fall waterfall sequence (Frames 1 -> 191)
        targetFrame = Math.max(1, Math.min(TOTAL_FRAMES, 1 + progress * (TOTAL_FRAMES - 1)));
      } else if (heroSection && !aboutSection) {
        // Dedicated Home page: scrub full approach, AI/Cloud halo touch, and release (Frames 1 -> TOTAL_FRAMES)
        targetFrame = Math.max(1, Math.min(TOTAL_FRAMES, 1 + progress * (TOTAL_FRAMES - 1)));
      } else {
        const p_split = 0.28;
        let calculatedFrame;
        if (progress <= p_split) {
          const sub = progress / p_split;
          calculatedFrame = 1 + sub * (105 - 1);
        } else {
          const sub = (progress - p_split) / (1 - p_split);
          calculatedFrame = 105 + sub * (TOTAL_FRAMES - 105);
        }
        targetFrame = Math.max(1, Math.min(TOTAL_FRAMES, calculatedFrame));
      }

      // Cue hint fade smoothly when scroll starts past 35px
      const currentScrollY = window.scrollY || window.pageYOffset || 0;
      if (scrollDownHint) {
        if (currentScrollY > 35) {
          scrollDownHint.style.opacity = '0';
          scrollDownHint.style.pointerEvents = 'none';
        } else {
          scrollDownHint.style.opacity = '0.9';
        }
      }

      // Cinematic text fade:
      // Keep Home hero crisp and visible while scrolling down naturally; keep fade on Hero+About combined view
      const isHomeOnly = heroSection && !aboutSection;
      const overlayFade = isHomeOnly
        ? 1
        : (progress < 0.02 ? 1 : Math.max(0, 1 - (progress - 0.02) / 0.18));
      const translateY = isHomeOnly ? 0 : -progress * 80;

      if (heroEditorialCenter) {
        heroEditorialCenter.style.opacity = overlayFade.toFixed(2);
        const isMobile = window.innerWidth <= 768;
        heroEditorialCenter.style.transform = isMobile
          ? `translateY(${translateY}px)`
          : `translateX(-50%) translateY(${translateY}px)`;
        heroEditorialCenter.style.pointerEvents = overlayFade < 0.1 ? 'none' : 'auto';
      }
      if (heroTypographyLayer) {
        heroTypographyLayer.style.opacity = overlayFade.toFixed(2);
        heroTypographyLayer.style.transform = `translateY(${translateY}px)`;
        heroTypographyLayer.style.pointerEvents = overlayFade < 0.1 ? 'none' : 'auto';
      }
      if (heroLeftColumn) {
        heroLeftColumn.style.opacity = overlayFade.toFixed(2);
        heroLeftColumn.style.transform = `translateY(${translateY}px)`;
        heroLeftColumn.style.pointerEvents = overlayFade < 0.1 ? 'none' : 'auto';
      }
      if (heroRightColumn) {
        heroRightColumn.style.opacity = overlayFade.toFixed(2);
        heroRightColumn.style.transform = `translateY(${translateY}px)`;
        heroRightColumn.style.pointerEvents = overlayFade < 0.1 ? 'none' : 'auto';
      }

      // Keep VideoHero canvas clear, radiant & visible throughout Hero and About Us
      const vCanvas = document.getElementById('videoHeroCanvas');
      if (vCanvas) {
        vCanvas.style.opacity = '1';
        if (isAboutOnly) {
          vCanvas.style.mixBlendMode = 'normal';
          vCanvas.style.filter = 'brightness(0.95) contrast(1.06) saturate(1.05)';
        } else {
          vCanvas.style.mixBlendMode = 'screen';
          vCanvas.style.filter = 'brightness(1.06) contrast(1.05) saturate(1.1)';
        }
      }

      // Ambient warm golden glow throughout timeline
      if (videoHeroAmbient) {
        if (isAboutOnly) {
          videoHeroAmbient.style.opacity = '0.28';
        } else {
          const ambVal = Math.min(0.95, 0.65 + progress * 0.30);
          videoHeroAmbient.style.opacity = ambVal.toFixed(2);
        }
        videoHeroAmbient.style.transform = 'translate(-50%, -50%) scale(1)';
        videoHeroAmbient.style.background = 'radial-gradient(circle, rgba(248, 225, 154, 0.36) 0%, rgba(212, 175, 55, 0.18) 35%, rgba(56, 189, 248, 0.06) 60%, transparent 75%)';
      }

      // Audio micro-haptic when fingers make full connection touch (Home robotic-hands sequence only)
      if (!isAboutOnly) {
        if (progress >= 0.26 && progress <= 0.35) {
          if (!hasPlayedTouchChime) {
            AudioEngine.playBeep(1120, 'sine', 0.16, 0.03);
            hasPlayedTouchChime = true;
          }
        } else if (progress < 0.20 || progress > 0.45) {
          hasPlayedTouchChime = false;
        }
      }
    }

    // ScrollTrigger: Smoothly animates VideoHero across Hero and/or About Us milestones
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && (heroSection || aboutSection)) {
      gsap.registerPlugin(ScrollTrigger);
      const vhStartEl = heroSection || (isAboutOnly ? (document.getElementById('whoWeAre') || aboutSection) : aboutSection);
      const vhEndEl = aboutSection || (homeOverviewSection ? (document.getElementById('footer') || document.getElementById('finder') || homeOverviewSection) : heroSection);
      const shieldShowcaseEl = document.getElementById('shieldShowcase');

      ScrollTrigger.create({
        trigger: vhStartEl,
        start: "top top",
        endTrigger: vhEndEl,
        end: homeOverviewSection && !aboutSection ? "bottom bottom" : "bottom 95%",
        scrub: 0.18,
        refreshPriority: -1,
        onUpdate: (self) => {
          if (homeOverviewSection && shieldShowcaseEl && !aboutSection) {
            const curY = window.scrollY || window.pageYOffset || 0;
            const shStart = shieldShowcaseEl.getBoundingClientRect().top + curY;
            const shSpan = Math.max(0, shieldShowcaseEl.offsetHeight - window.innerHeight);
            const totalEnd = (vhEndEl.getBoundingClientRect().top + curY + vhEndEl.offsetHeight) - window.innerHeight;
            const playable = Math.max(1, totalEnd - shSpan);
            const effY = curY <= shStart
              ? curY
              : (curY < shStart + shSpan ? shStart : curY - shSpan);
            updateScrollProgress(Math.max(0, Math.min(1, effY / playable)));
          } else {
            updateScrollProgress(self.progress);
          }
        }
      });
      window.addEventListener('load', () => {
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      });

      const vhFadeEl = document.getElementById('footer') || vhEndEl;
      if (aboutSection && heroSection) {
        ScrollTrigger.create({
          trigger: aboutSection,
          start: "bottom 85%",
          end: "bottom 15%",
          scrub: true,
          onUpdate: (self) => {
            if (videoHeroStage) {
              const op = Math.max(0, 1 - self.progress * 1.25);
              videoHeroStage.style.opacity = op.toFixed(2);
              videoHeroStage.style.visibility = op < 0.01 ? 'hidden' : 'visible';
            }
          }
        });
      } else if (vhFadeEl && vhFadeEl.id === 'footer' && !homeOverviewSection) {
        ScrollTrigger.create({
          trigger: vhFadeEl,
          start: "top 95%",
          end: "top 35%",
          scrub: true,
          onUpdate: (self) => {
            if (videoHeroStage) {
              const op = Math.max(0, 1 - self.progress * 1.15);
              videoHeroStage.style.opacity = op.toFixed(2);
              videoHeroStage.style.visibility = op < 0.01 ? 'hidden' : 'visible';
            }
          }
        });
      }
      if (homeOverviewSection && videoHeroStage) {
        videoHeroStage.style.opacity = '1';
        videoHeroStage.style.visibility = 'visible';
      }
    }

    // Direct scroll listener for smooth fallback & Lenis updates
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY || window.pageYOffset || 0;
      if (scrollDownHint) {
        if (currentScrollY > 35) {
          scrollDownHint.style.opacity = '0';
          scrollDownHint.style.pointerEvents = 'none';
        } else {
          scrollDownHint.style.opacity = '0.9';
        }
      }
      if (typeof ScrollTrigger === 'undefined' || ScrollTrigger.getAll().length === 0) {
        updateScrollProgress();
      }
    }, { passive: true });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    updateScrollProgress(0);

    // 60fps/120fps smooth critical damping render loop
    function renderLoop() {
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.02) {
        currentFrame += diff * 0.18; // Buttery-smooth fluid response
        render();
      }
      requestAnimationFrame(renderLoop);
    }
    requestAnimationFrame(renderLoop);
  }

  // =========================================================================
  // 3B. Rocket Launch Scroll-Bound Canvas Animation Engine
  //     Scrub-controls 240 cinema frames of high-velocity rocket ascent & booster separation.
  //     Active across Section 3 (Awards), Section 4 (Trust), and Section 5 (Services).
  // =========================================================================
  const rocketStage = document.getElementById('rocketScrollStage');
  const rocketCanvas = document.getElementById('rocketCanvas');
  const rocketAmbientGlow = document.getElementById('rocketAmbientGlow');
  const rocketTelemetryProgress = document.getElementById('rocketTelemetryProgress');
  const rocketTelemetryPhase = document.getElementById('rocketTelemetryPhase');
  const rocketTelemetryVal = document.getElementById('rocketAltitudeVal');
  const rocketTrajectoryLabel = document.getElementById('rocketTrajectoryLabel');

  const awardsSectionEl = document.getElementById('awards');
  const trustSectionEl = document.getElementById('trust');
  const servicesSectionEl = document.getElementById('services');
  const industriesSectionEl = document.getElementById('industries');
  const rocketStartEl = awardsSectionEl || servicesSectionEl;
  const rocketEndEl = servicesSectionEl || awardsSectionEl;

  if (rocketCanvas && rocketStartEl) {
    const rCtx = rocketCanvas.getContext('2d');
    const TOTAL_ROCKET_FRAMES = 240;
    const rocketFrames = new Array(TOTAL_ROCKET_FRAMES + 1);
    const rocketLoaded = new Array(TOTAL_ROCKET_FRAMES + 1).fill(false);

    let rocketTargetFrame = 1;
    let rocketCurrentFrame = 1;
    let rocketRenderedFrame = -1;
    let hasPlayedBoosterAudio = false;

    function getRocketFrameSrc(index) {
      const num = String(index).padStart(3, '0');
      return `/assets/rocket/ezgif-frame-${num}.jpg`;
    }

    function resizeRocketCanvas() {
      if (!rocketCanvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      rocketCanvas.width = Math.round(w * dpr);
      rocketCanvas.height = Math.round(h * dpr);
      rocketCanvas.style.width = `${w}px`;
      rocketCanvas.style.height = `${h}px`;
      rocketRenderedFrame = -1;
      renderRocket();
    }

    function getNearestRocketImage(targetIdx) {
      const rounded = Math.max(1, Math.min(TOTAL_ROCKET_FRAMES, Math.round(targetIdx)));
      if (rocketLoaded[rounded] && rocketFrames[rounded]) return rocketFrames[rounded];
      for (let offset = 1; offset < TOTAL_ROCKET_FRAMES; offset++) {
        const left = rounded - offset;
        if (left >= 1 && rocketLoaded[left] && rocketFrames[left]) return rocketFrames[left];
        const right = rounded + offset;
        if (right <= TOTAL_ROCKET_FRAMES && rocketLoaded[right] && rocketFrames[right]) return rocketFrames[right];
      }
      return rocketFrames[1] || null;
    }

    function renderRocket() {
      const frameIdx = Math.max(1, Math.min(TOTAL_ROCKET_FRAMES, Math.round(rocketCurrentFrame)));
      const img = getNearestRocketImage(frameIdx);
      if (!rCtx || !img || !img.complete || img.naturalWidth === 0) return;

      const cw = rocketCanvas.width;
      const ch = rocketCanvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      // Aspect ratio cover scale to immerse the entire viewport
      const r = Math.max(cw / iw, ch / ih);
      const nw = iw * r;
      const nh = ih * r;
      const cx = (cw - nw) * 0.5;
      const cy = (ch - nh) * 0.5;

      rCtx.clearRect(0, 0, cw, ch);
      rCtx.drawImage(img, 0, 0, iw, ih, cx, cy, nw, nh);
      rocketRenderedFrame = frameIdx;
    }

    function loadRocketFrame(idx, onComplete) {
      if (rocketFrames[idx] && rocketLoaded[idx]) {
        if (onComplete) onComplete(rocketFrames[idx]);
        return;
      }
      const img = new Image();
      img.onload = () => {
        rocketFrames[idx] = img;
        rocketLoaded[idx] = true;
        if (onComplete) onComplete(img);
        if (Math.round(rocketCurrentFrame) === idx || rocketRenderedFrame === -1) {
          renderRocket();
        }
      };
      img.src = getRocketFrameSrc(idx);
    }

    // Progressive Staged Loader — Lazy loaded when visitor nears Awards/About section
    let rocketLoadingStarted = false;
    function startRocketLoading() {
      if (rocketLoadingStarted) return;
      rocketLoadingStarted = true;

      // Step 1: Immediately load and render Frame 1
      loadRocketFrame(1, () => {
        renderRocket();
      });

      // Step 2: Progressive Keyframe Stride (Loads anchor frames across full scroll arc)
      const isMobileRocket = window.innerWidth <= 768;
      const strideStep = isMobileRocket ? 20 : 15;
      for (let k = strideStep; k <= TOTAL_ROCKET_FRAMES; k += strideStep) {
        loadRocketFrame(k);
      }

      // Step 3: Stream all remaining frames progressively in background
      let nextRocketIdx = 2;
      const rocketStep = isMobileRocket ? 2 : 1;
      function loadNextRocketBatch() {
        let count = 0;
        while (nextRocketIdx <= TOTAL_ROCKET_FRAMES && count < (isMobileRocket ? 4 : 6)) {
          if (!rocketFrames[nextRocketIdx]) {
            loadRocketFrame(nextRocketIdx);
            count++;
          }
          nextRocketIdx += rocketStep;
        }
        if (nextRocketIdx <= TOTAL_ROCKET_FRAMES) {
          setTimeout(loadNextRocketBatch, 30);
        }
      }
      setTimeout(loadNextRocketBatch, 100);
    }

    // Connect IntersectionObserver or start immediately if on dedicated page
    const aboutSectionElForRocket = document.getElementById('about') || rocketStartEl;
    if (rocketStartEl.getBoundingClientRect().top < (window.innerHeight || 900) + 600) {
      startRocketLoading();
    } else if ('IntersectionObserver' in window && aboutSectionElForRocket) {
      const rocketObserver = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          startRocketLoading();
          rocketObserver.disconnect();
        }
      }, { rootMargin: '600px 0px' });
      rocketObserver.observe(aboutSectionElForRocket);
    } else {
      setTimeout(startRocketLoading, 1200);
    }

    function updateRocketProgress(progressVal) {
      if (!rocketLoadingStarted) startRocketLoading();
      const p = Math.max(0, Math.min(1, progressVal));
      rocketTargetFrame = 1 + p * (TOTAL_ROCKET_FRAMES - 1);

      // Telemetry HUD updates
      if (rocketTelemetryProgress) {
        rocketTelemetryProgress.style.width = `${(p * 100).toFixed(1)}%`;
      }

      if (rocketTelemetryPhase && rocketTelemetryVal) {
        if (p < 0.20) {
          rocketTelemetryPhase.textContent = 'STANDBY // IGNITION T-00';
          rocketTelemetryVal.textContent = 'ALT: 1,400 M';
          if (rocketTrajectoryLabel) rocketTrajectoryLabel.textContent = 'LAUNCH PAD';
        } else if (p < 0.45) {
          rocketTelemetryPhase.textContent = 'PROPULSION // STAGE 1';
          rocketTelemetryVal.textContent = `ALT: ${Math.round(1400 + (p - 0.20) * 80000).toLocaleString()} M`;
          if (rocketTrajectoryLabel) rocketTrajectoryLabel.textContent = 'ATMOSPHERIC ASCENT';
        } else if (p < 0.75) {
          rocketTelemetryPhase.textContent = 'BOOSTER SEPARATION // STAGE 2';
          rocketTelemetryVal.textContent = `ALT: ${Math.round(22000 + (p - 0.45) * 160000).toLocaleString()} M`;
          if (rocketTrajectoryLabel) rocketTrajectoryLabel.textContent = 'SUPERSONIC TRAJECTORY';
        } else {
          rocketTelemetryPhase.textContent = 'EXOSPHERE // ORBITAL INSERTION';
          rocketTelemetryVal.textContent = `ALT: ${Math.round(75000 + (p - 0.75) * 250000).toLocaleString()} M`;
          if (rocketTrajectoryLabel) rocketTrajectoryLabel.textContent = 'ORBITAL APOGEE';
        }
      }

      // Audio haptic chime when booster separation occurs (~50%)
      if (p >= 0.48 && p <= 0.55) {
        if (!hasPlayedBoosterAudio && typeof AudioEngine !== 'undefined') {
          AudioEngine.playBeep(640, 'triangle', 0.2, 0.035);
          hasPlayedBoosterAudio = true;
        }
      } else if (p < 0.35 || p > 0.65) {
        hasPlayedBoosterAudio = false;
      }
    }

    function updateRocketVisibility() {
      if (!rocketStage || !rocketStartEl || !rocketEndEl) return;
      const rectA = rocketStartEl.getBoundingClientRect();
      const rectS = rocketEndEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (rectA.top > vh || rectS.bottom < 0) {
        rocketStage.style.opacity = '0';
        rocketStage.style.visibility = 'hidden';
      } else {
        let opacity = 1;
        if (rectA.top > 0) {
          opacity = Math.max(0, Math.min(1, (vh - rectA.top) / (vh * 0.75)));
        }
        if (rectS.bottom < vh * 0.6) {
          const outFade = Math.max(0, Math.min(1, rectS.bottom / (vh * 0.6)));
          opacity = Math.min(opacity, outFade);
        }
        rocketStage.style.opacity = opacity.toFixed(2);
        rocketStage.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
      }
    }

    // GSAP ScrollTrigger Integration
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: rocketStartEl,
        start: 'top top',
        endTrigger: rocketEndEl,
        end: 'bottom bottom',
        scrub: 0.25,
        onUpdate: (self) => {
          updateRocketProgress(self.progress);
        }
      });

      ScrollTrigger.create({
        trigger: rocketStartEl,
        start: 'top bottom',
        endTrigger: rocketEndEl,
        end: 'bottom top',
        scrub: true,
        onUpdate: () => {
          updateRocketVisibility();
        }
      });
    }

    // Direct scroll listener for smooth fallback & Lenis updates
    window.addEventListener('scroll', () => {
      updateRocketVisibility();
      if (typeof ScrollTrigger === 'undefined' || ScrollTrigger.getAll().length === 0) {
        const awardsTop = rocketStartEl.offsetTop;
        const servicesBottom = rocketEndEl.offsetTop + rocketEndEl.offsetHeight;
        const totalDist = servicesBottom - awardsTop - window.innerHeight;
        const currentPos = window.scrollY - awardsTop;
        const p = Math.max(0, Math.min(1, currentPos / Math.max(1, totalDist)));
        updateRocketProgress(p);
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      resizeRocketCanvas();
      updateRocketVisibility();
    });

    resizeRocketCanvas();
    updateRocketVisibility();
    updateRocketProgress(0);

    // 60fps/120fps smooth critical damping render loop
    function rocketRenderLoop() {
      const diff = rocketTargetFrame - rocketCurrentFrame;
      if (Math.abs(diff) > 0.02) {
        rocketCurrentFrame += diff * 0.18;
        renderRocket();
      }
      requestAnimationFrame(rocketRenderLoop);
    }
    requestAnimationFrame(rocketRenderLoop);
  }

  // =========================================================================
  // 3C. Earth Orbital Scroll-Bound Canvas Animation Engine
  //     Scrub-controls 240 cinema frames of planetary 3D Earth rotation & orbital telemetry.
  //     Active across the Industries and Guardian sections.
  // =========================================================================
  const earthStage = document.getElementById('earthScrollStage');
  const earthCanvas = document.getElementById('earthCanvas');
  const earthAmbientGlow = document.getElementById('earthAmbientGlow');
  const earthTelemetryProgress = document.getElementById('earthTelemetryProgress');
  const earthTelemetryPhase = document.getElementById('earthTelemetryPhase');
  const earthCoordinatesVal = document.getElementById('earthCoordinatesVal');
  const earthTrajectoryLabel = document.getElementById('earthTrajectoryLabel');

  const guardianSectionEl = document.getElementById('guardian');
  const guardianFinalCtaEl = document.getElementById('guardianFinalCta');
  const industryCtaEndEl = document.getElementById('industryCta');
  const earthStartEl = industriesSectionEl || guardianSectionEl;
  const earthEndEl = guardianFinalCtaEl || guardianSectionEl || industryCtaEndEl || industriesSectionEl;

  if (earthCanvas && earthStartEl) {
    const eCtx = earthCanvas.getContext('2d');
    const TOTAL_EARTH_FRAMES = 240;
    const earthFrames = new Array(TOTAL_EARTH_FRAMES + 1);
    const earthLoaded = new Array(TOTAL_EARTH_FRAMES + 1).fill(false);

    let earthTargetFrame = 1;
    let earthCurrentFrame = 1;
    let earthRenderedFrame = -1;
    let hasPlayedEarthAudio = false;

    function getEarthFrameSrc(index) {
      const num = String(index).padStart(3, '0');
      return `/assets/earth/ezgif-frame-${num}.webp`;
    }

    function getEarthFallbackFrameSrc(index) {
      const num = String(index).padStart(3, '0');
      return `/assets/earth/ezgif-frame-${num}.png`;
    }

    function resizeEarthCanvas() {
      if (!earthCanvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
      const w = window.innerWidth;
      const h = window.innerHeight;
      earthCanvas.width = Math.round(w * dpr);
      earthCanvas.height = Math.round(h * dpr);
      earthCanvas.style.width = `${w}px`;
      earthCanvas.style.height = `${h}px`;
      earthRenderedFrame = -1;
      renderEarth();
    }

    function getNearestEarthImage(targetIdx) {
      const rounded = Math.max(1, Math.min(TOTAL_EARTH_FRAMES, Math.round(targetIdx)));
      if (earthLoaded[rounded] && earthFrames[rounded]) return earthFrames[rounded];
      for (let offset = 1; offset < TOTAL_EARTH_FRAMES; offset++) {
        const left = rounded - offset;
        if (left >= 1 && earthLoaded[left] && earthFrames[left]) return earthFrames[left];
        const right = rounded + offset;
        if (right <= TOTAL_EARTH_FRAMES && earthLoaded[right] && earthFrames[right]) return earthFrames[right];
      }
      return earthFrames[1] || null;
    }

    function renderEarth() {
      const frameIdx = Math.max(1, Math.min(TOTAL_EARTH_FRAMES, Math.round(earthCurrentFrame)));
      const img = getNearestEarthImage(frameIdx);
      if (!eCtx || !img || !img.complete || img.naturalWidth === 0) return;

      const cw = earthCanvas.width;
      const ch = earthCanvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      // Aspect ratio cover scale to immerse the entire viewport
      const r = Math.max(cw / iw, ch / ih);
      const nw = iw * r;
      const nh = ih * r;
      const cx = (cw - nw) * 0.5;
      const cy = (ch - nh) * 0.5;

      eCtx.clearRect(0, 0, cw, ch);
      eCtx.drawImage(img, 0, 0, iw, ih, cx, cy, nw, nh);
      earthRenderedFrame = frameIdx;
    }

    function loadEarthFrame(idx, onComplete) {
      if (earthFrames[idx] && earthLoaded[idx]) {
        if (onComplete) onComplete(earthFrames[idx]);
        return;
      }
      const img = new Image();
      img.onload = () => {
        earthFrames[idx] = img;
        earthLoaded[idx] = true;
        if (onComplete) onComplete(img);
        if (Math.round(earthCurrentFrame) === idx || earthRenderedFrame === -1) {
          renderEarth();
        }
      };
      img.onerror = () => {
        const fallback = new Image();
        fallback.onload = () => {
          earthFrames[idx] = fallback;
          earthLoaded[idx] = true;
          if (onComplete) onComplete(fallback);
          if (Math.round(earthCurrentFrame) === idx || earthRenderedFrame === -1) {
            renderEarth();
          }
        };
        fallback.src = getEarthFallbackFrameSrc(idx);
      };
      img.src = getEarthFrameSrc(idx);
    }

    // Lazy load Earth frames when scrolling toward industries/guardian section
    let earthLoadingStarted = false;
    function startEarthLoading() {
      if (earthLoadingStarted) return;
      earthLoadingStarted = true;

      // Step 1: Immediately load and render Frame 1
      loadEarthFrame(1, () => {
        renderEarth();
      });

      // Step 2: Progressive Keyframe Stride across full arc
      const isMobileEarth = window.innerWidth <= 768;
      const strideStep = isMobileEarth ? 20 : 15;
      for (let k = strideStep; k <= TOTAL_EARTH_FRAMES; k += strideStep) {
        loadEarthFrame(k);
      }

      // Step 3: Stream all remaining frames progressively in background
      let nextEarthIdx = 2;
      const earthStep = isMobileEarth ? 2 : 1;
      function loadNextEarthBatch() {
        let count = 0;
        while (nextEarthIdx <= TOTAL_EARTH_FRAMES && count < (isMobileEarth ? 3 : 5)) {
          if (!earthFrames[nextEarthIdx]) {
            loadEarthFrame(nextEarthIdx);
            count++;
          }
          nextEarthIdx += earthStep;
        }
        if (nextEarthIdx <= TOTAL_EARTH_FRAMES) {
          setTimeout(loadNextEarthBatch, 35);
        }
      }
      setTimeout(loadNextEarthBatch, 100);
    }

    const servicesSectionForEarth = document.getElementById('services') || earthStartEl;
    if (earthStartEl.getBoundingClientRect().top < (window.innerHeight || 900) + 600) {
      startEarthLoading();
    } else if ('IntersectionObserver' in window && servicesSectionForEarth) {
      const earthObserver = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          startEarthLoading();
          earthObserver.disconnect();
        }
      }, { rootMargin: '600px 0px' });
      earthObserver.observe(servicesSectionForEarth);
    } else {
      setTimeout(startEarthLoading, 1500);
    }

    function updateEarthProgress(progressVal) {
      if (!earthLoadingStarted) startEarthLoading();
      const p = Math.max(0, Math.min(1, progressVal));
      earthTargetFrame = 1 + p * (TOTAL_EARTH_FRAMES - 1);

      // Telemetry HUD updates
      if (earthTelemetryProgress) {
        earthTelemetryProgress.style.width = `${(p * 100).toFixed(1)}%`;
      }

      if (earthTelemetryPhase && earthCoordinatesVal) {
        if (p < 0.33) {
          earthTelemetryPhase.textContent = 'GEOCENTRIC ORBIT // CONTINENTAL SECTOR';
          earthCoordinatesVal.textContent = 'LAT 13.0827° N // LON 80.2707° E';
          if (earthTrajectoryLabel) earthTrajectoryLabel.textContent = 'REGIONAL HUBS';
        } else if (p < 0.68) {
          earthTelemetryPhase.textContent = 'GUARDIAN SHIELD GRID // PLANETARY DEFENSE';
          earthCoordinatesVal.textContent = 'GEO-SYNCHRONOUS ROTATION // ACTIVE';
          if (earthTrajectoryLabel) earthTrajectoryLabel.textContent = 'SENTINEL SPHERE';
        } else {
          earthTelemetryPhase.textContent = 'GLOBAL DEPLOYMENTS // ENTERPRISE APOGEE';
          earthCoordinatesVal.textContent = 'GLOBAL COVERAGE // 100% DEPLOYED';
          if (earthTrajectoryLabel) earthTrajectoryLabel.textContent = 'CIRCULAR APOGEE';
        }
      }

      // Audio micro-haptic when aligning with Guardian grid (~50%)
      if (p >= 0.48 && p <= 0.55) {
        if (!hasPlayedEarthAudio && typeof AudioEngine !== 'undefined') {
          AudioEngine.playBeep(440, 'sine', 0.2, 0.03);
          hasPlayedEarthAudio = true;
        }
      } else if (p < 0.35 || p > 0.65) {
        hasPlayedEarthAudio = false;
      }
    }

    function updateEarthVisibility() {
      if (!earthStage || !earthStartEl || !earthEndEl) return;
      const rectInd = earthStartEl.getBoundingClientRect();
      const rectGuardian = earthEndEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (rectInd.top > vh || rectGuardian.bottom < 0) {
        earthStage.style.opacity = '0';
        earthStage.style.visibility = 'hidden';
      } else {
        let opacity = 1;
        if (rectInd.top > 0) {
          opacity = Math.max(0, Math.min(1, (vh - rectInd.top) / (vh * 0.75)));
        }
        if (rectGuardian.bottom < vh) {
          const outFade = Math.max(0, Math.min(1, rectGuardian.bottom / (vh * 0.75)));
          opacity = Math.min(opacity, outFade);
        }
        earthStage.style.opacity = opacity.toFixed(2);
        earthStage.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
      }
    }

    // GSAP ScrollTrigger Integration
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: earthStartEl,
        start: 'top top',
        endTrigger: earthEndEl,
        end: 'bottom bottom',
        scrub: 0.25,
        onUpdate: (self) => {
          updateEarthProgress(self.progress);
        }
      });

      ScrollTrigger.create({
        trigger: earthStartEl,
        start: 'top bottom',
        endTrigger: earthEndEl,
        end: 'bottom top',
        scrub: true,
        onUpdate: () => {
          updateEarthVisibility();
        }
      });
    }

    // Direct scroll listener for smooth fallback & Lenis updates
    window.addEventListener('scroll', () => {
      updateEarthVisibility();
      if (typeof ScrollTrigger === 'undefined' || ScrollTrigger.getAll().length === 0) {
        const indTop = earthStartEl.offsetTop;
        const guardianBottom = earthEndEl.offsetTop + earthEndEl.offsetHeight;
        const totalDist = guardianBottom - indTop - window.innerHeight;
        const currentPos = window.scrollY - indTop;
        const p = Math.max(0, Math.min(1, currentPos / Math.max(1, totalDist)));
        updateEarthProgress(p);
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      resizeEarthCanvas();
      updateEarthVisibility();
    });

    resizeEarthCanvas();
    updateEarthVisibility();
    updateEarthProgress(0);

    // 60fps/120fps smooth critical damping render loop
    function earthRenderLoop() {
      const diff = earthTargetFrame - earthCurrentFrame;
      if (Math.abs(diff) > 0.02) {
        earthCurrentFrame += diff * 0.18;
        renderEarth();
      }
      requestAnimationFrame(earthRenderLoop);
    }
    requestAnimationFrame(earthRenderLoop);
  }

  // =========================================================================
  // 3D. Handani AI Neural Scroll-Bound Canvas Animation Engine
  //     Scrub-controls 225 cinema frames of human hand manifesting AI neural core & digital ecosystem.
  //     Active across Section 9 (Estimator) & Section 10 (Contact).
  // =========================================================================
  const handaniStage = document.getElementById('handaniScrollStage');
  const handaniCanvas = document.getElementById('handaniCanvas');
  const handaniAmbientGlow = document.getElementById('handaniAmbientGlow');
  const handaniTelemetryProgress = document.getElementById('handaniTelemetryProgress');
  const handaniTelemetryPhase = document.getElementById('handaniTelemetryPhase');
  const handaniNodesVal = document.getElementById('handaniNodesVal');
  const handaniTelemetryLabel = document.getElementById('handaniTelemetryLabel');

  const estimatorSectionEl = document.getElementById('estimator') || document.querySelector('.section-estimator');
  const contactSectionEl = document.getElementById('contact') || document.querySelector('.section-contact-full');
  const footerSectionEl = document.getElementById('footer') || document.querySelector('.footer');
  const handaniStartEl = estimatorSectionEl || contactSectionEl;
  const handaniEndEl = contactSectionEl || estimatorSectionEl;

  if (handaniCanvas && handaniStartEl) {
    const hCtx = handaniCanvas.getContext('2d');
    const TOTAL_HANDANI_FRAMES = 225;
    const handaniFrames = new Array(TOTAL_HANDANI_FRAMES + 1);
    const handaniLoaded = new Array(TOTAL_HANDANI_FRAMES + 1).fill(false);

    let handaniTargetFrame = 1;
    let handaniCurrentFrame = 1;
    let handaniRenderedFrame = -1;
    let hasPlayedHandaniAudio = false;

    function getHandaniFrameSrc(index) {
      const num = String(index).padStart(3, '0');
      return `/assets/handani/ezgif-frame-${num}.jpg`;
    }

    function resizeHandaniCanvas() {
      if (!handaniCanvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      handaniCanvas.width = Math.round(w * dpr);
      handaniCanvas.height = Math.round(h * dpr);
      handaniCanvas.style.width = `${w}px`;
      handaniCanvas.style.height = `${h}px`;
      handaniRenderedFrame = -1;
      renderHandani();
    }

    function getNearestHandaniImage(targetIdx) {
      const rounded = Math.max(1, Math.min(TOTAL_HANDANI_FRAMES, Math.round(targetIdx)));
      if (handaniLoaded[rounded] && handaniFrames[rounded]) return handaniFrames[rounded];
      for (let offset = 1; offset < TOTAL_HANDANI_FRAMES; offset++) {
        const left = rounded - offset;
        if (left >= 1 && handaniLoaded[left] && handaniFrames[left]) return handaniFrames[left];
        const right = rounded + offset;
        if (right <= TOTAL_HANDANI_FRAMES && handaniLoaded[right] && handaniFrames[right]) return handaniFrames[right];
      }
      return handaniFrames[1] || null;
    }

    function renderHandani() {
      const frameIdx = Math.max(1, Math.min(TOTAL_HANDANI_FRAMES, Math.round(handaniCurrentFrame)));
      const img = getNearestHandaniImage(frameIdx);
      if (!hCtx || !img || !img.complete || img.naturalWidth === 0) return;

      const cw = handaniCanvas.width;
      const ch = handaniCanvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      // Aspect ratio cover scale to immerse the entire viewport
      const r = Math.max(cw / iw, ch / ih);
      const nw = iw * r;
      const nh = ih * r;
      const cx = (cw - nw) * 0.5;
      const cy = (ch - nh) * 0.5;

      hCtx.clearRect(0, 0, cw, ch);
      hCtx.drawImage(img, 0, 0, iw, ih, cx, cy, nw, nh);
      handaniRenderedFrame = frameIdx;
    }

    function loadHandaniFrame(idx, onComplete) {
      if (handaniFrames[idx] && handaniLoaded[idx]) {
        if (onComplete) onComplete(handaniFrames[idx]);
        return;
      }
      const img = new Image();
      img.onload = () => {
        handaniFrames[idx] = img;
        handaniLoaded[idx] = true;
        if (onComplete) onComplete(img);
        if (Math.round(handaniCurrentFrame) === idx || handaniRenderedFrame === -1) {
          renderHandani();
        }
      };
      img.src = getHandaniFrameSrc(idx);
    }

    // Lazy load Handani frames as the estimator approaches
    let handaniLoadingStarted = false;
    function startHandaniLoading() {
      if (handaniLoadingStarted) return;
      handaniLoadingStarted = true;

      // Step 1: Immediately load and render Frame 1
      loadHandaniFrame(1, () => {
        renderHandani();
      });

      // Step 2: Progressive Keyframe Stride across full arc
      const isMobileHandani = window.innerWidth <= 768;
      const strideStep = isMobileHandani ? 20 : 15;
      for (let k = strideStep; k <= TOTAL_HANDANI_FRAMES; k += strideStep) {
        loadHandaniFrame(k);
      }

      // Step 3: Stream all remaining frames progressively in background
      let nextHandaniIdx = 2;
      const handaniStep = isMobileHandani ? 2 : 1;
      function loadNextHandaniBatch() {
        let count = 0;
        while (nextHandaniIdx <= TOTAL_HANDANI_FRAMES && count < (isMobileHandani ? 3 : 5)) {
          if (!handaniFrames[nextHandaniIdx]) {
            loadHandaniFrame(nextHandaniIdx);
            count++;
          }
          nextHandaniIdx += handaniStep;
        }
        if (nextHandaniIdx <= TOTAL_HANDANI_FRAMES) {
          setTimeout(loadNextHandaniBatch, 35);
        }
      }
      setTimeout(loadNextHandaniBatch, 100);
    }

    if (handaniStartEl.getBoundingClientRect().top < (window.innerHeight || 900) + 600) {
      startHandaniLoading();
    } else if ('IntersectionObserver' in window) {
      const handaniObserver = new IntersectionObserver((entries) => {
        if (entries.some(e => e.isIntersecting)) {
          startHandaniLoading();
          handaniObserver.disconnect();
        }
      }, { rootMargin: '600px 0px' });
      handaniObserver.observe(handaniStartEl);
    } else {
      setTimeout(startHandaniLoading, 1800);
    }

    function updateHandaniProgress(progressVal) {
      if (!handaniLoadingStarted) startHandaniLoading();
      const p = Math.max(0, Math.min(1, progressVal));
      handaniTargetFrame = 1 + p * (TOTAL_HANDANI_FRAMES - 1);

      // Telemetry HUD updates
      if (handaniTelemetryProgress) {
        handaniTelemetryProgress.style.width = `${(p * 100).toFixed(1)}%`;
      }

      if (handaniTelemetryPhase && handaniNodesVal) {
        if (p < 0.28) {
          handaniTelemetryPhase.textContent = 'TRANS-CONTINENTAL LINK // CANADA - AUSTRALIA';
          handaniNodesVal.textContent = 'GLOBAL NODE ARCHITECTURE // SYNCHRONIZED';
          if (handaniTelemetryLabel) handaniTelemetryLabel.textContent = 'GLOBAL NETWORK';
        } else if (p < 0.65) {
          handaniTelemetryPhase.textContent = 'NEURAL COGNITION // AI ECOSYSTEM';
          handaniNodesVal.textContent = 'INTERACTIVE SCOPE MATRIX // ACTIVE';
          if (handaniTelemetryLabel) handaniTelemetryLabel.textContent = 'PROJECT ESTIMATOR';
        } else {
          handaniTelemetryPhase.textContent = 'SYNAPTIC NETWORK // DISTRIBUTED ARCHITECTURE';
          handaniNodesVal.textContent = 'ENTERPRISE BLUEPRINT // SYNCHRONIZING';
          if (handaniTelemetryLabel) handaniTelemetryLabel.textContent = 'ENTERPRISE CONSULTATION';
        }
      }

      // Audio micro-haptic when full AI neural sphere ignites (~50%)
      if (p >= 0.48 && p <= 0.54) {
        if (!hasPlayedHandaniAudio && typeof AudioEngine !== 'undefined') {
          AudioEngine.playBeep(520, 'sine', 0.2, 0.03);
          hasPlayedHandaniAudio = true;
        }
      } else if (p < 0.35 || p > 0.65) {
        hasPlayedHandaniAudio = false;
      }
    }

    function updateHandaniVisibility() {
      if (!handaniStage || !handaniStartEl || !handaniEndEl) return;
      const rectEst = handaniStartEl.getBoundingClientRect();
      const rectContact = handaniEndEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (rectEst.top > vh || rectContact.bottom <= 0) {
        handaniStage.style.opacity = '0';
        handaniStage.style.visibility = 'hidden';
      } else {
        let opacity = 1;
        if (rectEst.top > 0) {
          opacity = Math.max(0, Math.min(1, (vh - rectEst.top) / (vh * 0.75)));
        }
        if (rectContact.bottom < vh) {
          const outFade = Math.max(0, Math.min(1, rectContact.bottom / (vh * 0.6)));
          opacity = Math.min(opacity, outFade);
        }
        if (footerSectionEl) {
          const rectFooter = footerSectionEl.getBoundingClientRect();
          if (rectFooter.top < vh) {
            const footerFade = Math.max(0, Math.min(1, (rectFooter.top - (vh * 0.7)) / (vh * 0.25)));
            opacity = Math.min(opacity, footerFade);
          }
        }
        handaniStage.style.opacity = opacity.toFixed(2);
        handaniStage.style.visibility = opacity > 0.01 ? 'visible' : 'hidden';
      }
    }

    // GSAP ScrollTrigger Integration
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: handaniStartEl,
        start: 'top top',
        endTrigger: handaniEndEl,
        end: 'bottom bottom',
        scrub: 0.25,
        onUpdate: (self) => {
          updateHandaniProgress(self.progress);
        }
      });

      ScrollTrigger.create({
        trigger: handaniStartEl,
        start: 'top bottom',
        endTrigger: handaniEndEl,
        end: 'bottom top',
        scrub: true,
        onUpdate: () => {
          updateHandaniVisibility();
        }
      });
    }

    // Direct scroll listener for smooth fallback & Lenis updates
    window.addEventListener('scroll', () => {
      updateHandaniVisibility();
      if (typeof ScrollTrigger === 'undefined' || ScrollTrigger.getAll().length === 0) {
        const startTop = handaniStartEl.offsetTop;
        const totalDist = (handaniEndEl.offsetTop + handaniEndEl.offsetHeight) - startTop - window.innerHeight;
        const currentPos = window.scrollY - startTop;
        const p = Math.max(0, Math.min(1, currentPos / Math.max(1, totalDist)));
        updateHandaniProgress(p);
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      resizeHandaniCanvas();
      updateHandaniVisibility();
    });

    resizeHandaniCanvas();
    updateHandaniVisibility();
    updateHandaniProgress(0);

    // 60fps/120fps smooth critical damping render loop
    function handaniRenderLoop() {
      const diff = handaniTargetFrame - handaniCurrentFrame;
      if (Math.abs(diff) > 0.02) {
        handaniCurrentFrame += diff * 0.18;
        renderHandani();
      }
      requestAnimationFrame(handaniRenderLoop);
    }
    requestAnimationFrame(handaniRenderLoop);
  }

  // Global Presence Trans-Continental Arc Scroll-Down Draw Animation (Decoupled for multi-page /contact)
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    const globalArcLines = document.querySelectorAll('.arc-main-line');
    const globalAmbientTrails = document.querySelectorAll('.arc-ambient-trail');
    const globalMapConsole = document.querySelector('.global-map-console');
    if (globalArcLines.length && globalMapConsole) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo([...globalArcLines, ...globalAmbientTrails],
        { strokeDashoffset: 1400 },
        {
          strokeDashoffset: 0,
          duration: 2.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: globalMapConsole,
            start: 'top 85%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    }
  }


  // =========================================================================
  // 4. Custom Gold Cursor Logic (Desktop Only)
  // =========================================================================
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function renderCursorRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(renderCursorRing);
    }
    requestAnimationFrame(renderCursorRing);
  }

  // =========================================================================
  // 5. Floating Navigation Scroll Shrink & Hide/Reveal Logic
  // =========================================================================
  const navbar = document.getElementById('topNavbar');
  let lastScrollTop = 0;
  const pageRouteKey = (document.body.dataset.page || '').trim();

  function setActiveNavByKey(activeKey) {
    if (!activeKey) return;
    document.querySelectorAll('.nav-link').forEach((link) => {
      const navTarget = link.getAttribute('data-nav');
      const navGroup = (link.dataset.navGroup || '').split(',').map(s => s.trim()).filter(Boolean);
      const isMatch = navTarget === activeKey || navGroup.includes(activeKey);
      link.classList.toggle('active', isMatch);
    });
  }

  if (pageRouteKey) {
    setActiveNavByKey(pageRouteKey);
  }

  if (navbar) {
    window.addEventListener('scroll', () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;

      // Background blur & shrink
      if (st > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Scroll Down -> Hide, Scroll Up -> Reappear
      if (st > 250) {
        if (st > lastScrollTop + 10) {
          navbar.classList.add('nav-hidden');
        } else if (st < lastScrollTop - 10) {
          navbar.classList.remove('nav-hidden');
        }
      } else {
        navbar.classList.remove('nav-hidden');
      }
      lastScrollTop = Math.max(0, st);

      if (pageRouteKey) {
        setActiveNavByKey(pageRouteKey);
        return;
      }

      // Single-page fallback active indicator tracking
      const pageSections = document.querySelectorAll('main > section[id], section[id]:not(.chapter-content-section)');
      let activeSecId = null;
      const scrollInspectionY = 140;
      pageSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= scrollInspectionY && rect.bottom > scrollInspectionY) {
          activeSecId = sec.getAttribute('id');
        }
      });
      if (!activeSecId && st < 200) {
        activeSecId = 'home';
      }
      if (activeSecId) {
        setActiveNavByKey(activeSecId);
      }
    }, { passive: true });
  }

  // Mobile Menu Toggle with Body Lock & Smooth Navigation
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileMenu = document.getElementById('mobileMenuOverlay');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-nav-link').forEach((l) => {
      l.addEventListener('click', (e) => {
        mobileMenu.classList.remove('open');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = '';
        const targetId = l.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            if (window.lenis) {
              window.lenis.scrollTo(targetEl, { offset: -70, duration: 1.2 });
            } else {
              targetEl.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      });
    });
  }

  // =========================================================================
  // 6. Statistics Counter Animation
  // =========================================================================
  const statNumbers = document.querySelectorAll('.metric-number[data-count], .hero-metric-val[data-count]');
  let counted = false;

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        statNumbers.forEach((num) => {
          const target = parseInt(num.getAttribute('data-count'), 10);
          const suffix = num.getAttribute('data-suffix') || '+';
          const duration = 1600;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(1, elapsed / duration);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const val = Math.floor(easeOut * target);
            num.textContent = `${val}${suffix}`;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              num.textContent = `${target}${suffix}`;
            }
          }
          requestAnimationFrame(updateCounter);
        });
      }
    });
  }, { threshold: 0.15 });

  const metricsGroup = document.querySelector('.hero-metrics-bar, .metrics-card-group');
  if (metricsGroup) countObserver.observe(metricsGroup);

  // =========================================================================
  // 8. Service Detail Navigation (Dedicated Service Detail Pages)
  // =========================================================================
  const SERVICE_TRIGGER_MAP = {
    web: '/services/web-development',
    custom: '/services/custom-software-development',
    mobile: '/services/mobile-app-development',
    ecommerce: '/services/ecommerce-solutions',
    gamedev: '/services/game-development',
    arvr: '/services/ar-vr-development',
    design: '/services/ui-ux-design',
    '3d': '/services/3d-modeling',
    marketing: '/services/digital-marketing'
  };

  document.querySelectorAll('[data-service-trigger]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = el.getAttribute('data-service-trigger');
      if (key && SERVICE_TRIGGER_MAP[key]) {
        window.location.href = SERVICE_TRIGGER_MAP[key];
      }
    });
  });

  // Bento Category Tabs Switching (Development, Designing, Marketing)
  document.querySelectorAll('.bento-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.bento-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.getAttribute('data-bento-tab');
      const gDev = document.getElementById('bentoGroupDevelopment');
      const gDesign = document.getElementById('bentoGroupDesign');
      const gMkt = document.getElementById('bentoGroupMarketing');

      if (target === 'development') {
        if (gDev) gDev.style.display = 'grid';
        if (gDesign) gDesign.style.display = 'none';
        if (gMkt) gMkt.style.display = 'none';
      } else if (target === 'designing') {
        if (gDev) gDev.style.display = 'none';
        if (gDesign) gDesign.style.display = 'grid';
        if (gMkt) gMkt.style.display = 'none';
      } else if (target === 'marketing') {
        if (gDev) gDev.style.display = 'none';
        if (gDesign) gDesign.style.display = 'none';
        if (gMkt) gMkt.style.display = 'grid';
      }
      AudioEngine.playBeep(640, 'triangle', 0.08, 0.02);
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      if (typeof ScrollRevealEngine !== 'undefined') {
        const activeGroup = target === 'development' ? gDev : (target === 'designing' ? gDesign : gMkt);
        ScrollRevealEngine.refreshGroup(activeGroup);
      }
    });
  });

  // =========================================================================
  // 8C. Thumbnail Image Viewer Engine for Trust Section (6 Core Pillars)
  // =========================================================================
  const trustViewer = document.getElementById('trustImageViewer');
  if (trustViewer) {
    const PILLARS_DATA = [
      {
        num: "01",
        category: "01 / STRATEGY",
        title: "Result-Driven Strategy",
        desc: "We align every pixel and database schema with commercial objectives, conversion funnels, and revenue metrics.",
        tag: "COMMERCIAL ROI & CONVERSION ARCHITECTURE",
        credit: "The Riyadvi Engineering Standard • Pillar 01",
        img: "/assets/bento_service_landscape.jpg"
      },
      {
        num: "02",
        category: "02 / EXPERTISE",
        title: "Expert Technology Team",
        desc: "Senior architects and full-stack engineers experienced in modern TypeScript, Next.js, Cloud APIs, and 3D WebGL.",
        tag: "SENIOR ARCHITECTS & FULL-STACK ENGINE",
        credit: "The Riyadvi Engineering Standard • Pillar 02",
        img: "/assets/timeline_studio_chennai.jpg"
      },
      {
        num: "03",
        category: "03 / DESIGN",
        title: "Design-Led Development",
        desc: "Aesthetic sophistication paired with friction-free UX to wow prospective clients while maximizing conversions.",
        tag: "AESTHETIC SOPHISTICATION & FRICTION-FREE UX",
        credit: "The Riyadvi Engineering Standard • Pillar 03",
        img: "/assets/bento_service_bridge.jpg"
      },
      {
        num: "04",
        category: "04 / TRANSPARENCY",
        title: "Transparent Process",
        desc: "Clear sprints, real-time staging previews, weekly syncs, and comprehensive documentation from kickoff to deployment.",
        tag: "AGILE VELOCITY & SPRINT TRANSPARENCY",
        credit: "The Riyadvi Engineering Standard • Pillar 04",
        img: "/assets/timeline_designrush_award.jpg"
      },
      {
        num: "05",
        category: "05 / PARTNERSHIP",
        title: "Long-Term Partnership",
        desc: "50+ recurring clients rely on Riyadvi as their ongoing technological co-pilot and growth infrastructure.",
        tag: "RECURRING GROWTH CO-PILOT INFRASTRUCTURE",
        credit: "The Riyadvi Engineering Standard • Pillar 05",
        img: "/assets/bento_service_hand.jpg"
      },
      {
        num: "06",
        category: "06 / SUPPORT",
        title: "Continuous Support",
        desc: "Proactive maintenance, 24/7 uptime monitoring, security patching, and ongoing performance tuning.",
        tag: "PROACTIVE 24/7 UPTIME & SECURITY PATCHING",
        credit: "The Riyadvi Engineering Standard • Pillar 06",
        img: "/assets/timeline_guardian3d_system.jpg"
      }
    ];

    let activePillar = 0;
    const stageImg = document.getElementById('tivStageImg');
    const pillarNumEl = document.getElementById('tivPillarNum');
    const stageTagEl = document.getElementById('tivStageTag');
    const stageTitleEl = document.getElementById('tivStageTitle');
    const stageDescEl = document.getElementById('tivStageDesc');
    const captionTitleEl = document.getElementById('tivCaptionTitle');
    const captionCreditEl = document.getElementById('tivCaptionCredit');
    const counterCurrentEl = document.getElementById('tivCounterCurrent');
    const prevBtn = document.getElementById('tivPrevBtn');
    const nextBtn = document.getElementById('tivNextBtn');
    const thumbBtns = trustViewer.querySelectorAll('.tiv-thumb-btn');

    const AUTO_DELAY = 4200; // 4.2s per slide
    let autoTimer = null;
    let isPaused = false;
    let isVisible = false;
    const progressBar = document.getElementById('tivProgressBar');

    function resetProgressBar() {
      if (!progressBar) return;
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
    }

    function triggerProgressBar() {
      if (!progressBar) return;
      resetProgressBar();
      // Force DOM reflow to restart css animation
      void progressBar.offsetWidth;
      if (!isPaused && isVisible) {
        progressBar.style.transition = `width ${AUTO_DELAY}ms linear`;
        progressBar.style.width = '100%';
      }
    }

    function startAutoPlay() {
      if (autoTimer) clearTimeout(autoTimer);
      if (!isVisible || isPaused) return;

      triggerProgressBar();

      autoTimer = setTimeout(() => {
        if (!isPaused && isVisible) {
          setPillar(activePillar + 1, false);
          startAutoPlay();
        }
      }, AUTO_DELAY);
    }

    function stopAutoPlay() {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
      resetProgressBar();
    }

    function pauseAutoPlay() {
      isPaused = true;
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
      if (progressBar) {
        const computedWidth = window.getComputedStyle(progressBar).width;
        progressBar.style.transition = 'none';
        progressBar.style.width = computedWidth;
      }
    }

    function resumeAutoPlay() {
      if (!isPaused) return;
      isPaused = false;
      if (isVisible) {
        startAutoPlay();
      }
    }

    function setPillar(idx, playSound = true) {
      activePillar = (idx + PILLARS_DATA.length) % PILLARS_DATA.length;
      const data = PILLARS_DATA[activePillar];

      // Subtle image crossfade
      if (stageImg) {
        stageImg.style.opacity = '0.3';
        stageImg.style.transform = 'scale(0.98)';
        setTimeout(() => {
          stageImg.src = data.img;
          stageImg.alt = data.title;
          stageImg.style.opacity = '1';
          stageImg.style.transform = 'scale(1)';
        }, 120);
      }

      if (pillarNumEl) pillarNumEl.textContent = data.category;
      if (stageTagEl) stageTagEl.textContent = data.tag;
      if (stageTitleEl) stageTitleEl.textContent = data.title;
      if (stageDescEl) stageDescEl.textContent = data.desc;
      if (captionTitleEl) captionTitleEl.textContent = `${data.num} // ${data.title}`;
      if (captionCreditEl) captionCreditEl.textContent = data.credit;
      if (counterCurrentEl) counterCurrentEl.textContent = data.num;

      thumbBtns.forEach((btn, i) => {
        const isActive = i === activePillar;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.tabIndex = isActive ? 0 : -1;
      });

      if (thumbBtns[activePillar]) {
        thumbBtns[activePillar].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      }

      if (playSound && typeof AudioEngine !== 'undefined') {
        AudioEngine.playBeep(560 + activePillar * 40, 'triangle', 0.05, 0.015);
      }
    }

    function handleManualInteraction(idx) {
      setPillar(idx, true);
      if (isVisible && !isPaused) {
        startAutoPlay();
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => handleManualInteraction(activePillar - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => handleManualInteraction(activePillar + 1));
    }

    thumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-pillar-idx'), 10);
        if (!isNaN(idx)) handleManualInteraction(idx);
      });
    });

    // Pause on hover so the user can comfortably examine details
    trustViewer.addEventListener('mouseenter', pauseAutoPlay);
    trustViewer.addEventListener('mouseleave', resumeAutoPlay);

    // Keyboard navigation (Left / Right arrow keys)
    trustViewer.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleManualInteraction(activePillar + 1);
        thumbBtns[activePillar]?.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleManualInteraction(activePillar - 1);
        thumbBtns[activePillar]?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleManualInteraction(0);
        thumbBtns[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        handleManualInteraction(PILLARS_DATA.length - 1);
        thumbBtns[PILLARS_DATA.length - 1]?.focus();
      }
    });

    // IntersectionObserver to auto-play only when in viewport
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            isVisible = true;
            isPaused = false;
            startAutoPlay();
          } else {
            isVisible = false;
            stopAutoPlay();
          }
        });
      }, { threshold: 0.15 });
      observer.observe(trustViewer);
    } else {
      isVisible = true;
      startAutoPlay();
    }

    // Visibility change (pause if user switches browser tab)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAutoPlay();
      } else if (isVisible && !isPaused) {
        startAutoPlay();
      }
    });

    // GSAP ScrollTrigger Entrance
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.fromTo(trustViewer,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: trustViewer,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );
    }
  }

  // =========================================================================
  // 9. Riyadvi Guardian™ Platform Centered Three-Band Interactions & Form
  // =========================================================================
  const guardianFeatureCards = document.querySelectorAll('.guardian-feature-card');
  const tierCards = document.querySelectorAll('.tier-card');
  const guardianGrowthVisual = document.querySelector('.guardian-growth-visual');
  const guardianShieldSymbol = guardianGrowthVisual && guardianGrowthVisual.querySelector('.guardian-shield-3d');
  const guardianGrowthCards = guardianGrowthVisual
    ? Array.from(guardianGrowthVisual.querySelectorAll('.guardian-growth-step'))
    : [];
  const guardianGrowthLinks = guardianGrowthVisual
    ? Array.from(guardianGrowthVisual.querySelectorAll('.guardian-link'))
    : [];
  const guardianGrowthSignals = guardianGrowthVisual
    ? Array.from(guardianGrowthVisual.querySelectorAll('.guardian-link-signal'))
    : [];

  if (
    guardianGrowthVisual &&
    guardianShieldSymbol &&
    guardianGrowthCards.length &&
    guardianGrowthLinks.length === guardianGrowthCards.length &&
    guardianGrowthSignals.length === guardianGrowthCards.length &&
    typeof gsap !== 'undefined' &&
    typeof ScrollTrigger !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    gsap.registerPlugin(ScrollTrigger);
    const guardianMm = gsap.matchMedia();

    guardianMm.add('(min-width: 1025px)', () => {
      const shieldBounds = guardianShieldSymbol.getBoundingClientRect();
      const shieldCenterX = shieldBounds.left + shieldBounds.width / 2;
      const shieldCenterY = shieldBounds.top + shieldBounds.height / 2;
      const cardOrigins = guardianGrowthCards.map((card) => {
        const bounds = card.getBoundingClientRect();
        return {
          x: shieldCenterX - (bounds.left + bounds.width / 2),
          y: shieldCenterY - (bounds.top + bounds.height / 2)
        };
      });

      const guardianLineLengths = guardianGrowthLinks.map((line) => line.getTotalLength());
      guardianGrowthLinks.forEach((line, index) => {
        gsap.set(line, {
          strokeDasharray: `${guardianLineLengths[index]} ${guardianLineLengths[index]}`,
          strokeDashoffset: guardianLineLengths[index]
        });
      });
      gsap.set(guardianGrowthSignals, { autoAlpha: 0 });

      const guardianReveal = gsap.timeline({
        scrollTrigger: {
          trigger: guardianGrowthVisual,
          start: 'top 60%',
          end: 'bottom 20%',
          toggleActions: 'play reverse play reverse'
        }
      });

      guardianGrowthCards.forEach((card, index) => {
        const startAt = index * 0.65;
        guardianReveal.to(guardianGrowthLinks[index], {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out'
        }, startAt);
        guardianReveal.to(guardianGrowthSignals[index], {
          autoAlpha: 1,
          duration: 0.25,
          ease: 'none'
        }, startAt + 0.1);
        guardianReveal.fromTo(card, {
          x: cardOrigins[index].x,
          y: cardOrigins[index].y,
          scale: 0.78,
          autoAlpha: 0
        }, {
          x: 0,
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 1.5,
          ease: 'power2.out'
        }, startAt);
      });
    });

    // Clean stacked 2-col grid reveal on tablet/mobile without overlapping the shield
    guardianMm.add('(max-width: 1024px)', () => {
      gsap.set(guardianGrowthCards, { clearProps: 'x,y,scale,opacity,visibility' });
      gsap.fromTo(guardianGrowthCards, {
        y: 18,
        autoAlpha: 0
      }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.guardian-growth-steps',
          start: 'top 88%',
          once: true
        }
      });
    });
  }

  guardianFeatureCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (typeof AudioEngine !== 'undefined' && AudioEngine.playBeep) {
        AudioEngine.playBeep(580, 'sine', 0.04, 0.012);
      }
    });
  });

  tierCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      if (typeof AudioEngine !== 'undefined' && AudioEngine.playBeep) {
        AudioEngine.playBeep(640, 'sine', 0.05, 0.015);
      }
    });
  });

  // =========================================================================
  // 10. Industry Ecosystem Interactive Selector & HUD Controller
  // =========================================================================
  const industriesData = [
    {
      num: "01",
      name: "Real Estate",
      x: 38,
      y: 14,
      title: "Real Estate Digital Infrastructure",
      desc: "Virtual 3D property tours, dynamic CRM lead capture, MLS integration, and automated WhatsApp inspection booking engines built to convert high-net-worth real estate buyers.",
      stack: ["3D WebGL Virtual Walkthrough", "Next.js Headless", "Automated CRM Routing", "WhatsApp Funnel API"],
      geo: "LAT 13.0827° N // LON 80.2707° E"
    },
    {
      num: "02",
      name: "Healthcare",
      x: 25,
      y: 18,
      title: "Healthcare & Telemedicine Systems",
      desc: "Patient portals, telehealth appointment booking, and electronic health record (EHR) integrations designed with privacy, security, and service continuity in mind.",
      stack: ["HIPAA Compliant Cloud", "Real-Time WebRTC", "React Native Mobile App", "Secure EHR Interop"],
      geo: "LAT 37.7749° N // LON 122.4194° W"
    },
    {
      num: "03",
      name: "Education",
      x: 16,
      y: 28,
      title: "EdTech & Learning Infrastructure",
      desc: "Scalable interactive virtual classrooms, student assignment assessment workflows, and recurring course subscription gateways built for millions of concurrent learners.",
      stack: ["Video Streaming CDN", "Interactive Canvas LMS", "Adaptive Quiz Engines", "Stripe Multi-Currency"],
      geo: "LAT 51.5074° N // LON 0.1278° W"
    },
    {
      num: "04",
      name: "Retail",
      x: 55,
      y: 12,
      title: "Omnichannel Retail & POS Networks",
      desc: "POS terminal syncing, multi-store inventory automation, click-and-collect portals, and customer loyalty retention engines that maximize lifetime customer value.",
      stack: ["Distributed POS Sync", "Headless Shopify Store", "Real-Time Stock Matrix", "Loyalty Rewards Engine"],
      geo: "LAT 40.7128° N // LON 74.0060° W"
    },
    {
      num: "05",
      name: "E-Commerce",
      x: 72,
      y: 15,
      title: "High-Volume Direct-to-Consumer (D2C)",
      desc: "High-converting storefronts, sub-second checkout pages, dynamic AI product recommendations, and automated drop-shipping pipelines engineered for peak scale.",
      stack: ["Next.js Headless Commerce", "Algolia Instant Search", "1-Click Accelerated Checkout", "Automated Retention Funnel"],
      geo: "LAT 35.6762° N // LON 139.6503° E"
    },
    {
      num: "06",
      name: "Sports & Fitness",
      x: 32,
      y: 26,
      title: "Member Portals & Fitness Telemetry",
      desc: "Gym membership subscription billing, workout telemetry tracking, personal trainer live scheduling, and branded companion mobile apps with push automation.",
      stack: ["BLE Wearable Sync", "Recurring Stripe Billing", "Trainer Live Scheduler", "React Native Companion"],
      geo: "LAT 34.0522° N // LON 118.2437° W"
    },
    {
      num: "07",
      name: "Professional Services",
      x: 22,
      y: 12,
      title: "Professional Services & Legal Tech",
      desc: "Client intake automation, secure zero-knowledge document vaulting, contract digital signing workflows, and billable hour tracking portals.",
      stack: ["Zero-Knowledge Vault", "e-Signature Webhooks", "Client Intake Funnel", "Encrypted Billing API"],
      geo: "LAT 25.2048° N // LON 55.2708° E"
    },
    {
      num: "08",
      name: "Startups",
      x: 12,
      y: 20,
      title: "Rapid MVP Launchpad Architecture",
      desc: "Rapid concept-to-deployment execution in 4-week sprints, investor-ready UI/UX design, serverless backend infrastructure, and scalable cloud elasticity.",
      stack: ["4-Week MVP Sprints", "Supabase / Postgres", "Modern Tailwind/React", "Mixpanel Growth Funnel"],
      geo: "LAT 1.3521° N // LON 103.8198° E"
    }
  ];

  let currentIndustryIndex = 0;

  // DOM Elements
  const indIndexCol = document.getElementById('industryIndexCol');
  const indNodesLayer = document.getElementById('industryNodesLayer');
  const indStageCol = document.getElementById('industryStageCol');
  const indLeaderSvg = document.getElementById('industryLeaderSvg');
  const indLeaderPath = document.getElementById('industryLeaderPath');
  const indLeaderEndDot = document.getElementById('industryLeaderEndDot');
  const indHudCard = document.getElementById('industryHudCard');
  const hudCardInner = document.getElementById('hudCardInner');

  const hudSectorTag = document.getElementById('hudSectorTag');
  const hudCounterTag = document.getElementById('hudCounterTag');
  const hudCardTitle = document.getElementById('hudCardTitle');
  const hudCardDesc = document.getElementById('hudCardDesc');
  const hudStackGrid = document.getElementById('hudStackGrid');
  const hudCtaBtn = document.getElementById('hudCtaBtn');
  const hudCtaText = document.getElementById('hudCtaText');
  const hudGeoCoords = document.getElementById('hudGeoCoords');

  // Render Signal Nodes dynamically over stage
  if (indNodesLayer) {
    indNodesLayer.innerHTML = industriesData.map((ind, i) => {
      const isFlipped = ind.x > 68 ? ' flipped' : '';
      const isActive = i === 0 ? ' active' : '';
      return `
        <button type="button" 
          class="industry-node-btn${isActive}${isFlipped}" 
          id="indNode-${i}" 
          data-index="${i}" 
          style="left: ${ind.x}%; top: ${ind.y}%;" 
          aria-label="Select ${ind.name} signal node"
          tabindex="0">
          <span class="industry-node-pulse" aria-hidden="true"></span>
          <span class="industry-node-dot" aria-hidden="true"></span>
          <span class="industry-node-label" aria-hidden="true">${ind.name}</span>
        </button>
      `;
    }).join('');
  }

  // Calculate and redraw Dashed Gold Leader Line
  function updateLeaderLine() {
    if (!indStageCol || !indLeaderSvg || !indLeaderPath || !indLeaderEndDot || !indHudCard) return;

    // Responsive: below 900px, nodes and line are hidden
    if (window.innerWidth <= 900) {
      indLeaderPath.setAttribute('d', '');
      indLeaderEndDot.setAttribute('cx', '-999');
      indLeaderEndDot.setAttribute('cy', '-999');
      return;
    }

    const activeNode = indNodesLayer ? indNodesLayer.querySelector('.industry-node-btn.active') : null;
    if (!activeNode) return;

    const stageRect = indStageCol.getBoundingClientRect();
    const cardRect = indHudCard.getBoundingClientRect();
    const nodeRect = activeNode.getBoundingClientRect();

    if (stageRect.width === 0 || cardRect.width === 0) return;

    // Node center coordinates relative to stage
    const nx = Math.round((nodeRect.left + nodeRect.width / 2) - stageRect.left);
    const ny = Math.round((nodeRect.top + nodeRect.height / 2) - stageRect.top);

    // Card entry point: near left of card top edge (e.g. 36px in from card left)
    const cardRelLeft = Math.round(cardRect.left - stageRect.left);
    const cardRelTop = Math.round(cardRect.top - stageRect.top);
    const entryX = cardRelLeft + 36;
    const entryY = cardRelTop;

    // Path: from node (nx, ny) -> horizontally to (entryX, ny) -> straight down into (entryX, entryY)
    const d = `M ${nx} ${ny} L ${entryX} ${ny} L ${entryX} ${entryY}`;
    indLeaderPath.setAttribute('d', d);
    indLeaderEndDot.setAttribute('cx', entryX);
    indLeaderEndDot.setAttribute('cy', entryY);
  }

  // Select Industry Function
  function selectIndustry(index, shouldFocus = false) {
    if (index < 0 || index >= industriesData.length) return;
    currentIndustryIndex = index;
    const data = industriesData[index];

    // 1. Update List Rows
    const rows = indIndexCol ? indIndexCol.querySelectorAll('.industry-index-row') : [];
    rows.forEach((row, i) => {
      const isActive = i === index;
      row.classList.toggle('active', isActive);
      row.setAttribute('aria-selected', isActive ? 'true' : 'false');
      row.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    if (shouldFocus && rows[index]) {
      rows[index].focus();
    }

    // 2. Update Nodes
    const nodes = indNodesLayer ? indNodesLayer.querySelectorAll('.industry-node-btn') : [];
    nodes.forEach((node, i) => {
      node.classList.toggle('active', i === index);
    });

    // 3. Card Content Transition: Fade & Slide up 12px
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hudCardInner) {
      if (!prefersReducedMotion) {
        hudCardInner.classList.add('animating');
      }

      setTimeout(() => {
        if (hudSectorTag) hudSectorTag.textContent = `SECTOR ${data.num} ${data.name.toUpperCase()}`;
        if (hudCounterTag) hudCounterTag.textContent = `${data.num} / ${String(industriesData.length).padStart(2, '0')}`;
        if (hudCardTitle) hudCardTitle.textContent = data.title;
        if (hudCardDesc) hudCardDesc.textContent = data.desc;

        if (hudStackGrid) {
          hudStackGrid.innerHTML = data.stack.map((item) => `
            <div class="hud-stack-item">
              <span class="hud-stack-bullet" aria-hidden="true">&#10022;</span>
              <span>${item}</span>
            </div>
          `).join('');
        }

        if (hudCtaText) hudCtaText.textContent = 'CONSULT OUR EXPERTS';
        if (hudGeoCoords) hudGeoCoords.textContent = data.geo;

        if (!prefersReducedMotion) {
          requestAnimationFrame(() => {
            hudCardInner.classList.remove('animating');
            updateLeaderLine();
          });
        } else {
          updateLeaderLine();
        }
      }, prefersReducedMotion ? 0 : 160);
    } else {
      updateLeaderLine();
    }

    // Play subtle high-tech sound beep
    if (typeof AudioEngine !== 'undefined' && AudioEngine.playBeep) {
      AudioEngine.playBeep(850, 'sine', 0.08, 0.02);
    }
  }

  // List Rows Click Event Listeners
  if (indIndexCol) {
    const rows = indIndexCol.querySelectorAll('.industry-index-row');
    rows.forEach((row, i) => {
      row.addEventListener('click', () => {
        selectIndustry(i, false);
      });
    });

    // Arrow Up / Arrow Down / Home / End Keyboard Navigation
    indIndexCol.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = (currentIndustryIndex + 1) % industriesData.length;
        selectIndustry(nextIdx, true);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx = (currentIndustryIndex - 1 + industriesData.length) % industriesData.length;
        selectIndustry(prevIdx, true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectIndustry(0, true);
      } else if (e.key === 'End') {
        e.preventDefault();
        selectIndustry(industriesData.length - 1, true);
      }
    });
  }

  // Nodes Click Event Listeners
  if (indNodesLayer) {
    indNodesLayer.addEventListener('click', (e) => {
      const btn = e.target.closest('.industry-node-btn');
      if (btn) {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        if (!isNaN(idx)) {
          selectIndustry(idx, false);
        }
      }
    });
  }

  // Window Resize & ResizeObserver for Dynamic Leader Line Redraw
  window.addEventListener('resize', updateLeaderLine);

  if (typeof ResizeObserver !== 'undefined') {
    const hudObserver = new ResizeObserver(() => {
      updateLeaderLine();
    });
    if (indStageCol) hudObserver.observe(indStageCol);
    if (indHudCard) hudObserver.observe(indHudCard);
  }

  // Initialize Leader Line on Page Ready & on Scroll
  setTimeout(() => {
    updateLeaderLine();
  }, 300);

  // Expose selectIndustry globally for external triggers if needed
  window.selectIndustry = selectIndustry;

  // 10D. Cosmic Shader Background for Industries Section (Disabled per user request)
  function initIndustryShaderBackground() {
    // Disabled to remove orange moving background over Earth canvas
    return;
    const canvas = document.getElementById('industryShaderCanvas');
    const section = document.getElementById('industries');
    if (!canvas || !section) return;

    let gl;
    try {
      gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
    } catch (e) {
      return;
    }
    if (!gl) return;

    const vsSource = `#version 300 es
precision highp float;
in vec4 position;
void main(){
  gl_Position = position;
}`;

    const fsSource = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)
float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}
float noise(in vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
  float
  a=rnd(i),
  b=rnd(i+vec2(1,0)),
  c=rnd(i+vec2(0,1)),
  d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 p) {
  float t=.0, a=1.; mat2 m=mat2(1.,-.5,.2,1.2);
  for (int i=0; i<5; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
  }
  return t;
}
float clouds(vec2 p) {
	float d=1., t=.0;
	for (float i=.0; i<3.; i++) {
		float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);
		t=mix(t,d,a);
		d=a;
		p*=2./(i+1.);
	}
	return t;
}
void main(void) {
	vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
	vec3 col=vec3(0);
	float bg=clouds(vec2(st.x+T*.5,-st.y));
	uv*=1.-.3*(sin(T*.2)*.5+.5);
	for (float i=1.; i<12.; i++) {
		uv+=.1*cos(i*vec2(.1+.01*i, .8)+i*i+T*.5+.1*uv.x);
		vec2 p=uv;
		float d=length(p);
		col+=.00125/d*(cos(sin(i)*vec3(1,2,3))+1.);
		float b=noise(i+p+bg*1.731);
		col+=.002*b/length(max(p,vec2(b*p.x*.02,p.y)));
		col=mix(col,vec3(bg*.25,bg*.137,bg*.05),d);
	}
	O=vec4(col,1);
}`;

    function createShader(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = createShader(gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'resolution');
    const timeLoc = gl.getUniformLocation(program, 'time');

    let isVisible = false;
    let animId = null;

    function resize() {
      const rect = section.getBoundingClientRect();
      const dpr = Math.max(1, 0.5 * (window.devicePixelRatio || 1));
      const w = Math.floor(rect.width * dpr);
      const h = Math.floor(rect.height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    function render(now) {
      if (!isVisible) return;
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

      if (resLoc) gl.uniform2f(resLoc, canvas.width, canvas.height);
      if (timeLoc) gl.uniform1f(timeLoc, now * 1e-3);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animId = requestAnimationFrame(render);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          isVisible = true;
          resize();
          if (!animId) animId = requestAnimationFrame(render);
        } else {
          isVisible = false;
          if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
          }
        }
      });
    }, { threshold: 0.05 });

    observer.observe(section);
  }

  initIndustryShaderBackground();



  // =========================================================================
  // 10C. Portfolio & Verified Case Studies: Story-Flow Rows Controller
  // =========================================================================
  const caseStudiesData = [
    {
      index: "01",
      initials: "S11",
      name: "Studio 11 Salon & Spa",
      category: "Luxury Salon Chain • Retail",
      challenge: "Multi-location digital booking friction and fragmented local franchise presence across nationwide centers.",
      solution: "Architected unified high-speed booking portal, automated appointment sync, and localized franchise search visibility.",
      technologies: ["WordPress / Custom Engine", "Node.js API", "Geo-location routing", "High-performance CDN"],
      metrics: [
        { target: 210, prefix: "+", suffix: "%", decimals: 0, label: "ONLINE APPOINTMENTS" },
        { target: 40, prefix: "", suffix: "+", decimals: 0, label: "FRANCHISES UNIFIED" }
      ]
    },
    {
      index: "02",
      initials: "TNG",
      name: "TNG Global",
      category: "Enterprise Cloud Infrastructure • B2B",
      challenge: "Legacy corporate architecture struggling with high-concurrency client requests and data visibility.",
      solution: "Re-platformed into modern microservices with responsive enterprise dashboard and sub-50ms API response.",
      technologies: ["React", "Next.js", "TypeScript", "PostgreSQL", "AWS Elastic Cloud"],
      metrics: [
        { target: 99.99, prefix: "", suffix: "%", decimals: 2, label: "UPTIME" },
        { target: 65, prefix: "", suffix: "%", decimals: 0, label: "LATENCY REDUCTION" }
      ]
    },
    {
      index: "03",
      initials: "PT",
      name: "Puratap Drinking Water Systems",
      category: "D2C E-Commerce • Clean Water Technology",
      challenge: "Conversion drop-offs during filter cartridge subscription checkout and field service lead capture.",
      solution: "Re-engineered checkout UX with instant 1-click recurring renewals and automated field tech dispatcher.",
      technologies: ["WooCommerce Headless", "Stripe Subscriptions", "Custom Lead Routing"],
      metrics: [
        { target: 42, prefix: "+", suffix: "%", decimals: 0, label: "CHECKOUT CONVERSION" },
        { target: 30000, prefix: "", suffix: "+", decimals: 0, separator: true, label: "ACTIVE SUBSCRIBERS" }
      ]
    },
    {
      index: "04",
      initials: "TB",
      name: "TechBehemoths Excellence Showcase",
      category: "Global Award Winning Web Architecture",
      challenge: "Deliver international-grade React.JS web performance under rigorous European benchmark standards.",
      solution: "Designed headless architecture achieving 100/100 Lighthouse performance metrics and automated SMM integration.",
      technologies: ["ReactJS", "Next.js", "Tailwind CSS", "Optimized WebGL", "Cloudflare Edge"],
      metrics: [
        { static: "2025", label: "TECHBEHEMOTHS GLOBAL WINNER" },
        { static: "Berlin, Germany", smaller: true, label: "AWARD LOCATION" }
      ]
    }
  ];

  function renderPortfolioStoryRows() {
    const listContainer = document.getElementById('portfolioRowsList');
    if (!listContainer) return;

    listContainer.innerHTML = caseStudiesData.map((cs) => {
      const metricsHtml = cs.metrics.map((m, mIdx) => {
        const divider = mIdx > 0 ? '<div class="result-metric-divider" aria-hidden="true"></div>' : '';
        if (m.static) {
          return `
            ${divider}
            <div class="result-metric-item">
              <div class="metric-number static-text ${m.smaller ? 'smaller-text' : ''}">${m.static}</div>
              <span class="metric-caption">${m.label}</span>
            </div>
          `;
        }
        return `
          ${divider}
          <div class="result-metric-item">
            <div class="metric-number"
                 data-target="${m.target}"
                 data-prefix="${m.prefix || ''}"
                 data-suffix="${m.suffix || ''}"
                 data-decimals="${m.decimals || 0}"
                 data-separator="${m.separator ? 'true' : 'false'}">
              ${m.prefix || ''}0${m.suffix || ''}
            </div>
            <span class="metric-caption">${m.label}</span>
          </div>
        `;
      }).join('');

      return `
        <article class="story-row-card" data-index="${cs.index}">
          <!-- Left 3px Gold Accent Bar -->
          <div class="row-accent-bar" aria-hidden="true"></div>

          <!-- 1. Client Cell -->
          <div class="row-cell cell-client">
            <div>
              <div class="client-badge-wrapper">
                <div class="client-badge" title="${cs.name}">
                  <span class="client-badge-initials">${cs.initials}</span>
                </div>
              </div>
              <div class="client-info">
                <h3 class="client-name">${cs.name}</h3>
                <span class="client-category">${cs.category}</span>
              </div>
            </div>
            <div class="client-index-num" aria-hidden="true">${cs.index}</div>
          </div>

          <!-- 2. Challenge Cell -->
          <div class="row-cell cell-challenge">
            <span class="mobile-cell-label" aria-hidden="true">CHALLENGE</span>
            <p class="challenge-text">${cs.challenge}</p>
          </div>

          <!-- 3. Arrow Cell 1 -->
          <div class="row-cell cell-arrow cell-arrow-1" aria-hidden="true">
            <div class="arrow-dashed-line"></div>
            <div class="arrow-circle"><span>&rarr;</span></div>
            <div class="arrow-dot"></div>
          </div>

          <!-- 4. Solution Cell -->
          <div class="row-cell cell-solution">
            <span class="mobile-cell-label" aria-hidden="true">SOLUTION</span>
            <p class="solution-text">${cs.solution}</p>
            <div class="solution-tech-divider" aria-hidden="true"></div>
            <span class="tech-label-mono">TECHNOLOGY</span>
            <div class="tech-chips-list">
              ${cs.technologies.map(tech => `<span class="tech-chip">${tech}</span>`).join('')}
            </div>
          </div>

          <!-- 5. Arrow Cell 2 -->
          <div class="row-cell cell-arrow cell-arrow-2" aria-hidden="true">
            <div class="arrow-dashed-line"></div>
            <div class="arrow-circle"><span>&rarr;</span></div>
            <div class="arrow-dot"></div>
          </div>

          <!-- 6. Result Cell -->
          <div class="row-cell cell-result">
            <span class="mobile-cell-label" aria-hidden="true">RESULT</span>
            <!-- Green Circular Check Badge with continuous soft ripple -->
            <div class="result-check-badge" title="Verified Client Result" aria-label="Verified Result">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="result-metrics-wrap">
              ${metricsHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');

    initPortfolioStoryInteractions();
  }

  function initPortfolioStoryInteractions() {
    const cards = document.querySelectorAll('.story-row-card');
    if (!cards.length) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Interactive Hover Spotlight (--mx, --my) & Micro-tones
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      });

      card.addEventListener('mouseenter', () => {
        if (typeof AudioEngine !== 'undefined' && AudioEngine.playBeep) {
          AudioEngine.playBeep(680, 'sine', 0.035, 0.012);
        }
      });
    });

    // Staggered Entrance via IntersectionObserver (re-triggers on every visit)
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const card = entry.target;
          if (entry.isIntersecting) {
            card.classList.add('row-entered');

            if (prefersReducedMotion) {
              // Set final values immediately
              card.querySelectorAll('.metric-number[data-target]').forEach(el => {
                const target = parseFloat(el.getAttribute('data-target'));
                const prefix = el.getAttribute('data-prefix') || '';
                const suffix = el.getAttribute('data-suffix') || '';
                const decimals = parseInt(el.getAttribute('data-decimals'), 10) || 0;
                const separator = el.getAttribute('data-separator') === 'true';
                let formatted = decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString();
                if (separator) formatted = Math.round(target).toLocaleString('en-US');
                el.textContent = `${prefix}${formatted}${suffix}`;
                el.classList.add('glow-finish');
              });
            } else {
              // Trigger number count-up after ~1.0s (aligned with result cell entrance)
              setTimeout(() => {
                animateRowCounters(card);
              }, 1000);
            }
          } else {
            // When scrolling out of view, reset so it fades in every time visited
            card.classList.remove('row-entered');
            card.querySelectorAll('.metric-number[data-target]').forEach(el => {
              const prefix = el.getAttribute('data-prefix') || '';
              const suffix = el.getAttribute('data-suffix') || '';
              el.textContent = `${prefix}0${suffix}`;
              el.classList.remove('glow-finish');
            });
          }
        });
      }, {
        threshold: window.innerWidth <= 768 ? 0.12 : 0.22,
        rootMargin: '0px 0px -40px 0px'
      });

      cards.forEach(card => observer.observe(card));
    } else {
      cards.forEach(card => {
        card.classList.add('row-entered');
        animateRowCounters(card);
      });
    }
  }

  // Animate counters over 1.4s with ease-out cubic curve
  function animateRowCounters(card) {
    const counterEls = card.querySelectorAll('.metric-number[data-target]');
    const duration = 1400; // 1.4s

    counterEls.forEach(el => {
      const target = parseFloat(el.getAttribute('data-target'));
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = parseInt(el.getAttribute('data-decimals'), 10) || 0;
      const separator = el.getAttribute('data-separator') === 'true';

      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Ease-out cubic: 1 - (1 - t)^3
        const ease = 1 - Math.pow(1 - progress, 3);
        const currentVal = ease * target;

        let displayVal = '';
        if (decimals > 0) {
          displayVal = currentVal.toFixed(decimals);
        } else {
          const rounded = Math.round(currentVal);
          displayVal = separator ? rounded.toLocaleString('en-US') : rounded.toString();
        }

        el.textContent = `${prefix}${displayVal}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          // Snap to exact target formatted value
          let finalVal = decimals > 0 ? target.toFixed(decimals) : Math.round(target).toString();
          if (separator) finalVal = Math.round(target).toLocaleString('en-US');
          el.textContent = `${prefix}${finalVal}${suffix}`;

          // Brief gold glow on completion
          el.classList.add('glow-finish');
          setTimeout(() => {
            el.classList.remove('glow-finish');
          }, 900);

          if (typeof AudioEngine !== 'undefined' && AudioEngine.playBeep) {
            AudioEngine.playBeep(920, 'sine', 0.05, 0.015);
          }
        }
      }

      requestAnimationFrame(update);
    });
  }

  // Initialize Portfolio Story Rows
  renderPortfolioStoryRows();



  // Project estimator logic is loaded from estimator.js.

  // =========================================================================
  // 12. Lead Capture Form with UTM Tracking & WhatsApp Sync
  // =========================================================================
  const leadForm = document.getElementById('riyadviLeadForm');
  const formFeedback = document.getElementById('formFeedback');

  // Parse URL UTM query parameters
  const urlParams = new URLSearchParams(window.location.search);
  const utmFields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  utmFields.forEach((field) => {
    const input = document.getElementById(field);
    if (input && urlParams.has(field)) {
      input.value = urlParams.get(field);
    }
  });

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value || 'Client';
      const service = document.getElementById('contactService')?.value || 'Digital Solutions';

      if (formFeedback) {
        formFeedback.style.display = 'block';
        formFeedback.innerHTML = `Thank you, <strong>${name}</strong>! Your inquiry for <em>${service}</em> has been securely registered. A technical director will contact you within 2 business hours.`;
      }
      AudioEngine.playBeep(920, 'sine', 0.15, 0.04);
      leadForm.reset();
    });

    const btnFreeConsult = document.getElementById('btnFreeConsult');
    if (btnFreeConsult) {
      btnFreeConsult.addEventListener('click', () => {
        const phone = document.getElementById('contactPhone')?.value || '';
        const name = document.getElementById('contactName')?.value || '';
        const text = encodeURIComponent(`Hello Riyadvi Team! I am ${name}. I would like to claim my Free Growth Consultation.`);
        window.open(`https://wa.me/918072487427?text=${text}`, '_blank');
      });
    }
  }

  // =========================================================================
  // Volumetric Studio 3D Stage & Overhead Spotlight Controller (#awards)
  // =========================================================================
  const awardsSection = document.getElementById('awards');
  const vstudioLightPools = document.getElementById('vstudioLightPools');
  const vstudioBeams = document.getElementById('vstudioBeams');
  const bulbs = [
    document.getElementById('vstudioBulb1'),
    document.getElementById('vstudioBulb2'),
    document.getElementById('vstudioBulb3')
  ].filter(Boolean);

  function setVStudioLights(on) {
    if (vstudioLightPools) {
      if (on) vstudioLightPools.classList.add('lights-on');
      else vstudioLightPools.classList.remove('lights-on');
    }
    if (vstudioBeams) {
      if (on) vstudioBeams.classList.add('lights-on');
      else vstudioBeams.classList.remove('lights-on');
    }
    bulbs.forEach(b => {
      if (on) b.classList.add('lit');
      else b.classList.remove('lit');
    });
  }

  let isFlickering = false;
  let flickerRunId = 0;

  async function triggerStudioFlicker(force = false) {
    if (isFlickering && !force) return;
    isFlickering = true;
    const currentRun = ++flickerRunId;

    // Reset lights to OFF state before boot-up sequence
    setVStudioLights(false);

    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    // Realistic studio arc lamp boot-up flicker sequence
    await sleep(250);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(true);
    await sleep(90);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(false);
    await sleep(200);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(true);
    await sleep(45);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(false);
    await sleep(150);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(true);
    await sleep(35);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(false);
    await sleep(55);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(true);
    await sleep(35);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(false);
    await sleep(250);
    if (currentRun !== flickerRunId) return;
    setVStudioLights(true);

    isFlickering = false;
  }

  // Trigger flicker sequence EVERY time awards section scrolls into view
  if (awardsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerStudioFlicker();
        } else {
          // When scrolled out of view, turn lights off so they trigger fresh when re-entering
          flickerRunId++;
          isFlickering = false;
          setVStudioLights(false);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(awardsSection);
  } else {
    setTimeout(triggerStudioFlicker, 600);
  }

  // Also re-trigger whenever user clicks any Awards navigation link or starts on /awards
  if (awardsSection && awardsSection.getBoundingClientRect().top < (window.innerHeight || 900)) {
    setTimeout(() => triggerStudioFlicker(true), 220);
  }
  document.querySelectorAll('a[href="#awards"], a[href="/awards"]').forEach(link => {
    link.addEventListener('click', () => {
      setTimeout(() => triggerStudioFlicker(true), 250);
    });
  });

  // =========================================================================
  // =========================================================================
  // 17. Straight Vertical Journey Timeline Engine (GSAP & ScrollTrigger)
  // =========================================================================
  function initStraightTimeline() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('GSAP or ScrollTrigger not loaded.');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    const track = document.getElementById('timeline01Track') || document.getElementById('timelineStraightTrack');
    const lineFill = document.getElementById('straightLineFill');
    if (!track || !lineFill) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Straight vertical golden axis line fill as user scrolls
    if (prefersReducedMotion) {
      lineFill.style.height = '100%';
      document.querySelectorAll('.timeline-01-node-pin, .node-gold-pin').forEach(pin => pin.classList.add('active'));
      return;
    }

    gsap.fromTo(lineFill, {
      height: '0%'
    }, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: track,
        start: 'top 75%',
        end: 'bottom 45%',
        scrub: 0.5
      }
    });

    // 2. Animate each straight milestone node into view
    const rows = document.querySelectorAll('.timeline-01-row');
    rows.forEach((row) => {
      const pin = row.querySelector('.timeline-01-node-pin');
      const content = row.querySelector('.timeline-01-content-side');
      const imgCard = row.querySelector('.timeline-01-img-card');
      const isEven = row.classList.contains('row-even');

      if (content) gsap.set(content, { opacity: 0.3, x: isEven ? 20 : -20 });
      if (imgCard) gsap.set(imgCard, { opacity: 0.4, scale: 0.96 });

      ScrollTrigger.create({
        trigger: row,
        start: 'top 80%',
        end: 'bottom 20%',
        onEnter: () => {
          if (pin) pin.classList.add('active');
          if (content) gsap.to(content, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' });
          if (imgCard) gsap.to(imgCard, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' });
        },
        onLeave: () => {
          if (pin) pin.classList.remove('active');
          if (content) gsap.to(content, { opacity: 0.3, x: isEven ? 20 : -20, duration: 0.3 });
          if (imgCard) gsap.to(imgCard, { opacity: 0.4, scale: 0.96, duration: 0.3 });
        },
        onEnterBack: () => {
          if (pin) pin.classList.add('active');
          if (content) gsap.to(content, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' });
          if (imgCard) gsap.to(imgCard, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' });
        },
        onLeaveBack: () => {
          if (pin) pin.classList.remove('active');
          if (content) gsap.to(content, { opacity: 0.3, x: isEven ? 20 : -20, duration: 0.3 });
          if (imgCard) gsap.to(imgCard, { opacity: 0.4, scale: 0.96, duration: 0.3 });
        }
      });
    });

    // 3. Connect line into 6-Step Systematic Methodology Box & sequential card activation
    const processBox = document.getElementById('timelineProcessBox');
    const terminalPin = document.getElementById('processTerminalPin');
    const processCards = document.querySelectorAll('.process-step-card');

    if (processBox) {
      ScrollTrigger.create({
        trigger: processBox,
        start: 'top 85%',
        end: 'bottom 15%',
        onEnter: () => {
          if (terminalPin) terminalPin.classList.add('active');
          processCards.forEach((card, idx) => {
            setTimeout(() => {
              card.classList.add('active');
            }, idx * 80);
          });
        },
        onEnterBack: () => {
          if (terminalPin) terminalPin.classList.add('active');
          processCards.forEach(card => card.classList.add('active'));
        },
        onLeaveBack: () => {
          if (terminalPin) terminalPin.classList.remove('active');
          processCards.forEach(card => card.classList.remove('active'));
        }
      });
    }

    // Also support fallback straight-milestone-node if any
    const legacyNodes = document.querySelectorAll('.straight-milestone-node');
    legacyNodes.forEach((node) => {
      const pin = node.querySelector('.node-gold-pin');
      const card = node.querySelector('.milestone-card-straight');
      const stem = node.querySelector('.node-branch-stem');

      gsap.set(card, { opacity: 0.25, x: 20 });
      gsap.set(stem, { scaleX: 0, transformOrigin: 'left center' });

      ScrollTrigger.create({
        trigger: node,
        start: 'top 78%',
        end: 'bottom 20%',
        onEnter: () => {
          if (pin) pin.classList.add('active');
          gsap.to(stem, { scaleX: 1, duration: 0.4, ease: 'power2.out' });
          gsap.to(card, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' });
        },
        onLeave: () => {
          if (pin) pin.classList.remove('active');
          gsap.to(stem, { scaleX: 0, duration: 0.3 });
          gsap.to(card, { opacity: 0.25, x: 20, duration: 0.3 });
        },
        onEnterBack: () => {
          if (pin) pin.classList.add('active');
          gsap.to(stem, { scaleX: 1, duration: 0.4, ease: 'power2.out' });
          gsap.to(card, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' });
        },
        onLeaveBack: () => {
          if (pin) pin.classList.remove('active');
          gsap.to(stem, { scaleX: 0, duration: 0.3 });
          gsap.to(card, { opacity: 0.25, x: 20, duration: 0.3 });
        }
      });
    });

    window.addEventListener('resize', () => {
      ScrollTrigger.refresh();
    }, { passive: true });
  }

  // Initialize Straight Timeline
  initStraightTimeline();

  // =========================================================================
  // 18. Universal Scroll-Triggered Fade-Up Reveal Engine
  //     Consistent, premium fade-up with blur-to-clear across the ENTIRE website.
  //     Easing: cubic-bezier(0.22, 1, 0.36, 1), Duration: ~900ms, Offset: ~42px.
  //     Independent staggered entrance for each card (100–140ms delay).
  //     Re-triggers smoothly when scrolling up/down on every visit.
  // =========================================================================
  const ScrollRevealEngine = (() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer = null;
    const registeredElements = new Set();

    // Registry of standalone elements (section headers, badges, titles, descriptions, standalone cards)
    const singleSelectors = [
      // Home Company Speciality, Client Focus, Industry Focus & Closing CTA
      '#homeServices .hs-head',
      '#homeServices .fr-list-col',
      '#homeServices .fr-chart-col',
      '#clientFocus .fx-head-row',
      '#clientFocus .fx-axis-bar',
      '#industryFocus .fx-head-row',
      '#industryFocus .fx-axis-bar',
      '#homeCta .hcta-inner',

      // About Section
      '#about .timeline-01-badge',
      '#about .timeline-01-title',
      '#about .timeline-01-desc',
      '#about .timeline-01-process-header',
      '#about .timeline-01-process-footer',
      '#about .about-achieved-header',
      '#timelineProcessBox .rp-header',

      // Awards Section (excluded when .awards-flythrough-section uses 3D scroll-driven fly-through)
      '#awards:not(.awards-flythrough-section) .center-header .sub-badge',
      '#awards:not(.awards-flythrough-section) .center-header .section-title',
      '#awards:not(.awards-flythrough-section) .center-header .section-subtitle',

      // Services Section
      '#services .bento-services-header .sub-badge',
      '#services .bento-services-header .section-title',
      '#services .bento-services-header .section-subtitle',
      '#services .bento-services-header .bento-pill-cta',
      '#services .bento-category-tabs',
      '#services .d2-disciplines-header',
      '#services .d2-disciplines-menu',
      '#services .d2-stage-display',

      // Industries Section
      '#industries .industries-header-left .sub-badge',
      '#industries .industries-header-left .section-title',
      '#industries .industries-header-left .section-subtitle',
      '#industries .industry-index-col',
      '#industries .industry-hud-card',
      '#industries .industry-hud-stage .industry-hud-card',
      '#industries .industry-hud-stage .industry-hud-readout',
      '#digitalTransformation .ind-transform-tabs',
      '#digitalTransformation .ind-transform-stage',

      // Guardian Section
      '#guardian .guardian-badges-row',
      '#guardian .guardian-main-heading',
      '#guardian .guardian-title',
      '#guardian .guardian-lead-desc',
      '#guardian .guardian-shield-area',
      '#guardian .guardian-connector-stem',
      '#guardian .guardian-hero-action',
      '#guardian .guardian-hero-cta',
      '#guardian .funnel-heading-group',
      '#guardian .guardian-funnel-header .guardian-funnel-title',
      '#guardian .guardian-funnel-header .guardian-funnel-lead',
      '#guardian .guardian-trust-strip',

      // Global Presence (integrated inside Estimator)
      '#global-presence .center-header .sub-badge',
      '#global-presence .center-header .section-title',
      '#global-presence .center-header .section-subtitle',
      '#global-presence .global-map-console',
      '#estimator .estimator-sub-divider',

      // Estimator Section (Phone Boarding Pass zones — avoids animating individual option buttons across steps)
      '#estimator .center-header .sub-badge',
      '#estimator .center-header .section-title',
      '#estimator .center-header .section-subtitle',
      '#estimator .bp-card-intro',
      '#estimator .bp-est-left',
      '#estimator .bp-est-right',

      // Contact Section
      '#contact .center-header .sub-badge',
      '#contact .center-header .section-title',
      '#contact .center-header .section-subtitle',
      '#contact .contact-lead-form',
      '#contact .hero-left',
      '#contact .console-header',
      '#contact .boarding-pass',

      // Careers Section
      '#careers .company-careers-card',

      // FAQ Section
      '#faq .center-header .sub-badge',
      '#faq .center-header .section-title',
      '#faq .center-header .section-subtitle'
    ];

    // Registry of card groups: multiple cards/elements that stagger sequentially when scrolled into view
    const groupConfigs = [
      // Home Customer Satisfaction (Mission, Vision, Goal)
      {
        container: '#customerSatisfaction',
        items: '.cs-heading, .cs-intro, .cs-stage',
        staggerMs: 140
      },
      // Home Client Reviews Orbital Showcase
      {
        container: '#homeReviews',
        items: '.hr-section-head, .hr-orbit-col, .hr-kicker, .hr-quote-stage',
        staggerMs: 140
      },
      // Home Proof of Impact
      {
        container: '#impact',
        items: '.eyebrow, h2, .heading > p, .service-tabs, .impact-copy, .impact-art',
        staggerMs: 140
      },
      // Home Behind the Build (inner non-sticky elements only — never transform #build or .rb-pin)
      {
        container: '#build',
        items: '.rb-copy .eyebrow, .rb-copy h2, .rb-copy .rb-description, .rb-copy .rb-steps, .rb-visual',
        staggerMs: 140
      },
      // Home Business Solution Finder
      {
        container: '#finder',
        items: '.eyebrow, h2, .heading > p, #solution-form, #solution-result',
        staggerMs: 140
      },
      // Footer content
      {
        container: '#footer',
        items: '.footer-brand, .footer-nav, .footer-bottom',
        staggerMs: 140
      },
      // About timeline milestone rows
      {
        container: '#about .timeline-01-items',
        items: '.timeline-01-row',
        staggerMs: 140
      },
      // About 6-step methodology cards
      {
        container: '#about .process-steps-grid',
        items: '.process-step-card',
        staggerMs: 100
      },
      // About What We Achieved milestone stats
      {
        container: '#about .about-achieved-grid',
        items: '.about-achieved-card',
        staggerMs: 110
      },
      // Awards credibility cards
      {
        container: '#awards .awards-grid',
        items: '.award-card',
        staggerMs: 130
      },
      // Bento Development Cards
      {
        container: '#bentoGroupDevelopment',
        items: '.bento-card',
        staggerMs: 120
      },
      // Bento Designing Cards
      {
        container: '#bentoGroupDesign',
        items: '.bento-card',
        staggerMs: 130
      },
      // Bento Marketing Cards
      {
        container: '#bentoGroupMarketing',
        items: '.bento-card',
        staggerMs: 130
      },
      // Industries 10 Index Rows
      {
        container: '#industries .industry-hud-index',
        items: '.industry-hud-row',
        staggerMs: 50
      },
      // Guardian 3 Feature Cards
      {
        container: '#guardian .guardian-features-tree',
        items: '.guardian-feature-card',
        staggerMs: 120
      },
      // Guardian 3 Feature Cards (legacy selector fallback)
      {
        container: '#guardian .guardian-features-row',
        items: '.guardian-feature-card',
        staggerMs: 130
      },
      // Guardian 4 Funnel Tier Cards
      {
        container: '#guardian .funnel-cards-row',
        items: '.tier-card',
        staggerMs: 110
      },
      // Guardian 4 Funnel Cards (legacy selector fallback)
      {
        container: '#guardian .guardian-funnel-grid',
        items: '.guardian-funnel-card',
        staggerMs: 130
      },
      // Global Presence Map Markers
      {
        container: '#global-presence .global-map-stage',
        items: '.map-marker-label',
        staggerMs: 140
      },
      // Estimator Console Zones (legacy)
      {
        container: '#estimatorBox',
        items: '.estimator-stepper-zone, .estimator-question-zone, .estimator-blueprint-zone',
        staggerMs: 130
      },
      // Contact Direct Channels (legacy + current cards)
      {
        container: '#contact .contact-channels-box',
        items: '.contact-channel-item',
        staggerMs: 120
      },
      {
        container: '#contact .contact-grid',
        items: '.contact-card',
        staggerMs: 100
      },
      {
        container: '#contact .form-wrapper',
        items: '.form-section-block',
        staggerMs: 90
      },
      // Careers content blocks
      {
        container: '#careers .company-careers-card',
        items: '.company-careers-copy, .company-section-cta',
        staggerMs: 120
      },
      // FAQ accordion rows
      {
        container: '#faq .company-faq-list',
        items: '.company-faq-item',
        staggerMs: 85
      }
    ];

    function registerItem(el, delayMs = 0) {
      if (!el || registeredElements.has(el)) return;
      registeredElements.add(el);

      el.classList.add('scroll-reveal-item');
      if (delayMs > 0) {
        el.style.setProperty('--reveal-delay', `${delayMs}ms`);
        el.setAttribute('data-reveal-delay', delayMs);
      }

      // Check if element is already within or above the 92% viewport line on load
      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < windowH * 0.92 && rect.bottom > 0) {
        el.classList.add('is-revealed');
        if (el.classList.contains('story-row-card')) {
          el.classList.add('row-entered');
        }
        setTimeout(() => {
          if (el.classList.contains('is-revealed')) {
            el.classList.add('is-settled');
          }
        }, 950 + delayMs);
      }

      if (observer) {
        observer.observe(el);
      }
    }

    function init() {
      if (prefersReducedMotion) {
        // Respect accessibility: do not add scroll-reveal-active, elements remain 100% visible
        return;
      }

      // Safe activation: activates reveal styles only once JS engine is loaded
      document.documentElement.classList.add('scroll-reveal-active');

      if (!('IntersectionObserver' in window)) {
        // Fallback for browsers without IntersectionObserver
        document.querySelectorAll(singleSelectors.join(',')).forEach(el => {
          el.classList.add('scroll-reveal-item', 'is-revealed', 'is-settled');
        });
        return;
      }

      function revealElement(el) {
        if (!el || el.classList.contains('is-revealed')) return;
        el.classList.add('is-revealed');
        if (el.classList.contains('story-row-card')) {
          el.classList.add('row-entered');
        }
        if (observer) observer.unobserve(el);
        const delayMs = parseFloat(el.getAttribute('data-reveal-delay') || 0);
        setTimeout(() => {
          if (el.classList.contains('is-revealed')) {
            el.classList.add('is-settled');
          }
        }, 950 + delayMs);
      }

      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
          }
        });
      }, {
        root: null,
        rootMargin: '0px 0px -4% 0px',
        threshold: 0.15
      });

      // 1. Register all single selectors
      singleSelectors.forEach(sel => {
        document.querySelectorAll(sel).forEach(el => registerItem(el, 0));
      });

      // 2. Register all staggered card groups
      groupConfigs.forEach(({ container, items, staggerMs }) => {
        const contEl = document.querySelector(container);
        if (!contEl) return;
        const itemEls = contEl.querySelectorAll(items);
        itemEls.forEach((item, idx) => {
          registerItem(item, idx * staggerMs);
        });
      });

      // 3. Register any custom elements marked with [data-reveal] or .scroll-reveal
      document.querySelectorAll('[data-reveal], .scroll-reveal').forEach(el => {
        registerItem(el, 0);
      });

      // 4. Fast-scroll & bottom-of-page safety check: reveal items as soon as they reach/pass 90% viewport
      let scrollCheckRaf = null;
      const runScrollRevealCheck = () => {
        scrollCheckRaf = null;
        const windowH = window.innerHeight || document.documentElement.clientHeight;
        const atBottom = (windowH + window.scrollY) >= (document.documentElement.scrollHeight - 70);
        document.querySelectorAll('.scroll-reveal-item:not(.is-revealed)').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (atBottom || (rect.top < windowH * 0.90 && rect.bottom > -200) || rect.bottom <= 0) {
            revealElement(el);
          }
        });
      };
      window.addEventListener('scroll', () => {
        if (!scrollCheckRaf) scrollCheckRaf = requestAnimationFrame(runScrollRevealCheck);
      }, { passive: true });
    }

    function refreshGroup(containerEl, staggerMs = 120) {
      if (!containerEl) return;
      const items = containerEl.querySelectorAll('.bento-card, .scroll-reveal-item');
      items.forEach((item, idx) => {
        item.classList.remove('is-revealed', 'is-settled');
        const delayMs = idx * staggerMs;
        item.style.setProperty('--reveal-delay', `${delayMs}ms`);
        item.setAttribute('data-reveal-delay', delayMs);
        setTimeout(() => {
          item.classList.add('is-revealed');
          setTimeout(() => {
            if (item.classList.contains('is-revealed')) {
              item.classList.add('is-settled');
            }
          }, 950 + delayMs);
        }, 40);
      });
    }

    function scanNewElements() {
      // Re-scan for dynamically rendered items
      groupConfigs.forEach(({ container, items, staggerMs }) => {
        const contEl = document.querySelector(container);
        if (!contEl) return;
        const itemEls = contEl.querySelectorAll(items);
        itemEls.forEach((item, idx) => {
          registerItem(item, idx * staggerMs);
        });
      });
    }

    return {
      init,
      registerItem,
      refreshGroup,
      scanNewElements
    };
  })();

  // Initialize Global Scroll-Triggered Fade-Up Engine
  ScrollRevealEngine.init();

});




// =========================================================================
// SERVICES SECTION: 3D COVERFLOW CAROUSEL & FULL-SCREEN CHAPTER VIEW ENGINE
// =========================================================================
// =========================================================================
// SERVICES SECTION: 3D COVERFLOW CAROUSEL WITH DEDICATED SERVICE PAGES
// =========================================================================

(function initServicesCoverflowEngine() {
  // 1. DATA ARRAY: 9 SERVICES
  const SERVICES_DATA = [
    {
      id: 'web',
      category: 'development',
      categoryLabel: 'DEVELOPMENT',
      num: '01',
      tag: '01 // CORE',
      name: 'Web Development',
      oneLiner: 'We build high-performance, responsive, and scalable websites that deliver exceptional digital experiences.',
      image: '/assets/bento_web_dev.gif'
    },
    {
      id: 'custom',
      category: 'development',
      categoryLabel: 'DEVELOPMENT',
      num: '02',
      tag: '02 // ENTERPRISE',
      name: 'Custom Software Development',
      oneLiner: 'We transform complex business requirements into powerful, tailor-made software solutions.',
      image: '/assets/bento_custom_software.gif'
    },
    {
      id: 'mobile',
      category: 'development',
      categoryLabel: 'DEVELOPMENT',
      num: '03',
      tag: '03 // MOBILE',
      name: 'Mobile App Development',
      oneLiner: 'We create feature-rich mobile applications that connect businesses with customers.',
      image: '/assets/bento_mobile_dev.gif'
    },
    {
      id: 'ecommerce',
      category: 'development',
      categoryLabel: 'DEVELOPMENT',
      num: '04',
      tag: '04 // COMMERCE',
      name: 'E-Commerce Solutions',
      oneLiner: 'We develop powerful e-commerce platforms that turn visitors into customers.',
      image: '/assets/bento_ecommerce.gif'
    },
    {
      id: 'gamedev',
      category: 'development',
      categoryLabel: 'DEVELOPMENT',
      num: '05',
      tag: '05 // GAMING',
      name: 'Game Development',
      oneLiner: 'We bring creative ideas to life through immersive, interactive, and engaging gaming experiences.',
      image: '/assets/bento_game_dev.gif'
    },
    {
      id: 'arvr',
      category: 'development',
      categoryLabel: 'DEVELOPMENT',
      num: '06',
      tag: '06 // IMMERSIVE',
      name: 'AR/VR Development',
      oneLiner: 'We create immersive Augmented Reality and Virtual Reality experiences that blend digital content with the physical world.',
      image: '/assets/bento_ar_vr.gif'
    },
    {
      id: 'design',
      category: 'designing',
      categoryLabel: 'DESIGN',
      num: '07',
      tag: '07 // EXPERIENCE',
      name: 'UI/UX Design',
      oneLiner: 'We design meaningful digital experiences that combine visual creativity with effortless functionality.',
      image: '/assets/bento_ui_ux.gif'
    },
    {
      id: '3d',
      category: 'designing',
      categoryLabel: '3D ART',
      num: '08',
      tag: '08 // VISUALIZATION',
      name: '3D Modeling',
      oneLiner: 'We transform concepts and ideas into detailed, realistic, and visually compelling 3D models.',
      image: '/assets/bento_3d_webgl.gif'
    },
    {
      id: 'marketing',
      category: 'marketing',
      categoryLabel: 'MARKETING',
      num: '09',
      tag: '09 // GROWTH',
      name: 'Digital Marketing',
      oneLiner: 'We help businesses strengthen their online presence, reach the right audience, and achieve measurable growth.',
      image: '/assets/bento_marketing.gif'
    }
  ];

  // DOM Elements
  const stage = document.getElementById('servicesCoverflowStage');
  const prevBtn = document.getElementById('svcPrevBtn');
  const nextBtn = document.getElementById('svcNextBtn');
  const dotsWrap = document.getElementById('svcDotsWrap');
  const activeCaption = document.getElementById('svcActiveCaption');
  const exploreActiveBtn = document.getElementById('svcExploreActiveBtn');
  const exploreBtnText = document.getElementById('svcExploreBtnText');
  const filterChips = document.querySelectorAll('.svc-filter-chip');

  if (!stage) return;

  // Carousel State Variables
  let currentFilter = 'all';
  let filteredServices = [...SERVICES_DATA];
  let cardElements = [];
  let target = 0;
  let pos = 0;
  let isDragging = false;
  let hasDragged = false;
  let startX = 0;
  let startPos = 0;
  let lastMountedIndex = -1;

  // Direct Dedicated Service Routes Mapping (All 9 Services)
  const SERVICE_URL_MAP = {
    'web': '/services/web-development',
    'custom': '/services/custom-software-development',
    'mobile': '/services/mobile-app-development',
    'ecommerce': '/services/ecommerce-solutions',
    'gamedev': '/services/game-development',
    'arvr': '/services/ar-vr-development',
    'design': '/services/ui-ux-design',
    '3d': '/services/3d-modeling',
    'marketing': '/services/digital-marketing'
  };

  function navigateToService(serviceId) {
    const targetUrl = SERVICE_URL_MAP[serviceId] || '/services/web-development';
    console.log('[NAV] navigateToService called with:', serviceId, '->', targetUrl);
    window.location.href = targetUrl;
  }

  // Globally expose for backward compatibility
  window.navigateToService = navigateToService;
  window.openChapterView = navigateToService;
  window.switchChapter = navigateToService;
  window.openServiceModal = navigateToService;
  window.closeChapterView = function () { };

  // 2. BUILD CAROUSEL CARDS
  function buildCards() {
    filteredServices = (currentFilter === 'all')
      ? SERVICES_DATA
      : SERVICES_DATA.filter(s => s.category === currentFilter);

    stage.innerHTML = '';
    cardElements = [];
    lastMountedIndex = -1;
    target = 0;
    pos = 0;

    filteredServices.forEach((svc, index) => {
      const card = document.createElement('a');
      card.className = 'services-coverflow-card';
      const svcUrl = SERVICE_URL_MAP[svc.id] || '/services/web-development';
      card.href = svcUrl;
      card.setAttribute('data-service-id', svc.id);
      card.setAttribute('data-index', index);
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', svc.name + ' - ' + svc.oneLiner);

      card.innerHTML = `
        <div class="svc-card-top">
          <span class="svc-card-tag">${svc.tag}</span>
          <span class="svc-card-category">${svc.categoryLabel}</span>
        </div>
        <div class="svc-card-art-box">
          <img src="${svc.image}" alt="${svc.name} Digital Visual" class="svc-card-bg-img" loading="lazy">
          <div class="svc-card-art-overlay"></div>
          <div class="svc-giant-number">${svc.num}</div>
        </div>
        <div class="svc-card-bottom">
          <h3 class="svc-card-name">${svc.name}</h3>
          <p class="svc-card-oneliner">${svc.oneLiner}</p>
          <div class="svc-card-explore-row">
            <span class="svc-explore-label">EXPLORE SERVICE</span>
            <div class="svc-explore-icon-circle">+</div>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (hasDragged) {
          e.preventDefault();
          return;
        }
        e.preventDefault();
        navigateToService(svc.id);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateToService(svc.id);
        }
      });

      stage.appendChild(card);
      cardElements.push(card);
    });

    buildDots();
    updateCaption();
    renderCoverflow(true);
  }

  // 3. BUILD DOTS
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    filteredServices.forEach((svc, i) => {
      const dot = document.createElement('button');
      dot.className = 'svc-dot' + (i === Math.round(pos) ? ' active' : '');
      dot.setAttribute('aria-label', 'Go to service ' + (i + 1));
      dot.addEventListener('click', () => {
        target = i;
      });
      dotsWrap.appendChild(dot);
    });
  }

  function updateDots() {
    if (!dotsWrap) return;
    const centerIndex = Math.max(0, Math.min(filteredServices.length - 1, Math.round(pos)));
    const dots = dotsWrap.querySelectorAll('.svc-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === centerIndex);
    });
  }

  // 4. UPDATE CAPTION & BOTTOM EXPLORE CTA
  function updateCaption() {
    if (!filteredServices.length) return;
    const centerIndex = Math.max(0, Math.min(filteredServices.length - 1, Math.round(pos)));
    const svc = filteredServices[centerIndex];
    if (!svc) return;

    if (activeCaption) {
      const formattedNum = String(centerIndex + 1).padStart(2, '0');
      const totalNum = String(filteredServices.length).padStart(2, '0');
      activeCaption.innerHTML = `${formattedNum} / ${totalNum} &middot; <span class="caption-cat">${svc.categoryLabel}</span>`;
    }

    if (exploreBtnText) {
      exploreBtnText.textContent = `Explore ${svc.name} \u2192`;
    }

    if (exploreActiveBtn) {
      const targetUrl = SERVICE_URL_MAP[svc.id] || '/services/web-development';
      exploreActiveBtn.setAttribute('href', targetUrl);
    }
  }

  // 5. 3D COVERFLOW RENDER LOOP
  function renderCoverflow(immediate = false) {
    if (!filteredServices.length || !cardElements.length) return;

    if (!immediate) {
      pos += (target - pos) * 0.12;
    } else {
      pos = target;
    }

    const n = filteredServices.length;
    const stageWidth = stage.offsetWidth || 1000;
    const isMobile = window.innerWidth <= 768;
    const spacing = isMobile ? Math.min(220, stageWidth * 0.55) : 280;

    cardElements.forEach((card, i) => {
      const offset = i - pos;
      const absOffset = Math.abs(offset);

      const x = offset * spacing;
      const z = -Math.pow(absOffset, 1.15) * 160;
      const rotateY = -Math.sign(offset) * Math.min(absOffset * 38, 52);
      const scale = Math.max(0.72, 1 - absOffset * 0.14);
      const opacity = Math.max(0.18, 1 - absOffset * 0.28);
      const zIndex = Math.round(100 - absOffset * 10);

      card.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = zIndex;

      if (absOffset < 0.5) {
        card.classList.add('is-center');
      } else {
        card.classList.remove('is-center');
      }
    });

    updateDots();
    updateCaption();

    if (Math.abs(target - pos) > 0.001) {
      requestAnimationFrame(() => renderCoverflow(false));
    } else {
      pos = target;
    }
  }

  function triggerMove(newTarget) {
    const maxIdx = filteredServices.length - 1;
    target = Math.max(0, Math.min(maxIdx, newTarget));
    renderCoverflow(false);
  }

  // Pointer / Drag Interaction (Desktop Mouse & Mobile Touch)
  const container = document.querySelector('.services-coverflow-container') || stage;
  let isPointerDown = false;
  let downTargetCard = null;
  let startY = 0;

  function onPointerDown(e) {
    if (e.button && e.button !== 0) return;
    isPointerDown = true;
    hasDragged = false;
    startX = e.clientX;
    startY = e.clientY;
    startPos = pos;
    downTargetCard = e.target.closest('.services-coverflow-card');

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
  }

  function onPointerMove(e) {
    if (!isPointerDown) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 12) {
      hasDragged = true;
      stage.classList.add('is-dragging');
    }
    if (hasDragged) {
      const sensitivity = window.innerWidth <= 768 ? 200 : 280;
      target = startPos - (dx / sensitivity);
      renderCoverflow(false);
    }
  }

  function onPointerUp(e) {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    window.removeEventListener('mousemove', onPointerMove);
    window.removeEventListener('mouseup', onPointerUp);

    const wasDragging = hasDragged;
    isPointerDown = false;
    stage.classList.remove('is-dragging');

    if (wasDragging) {
      triggerMove(Math.round(pos));
    } else {
      // Direct click / tap on card
      const targetCard = (e.target && e.target.closest) ? e.target.closest('.services-coverflow-card') : downTargetCard;
      if (targetCard) {
        const svcId = targetCard.getAttribute('data-service-id');
        if (svcId) {
          navigateToService(svcId);
        }
      }
    }
    setTimeout(() => {
      hasDragged = false;
    }, 60);
  }

  container.addEventListener('pointerdown', onPointerDown);
  container.addEventListener('mousedown', onPointerDown);

  // Wheel / Trackpad Horizontal Scroll
  let wheelAccumulator = 0;
  let wheelTimeout = null;
  stage.addEventListener('wheel', (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 8) return;
    e.preventDefault();
    wheelAccumulator += delta;

    clearTimeout(wheelTimeout);
    wheelTimeout = setTimeout(() => {
      wheelAccumulator = 0;
    }, 200);

    if (Math.abs(wheelAccumulator) > 40) {
      const dir = Math.sign(wheelAccumulator);
      triggerMove(target + dir);
      wheelAccumulator = 0;
    }
  }, { passive: false });

  // Arrow Keys
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      triggerMove(target - 1);
    } else if (e.key === 'ArrowRight') {
      triggerMove(target + 1);
    }
  });

  // Navigation Buttons
  if (prevBtn) {
    prevBtn.addEventListener('click', () => triggerMove(target - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => triggerMove(target + 1));
  }

  if (exploreActiveBtn) {
    exploreActiveBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const centerIndex = Math.max(0, Math.min(filteredServices.length - 1, Math.round(pos)));
      const svc = filteredServices[centerIndex];
      if (svc) {
        navigateToService(svc.id);
      }
    });
  }

  // Filter Chips
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-selected', 'true');
      currentFilter = chip.getAttribute('data-filter') || 'all';
      buildCards();
    });
  });

  // Deep Link On Load & Hashchange: strip any old #service- hash and scroll cleanly to #services
  function checkDeepLink() {
    const hash = window.location.hash;
    if (hash && (hash.startsWith('#service-') || hash === '#services')) {
      const cleanUrl = window.location.pathname;
      history.replaceState(null, null, cleanUrl);
      const svcSection = document.getElementById('services');
      if (svcSection) {
        setTimeout(() => {
          if (window.lenis) {
            window.lenis.scrollTo(svcSection, { offset: -70 });
          } else {
            svcSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }
  }

  window.addEventListener('hashchange', checkDeepLink);

  // Initialize
  buildCards();
  checkDeepLink();
})();
