/* ==========================================================
   FARAAJ YOUNAS — PORTFOLIO INTERACTIONS
   GSAP-powered reveals + micro-interactions
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ---------------- NAV ---------------- */
  const nav = document.querySelector('.site-nav');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksWrap = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  navToggle?.addEventListener('click', () => {
    navLinksWrap.classList.toggle('mobile-open');
    navToggle.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navLinksWrap.classList.remove('mobile-open'));
  });

  /* ---------------- HERO ENTRANCE ---------------- */
  if (window.gsap) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.nav-inner', { y: -30, opacity: 0, duration: 0.7 })
      .from('.hero-kicker', { y: 24, opacity: 0, duration: 0.6 }, '-=0.3')
      .from('.hero-title .line', { y: 60, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.25')
      .from('.hero-sub', { y: 24, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-cta-row .btn', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.45')
      .from('.hero-meta', { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.4')
      .from('.portrait-wrap', { scale: 0.85, opacity: 0, duration: 1, ease: 'power4.out' }, '-=0.9')
      .from('.scroll-cue', { opacity: 0, duration: 0.6 }, '-=0.3');
  }

  /* ---------------- SCROLL REVEALS ---------------- */
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    gsap.utils.toArray('.reveal-stagger').forEach((group) => {
      const items = group.querySelectorAll('.reveal-item');
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  } else {
    document.querySelectorAll('.reveal, .reveal-item').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
  }

  /* ---------------- CURSOR SPOTLIGHT ---------------- */
  const spotlight = document.getElementById('spotlight');
  if (spotlight && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      spotlight.style.setProperty('--x', `${e.clientX}px`);
      spotlight.style.setProperty('--y', `${e.clientY}px`);
    });
  }

  /* ---------------- MAGNETIC BUTTONS ---------------- */
  if (window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      let bound = el.getBoundingClientRect();
      el.addEventListener('mouseenter', () => { bound = el.getBoundingClientRect(); });
      el.addEventListener('mousemove', (e) => {
        const relX = e.clientX - bound.left - bound.width / 2;
        const relY = e.clientY - bound.top - bound.height / 2;
        el.style.transform = `translate(${relX * 0.28}px, ${relY * 0.35}px)`;
        el.style.setProperty('--mx', `${e.clientX - bound.left}px`);
        el.style.setProperty('--my', `${e.clientY - bound.top}px`);
      });
      el.addEventListener('mouseleave', () => { el.style.transform = 'translate(0,0)'; });
    });
  }

  /* ---------------- CARD TILT ---------------- */
  if (window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${py * -4}deg) rotateY(${px * 5}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  /* ---------------- PROJECT MODALS ---------------- */
  const overlay = document.getElementById('modal-overlay');
  const modalBody = document.getElementById('modal-body');

  const PROJECT_DATA = {
    'csp-timetable': {
      category: 'AI · Optimization Engine',
      title: 'Constraint-Driven Timetable Solver',
      summary: 'A CSP (Constraint Satisfaction Problem) engine that resolves conflict-free university timetables from a tangle of course, room, and instructor constraints — the same search-and-prune logic used in resource allocation and scheduling systems at scale.',
      architecture: [
        'Backtracking search over the constraint graph, with early pruning of branches that violate hard constraints (room capacity, instructor overlap, section clashes).',
        'Minimum-Remaining-Values (MRV) heuristic to select the most-constrained variable first, cutting the effective search space.',
        'Forward checking after every assignment to propagate constraints and detect dead ends before they\u2019re explored.',
        'Modular constraint definitions, so new rules (e.g. lab adjacency, faculty preference) plug in without touching the solver core.',
      ],
      stack: ['Python', 'CSP / Backtracking', 'Heuristic Search', 'Forward Checking'],
      repo: 'https://github.com/faraajyounas-3106/CSP-Based-Timetable-Solver',
    },
    'classroom-planner': {
      category: 'Full-Stack · Web Application',
      title: 'Smart Google Classroom Assignment Planner',
      summary: 'A Chrome extension that sits on top of Google Classroom, pulls in live assignment data via the Classroom API, and uses low-latency LLM inference to turn vague due dates into a realistic, actionable study plan.',
      architecture: [
        'Frontend: a lightweight injected UI layer that reads Google Classroom\u2019s DOM/API state without disrupting the native experience.',
        'Backend logic calls the Groq API to analyze assignment complexity and estimate realistic completion time per task.',
        'OAuth 2.0 credential handling and Google Cloud Console API configuration to securely authorize Classroom access.',
        'Time estimates are turned into a prioritized, actionable plan rather than a flat list of due dates.',
      ],
      stack: ['JavaScript', 'Chrome Extension API', 'Groq API (LLM)', 'Google Classroom API', 'OAuth 2.0'],
      repo: 'https://github.com/faraajyounas-3106/Smart-Google-Classroom-Assignment-Planner',
    },
    'chrono-rift': {
      category: 'Systems · Concurrent Game Engine',
      title: 'Chrono Rift',
      summary: 'A multi-process, 2D tactical combat game built directly on POSIX primitives — no game engine, no C++11 concurrency abstractions. Every synchronization guarantee is hand-rolled, which was the entire point: to feel the real cost of concurrent state.',
      architecture: [
        'Separate combatant processes communicate through POSIX shared memory segments rather than message passing, so state consistency has to be actively enforced.',
        'Semaphores gate access to shared game-state regions, preventing race conditions between simultaneously-acting processes.',
        'pthreads handle per-process concurrent subsystems (input polling, render ticks, AI decisions) without blocking the main game loop.',
        'ncurses drives real-time terminal rendering, redrawing only the diff between frames for performance on constrained I/O.',
        'Built under a strict constraint: raw POSIX APIs only \u2014 no C++11 <thread>/<mutex> abstractions \u2014 to force direct engagement with the underlying OS primitives.',
      ],
      stack: ['C', 'POSIX Shared Memory', 'pthreads', 'Semaphores', 'ncurses', 'Linux'],
      repo: 'https://github.com/faraajyounas-3106',
      repoNote: 'Source available on request \u2014 browse other systems work on GitHub',
    },
  };

  function openModal(key) {
    const p = PROJECT_DATA[key];
    if (!p || !modalBody) return;
    modalBody.innerHTML = `
      <p class="eyebrow" style="margin-bottom:0.9rem;">${p.category}</p>
      <h3>${p.title}</h3>
      <div class="modal-section">
        <h4>Overview</h4>
        <p>${p.summary}</p>
      </div>
      <div class="modal-section">
        <h4>Architecture &amp; Approach</h4>
        <ul>${p.architecture.map(a => `<li>${a}</li>`).join('')}</ul>
      </div>
      <div class="modal-section">
        <h4>Tech Stack</h4>
        <div class="tag-row">${p.stack.map(s => `<span class="tag">${s}</span>`).join('')}</div>
      </div>
      <div class="modal-links">
        <a class="btn btn-primary magnetic" href="${p.repo}" target="_blank" rel="noopener">
          View Repository
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H8M17 7v9"/></svg>
        </a>
      </div>
      ${p.repoNote ? `<p style="font-family:var(--font-mono); font-size:0.78rem; color:var(--text-dim); margin-top:0.9rem;">${p.repoNote}</p>` : ''}
    `;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-project]').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
  });
  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------------- CONTACT FORM ---------------- */
  const form = document.getElementById('contact-form');
  document.querySelectorAll('.field input, .field textarea').forEach((input) => {
    const field = input.closest('.field');
    input.addEventListener('focus', () => field.classList.add('focused'));
    input.addEventListener('blur', () => { if (!input.value) field.classList.remove('focused'); });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    const name = form.querySelector('#name').value || 'there';
    btn.innerHTML = 'Sending\u2026';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = `Thanks, ${name.split(' ')[0]} \u2014 message received`;
      setTimeout(() => {
        btn.innerHTML = original;
        btn.disabled = false;
        form.reset();
        document.querySelectorAll('.field').forEach(f => f.classList.remove('focused'));
      }, 2600);
    }, 900);
    // NOTE: This is a front-end-only demo submission handler.
    // Wire this up to a real endpoint (Formspree, a serverless function, etc.)
    // to actually receive messages.
  });

  /* ---------------- YEAR ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- SKILL BADGE STAGGER ON VIEW ---------------- */
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.utils.toArray('.skill-card').forEach((card) => {
      const badges = card.querySelectorAll('.badge');
      gsap.from(badges, {
        opacity: 0,
        y: 10,
        scale: 0.9,
        duration: 0.5,
        stagger: 0.04,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: card, start: 'top 85%' },
      });
    });
  }
});
