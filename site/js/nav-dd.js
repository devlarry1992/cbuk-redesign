// Mastra-style dropdown, ported from the AIWA lander: one drawn shell shared by every menu,
// joined to the bottom of the nav pill with inverse fillets and rounded below. It opens by
// height on Mastra's curves and is redrawn every frame so the rounded bottom travels with it.
(() => {
  const panel = document.querySelector('[data-dd-panel]');
  const triggers = [...document.querySelectorAll('[data-dd]')];
  if (!panel || !triggers.length) return;
  const nav = panel.closest('.nav');
  const svg = panel.querySelector('.dd__shell');
  const stroke = panel.querySelector('.dd__stroke');
  const glass = panel.querySelector('.dd__glass');
  const clip = panel.querySelector('.dd__clip');
  const body = panel.querySelector('.dd__body');
  const views = [...panel.querySelectorAll('.dd__view')];
  const order = views.map((v) => v.dataset.view);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = 28; // fillet into the pill
  const r = 32; // bottom corners

  const bezier = (x1, y1, x2, y2) => (x) => {
    let t = x;
    for (let i = 0; i < 8; i++) {
      const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x;
      const dx = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t;
      if (Math.abs(cx) < 1e-5 || !dx) break;
      t = Math.min(1, Math.max(0, t - cx / dx));
    }
    return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  };
  const easeOpen = bezier(0.32, 0.72, 0, 1);
  const easeClose = bezier(0.32, 0, 0.67, 0);
  let w = 0, h = 0, raf = 0, active = null, closeTimer = 0;

  const draw = (height) => {
    h = height;
    clip.style.height = `${height}px`;
    if (height <= 0) { stroke.setAttribute('d', ''); glass.style.height = '0px'; return; }
    const fr = Math.min(R, height);
    const br = Math.max(0, Math.min(r, height - fr, w / 2));
    const side = `A ${fr} ${fr} 0 0 0 ${w} ${fr} V ${height - br} A ${br} ${br} 0 0 1 ${w - br} ${height} H ${br} A ${br} ${br} 0 0 1 0 ${height - br} V ${fr} A ${fr} ${fr} 0 0 0 ${-fr} 0`;
    stroke.setAttribute('d', `M ${w + fr} 0 ${side}`);
    svg.setAttribute('width', w);
    svg.setAttribute('height', height);
    svg.setAttribute('viewBox', `0 0 ${w} ${height}`);
    const x = (v) => v + R;
    glass.style.width = `${w + 2 * R}px`;
    glass.style.height = `${height}px`;
    glass.style.clipPath = `path('M ${x(-fr)} 0 H ${x(w + fr)} A ${fr} ${fr} 0 0 0 ${x(w)} ${fr} V ${height - br} A ${br} ${br} 0 0 1 ${x(w - br)} ${height} H ${x(br)} A ${br} ${br} 0 0 1 ${x(0)} ${height - br} V ${fr} A ${fr} ${fr} 0 0 0 ${x(-fr)} 0 Z')`;
  };
  const tween = (to, ease, ms, done) => {
    cancelAnimationFrame(raf);
    const from = h;
    if (reduced() || from === to) { draw(to); done && done(); return; }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      draw(from + (to - from) * ease(k));
      if (k < 1) raf = requestAnimationFrame(step); else done && done();
    };
    raf = requestAnimationFrame(step);
  };
  const open = (name) => {
    clearTimeout(closeTimer);
    if (active === name && panel.dataset.state === 'open') return;
    const idx = order.indexOf(name);
    views.forEach((v, i) => {
      if (i === idx) { v.setAttribute('data-active', ''); v.removeAttribute('data-rest-side'); }
      else { v.removeAttribute('data-active'); v.dataset.restSide = i < idx ? 'left' : 'right'; }
    });
    triggers.forEach((t) => t.setAttribute('aria-expanded', String(t.dataset.dd === name)));
    active = name;
    const wasOpen = panel.dataset.state === 'open' && h > 0;
    panel.dataset.state = 'open';
    nav.classList.add('is-dd');
    w = body.offsetWidth;
    // Hang the panel under the link being viewed, as Mastra does, kept clear of the pill's
    // rounded ends so the fillets always meet a flat edge. Slide between links once open.
    const trig = triggers.find((t) => t.dataset.dd === name);
    const nr = nav.getBoundingClientRect();
    const tr = trig.getBoundingClientRect();
    const edge = nr.height / 2 + R;
    const left = Math.min(Math.max(tr.left + tr.width / 2 - nr.left - w / 2, edge), nr.width - edge - w);
    panel.classList.toggle('is-moving', wasOpen && !reduced());
    panel.style.left = `${Math.round(left)}px`;
    tween(body.offsetHeight, easeOpen, 480);
  };
  const close = () => {
    if (!active) return;
    triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    active = null;
    tween(0, easeClose, 480, () => {
      if (active) return;
      panel.dataset.state = 'closed';
      nav.classList.remove('is-dd');
      views.forEach((v) => v.removeAttribute('data-active'));
    });
  };
  const later = () => { clearTimeout(closeTimer); closeTimer = setTimeout(close, 140); };

  triggers.forEach((t) => {
    t.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(t.dataset.dd); });
    t.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') later(); });
    t.addEventListener('click', () => (active === t.dataset.dd ? close() : open(t.dataset.dd)));
  });
  panel.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  panel.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') later(); });
  panel.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
  nav.addEventListener('focusout', (e) => { if (!nav.contains(e.relatedTarget)) close(); });
  document.addEventListener('click', (e) => { if (!e.target.closest('[data-dd], [data-dd-panel]')) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !active) return;
    const t = triggers.find((x) => x.dataset.dd === active);
    close();
    t && t.focus();
  });
  addEventListener('resize', () => { if (active) { w = body.offsetWidth; draw(body.offsetHeight); } });
})();
