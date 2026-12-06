document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main') || document.querySelector('section');
  if (main) {
    if (!main.id) main.id = 'contenu';
    const skip = document.createElement('a');
    skip.className = 'skip-link';
    skip.href = '#' + main.id;
    skip.textContent = 'Aller au contenu';
    document.body.prepend(skip);
  }

  document.querySelectorAll('.bottom-nav').forEach(nav => {
    nav.setAttribute('aria-label', 'Navigation principale');
    const active = nav.querySelector('.nav-item.active');
    if (active) active.setAttribute('aria-current', 'page');
    nav.querySelectorAll('svg').forEach(svg => svg.setAttribute('aria-hidden', 'true'));
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
      const delay = Math.min(siblings.indexOf(el) * 80, 300);
      el.style.setProperty('--reveal-delay', delay + 'ms');
      el.classList.add('is-visible');
      obs.unobserve(el);
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
});