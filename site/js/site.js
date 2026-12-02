// Small enhancements only: everything works without JS.

// mobile menu
const drawer = document.getElementById('drawer');
document.querySelectorAll('[data-menu]').forEach((b) =>
  b.addEventListener('click', () => {
    const open = drawer.dataset.open !== 'true';
    drawer.dataset.open = open;
    document.querySelectorAll('[data-menu]').forEach((x) => x.setAttribute('aria-expanded', open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) drawer.querySelector('a, button')?.focus();
  })
);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer?.dataset.open === 'true') document.querySelector('[data-menu]').click();
});

// in-view reveals (after the Vale template). Section headings rise out of a mask; everything that comes
// into view in the same frame is staggered 70ms apart, so a row of tiles lands one after another.
document.querySelectorAll('main .head h2, main .page-hero h1, main .section > .wrap > h2').forEach((h) => {
  if (h.querySelector('.line-up')) return;
  h.innerHTML = `<span class="clip"><span class="line-up">${h.innerHTML}</span></span>`;
  h.classList.add('split', 'reveal-mask');
});
let batch = [], raf = 0;
const flush = () => {
  batch.forEach((el, i) => { el.style.setProperty('--d', `${Math.min(i, 8) * 0.07}s`); el.classList.add('is-in'); });
  batch = []; raf = 0;
};
const io = 'IntersectionObserver' in window && new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); batch.push(e.target);
    if (!raf) raf = requestAnimationFrame(flush);
  }),
  { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
);
document.querySelectorAll('.reveal, .reveal-mask').forEach((el) => (io ? io.observe(el) : el.classList.add('is-in')));

// support finder: two questions -> the right route in
const finder = document.getElementById('finder');
if (finder) {
  const routes = {
    parent: {
      title: 'Support for parents whose baby or child has died',
      items: ['Talk to a bereavement specialist today', 'Guidance on grieving for a baby or child', 'Groups with other bereaved parents'],
      href: 'https://www.childbereavementuk.org/listing/default.aspx?categorytitle=bereaved-of-a-child',
    },
    carer: {
      title: 'Helping a grieving child or young person',
      items: ['How children grieve at different ages', 'What to say, and what not to', 'Talk it through with a specialist'],
      href: '/supporting-bereaved-children-and-young-people/',
    },
    young: {
      title: 'Support for young people',
      items: ['Chat by text or WhatsApp (13+)', 'Films from young people who have been there', 'Our young people’s groups'],
      href: 'https://www.childbereavementuk.org/young-people',
    },
    professional: {
      title: 'Guidance and training for professionals',
      items: ['Free bereavement plans for schools', 'Guidance for health and social care', 'Book bespoke training'],
      href: '/professionals/',
    },
  };
  const ways = {
    talk: { label: 'Talk to someone now', note: 'Call 0800 02 888 40, Monday to Friday, 8am to 8pm.' },
    read: { label: 'Read at my own pace', note: 'Short guides you can come back to whenever you need.' },
    watch: { label: 'Watch and listen', note: 'Films from families, young people and our specialists.' },
  };
  const out = finder.querySelector('[data-result]');
  const render = () => {
    const who = finder.querySelector('input[name=who]:checked')?.value || 'parent';
    const how = finder.querySelector('input[name=how]:checked')?.value || 'talk';
    const r = routes[who];
    out.querySelector('[data-num]').textContent = String(Object.keys(routes).indexOf(who) + 1).padStart(2, '0');
    out.querySelector('[data-title]').textContent = r.title;
    out.querySelector('[data-note]').textContent = ways[how].note;
    out.querySelector('[data-list]').innerHTML = r.items.map((i) => `<li>${i}</li>`).join('');
    const cta = out.querySelector('[data-cta]');
    cta.href = how === 'talk' ? 'tel:+448000288840' : r.href;
    cta.lastChild.textContent = how === 'talk' ? ' Call 0800 02 888 40' : ' Show me this support';
  };
  finder.addEventListener('change', render);
  render();
}

// donation amounts update the button label
document.querySelectorAll('[data-amounts]').forEach((g) => {
  const btn = g.parentElement.querySelector('[data-give]');
  g.addEventListener('change', (e) => { btn.textContent = `Give £${e.target.value} today`; });
});

// autoplay videos only play while on screen
const vio = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches) e.target.play().catch(() => {}); else e.target.pause();
}));
document.querySelectorAll('video[autoplay]').forEach((v) => vio.observe(v));

// preloader: mark it done once the last lane has lifted away (with a fallback)
const intro = document.querySelector('.intro');
if (intro && document.documentElement.hasAttribute('data-intro')) {
  const done = () => document.documentElement.setAttribute('data-intro-done', '');
  intro.querySelector('.intro__lanes span:last-child').addEventListener('animationend', (e) => { if (e.animationName === 'intro-leave') done(); });
  setTimeout(done, 4000);
}
