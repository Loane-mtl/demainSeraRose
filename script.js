/*document.documentElement.classList.add('js');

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

  targets.forEach(el => observer.observe(el));*/