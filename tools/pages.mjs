// Copies site/ to _pages/ for hosting under a sub-path (GitHub Pages serves this repo at /<repo>/).
// Root links like href="/support/" become href="/<repo>/support/".  Usage: node tools/pages.mjs /cbuk-redesign
import fs from 'node:fs';
import path from 'node:path';

const base = (process.argv[2] || '').replace(/\/$/, '');
const src = 'site', out = '_pages';
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(out)) {
  const ext = path.extname(f);
  if (!['.html', '.js', '.css', '.xml', '.txt'].includes(ext)) continue;
  let s = fs.readFileSync(f, 'utf8');
  if (ext === '.html') {
    s = s.replace(/\b(href|src|poster|action)="\/(?!\/)/g, `$1="${base}/`)
      .replace(/\bsrcset="([^"]*)"/g, (m, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`)}"`)
      .replace(/<script>[^<]*cbuk-intro[^<]*<\/script>/, (m) => m); // inline intro script has no paths
  } else if (ext === '.js') {
    s = s.replace(/(['"`])\/(?=[a-z])/g, `$1${base}/`);
  } else if (ext === '.css') {
    s = s.replace(/url\(\s*(['"]?)\/(?!\/)/g, `url($1${base}/`);
  }
  fs.writeFileSync(f, s);
}
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(`pages build in ${out}/ for base "${base}"`);
