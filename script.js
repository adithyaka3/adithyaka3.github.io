/* ===================================================
   Adithya K Anil — Scrollspy
   Highlights the active section in the sidebar.
   Uses scroll position so short final sections
   (coursework, contact) always highlight correctly.
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;

  const toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      localStorage.setItem('theme', next);
    });
  }

  const links = Array.from(document.querySelectorAll('.sidebar-nav .nav-link'));
  const sections = Array.from(document.querySelectorAll('section[id]'));

  if (!links.length || !sections.length) return;

  const linkBySection = new Map();
  links.forEach((link) => {
    const id = link.dataset.section;
    if (id) linkBySection.set(id, link);
  });

  let activeId = null;
  let ticking = false;

  const setActive = (id) => {
    if (id === activeId) return;
    activeId = id;
    links.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === id);
    });
  };

  const update = () => {
    ticking = false;
    const midpoint = window.scrollY + window.innerHeight / 2;
    let current = sections[0].id;
    for (const section of sections) {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= midpoint) current = section.id;
    }
    setActive(current);
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  update();
});