// ─── Elios Animation System ────────────────────────────────────────────────
// CSS is injected at runtime. IntersectionObserver triggers transitions.
// data-anim attributes are set directly in JSX components.
// ──────────────────────────────────────────────────────────────────────────

const CSS = `
  /* Base: all animated elements start hidden */
  [data-anim="up"] {
    opacity: 0;
    transform: translateY(50px);
    transition: opacity 0.7s cubic-bezier(0.22,1,0.36,1),
                transform 0.7s cubic-bezier(0.22,1,0.36,1);
  }
  [data-anim="left"] {
    opacity: 0;
    transform: translateX(-70px);
    transition: opacity 0.75s cubic-bezier(0.22,1,0.36,1),
                transform 0.75s cubic-bezier(0.22,1,0.36,1);
  }
  [data-anim="right"] {
    opacity: 0;
    transform: translateX(70px);
    transition: opacity 0.75s cubic-bezier(0.22,1,0.36,1),
                transform 0.75s cubic-bezier(0.22,1,0.36,1);
  }
  [data-anim="scale"] {
    opacity: 0;
    transform: scale(0.87) translateY(28px);
    transition: opacity 0.65s cubic-bezier(0.22,1,0.36,1),
                transform 0.65s cubic-bezier(0.22,1,0.36,1);
  }

  /* Visible state */
  [data-anim].anim-in {
    opacity: 1 !important;
    transform: none !important;
  }

  /* Stagger delays */
  .anim-d1 { transition-delay: 0.08s !important; }
  .anim-d2 { transition-delay: 0.18s !important; }
  .anim-d3 { transition-delay: 0.28s !important; }
  .anim-d4 { transition-delay: 0.38s !important; }
  .anim-d5 { transition-delay: 0.48s !important; }
  .anim-d6 { transition-delay: 0.58s !important; }

  /* ── Hero one-shot animations (play on load) ── */
  @keyframes elios-slide-right {
    from { opacity: 0; transform: translateX(90px); }
    to   { opacity: 1; transform: none; }
  }
  @keyframes elios-slide-left {
    from { opacity: 0; transform: translateX(-90px); }
    to   { opacity: 1; transform: none; }
  }
  @keyframes elios-fade-down {
    from { opacity: 0; transform: translateY(-35px); }
    to   { opacity: 1; transform: none; }
  }
  @keyframes elios-fade-up {
    from { opacity: 0; transform: translateY(45px); }
    to   { opacity: 1; transform: none; }
  }
  @keyframes elios-scale-in {
    from { opacity: 0; transform: scale(0.82); }
    to   { opacity: 1; transform: scale(1); }
  }

  /* Navbar bar — slides from right */
  .hero-navbar-anim {
    animation: elios-slide-right 0.85s cubic-bezier(0.22,1,0.36,1) 0.05s both;
  }
  /* Logo — fades down */
  .hero-logo-anim {
    animation: elios-fade-down 0.6s cubic-bezier(0.22,1,0.36,1) 0s both;
  }
  /* Big ELIOS / DIAGNOSTIC / CENTRE titles */
  .hero-title-anim {
    animation: elios-fade-up 0.9s cubic-bezier(0.22,1,0.36,1) 0.1s both;
  }
  /* Subtitle text */
  .hero-sub-anim {
    animation: elios-fade-up 0.9s cubic-bezier(0.22,1,0.36,1) 0.25s both;
  }
  /* Book a Test CTA */
  .hero-cta-anim {
    animation: elios-fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.38s both;
  }
  /* Hospital glass card — slides from right */
  .hero-card-anim {
    animation: elios-slide-right 1s cubic-bezier(0.22,1,0.36,1) 0.3s both;
  }
  /* Fast treatment pill — slides from left */
  .hero-pill-anim {
    animation: elios-slide-left 0.7s cubic-bezier(0.22,1,0.36,1) 0.5s both;
  }
  /* Stethoscope — scale in */
  .hero-steth-anim {
    animation: elios-scale-in 0.9s cubic-bezier(0.22,1,0.36,1) 0.45s both;
  }
  /* Bottom packages bar */
  .hero-pkg-anim {
    animation: elios-fade-up 0.8s cubic-bezier(0.22,1,0.36,1) 0.55s both;
  }
`;

function injectCSS() {
  const style = document.createElement('style');
  style.id = 'elios-anim-css';
  style.textContent = CSS;
  document.head.appendChild(style);
}

// Tag hero elements with one-shot CSS animation classes
function tagHero() {
  // Navbar contact button row
  document.querySelectorAll('[class*="Contact us"]').forEach(el => {
    const wrap = el.closest('[class*="absolute"]');
    if (wrap) wrap.classList.add('hero-navbar-anim');
  });
  // Nav links bar
  document.querySelectorAll('[class*="absolute top-\\[139"]').forEach(el => {
    el.classList.add('hero-navbar-anim');
  });

  // Logo
  document.querySelectorAll('img[src*="2-11"]').forEach(el => {
    el.classList.add('hero-logo-anim');
  });

  // ELIOS / DIAGNOSTIC / CENTRE headings
  document.querySelectorAll('h1, h2').forEach(el => {
    const t = el.textContent.trim();
    if (t === 'ELIOS' || t === 'DIAGNOSTIC' || t === 'CENTRE') {
      el.classList.add('hero-title-anim');
    }
  });

  // Subtitle
  document.querySelectorAll('h3').forEach(el => {
    const t = el.textContent;
    if (t.includes('MULTI-SPECIALTY') || t.includes('NAGPUR')) {
      el.classList.add('hero-sub-anim');
    }
  });

  // Book a Test
  document.querySelectorAll('button, h3').forEach(el => {
    if (el.textContent.trim() === 'Book a Test') {
      el.closest('button')?.classList.add('hero-cta-anim');
    }
  });

  // Fast treatment pill
  document.querySelectorAll('[class*="rounded-\\[3px\\]"]').forEach(el => {
    el.classList.add('hero-pill-anim');
  });

  // Stethoscope image + capsule bg
  document.querySelectorAll('img[src*="stethoscope"], img[src*="Medical-steth"]').forEach(el => {
    el.classList.add('hero-steth-anim');
  });

  // Hospital glass card
  document.querySelectorAll('[class*="backdrop-filter"]').forEach(el => {
    el.classList.add('hero-card-anim');
  });

  // Packages bar at bottom of hero
  document.querySelectorAll('[class*="rounded-num-18_9"]').forEach((el, i) => {
    el.classList.add('hero-pkg-anim');
    el.style.animationDelay = (0.55 + i * 0.12) + 's';
  });
}

// IntersectionObserver for scroll animations
function initObserver() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-in');
        io.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px',
  });

  document.querySelectorAll('[data-anim]').forEach(el => io.observe(el));
}

export function initAnimations() {
  injectCSS();
  tagHero();
  // Short delay to let React fully render before observing
  setTimeout(initObserver, 200);
}
