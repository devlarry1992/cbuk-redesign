// Cookie banner, after the nico Framer site. The dark tab grows up from the page's bottom-left corner with a
// little spring overshoot while its content is uncovered from the top down; closing runs it back down.
(() => {
  const ck = document.querySelector('.ck');
  if (!ck) return;
  const KEY = 'cbuk-consent';
  const sh = ck.querySelector('.ck__sh'), body = ck.querySelector('.ck__body');
  const more = ck.querySelector('[data-ck-more]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPRING = 'cubic-bezier(.34, 1.45, .64, 1)';
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}

  const grow = (from, to, ms = 620, ease = SPRING) => {
    if (still) { sh.style.height = `${to}px`; body.style.clipPath = 'none'; return Promise.resolve(); }
    const h = body.offsetHeight;
    const clip = (x) => `inset(${Math.max(h - x, 0)}px 0 0)`;
    [sh, body].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    sh.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: ms, easing: ease, fill: 'forwards' });
    return body.animate([{ clipPath: clip(from) }, { clipPath: clip(to) }], { duration: ms, easing: ease, fill: 'forwards' }).finished;
  };
  const open = () => {
    ck.hidden = false;
    ck.querySelectorAll('[data-g]').forEach((s) => s.setAttribute('aria-checked', String(!!saved?.[s.dataset.g])));
    requestAnimationFrame(() => { ck.classList.add('in'); grow(0, body.offsetHeight); });
  };
  const close = async (choice) => {
    try { localStorage.setItem(KEY, JSON.stringify({ ...choice, at: Date.now() })); } catch {}
    saved = choice;
    ck.classList.remove('in');
    await grow(body.offsetHeight, 0, 420, 'cubic-bezier(.7, 0, .84, 0)');
    ck.hidden = true;
    ck.classList.remove('more');
    more.setAttribute('aria-expanded', 'false');
    more.textContent = 'Settings';
  };
  const choices = () => Object.fromEntries([...ck.querySelectorAll('[data-g]')].map((s) => [s.dataset.g, s.getAttribute('aria-checked') === 'true']));

  // Settings opens the list (the tab springs to its new height); pressed again it saves the switches
  more.addEventListener('click', () => {
    if (ck.classList.contains('more')) return close(choices());
    const a = body.offsetHeight;
    ck.classList.add('more');
    more.setAttribute('aria-expanded', 'true');
    more.textContent = 'Save choices';
    grow(a, body.offsetHeight, 520);
  });
  ck.querySelectorAll('[data-g]').forEach((s) => s.addEventListener('click', () => s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true'))));
  ck.querySelector('[data-ck="yes"]').addEventListener('click', () => close({ analytics: true, media: true }));
  ck.querySelector('[data-ck="no"]').addEventListener('click', () => close({ analytics: false, media: false }));
  document.querySelectorAll('[data-ck-open]').forEach((b) => b.addEventListener('click', () => { if (ck.hidden) open(); }));

  // first visit: rise once the page (and the homepage preloader) has settled
  if (!saved) setTimeout(open, document.documentElement.hasAttribute('data-intro') ? 3600 : 1400);
})();
