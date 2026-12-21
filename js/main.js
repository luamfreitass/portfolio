// Vanilla JavaScript (ES6+) for interactive UI components
document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. Mobile Navigation Drawer Controller
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navWrapper = document.getElementById('primary-navigation');
  const navBackdrop = document.getElementById('nav-backdrop');


const navLinks = document.querySelectorAll('.header-nav-wrapper a[href^="#"]');

  if (menuToggle && navWrapper) {
    const menuIcon = menuToggle.querySelector('.material-icons');

    const setMenuState = (isOpen) => {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      navWrapper.classList.toggle('is-open', isOpen);
      if (menuIcon) {
        menuIcon.textContent = isOpen ? 'close' : 'menu';
      }
      if (navBackdrop) {
        navBackdrop.hidden = !isOpen;
      }
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuState(!isExpanded);
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => setMenuState(false));
    }

    const interactiveLinks = navWrapper.querySelectorAll('a');
    interactiveLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
          setMenuState(false);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuState(false);
      }
    });
  }

  /* ==========================================================================
     2. Hero Section Hybrid Role Switcher (4s Auto-Play + Hover/Focus Override)
     ========================================================================== */
  const heroSection = document.getElementById('hero');
  const roleTriggers = document.querySelectorAll('.role-trigger[data-role]');
  const decorationLayers = document.querySelectorAll('.hero-decorations[data-theme]');

  if (heroSection && roleTriggers.length > 0) {
    const ROLES = ['design', 'dev'];
    const AUTO_PLAY_DELAY_MS = 4000;
    let activeRole = heroSection.getAttribute('data-active-role') || 'design';
    let autoPlayIntervalId = null;

    const setActiveRole = (targetRole) => {
      if (!ROLES.includes(targetRole)) return;
      activeRole = targetRole;

      // Update single root hero attribute
      heroSection.setAttribute('data-active-role', targetRole);

      // Sync ARIA attributes on role triggers
      roleTriggers.forEach((trigger) => {
        const isMatch = trigger.dataset.role === targetRole;
        trigger.classList.toggle('is-active', isMatch);
        trigger.setAttribute('aria-current', isMatch ? 'true' : 'false');
      });

      // Sync ARIA hidden state on orbital decoration layers
      decorationLayers.forEach((layer) => {
        const isMatch = layer.dataset.theme === targetRole;
        layer.setAttribute('aria-hidden', isMatch ? 'false' : 'true');
      });
    };

    const stopAutoPlay = () => {
      if (autoPlayIntervalId !== null) {
        clearInterval(autoPlayIntervalId);
        autoPlayIntervalId = null;
      }
    };

    const startAutoPlay = () => {
      stopAutoPlay();
      autoPlayIntervalId = window.setInterval(() => {
        const nextRole = activeRole === 'design' ? 'dev' : 'design';
        setActiveRole(nextRole);
      }, AUTO_PLAY_DELAY_MS);
    };

    roleTriggers.forEach((trigger) => {
      const targetRole = trigger.dataset.role;

      // Hover Override: switch role immediately and pause auto-play loop
      trigger.addEventListener('mouseenter', () => {
        stopAutoPlay();
        setActiveRole(targetRole);
      });

      // Mouse leaving resumes 4-second auto-play loop
      trigger.addEventListener('mouseleave', () => {
        startAutoPlay();
      });

      // Keyboard Focus Override
      trigger.addEventListener('focus', () => {
        stopAutoPlay();
        setActiveRole(targetRole);
      });

      trigger.addEventListener('blur', () => {
        startAutoPlay();
      });

      // Click / Keyboard activation
      trigger.addEventListener('click', () => {
        setActiveRole(targetRole);
      });

      trigger.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setActiveRole(targetRole);
        }
      });
    });

    // Initialize default state and start 4-second loop
    setActiveRole(activeRole);
    startAutoPlay();
  }

  /* ==========================================================================
     3. Experience Section Accordion & Load More Controller
     ========================================================================== */
  const experienceItems = document.querySelectorAll('.experience-item');
  const loadMoreBtn = document.getElementById('load-more-experiences');

  if (experienceItems.length > 0) {
    experienceItems.forEach((item) => {
      const headerBtn = item.querySelector('.experience-header');
      const detailsPanel = item.querySelector('.experience-details');
      const toggleIcon = item.querySelector('.experience-toggle-icon');

      if (!headerBtn || !detailsPanel) return;

      // Ensure default closed state on load
      headerBtn.setAttribute('aria-expanded', 'false');
      item.classList.remove('is-open');
      detailsPanel.hidden = true;
      if (toggleIcon) {
        toggleIcon.textContent = 'add';
      }

      headerBtn.addEventListener('click', () => {
        const isExpanded = headerBtn.getAttribute('aria-expanded') === 'true';
        const nextState = !isExpanded;

        headerBtn.setAttribute('aria-expanded', String(nextState));
        item.classList.toggle('is-open', nextState);
        detailsPanel.hidden = !nextState;

        if (toggleIcon) {
          toggleIcon.textContent = nextState ? 'remove' : 'add';
        }
      });
    });
  }

  if (loadMoreBtn) {
    const extraItems = document.querySelectorAll('.experience-item.is-extra-item');

    loadMoreBtn.addEventListener('click', () => {
      extraItems.forEach((item) => {
        item.hidden = false;
      });
      loadMoreBtn.hidden = true;
    });
  }

  /* ==========================================================================
     4. Lab Section Interactive Project Modal Controller
     ========================================================================== */
  const LAB_PROJECTS = {
    noname: {
      title: 'NoName',
      tag: 'Music',
      description: [
        'Experimental web audio and music discovery project focused on minimalist playback controls, spatial sound visualization, and distraction-free listening.',
        'Designed and developed end-to-end as a personal sandbox for exploring interactive UI animations and native browser audio APIs.'
      ],
      role: 'Design \u2022 Development',
      partners: 'Personal Project',
      image: 'assets/images/NoName_Lab_modal.svg',
      websiteUrl: 'https://www.behance.net/luamfreitas'
    },
    sume: {
      title: 'Sumé',
      tag: 'Web App',
      description: [
        'Sumé is a modular personal management system designed to centralize daily routines, personal and business finances, asset maintenance, and pet healthcare in one dark-mode, mobile-first web app.',
        'Built end-to-end as a solo project\u2014from product discovery, business rules, and UI/UX design system to database modeling, authentication, and AI-assisted full-stack implementation using Next.js, Supabase, and Vercel.'
      ],
      role: 'Product Design \u00b7 Architecture \u00b7 Dev',
      partnersLabel: 'Partners',
      partners: 'Solo Project',
      image: 'assets/images/sume.jpg',
      imageAlt: 'Sumé — personal management system interface',
      websiteUrl: 'https://sume-bice.vercel.app/'
    },
    nutrina: {
      title: 'Nutrina',
      tag: 'Nutricion',
      description: [
        'Smart nutrition and meal-planning platform created to simplify personalized dietary tracking and connect patients with nutritionists.',
        'Crafted the visual identity, design system, and responsive web frontend in partnership with health and engineering collaborators.'
      ],
      role: 'Design \u2022 Development',
      partners: 'Partnership Project',
      image: 'assets/images/nutrina_lab_modal.svg',
      websiteUrl: 'https://www.behance.net/luamfreitas'
    },
    cats: {
      title: "Cat's Adventure",
      tag: 'Game',
      description: [
        'Retro-inspired 2D action-adventure game prototype combining pixel-art storytelling, custom HUD design, and lightweight web game mechanics.',
        'Built from concept art and level design through interactive frontend implementation.'
      ],
      role: 'Design \u2022 Development',
      partners: 'Personal Project',
      image: 'assets/images/cats adventure_modal.png',
      websiteUrl: 'https://www.behance.net/luamfreitas'
    }
  };

  const labGrid = document.querySelector('.lab-grid');
  const labModal = document.getElementById('lab-modal');
  const labModalClose = document.getElementById('lab-modal-close');
  const modalTitle = document.getElementById('lab-modal-title');
  const modalTag = document.getElementById('lab-modal-tag');
  const modalDescription = document.getElementById('lab-modal-description');
  const modalRole = document.getElementById('lab-modal-role');
  const modalPartnersLabel = document.getElementById('lab-modal-partners-label');
  const modalPartners = document.getElementById('lab-modal-partners');
  const modalImage = document.getElementById('lab-modal-image');
  const modalCta = document.getElementById('lab-modal-cta');

  if (labGrid && labModal) {
    let lastFocusedCard = null;
    let activeProjectId = null;

    const resolveLabProject = (projectId) => {
      if (window.PortfolioI18n && typeof window.PortfolioI18n.getLabProject === 'function') {
        return window.PortfolioI18n.getLabProject(projectId) || LAB_PROJECTS[projectId];
      }
      return LAB_PROJECTS[projectId];
    };

    const renderLabModalContent = (projectId) => {
      const project = resolveLabProject(projectId);
      if (!project) return false;

      if (modalTitle) modalTitle.textContent = project.title;
      if (modalTag) modalTag.textContent = project.tag;
      if (modalRole) modalRole.textContent = project.role;
      if (modalPartnersLabel) {
        const defaultPartnersLabel =
          window.PortfolioI18n && typeof window.PortfolioI18n.t === 'function'
            ? window.PortfolioI18n.t('lab.partners')
            : 'Partners';
        modalPartnersLabel.textContent = project.partnersLabel || defaultPartnersLabel;
      }
      if (modalPartners) modalPartners.textContent = project.partners;

      if (modalDescription) {
        modalDescription.innerHTML = '';
        project.description.forEach((paragraphText) => {
          const p = document.createElement('p');
          p.textContent = paragraphText;
          modalDescription.appendChild(p);
        });
      }

      if (modalImage) {
        modalImage.src = project.image;
        modalImage.alt = project.imageAlt || `${project.title} preview`;
      }

      if (modalCta) {
        modalCta.href = project.websiteUrl;
      }

      return true;
    };

    const openLabModal = (projectId, triggerElement) => {
      if (!renderLabModalContent(projectId)) return;

      activeProjectId = projectId;
      lastFocusedCard = triggerElement || null;

      labModal.hidden = false;
      document.body.style.overflow = 'hidden';

      if (labModalClose) {
        labModalClose.focus();
      }
    };

    window.addEventListener('portfolio:langchange', () => {
      if (activeProjectId && !labModal.hidden) {
        renderLabModalContent(activeProjectId);
      }
    });

    const closeLabModal = () => {
      if (labModal.hidden) return;
      labModal.hidden = true;
      document.body.style.overflow = '';

      if (lastFocusedCard) {
        lastFocusedCard.focus();
        lastFocusedCard = null;
      }
    };

    // Event delegation for card clicks
    labGrid.addEventListener('click', (event) => {
      const card = event.target.closest('.lab-card[data-lab-id]');
      if (!card) return;
      openLabModal(card.dataset.labId, card);
    });

    // Keyboard activation (Enter / Space) on cards
    labGrid.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.lab-card[data-lab-id]');
      if (!card) return;
      event.preventDefault();
      openLabModal(card.dataset.labId, card);
    });

    // Close button click
    if (labModalClose) {
      labModalClose.addEventListener('click', closeLabModal);
    }

    // Backdrop click outside .lab-modal-dialog
    labModal.addEventListener('click', (event) => {
      if (event.target === labModal) {
        closeLabModal();
      }
    });

    // Escape key press
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !labModal.hidden) {
        closeLabModal();
      }
    });
  }

  /* ==========================================================================
     5. Contact Section Clipboard Copy Controller
     ========================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');

  if (copyEmailBtn) {
    const copyStatusEl = copyEmailBtn.querySelector('.copy-status');
    const copyIconEl = copyEmailBtn.querySelector('.copy-icon');
    let copyResetTimeoutId = null;

    const getCopyLabel = (key, fallback) => {
      if (window.PortfolioI18n && typeof window.PortfolioI18n.t === 'function') {
        return window.PortfolioI18n.t(key);
      }
      return fallback;
    };

    const showCopiedFeedback = () => {
      if (copyStatusEl) {
        copyStatusEl.textContent = getCopyLabel('footer.copied', '[Copied!]');
      }
      if (copyIconEl) {
        copyIconEl.textContent = 'check';
      }

      if (copyResetTimeoutId !== null) {
        clearTimeout(copyResetTimeoutId);
      }

      copyResetTimeoutId = window.setTimeout(() => {
        if (copyStatusEl) {
          copyStatusEl.textContent = getCopyLabel('footer.copy', '[Copy]');
        }
        if (copyIconEl) {
          copyIconEl.textContent = 'content_copy';
        }
        copyResetTimeoutId = null;
      }, 2000);
    };

    copyEmailBtn.addEventListener('click', async () => {
      const emailToCopy = copyEmailBtn.getAttribute('data-email') || 'contatodefreitas@gmail.com';

      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(emailToCopy);
        } else {
          const tempInput = document.createElement('textarea');
          tempInput.value = emailToCopy;
          tempInput.setAttribute('readonly', '');
          tempInput.style.position = 'fixed';
          tempInput.style.opacity = '0';
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        showCopiedFeedback();
      } catch {
        showCopiedFeedback();
      }
    });
  }

  /* ==========================================================================
     6. Case Study Desktop Modules Carousel Controller (#nexthub-carousel)
     ========================================================================== */
  const desktopCarousel = document.getElementById('nexthub-carousel');

  if (desktopCarousel) {
    const slides = Array.from(desktopCarousel.querySelectorAll('.carousel-slide'));
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const captionEl = document.getElementById('carousel-caption');
    const counterEl = document.getElementById('carousel-counter');
    const progressBarEl = document.getElementById('carousel-progress-bar');

    if (slides.length > 0) {
      let currentIndex = 0;
      const totalSlides = slides.length;

      const formatSlideNumber = (num) => String(num).padStart(2, '0');

      const updateCarousel = (targetIndex) => {
        currentIndex = (targetIndex + totalSlides) % totalSlides;

        slides.forEach((slide, idx) => {
          const isActive = idx === currentIndex;
          slide.classList.toggle('is-active', isActive);
          slide.hidden = !isActive;
          slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });

        const activeSlide = slides[currentIndex];
        if (captionEl && activeSlide) {
          captionEl.textContent = activeSlide.dataset.caption || '';
        }

        if (counterEl) {
          counterEl.textContent = `${formatSlideNumber(currentIndex + 1)} | ${formatSlideNumber(totalSlides)}`;
        }

        if (progressBarEl) {
          const percentage = ((currentIndex + 1) / totalSlides) * 100;
          progressBarEl.style.width = `${percentage.toFixed(2)}%`;
        }
      };

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          updateCarousel(currentIndex - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          updateCarousel(currentIndex + 1);
        });
      }

      desktopCarousel.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          updateCarousel(currentIndex - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          updateCarousel(currentIndex + 1);
        }
      });

      window.addEventListener('portfolio:langchange', () => {
        updateCarousel(currentIndex);
      });

      updateCarousel(0);
    }
  }

  /* ==========================================================================
     7. Multi-Instance Carousels & Video Overlay Controllers (Case Studies)
     ========================================================================== */
  // 7A. Generic Image Carousels ([data-carousel])
  const genericCarousels = document.querySelectorAll('[data-carousel]');
  genericCarousels.forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    if (slides.length === 0) return;

    let currentIndex = 0;
    const setSlide = (nextIdx) => {
      currentIndex = (nextIdx + slides.length) % slides.length;
      slides.forEach((slide, idx) => {
        const isActive = idx === currentIndex;
        slide.classList.toggle('is-active', isActive);
        slide.hidden = !isActive;
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });
    };

    if (prevBtn) prevBtn.addEventListener('click', () => setSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setSlide(currentIndex + 1));
  });

  // 7B. Split Feature Carousels with Dynamic Problem/Solution/Impact ([data-feature-carousel])
  const featureCarousels = document.querySelectorAll('[data-feature-carousel]');
  featureCarousels.forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll('.feature-slide'));
    const prevBtn = carousel.querySelector('[data-feature-prev]');
    const nextBtn = carousel.querySelector('[data-feature-next]');
    const titleEl = carousel.querySelector('[data-feature-title]');
    const problemEl = carousel.querySelector('[data-feature-problem]');
    const solutionEl = carousel.querySelector('[data-feature-solution]');
    const impactEl = carousel.querySelector('[data-feature-impact]');

    if (slides.length === 0) return;
    let currentIndex = 0;

    const setFeatureSlide = (nextIdx) => {
      currentIndex = (nextIdx + slides.length) % slides.length;
      slides.forEach((slide, idx) => {
        const isActive = idx === currentIndex;
        slide.classList.toggle('is-active', isActive);
        slide.hidden = !isActive;
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });

      const activeSlide = slides[currentIndex];
      if (activeSlide) {
        if (titleEl && activeSlide.dataset.title) titleEl.textContent = activeSlide.dataset.title;
        if (problemEl && activeSlide.dataset.problem) problemEl.textContent = activeSlide.dataset.problem;
        if (solutionEl && activeSlide.dataset.solution) solutionEl.textContent = activeSlide.dataset.solution;
        if (impactEl && activeSlide.dataset.impact) impactEl.textContent = activeSlide.dataset.impact;
      }
    };

    if (prevBtn) prevBtn.addEventListener('click', () => setFeatureSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setFeatureSlide(currentIndex + 1));

    window.addEventListener('portfolio:langchange', () => {
      setFeatureSlide(currentIndex);
    });

    setFeatureSlide(0);
  });

  // 7C. Native HTML5 Video Play Button Overlay ([data-video-container])
  const videoContainers = document.querySelectorAll('[data-video-container]');
  videoContainers.forEach((container) => {
    const video = container.querySelector('video');
    const playOverlayBtn = container.querySelector('[data-video-play]');
    if (!video || !playOverlayBtn) return;

    playOverlayBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });

    video.addEventListener('play', () => {
      playOverlayBtn.classList.add('is-playing');
    });

    video.addEventListener('pause', () => {
      playOverlayBtn.classList.remove('is-playing');
    });

    video.addEventListener('ended', () => {
      playOverlayBtn.classList.remove('is-playing');
    });
  });

  /* ==========================================================================
     8. Smooth Anchor Scroll for Same-Page Section Links
     ========================================================================== */
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || !targetId.startsWith('#') || targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        event.preventDefault();
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        history.pushState(null, '', targetId);
      }
    });
  });
});