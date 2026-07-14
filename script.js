/* =========================================================
   INIT
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initNavScroll();
  initMobileMenu();
  initSectionSpy();
  initScrollProgress();
  initReveal();
  initTypingTerminal();
  initHeroStackTilt();
  initProjectTilt();
  initContactForm();
  initBackToTop();
  initParticleCanvas();
  initSmoothAnchors();
});

/* =========================================================
   FOOTER YEAR
========================================================= */
function initYear(){
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* =========================================================
   NAV BACKGROUND ON SCROLL
========================================================= */
function initNavScroll(){
  const nav = document.getElementById('nav');
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* =========================================================
   MOBILE MENU
========================================================= */
function initMobileMenu(){
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =========================================================
   SECTION SPY (highlight active nav link)
========================================================= */
function initSectionSpy(){
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => spy.observe(sec));
}

/* =========================================================
   SCROLL PROGRESS BAR
========================================================= */
function initScrollProgress(){
  const bar = document.getElementById('scrollBar');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement;
    const scrollTop = h.scrollTop || document.body.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    const pct = height > 0 ? (scrollTop / height) * 100 : 0;
    bar.style.width = pct + '%';
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

/* =========================================================
   SCROLL REVEAL
========================================================= */
function initReveal(){
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting){
        setTimeout(() => entry.target.classList.add('in-view'), i * 60);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(el => io.observe(el));
}

/* =========================================================
   TERMINAL TYPING EFFECT
========================================================= */
function initTypingTerminal(){
  const el = document.getElementById('typed');
  if (!el) return;

  const lines = [
    'whoami',
    '→ full-stack developer',
    '→ python · django · react',
    '→ turns coffee into code ☕'
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const current = lines[lineIndex];

    if (!deleting){
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length){
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0){
        deleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
      }
    }

    setTimeout(tick, deleting ? 28 : 55);
  };

  tick();
}

/* =========================================================
   HERO 3D STACK — MOUSE TILT
========================================================= */
function initHeroStackTilt(){
  const scene = document.getElementById('stackScene');
  const hero = document.querySelector('.hero');
  if (!scene || !hero) return;

  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch

  let targetX = 18, targetY = -22, curX = 18, curY = -22;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;   // 0..1
    const py = (e.clientY - rect.top) / rect.height;   // 0..1
    targetX = 30 - py * 34;      // rotateX range
    targetY = -34 + px * 34;     // rotateY range
  });

  hero.addEventListener('mouseleave', () => {
    targetX = 18; targetY = -22;
  });

  const animate = () => {
    curX += (targetX - curX) * 0.06;
    curY += (targetY - curY) * 0.06;
    scene.style.transform = `rotateX(${curX}deg) rotateY(${curY}deg)`;
    requestAnimationFrame(animate);
  };
  animate();
}

/* =========================================================
   PROJECT CARDS — 3D TILT ON HOVER
========================================================= */
function initProjectTilt(){
  const cards = document.querySelectorAll('.project-card.tilt');
  if (!cards.length) return;
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch

  cards.forEach(card => {
    const maxTilt = 8;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
    });
  });
}

/* =========================================================
   CONTACT FORM VALIDATION (client-side only)
========================================================= */
function initContactForm(){
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitLabel = document.getElementById('submitLabel');
  if (!form) return;

  const fields = {
    name: { el: form.name, test: v => v.trim().length >= 2, msg: 'Please enter your name.' },
    email: { el: form.email, test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email.' },
    message: { el: form.message, test: v => v.trim().length >= 10, msg: 'Message should be at least 10 characters.' }
  };

  const showError = (key, message) => {
    const row = fields[key].el.closest('.form-row');
    const errEl = form.querySelector(`.error-msg[data-for="${key}"]`);
    if (message){
      row.classList.add('error');
      errEl.textContent = message;
    } else {
      row.classList.remove('error');
      errEl.textContent = '';
    }
  };

  Object.keys(fields).forEach(key => {
    fields[key].el.addEventListener('input', () => {
      const { el, test, msg } = fields[key];
      showError(key, test(el.value) ? '' : msg);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.keys(fields).forEach(key => {
      const { el, test, msg } = fields[key];
      const ok = test(el.value);
      if (!ok) valid = false;
      showError(key, ok ? '' : msg);
    });

    if (!valid){
      status.textContent = 'Please fix the errors above.';
      status.style.color = 'var(--pink)';
      return;
    }

    submitLabel.textContent = 'Sending...';
    status.textContent = '';

    // Front-end only demo — no backend wired up yet.
    setTimeout(() => {
      submitLabel.textContent = 'Send Message';
      status.style.color = 'var(--teal)';
      status.textContent = `Thanks, ${form.name.value.trim().split(' ')[0]}! Your message is ready — connect a backend or mail service to deliver it.`;
      form.reset();
    }, 900);
  });
}

/* =========================================================
   BACK TO TOP
========================================================= */
function initBackToTop(){
  const btn = document.getElementById('toTop');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =========================================================
   SMOOTH ANCHOR SCROLL (offset for fixed nav)
========================================================= */
function initSmoothAnchors(){
  const navHeight = 74;
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* =========================================================
   BACKGROUND PARTICLE / SCHEMATIC GRID CANVAS
========================================================= */
function initParticleCanvas(){
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w, h, particles, mouseX = 0, mouseY = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const colors = ['#ffb454', '#64d9c7', '#7aa2f7', '#ff6b9d'];

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const density = Math.min(70, Math.floor((w * h) / 22000));
    particles = Array.from({ length: density }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      z: Math.random() * 1 + 0.3,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  function draw(){
    ctx.clearRect(0, 0, w, h);

    // connecting lines (schematic feel)
    for (let i = 0; i < particles.length; i++){
      for (let j = i + 1; j < particles.length; j++){
        const p1 = particles[i], p2 = particles[j];
        const dx = p1.x - p2.x, dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130){
          ctx.strokeStyle = `rgba(139,147,168,${0.08 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      const parX = (mouseX - w / 2) * 0.01 * p.z;
      const parY = (mouseY - h / 2) * 0.01 * p.z;

      ctx.beginPath();
      ctx.fillStyle = p.c;
      ctx.globalAlpha = 0.5 * p.z;
      ctx.arc(p.x + parX, p.y + parY, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    });

    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  window.addEventListener('resize', resize);
  resize();
  draw();
}