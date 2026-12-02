// Renders pages/*.mjs into plain static HTML in site/. Output has no runtime dependencies.
// PREVIEW=1 adds noindex for the hosted preview; without it the files are the clean hand-over.
import fs from 'node:fs';
import path from 'node:path';

import { fileURLToPath } from 'node:url';
import { MENU } from './nav-menu.mjs';
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.join(ROOT, 'site');
const ORIGIN = 'https://www.childbereavementuk.org';
const PREVIEW = process.env.PREVIEW === '1';
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;

// --- images: intrinsic size from the WebP header so every <img> reserves space (no layout shift)
const dims = {};
function webpSize(file) {
  const b = fs.readFileSync(file);
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (chunk === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  if (chunk === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  throw new Error('unknown webp ' + file);
}
export function img(name, alt, { sizes = '(max-width: 760px) 100vw, 50vw', eager = false, cls = '' } = {}) {
  const big = path.join(SITE, 'img', `${name}-1600.webp`);
  if (!fs.existsSync(big)) throw new Error('missing image ' + name);
  const [w, h] = (dims[name] ||= webpSize(big));
  const small = webpSize(path.join(SITE, 'img', `${name}-800.webp`))[0];
  return `<img src="/img/${name}-800.webp" srcset="/img/${name}-800.webp ${small}w, /img/${name}-1600.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
}

// --- icons (stroke, currentColor)
const P = {
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  whatsapp: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2Z"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5Z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
  school: '<path d="m3 9 9-5 9 5-9 5Z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
export const icon = (n, label = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}>${P[n]}</svg>`;

// --- shared chrome
const NAV = [
  ['Get support', '/support/'],
  ['Professionals', '/professionals/'],
  ['Get involved', '/get-involved/'],
  ['About us', '/about-us/'],
  ['News', '/news/'],
];

function nav(current) {
  const links = MENU.map((m) => `<li><button class="nav__trigger" type="button" data-dd="${m.key}" aria-expanded="false" aria-controls="dd"${current === m.href ? ' data-current' : ''}>${m.name}<svg class="nav__chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg></button></li>`).join('');
  const views = MENU.map((m) => `<div class="dd__view" data-view="${m.key}">
      <div class="dd__group"><p class="dd__head">${m.name}</p><div class="dd__grid">${m.built.map(([t, c, h]) => `<a class="dd__cell" href="${h}"><span class="dd__title">${t}</span><span class="dd__cap">${c}</span></a>`).join('')}</div></div>
      <div class="dd__group dd__group--plain"><p class="dd__head">More in ${m.name}</p><div class="dd__col">${m.planned.map(([t, h]) => `<a class="dd__link" href="${h}"><span>${t}</span></a>`).join('')}</div></div>
    </div>`).join('');
  return `
<a class="skip" href="#main">Skip to content</a>
<p class="notice">Winston’s Wish and Child Bereavement UK are now one charity. <a href="/merger/">Find out more</a></p>
<header class="nav" aria-label="Main">
  <a class="nav__logo" href="/" aria-label="Child Bereavement UK, home"><img src="/img/logo.svg" width="94" height="40" alt="Child Bereavement UK"></a>
  <nav aria-label="Primary"><ul class="nav__links">${links}</ul></nav>
  <div class="dd" id="dd" data-state="closed" data-dd-panel>
    <div class="dd__glass"></div>
    <svg class="dd__shell" aria-hidden="true"><path class="dd__stroke"/></svg>
    <div class="dd__clip"><div class="dd__body"><div class="dd__stack">${views}</div></div></div>
  </div>
  <div class="nav__actions">
    <a class="nav__help" href="tel:+448000288840"><span>Helpline</span> 0800 02 888 40</a>
    <a class="btn btn--sun btn--sm" href="/donate/">${icon('heart')} Donate</a>
    <button class="icon-btn nav__menu" type="button" data-menu aria-controls="drawer" aria-expanded="false" aria-label="Open menu">${icon('menu')}</button>
  </div>
</header>
<div class="drawer" id="drawer" data-open="false" role="dialog" aria-modal="true" aria-label="Menu">
  <button class="icon-btn drawer__close" type="button" data-menu aria-label="Close menu">${icon('close')}</button>
  <div class="drawer__group"><h2>Talk to us</h2><a href="tel:+448000288840">0800 02 888 40</a><a href="https://wa.me/447418341800">WhatsApp 07418 341 800</a></div>
  ${MENU.map((m) => `<details class="drawer__group drawer__more"><summary><h2>${m.name}</h2></summary>${m.built.map(([t, , h]) => `<a href="${h}">${t}</a>`).join('')}${m.planned.map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}</details>`).join('')}
</div>`;
}

function footer() {
  return `
<footer class="footer">
  <div class="wrap">
    <div class="footer__news">
      <div><h2 class="h-md">Stay close to the work you make possible</h2><p class="muted" style="color:rgb(255 255 255 / .66);margin-top:12px">One email a month: family stories, new guidance and ways to help.</p></div>
      <form action="/newsletter/" method="get" aria-label="Newsletter sign-up"><label class="sr-only" for="nl-email">Email address</label><input id="nl-email" name="email" type="email" autocomplete="email" placeholder="Your email address" required><button class="btn btn--sun" type="submit">Sign up</button></form>
    </div>
    <div class="footer__cols">
      <div class="footer__help"><h2>Need to talk?</h2><strong><a href="tel:+448000288840" style="color:inherit">0800 02 888 40</a></strong><p style="color:rgb(255 255 255 / .66);font-size:15px">Free and confidential. Monday to Friday, 8am to 8pm.</p></div>
      <div><h2>Support</h2><ul><li><a href="/support/bereaved-of-a-child/">Bereaved of a child</a></li><li><a href="/support/supporting-a-bereaved-child/">Supporting a grieving child</a></li><li><a href="/support/young-people/">Young people</a></li><li><a href="/support/">All support</a></li></ul></div>
      <div><h2>Professionals</h2><ul><li><a href="/professionals/schools/">Schools</a></li><li><a href="/professionals/health-social-care/">Health and social care</a></li><li><a href="/training/">Training</a></li></ul></div>
      <div><h2>Get involved</h2><ul><li><a href="/donate/">Donate</a></li><li><a href="/events/">Events</a></li><li><a href="/volunteer/">Volunteer</a></li><li><a href="https://shop.childbereavementuk.org/">Shop</a></li></ul></div>
      <div><h2>About</h2><ul><li><a href="/about-us/">Who we are</a></li><li><a href="/news/">News</a></li><li><a href="/work-with-us/">Work with us</a></li><li><a href="/contact-us/">Contact us</a></li></ul></div>
    </div>
    <div class="footer__base"><span>© ${new Date().getFullYear()} Child Bereavement UK. Registered Charity Number 1061359 (England and Wales), SC041140 (Scotland).</span><span>Conway House, 31-33 Worcester Street, Gloucester, GL1 3AJ</span><button class="footer__ck" type="button" data-ck-open>Cookie settings</button></div>
  </div>
</footer>`;
}

const ORG = {
  '@type': 'NGO',
  '@id': `${ORIGIN}/#org`,
  name: 'Child Bereavement UK',
  url: ORIGIN + '/',
  logo: `${ORIGIN}/img/logo.svg`,
  description: 'We help children, young people, parents and families to rebuild their lives when a child grieves or when a child dies.',
  telephone: '+44 800 02 888 40',
  email: 'ask@childbereavementuk.org',
  nonprofitStatus: 'Nonprofit501c3',
  address: { '@type': 'PostalAddress', streetAddress: 'Conway House, 31-33 Worcester Street', addressLocality: 'Gloucester', postalCode: 'GL1 3AJ', addressCountry: 'GB' },
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'Bereavement support helpline', telephone: '+44 800 02 888 40', areaServed: 'GB', availableLanguage: 'en',
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' } },
    { '@type': 'ContactPoint', contactType: 'Media enquiries', email: 'media@childbereavementuk.org', telephone: '+44 1242 515157' },
  ],
  sameAs: ['https://www.youtube.com/user/childbereavementchar', 'https://www.linkedin.com/company/child-bereavement-uk'],
};
delete ORG.nonprofitStatus; // UK charity: the US status code would be wrong

// Opening preloader (after the Vale template): four lanes over the four hero strips, three words, then the
// lanes flash yellow and lift away one by one to show the hero. Once per visit, never for reduced motion.
// Cookie banner (after the nico Framer site): a dark tab that grows up out of the bottom-left corner.
const COOKIES = `<div class="ck" role="region" aria-label="Cookie choices" hidden>
  <div class="ck__sh"></div>
  <div class="ck__body">
    <div class="ck__top"><span class="ck__e" aria-hidden="true">🍪</span><p>We use a few cookies to keep the site working, to see which pages help people most, and to play our films.</p></div>
    <ul class="ck__list">
      <li><span><b>Necessary</b>Keeps the site and your choice working.</span><button class="ck__sw" type="button" role="switch" aria-checked="true" aria-label="Necessary" disabled><i></i></button></li>
      <li><span><b>Analytics</b>Shows us which pages and guides help people most.</span><button class="ck__sw" type="button" role="switch" data-g="analytics" aria-checked="false" aria-label="Analytics"><i></i></button></li>
      <li><span><b>Media</b>Plays films and embeds from YouTube and Vimeo.</span><button class="ck__sw" type="button" role="switch" data-g="media" aria-checked="false" aria-label="Media"><i></i></button></li>
    </ul>
    <div class="ck__btns"><button class="ck__btn" type="button" aria-expanded="false" data-ck-more>Settings</button><button class="ck__btn" type="button" data-ck="no">Only necessary</button><button class="ck__btn ck__btn--yes" type="button" data-ck="yes">Accept</button></div>
  </div>
</div>
`;

const INTRO_HEAD = `<script>try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('cbuk-intro')){sessionStorage.setItem('cbuk-intro','1');document.documentElement.setAttribute('data-intro','');history.scrollRestoration='manual';scrollTo(0,0)}}catch(e){}</script>
`;
const INTRO = `<div class="intro" aria-hidden="true">
  <div class="intro__lanes"><span style="--i:0"></span><span style="--i:1"></span><span style="--i:2"></span><span style="--i:3"></span></div>
  <div class="intro__words"><span style="--at:.1s;--d:.8s">Listen</span><span style="--at:.88s;--d:.62s">Support</span><span class="is-go" style="--at:1.48s;--d:.5s">Hope</span></div>
  <div class="intro__clock"><span>Child Bereavement UK</span><i></i><span>Since 1994</span></div>
</div>
`;

function page({ path: p, title, desc, image = 'find-support', body, jsonld = [], current, intro = false }) {
  const url = ORIGIN + p;
  const graph = { '@context': 'https://schema.org', '@graph': [ORG, ...jsonld] };
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
${PREVIEW ? '<meta name="robots" content="noindex, nofollow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#ffcc33">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Child Bereavement UK">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ORIGIN}/img/${image}-1600.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Parkinsans:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/css/site.css">
${intro ? INTRO_HEAD : ''}<script type="application/ld+json">${JSON.stringify(graph)}</script>
</head>
<body>
${intro ? INTRO : ''}${nav(current)}
<main id="main">
${body}
</main>
${footer()}

${COOKIES}<script src="/js/site.js" defer></script>
<script src="/js/cookies.js" defer></script>
<script src="/js/nav-dd.js" defer></script>
</body>
</html>
`;
}

// --- render
const pagesDir = path.join(ROOT, 'pages');
// Links to pages this build does not include go to the same page on CBUK's live site.
const defs = [];
for (const f of fs.readdirSync(pagesDir).filter((f) => f.endsWith('.mjs'))) {
  const mod = await import('file:///' + path.join(pagesDir, f).replace(/\\/g, '/') + '?t=' + Date.now());
  defs.push([f.replace('.mjs', ''), mod.default({ img, icon })]);
}
const BUILT_PATHS = new Set(defs.map(([, d]) => d.path));
const offsite = (html) => html.replace(/href="(\/(?!\/)[^"#?]*)([^"]*)"/g, (m, p, rest) => {
  if (/^\/(css|js|img|video|fonts)\//.test(p) || /\.(webp|png|jpe?g|svg|mp4|xml|txt|ico|pdf)$/i.test(p) || BUILT_PATHS.has(p)) return m;
  return `href="${ORIGIN}${p.replace(/\/$/, '') || '/'}${rest}"`;
});
const urls = [];
for (const [name, def] of defs) {
  if (ONLY && !ONLY.includes(name)) continue;
  const out = path.join(SITE, def.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, offsite(page(def)));
  urls.push(def.path);
  console.log('built', def.path);
}

fs.writeFileSync(path.join(SITE, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map((u) => `  <url><loc>${ORIGIN}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(SITE, 'robots.txt'),
  PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
