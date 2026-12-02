// Port of the Framer "Globe" component (cobe) used on the William project, with the same settings, recoloured for CBUK.
import createGlobe from './vendor/cobe.js';

const canvas = document.querySelector('[data-globe]');
if (canvas) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Gloucester head office plus places the award and digital support reach
  const markers = [[51.86, -2.24], [51.51, -0.13], [53.48, -2.24], [55.95, -3.19], [40.71, -74.0], [-33.87, 151.21], [6.52, 3.38], [1.35, 103.82]]
    .map((location, i) => ({ location, size: i ? 0.05 : 0.1 }));
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let phi = 0, drag = 0, start = null, width = 0;
  const size = () => { width = canvas.offsetWidth; };
  size(); addEventListener('resize', size);
  const globe = createGlobe(canvas, {
    devicePixelRatio: dpr, width: width * dpr, height: width * dpr,
    phi: 0, theta: 0.3, dark: 1, diffuse: 2, mapSamples: 12000, mapBrightness: 12,
    baseColor: [0.2, 0.18, 0.16], glowColor: [0.42, 0.32, 0.12], markerColor: [1, 0.8, 0.2],
    markers, scale: 1, offset: [0, 0],
    onRender(state) {
      if (!still && start === null) phi += 0.2 / 200;
      state.phi = phi + drag; state.width = width * dpr; state.height = width * dpr;
    },
  });
  // drag to spin, without following the tile's link
  canvas.addEventListener('pointerdown', (e) => { start = e.clientX - drag * 100; canvas.setPointerCapture(e.pointerId); e.preventDefault(); });
  canvas.addEventListener('pointermove', (e) => { if (start !== null) drag = (e.clientX - start) / 100; });
  const end = () => { start = null; };
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('click', (e) => e.preventDefault());
  // only draw while the globe is on screen and the tab is visible
  let onScreen = true;
  const run = () => globe.toggle(onScreen && !document.hidden);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(canvas);
  document.addEventListener('visibilitychange', run);
  addEventListener('pagehide', () => globe.destroy());
}
