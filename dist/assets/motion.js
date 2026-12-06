/* Progressive enhancement: content never depends on animation initialization. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const animatedElements = new Set();
  const activeAnimations = new Set();
  const animate = (element, delay = 0) => {
    if (reducedMotion.matches || typeof element.animate !== 'function') return;
    const animation = element.animate(
      [{ opacity: 0.55, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 560, delay, easing: 'cubic-bezier(.2,.7,.2,1)' }
    );
    activeAnimations.add(animation);
    animation.finished.then(() => activeAnimations.delete(animation)).catch(() => activeAnimations.delete(animation));
  };
  const revealTargets = document.querySelectorAll('.section-intro, .about-grid article, .subject, .project-panel, .direction-section .container, .contact-grid > div, .privacy');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      let stagger = 0;
      entries.forEach(entry => {
        if (!entry.isIntersecting || animatedElements.has(entry.target)) return;
        animatedElements.add(entry.target);
        animate(entry.target, stagger++ * 55);
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(element => revealObserver.observe(element));
  }
  document.querySelectorAll('.hero-copy, .path-panel').forEach((element, index) => animate(element, index * 110));

  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
  const progress = document.querySelector('.reading-progress');
  let scheduled = false;
  function updateScrollState() {
    scheduled = false;
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0})`;
    const offset = document.querySelector('.site-header').getBoundingClientRect().height + 40;
    const atBottom = maximum > 0 && window.scrollY >= maximum - 2;
    const current = atBottom ? sections[sections.length - 1] : [...sections].reverse().find(section => section.getBoundingClientRect().top <= offset);
    links.forEach(link => {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleUpdate() {
    if (!scheduled) { scheduled = true; window.requestAnimationFrame(updateScrollState); }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', scheduleUpdate));
  updateScrollState();

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.subject').forEach(card => {
      card.addEventListener('pointermove', event => {
        if (reducedMotion.matches) return;
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
      }, { passive: true });
    });
  }
  reducedMotion.addEventListener('change', event => {
    if (event.matches) activeAnimations.forEach(animation => animation.cancel());
  });
})();
