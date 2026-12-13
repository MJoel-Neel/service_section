(function () {
  'use strict';

  /* ---------- Thème clair / sombre ---------- */
  var html = document.documentElement;
  var toggle = document.getElementById('theme-toggle');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    });
  }

  /* ---------- Année dans le footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Validation du formulaire ---------- */
  var form = document.querySelector('.contact-form');
  var message = document.getElementById('form-message');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (message) {
        message.textContent =
          'Merci ! Votre message a bien été pris en compte. Nous revenons vers vous sous 24h.';
      }
      form.reset();
    });
  }

  /* ---------- Animation d'apparition au scroll ---------- */
  var revealTargets = document.querySelectorAll('[data-reveal]');

  if (!revealTargets.length) return;

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback : tout afficher immédiatement
    revealTargets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();