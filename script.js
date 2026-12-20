(() => {
  const body = document.body;

  // Canonical external & contact links
  const socialLinks = {
    instagram: 'https://www.instagram.com/reiterhilftdirweiter/',
    linkedin: 'https://de.linkedin.com/in/elias-reiter-509b49340',
    whatsapp: 'https://wa.me/4915128912106',
    email: 'mailto:elias.reiter@horbach.de',
    phone: 'tel:+4915128912106',
    location: 'https://www.google.com/maps/search/?api=1&query=Rathenaustra%C3%9Fe+13%2F14+30159+Hannover+Germany',
    company: 'https://www.horbach.de/',
  };

  // =========================================================================
  // Service Detail Data
  // =========================================================================
  const SERVICE_DATA = {
    investing: {
      num: 'SERVICE 01',
      title: 'Investment Planning',
      topic: 'Investment Planning',
      summary: 'Explore investment options based on your goals, timeline, and risk preferences with clear, disciplined guidance.',
      points: [
        'Low-cost, globally diversified ETF and portfolio planning',
        'Objective comparison of investment accounts and fee structures',
        'Automatic monthly savings plans you can adjust anytime',
        'Clear alignment between short-term reserves and long-term wealth',
      ],
    },
    retirement: {
      num: 'SERVICE 03',
      title: 'Retirement Planning',
      topic: 'Retirement Planning',
      summary: 'Prepare financially for the retirement you want by understanding your real pension gap early and closing it systematically.',
      points: [
        'Individual calculation of your expected net retirement income',
        'Side-by-side comparison of Rürup, Riester, bAV, and private plans',
        'Inflation-aware savings targets matched to your desired lifestyle',
        'Flexible strategies built to evolve as your career grows',
      ],
    },
    insurance: {
      num: 'SERVICE 02',
      title: 'Insurance & Protection',
      topic: 'Insurance & Protection',
      summary: 'Understand the protection available for you and your family—covering real risks without overpriced or redundant contracts.',
      points: [
        'Disability (Berufsunfähigkeit) and income protection tailored to your profession',
        'Private vs. statutory health insurance analysis (PKV / GKV)',
        'Personal liability, household, and legal protection audits',
        'Unbiased contract reviews so you know exactly what is covered',
      ],
    },
    realestate: {
      num: 'SERVICE 04',
      title: 'Real Estate Investment',
      topic: 'Real Estate Investment',
      summary: 'Understand property investment opportunities, costs, and risks with realistic budgeting and structured financing.',
      points: [
        'Affordability and equity planning before you sign anything',
        'Financing structure comparisons across fixed-rate terms',
        'Long-term repayment and liquidity buffer calculations',
        'Integration with your broader wealth and retirement plan',
      ],
    },
    wealth: {
      num: 'SERVICE 05',
      title: 'Wealth Planning',
      topic: 'Wealth Planning',
      summary: 'Organise your savings, investments, and long-term financial priorities into one clear, coherent roadmap.',
      points: [
        'Clear overview of assets, liquidity, and long-term net worth',
        'Smart coordination of tax allowances and investment wrappers',
        'Goal-based allocation across short, medium, and long horizons',
        'Regular check-ins so your wealth plan adapts as life evolves',
      ],
    },
    checkup: {
      num: 'SERVICE 06',
      title: 'Personal Financial Planning',
      topic: 'Personal Financial Planning',
      summary: 'Understand your current financial situation and plan your next steps with an unbiased review of your contracts and goals.',
      points: [
        'Full audit of existing policies, fees, and coverage gaps',
        'Clear priority list: what needs attention now vs. later',
        'Plain-language summary with actionable next steps',
        'Zero obligation to switch providers unless it genuinely benefits you',
      ],
    },
  };

  // =========================================================================
  // Slide-Over Navigation Drawer
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const menuClose = document.getElementById('menuClose');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav-link');

  const bookingModal = document.getElementById('bookingModal');
  const serviceModal = document.getElementById('serviceModal');

  function syncBodyLock() {
    const anyOpen =
      navDrawer.classList.contains('open') ||
      !bookingModal.hidden ||
      !serviceModal.hidden;
    body.classList.toggle('no-scroll', anyOpen);
  }

  function openDrawer() {
    drawerBackdrop.hidden = false;
    navDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('open');
      navDrawer.classList.add('open');
      syncBodyLock();
    });
  }

  function closeDrawer() {
    drawerBackdrop.classList.remove('open');
    navDrawer.classList.remove('open');
    navDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      drawerBackdrop.hidden = true;
      syncBodyLock();
    }, 300);
  }

  menuToggle.addEventListener('click', openDrawer);
  menuClose.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  desktopNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      desktopNavLinks.forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });

  // =========================================================================
  // Booking Modal
  // =========================================================================
  const openBookingButtons = document.querySelectorAll('.open-booking');
  const bookingBackdrop = document.getElementById('bookingBackdrop');
  const bookingClose = document.getElementById('bookingClose');
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const successDone = document.getElementById('successDone');
  const formError = document.getElementById('formError');
  const topicSelect = document.getElementById('topic');

  function openBooking(preselectedTopic) {
    if (navDrawer.classList.contains('open')) closeDrawer();
    if (!serviceModal.hidden) closeServiceModal();

    if (preselectedTopic && topicSelect) {
      topicSelect.value = preselectedTopic;
    }

    bookingForm.hidden = false;
    bookingSuccess.hidden = true;
    formError.hidden = true;
    bookingBackdrop.hidden = false;
    bookingModal.hidden = false;
    requestAnimationFrame(() => {
      bookingBackdrop.classList.add('open');
      bookingModal.classList.add('open');
      syncBodyLock();
      const nameInput = document.getElementById('fullName');
      if (nameInput) nameInput.focus();
    });
  }

  function closeBooking() {
    bookingBackdrop.classList.remove('open');
    bookingModal.classList.remove('open');
    setTimeout(() => {
      bookingBackdrop.hidden = true;
      bookingModal.hidden = true;
      syncBodyLock();
    }, 260);
  }

  // =========================================================================
  // Direct WhatsApp redirect for every "Book a consultation" CTA
  // =========================================================================
  const WHATSAPP_BASE = socialLinks.whatsapp;
  function redirectToWhatsApp(topic) {
    const text = topic
      ? `Hello Elias, I would like to book a consultation about ${topic}.`
      : 'Hello Elias, I would like to book a consultation.';
    window.open(`${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  openBookingButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      if (navDrawer.classList.contains('open')) closeDrawer();
      redirectToWhatsApp();
    })
  );
  bookingClose.addEventListener('click', closeBooking);
  bookingBackdrop.addEventListener('click', closeBooking);
  successDone.addEventListener('click', closeBooking);

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fullName = bookingForm.fullName.value.trim();
    const email = bookingForm.email.value.trim();

    if (!fullName) {
      formError.textContent = 'Please enter your name.';
      formError.hidden = false;
      bookingForm.fullName.focus();
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = 'Please enter a valid email address.';
      formError.hidden = false;
      bookingForm.email.focus();
      return;
    }

    formError.hidden = true;
    bookingForm.reset();
    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
  });

  // =========================================================================
  // Service Detail Modal (Section 03)
  // =========================================================================
  const serviceCards = document.querySelectorAll('.svc-card, .service-card');
  const serviceBackdrop = document.getElementById('serviceBackdrop');
  const serviceClose = document.getElementById('serviceClose');
  const serviceModalNum = document.getElementById('serviceModalNum');
  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceModalSummary = document.getElementById('serviceModalSummary');
  const serviceModalPoints = document.getElementById('serviceModalPoints');
  const serviceBookBtn = document.getElementById('serviceBookBtn');
  let activeServiceTopic = 'Full financial review';

  function openServiceModal(id) {
    const data = SERVICE_DATA[id];
    if (!data) return;

    activeServiceTopic = data.topic;
    serviceModalNum.textContent = data.num;
    serviceModalTitle.textContent = data.title;
    serviceModalSummary.textContent = data.summary;
    serviceModalPoints.innerHTML = data.points.map((pt) => `<li>${pt}</li>`).join('');

    serviceBackdrop.hidden = false;
    serviceModal.hidden = false;
    requestAnimationFrame(() => {
      serviceBackdrop.classList.add('open');
      serviceModal.classList.add('open');
      syncBodyLock();
    });
  }

  function closeServiceModal() {
    serviceBackdrop.classList.remove('open');
    serviceModal.classList.remove('open');
    setTimeout(() => {
      serviceBackdrop.hidden = true;
      serviceModal.hidden = true;
      syncBodyLock();
    }, 260);
  }

  serviceCards.forEach((card) => {
    const id = card.dataset.serviceId;
    card.addEventListener('click', () => openServiceModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openServiceModal(id);
      }
    });
  });

  serviceClose.addEventListener('click', closeServiceModal);
  serviceBackdrop.addEventListener('click', closeServiceModal);
  serviceBookBtn.addEventListener('click', () => {
    closeServiceModal();
    redirectToWhatsApp(activeServiceTopic);
  });

  // Escape key closes topmost overlay
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!bookingModal.hidden) closeBooking();
    else if (!serviceModal.hidden) closeServiceModal();
    else if (navDrawer.classList.contains('open')) closeDrawer();
  });

  // =========================================================================
  // Mobile "Read more / Show less" toggles (Sections 02 & 05)
  // =========================================================================
  document.querySelectorAll('.read-more-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.previousElementSibling;
      if (!target || !target.classList.contains('collapsible-copy')) return;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      target.setAttribute('data-collapsed-mobile', String(isExpanded));
      btn.querySelector('span').textContent = isExpanded ? 'Read more' : 'Show less';
    });
  });

  // =========================================================================
  // Who I Help Carousel Dots (Section 04)
  // =========================================================================
  const audienceTrack = document.getElementById('audienceTrack');
  const audienceDots = document.querySelectorAll('#audienceDots .dot');

  if (audienceTrack && audienceDots.length) {
    const cards = audienceTrack.querySelectorAll('.who-card, .audience-card');

    audienceDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        if (!cards[idx]) return;
        audienceTrack.scrollTo({
          left: cards[idx].offsetLeft - audienceTrack.offsetLeft,
          behavior: 'smooth',
        });
      });
    });

    audienceTrack.addEventListener('scroll', () => {
      const scrollLeft = audienceTrack.scrollLeft;
      let activeIndex = 0;
      let minDist = Infinity;

      cards.forEach((card, idx) => {
        const dist = Math.abs(card.offsetLeft - audienceTrack.offsetLeft - scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          activeIndex = idx;
        }
      });

      audienceDots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeIndex);
      });
      cards.forEach((card, idx) => {
        card.classList.toggle('is-featured', idx === activeIndex);
      });
    }, { passive: true });
  }

  // =========================================================================
  // Animated Lime Timeline on Scroll (Section 05)
  // =========================================================================
  const timeline = document.getElementById('processTimeline');
  const timelineProgress = document.getElementById('timelineProgress');
  const timelineSteps = document.querySelectorAll('.timeline-step');

  function updateTimeline() {
    if (!timeline || !timelineProgress) return;
    const rect = timeline.getBoundingClientRect();
    const viewportMid = window.innerHeight * 0.68;
    const total = rect.height;
    const progressed = Math.min(Math.max(viewportMid - rect.top, 0), total);
    const pct = total > 0 ? (progressed / total) * 100 : 0;
    timelineProgress.style.height = `${pct}%`;

    timelineSteps.forEach((step) => {
      const sRect = step.getBoundingClientRect();
      step.classList.toggle('is-active', sRect.top <= viewportMid);
    });
  }

  window.addEventListener('scroll', updateTimeline, { passive: true });
  window.addEventListener('resize', updateTimeline, { passive: true });
  updateTimeline();

  // =========================================================================
  // FAQ Accordion (Section 08)
  // =========================================================================
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          other.nextElementSibling.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.hidden = isOpen;
    });
  });
})();
