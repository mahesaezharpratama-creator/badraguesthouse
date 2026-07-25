(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Floating WA button: hide near final CTA (has its own WA button) ---------- */
  const waFloat = document.querySelector('.wa-float');
  const finalCta = document.querySelector('.final-cta');
  if (waFloat && finalCta && 'IntersectionObserver' in window) {
    const ctaIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          waFloat.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    ctaIO.observe(finalCta);
  }

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const closeNav = () => {
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  /* ---------- Scroll reveal (progressive enhancement) ---------- */
  if (!prefersReduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');

    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));

    const groups = new Map();
    revealEls.forEach((el) => {
      const parent = el.parentElement;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(el);
    });
    groups.forEach((els) => {
      els.forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
      });
    });

    const reveal = (el) => el.classList.add('is-visible');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      // Already in (or very near) the viewport at load: reveal immediately
      // instead of waiting on a scroll-triggered observer callback that may
      // never fire (e.g. above-the-fold content, headless renderers).
      if (rect.top < window.innerHeight * 1.1) {
        reveal(el);
      } else {
        io.observe(el);
      }
    });

    // Safety net: guarantee every section becomes visible even if the
    // IntersectionObserver never fires for some reason. Reveal animation is
    // an enhancement, not a gate on content visibility.
    window.setTimeout(() => {
      revealEls.forEach(reveal);
      io.disconnect();
    }, 4000);
  }

  /* ---------- Smooth scroll + hero parallax (GSAP / Lenis, optional) ---------- */
  const hasMotionLibs =
    !prefersReduced &&
    typeof window.gsap !== 'undefined' &&
    typeof window.ScrollTrigger !== 'undefined' &&
    typeof window.Lenis !== 'undefined';

  if (hasMotionLibs) {
    const lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((time) => lenis.raf(time * 1000));
    window.gsap.ticker.lagSmoothing(0);

    window.gsap.registerPlugin(window.ScrollTrigger);

    const heroImg = document.querySelector('.hero-media img');
    if (heroImg) {
      window.gsap.to(heroImg, {
        scale: 1,
        y: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    const pageHeroImg = document.querySelector('.page-hero-media img');
    if (pageHeroImg) {
      window.gsap.to(pageHeroImg, {
        scale: 1,
        y: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: '.page-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (id.length > 1 && document.querySelector(id)) {
          e.preventDefault();
          lenis.scrollTo(id, { offset: -70 });
        }
      });
    });

  }

  /* ---------- Journey route line (lokasi page) ---------- */
  /* The line draws itself as you scroll and stops light up as it reaches
     them. Plain scroll listener + IntersectionObserver, no GSAP dependency:
     without JS or with reduced motion the CSS default shows the full line
     and every stop lit. */
  const journeyTrack = document.querySelector('.journey-track');
  if (journeyTrack && !prefersReduced && 'IntersectionObserver' in window) {
    journeyTrack.classList.add('journey-js');
    const progressLine = journeyTrack.querySelector('.journey-line-progress');
    const spark = journeyTrack.querySelector('.journey-spark');
    const rail = journeyTrack.querySelector('.journey-line');

    let ticking = false;
    const drawLine = () => {
      ticking = false;
      const r = rail.getBoundingClientRect();
      const fold = window.innerHeight * 0.7;
      const progress = Math.min(1, Math.max(0, (fold - r.top) / r.height));
      progressLine.style.transform = `scaleY(${progress})`;
      spark.style.top = progress * r.height + 'px';
      spark.style.opacity = progress > 0 && progress < 1 ? '1' : '0';
    };
    const onJourneyScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(drawLine);
      }
      // rAF can be throttled in background tabs; draw directly as backup
      drawLine();
    };
    progressLine.style.transform = 'scaleY(0)';
    window.addEventListener('scroll', onJourneyScroll, { passive: true });
    window.addEventListener('resize', onJourneyScroll, { passive: true });
    drawLine();

    const stopIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-lit');
            stopIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4, rootMargin: '0px 0px -20% 0px' }
    );
    journeyTrack.querySelectorAll('.journey-stop').forEach((stop) => stopIO.observe(stop));

    // Safety net: never leave stops permanently dimmed
    window.setTimeout(() => {
      journeyTrack.querySelectorAll('.journey-stop').forEach((s) => s.classList.add('is-lit'));
      stopIO.disconnect();
    }, 8000);
  }
})();
