// BTS by Waliah: hero glide + contact form

// 1. Hero glide: the first scroll glides the page down to the next section,
//    then the hero is removed so it doesn't come back when scrolling up.
(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  let gliding = false;
  let done = false;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function finish() {
    gliding = false;
    done = true;
    document.body.classList.add('hero-gone');
    window.scrollTo(0, 0);
    window.removeEventListener('scroll', onScroll);
  }

  function onScroll() {
    if (done || gliding) return;
    const y0 = window.scrollY;
    if (y0 <= 0) return;
    const H = hero.offsetHeight;
    if (reduce || y0 >= H) { finish(); return; }
    gliding = true;
    const start = performance.now();
    const dur = 1400;
    function step(now) {
      const k = Math.min(1, (now - start) / dur);
      const ez = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      window.scrollTo(0, y0 + (H - y0) * ez);
      if (k < 1) requestAnimationFrame(step); else finish();
    }
    requestAnimationFrame(step);
  }

  // Ignore extra scrolling while the glide runs.
  function block(e) { if (gliding) e.preventDefault(); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('wheel', block, { passive: false });
  window.addEventListener('touchmove', block, { passive: false });

  // Links that jump past the hero (e.g. from another page) skip the glide.
  if (location.hash && location.hash !== '#') {
    document.body.classList.add('hero-gone');
    done = true;
  }
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!done) { done = true; document.body.classList.add('hero-gone'); }
    });
  });
})();

// 2. Contact form: sends to Formspree without leaving the page.
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (form.action.includes('YOUR_FORM_ID')) {
      status.textContent = 'The form isn\u2019t connected yet. Please email btsbywaliah@yahoo.com.';
      status.className = 'form-status error';
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = 'Sending\u2026';
    status.className = 'form-status';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      status.textContent = 'Thanks! Your message is sent. We\u2019ll be in touch soon.';
    } catch (err) {
      status.textContent = 'Something went wrong. Please try again, or email btsbywaliah@yahoo.com.';
      status.className = 'form-status error';
    } finally {
      button.disabled = false;
    }
  });
})();
