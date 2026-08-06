/* =========================================================
   Arshita — Portfolio interactions
   ========================================================= */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---------- scroll progress bar ---------- */
  const progressBar = document.getElementById('scrollProgress');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  document.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- active section indicator ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revealObserver.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- copy email to clipboard ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
  document.querySelectorAll('[data-copy-email]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const email = el.getAttribute('data-copy-email');
      if (navigator.clipboard && email) {
        e.preventDefault();
        navigator.clipboard.writeText(email).then(() => showToast('Email copied to clipboard ✓'));
      }
    });
  });

  /* ---------- hero terminal typing animation ---------- */
  const termBody = document.getElementById('termBody');
  const lines = [
    { type: 'prompt', text: 'whoami' },
    { type: 'out', text: 'Arshita — Software Developer | AI/ML | Backend' },
    { type: 'prompt', text: 'cat focus.txt' },
    { type: 'out', text: 'LLMs · Agentic AI Pipelines · Scalable Backend Systems' },
    { type: 'prompt', text: 'status --availability' },
    { type: 'out', text: '✓ Open to Internship Opportunities' },
  ];

  function renderStatic() {
    if (!termBody) return;
    termBody.innerHTML = lines
      .map((l) =>
        l.type === 'prompt'
          ? `<div class="term-line"><span class="term-prompt">$</span> ${l.text}</div>`
          : `<div class="term-line term-out">${l.text}</div>`
      )
      .join('');
  }

  function typeLine(el, text, speed) {
    return new Promise((resolve) => {
      let i = 0;
      (function step() {
        el.textContent = text.slice(0, i);
        i++;
        if (i <= text.length) {
          setTimeout(step, speed);
        } else {
          resolve();
        }
      })();
    });
  }

  async function runTyping() {
    if (!termBody) return;
    termBody.innerHTML = '';
    for (const l of lines) {
      const div = document.createElement('div');
      div.className = 'term-line' + (l.type === 'out' ? ' term-out' : '');
      if (l.type === 'prompt') {
        const prompt = document.createElement('span');
        prompt.className = 'term-prompt';
        prompt.textContent = '$ ';
        div.appendChild(prompt);
        const span = document.createElement('span');
        div.appendChild(span);
        termBody.appendChild(div);
        await typeLine(span, l.text, 38);
      } else {
        div.textContent = l.text;
        termBody.appendChild(div);
        await new Promise((r) => setTimeout(r, 260));
      }
      await new Promise((r) => setTimeout(r, 220));
    }
    const caret = document.createElement('span');
    caret.className = 'caret';
    termBody.appendChild(caret);
  }

  if (reduceMotion) {
    renderStatic();
  } else {
    runTyping();
  }
})();
