/* ===================================================
   Adithya K Anil — Main Script
   Particles, Animations, Interactions
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==================================================
     PARTICLE NETWORK BACKGROUND
     ================================================== */
  class ParticleNetwork {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.mouse = { x: null, y: null, radius: 120 };
      this.resizeTimeout = null;

      this.init();
    }

    init() {
      this.resize();
      window.addEventListener('resize', () => {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => this.resize(), 100);
      });
      document.addEventListener('mousemove', (e) => {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
      });
      document.addEventListener('mouseleave', () => {
        this.mouse.x = null;
        this.mouse.y = null;
      });
      this.createParticles();
      this.animate();
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
    }

    createParticles() {
      const count = Math.min(Math.floor((this.width * this.height) / 9000), 80);
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2.5 + 0.5,
          opacity: Math.random() * 0.5 + 0.1
        });
      }
    }

    animate() {
      this.ctx.clearRect(0, 0, this.width, this.height);
      const connects = [];

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];

        // Update position
        p.x += p.vx;
        p.y += p.vy;

        // Mouse interaction
        if (this.mouse.x !== null) {
          const dx = this.mouse.x - p.x;
          const dy = this.mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < this.mouse.radius) {
            const force = (this.mouse.radius - dist) / this.mouse.radius;
            p.x -= dx * force * 0.02;
            p.y -= dy * force * 0.02;
          }
        }

        // Wrap around edges
        if (p.x < 0) p.x = this.width;
        if (p.x > this.width) p.x = 0;
        if (p.y < 0) p.y = this.height;
        if (p.y > this.height) p.y = 0;

        // Draw particle
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(0, 240, 255, ${p.opacity})`;
        this.ctx.fill();

        // Collect nearby pairs for connections
        for (let j = i + 1; j < this.particles.length; j++) {
          const p2 = this.particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            connects.push({ i, j, dist, opacity: 1 - dist / 140 });
          }
        }
      }

      // Draw connections
      for (const c of connects) {
        const p1 = this.particles[c.i];
        const p2 = this.particles[c.j];
        this.ctx.beginPath();
        this.ctx.moveTo(p1.x, p1.y);
        this.ctx.lineTo(p2.x, p2.y);
        this.ctx.strokeStyle = `rgba(0, 240, 255, ${c.opacity * 0.15})`;
        this.ctx.lineWidth = 0.5;
        this.ctx.stroke();
      }

      requestAnimationFrame(() => this.animate());
    }
  }

  // Init particles
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    new ParticleNetwork(canvas);
  }

  /* ==================================================
     CUSTOM CURSOR
     ================================================== */
  (function initCursor() {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const dot = document.querySelector('.cursor-dot');
    const trail = document.querySelector('.cursor-trail');
    if (!dot || !trail) return;

    dot.style.display = 'block';
    trail.style.display = 'block';

    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    // Smooth trail follow
    function animateTrail() {
      trailX += (mouseX - trailX) * 0.12;
      trailY += (mouseY - trailY) * 0.12;
      trail.style.left = trailX + 'px';
      trail.style.top = trailY + 'px';
      requestAnimationFrame(animateTrail);
    }
    animateTrail();

    // Grow cursor on interactive elements
    const interactables = 'a, button, .btn, .card, .project-card, .exp-card, .contact-card, .about-card, .tag';
    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest(interactables);
      if (target) {
        dot.style.width = '14px';
        dot.style.height = '14px';
        trail.style.width = '50px';
        trail.style.height = '50px';
        trail.style.borderColor = 'var(--accent)';
        trail.style.opacity = '0.8';
      }
    });
    document.addEventListener('mouseout', (e) => {
      const target = e.target.closest(interactables);
      if (target) {
        dot.style.width = 'var(--cursor-size)';
        dot.style.height = 'var(--cursor-size)';
        trail.style.width = 'var(--cursor-trail-size)';
        trail.style.height = 'var(--cursor-trail-size)';
        trail.style.borderColor = 'var(--accent)';
        trail.style.opacity = '0.5';
      }
    });
  })();

  /* ==================================================
     TYPEWRITER EFFECT
     ================================================== */
  (function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return;

    const phrases = JSON.parse(el.dataset.phrases || '[]');
    if (!phrases.length) return;

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let isPaused = false;

    function type() {
      const current = phrases[phraseIdx];

      if (isPaused) {
        setTimeout(type, 2000);
        isPaused = false;
        return;
      }

      if (isDeleting) {
        el.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(type, 300);
          return;
        }
        setTimeout(type, 30);
      } else {
        el.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          isPaused = true;
          setTimeout(type, 10);
          return;
        }
        setTimeout(type, 60 + Math.random() * 40);
      }
    }

    // Start after a short delay
    setTimeout(type, 1500);
  })();

  /* ==================================================
     SCROLL REVEAL (Intersection Observer)
     ================================================== */
  (function initReveal() {
    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    for (const el of elements) {
      observer.observe(el);
    }
  })();

  /* ==================================================
     3D TILT ON CARDS (mouse parallax)
     ================================================== */
  (function initTilt() {
    const tiltables = document.querySelectorAll('.card, .project-card, .exp-card, .about-card, .contact-card');

    if (!tiltables.length || window.matchMedia('(pointer: coarse)').matches) return;

    for (const el of tiltables) {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -6;
        const rotateY = (x - centerX) / centerX * 6;
        el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px) scale(1.01)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    }
  })();

  /* ==================================================
     NAVBAR — scroll state + mobile toggle
     ================================================== */
  (function initNavbar() {
    const header = document.querySelector('header');
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');

    // Scroll state
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = scrollY;
    }, { passive: true });

    // Mobile toggle
    if (toggle && links) {
      toggle.addEventListener('click', () => {
        links.classList.toggle('open');
      });

      // Close on link click
      links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          links.classList.remove('open');
        });
      });

      // Close on outside click
      document.addEventListener('click', (e) => {
        if (!e.target.closest('header')) {
          links.classList.remove('open');
        }
      });
    }

    // Mark active page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    links.querySelectorAll('a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === currentPage) {
        a.classList.add('active');
      }
    });
  })();

  /* ==================================================
     COPY TO CLIPBOARD
     ================================================== */
  (function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(el => {
      el.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(el.dataset.copy);
          el.textContent = 'copied!';
          el.classList.add('copied');
          setTimeout(() => {
            el.textContent = 'copy';
            el.classList.remove('copied');
          }, 1500);
        } catch { /* silently fail */ }
      });
    });
  })();

});
