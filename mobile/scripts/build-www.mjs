/* Copy the game into mobile/www for Capacitor.
   Differences from the website: fonts are bundled so it works with no signal,
   there is no service worker, and native.js handles Android's back button. */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const mobile = join(dirname(fileURLToPath(import.meta.url)), '..');
const web = join(mobile, '..');
const www = join(mobile, 'www');
const FONTS = [
  ['Special Elite', 'special-elite', [['400', 'normal']]],
  ['Courier Prime', 'courier-prime', [['400', 'normal'], ['700', 'normal'], ['400', 'italic']]],
  ['IBM Plex Sans', 'ibm-plex-sans', [['400', 'normal'], ['500', 'normal'], ['600', 'normal']]],
  ['Share Tech Mono', 'share-tech-mono', [['400', 'normal']]],
  ['Caveat', 'caveat', [['500', 'normal'], ['600', 'normal']]],
  ['Playfair Display', 'playfair-display', [['900', 'normal']]],
  ['Oswald', 'oswald', [['500', 'normal'], ['600', 'normal'], ['700', 'normal']]]
];

rmSync(www, { recursive: true, force: true });
mkdirSync(join(www, 'fonts'), { recursive: true });
for (const f of ['style.css', 'cases.js', 'media.js', 'data2.js', 'app.js', 'manifest.json', 'privacy.html', 'img'])
  cpSync(join(web, f), join(www, f), { recursive: true });
cpSync(join(mobile, 'native.js'), join(www, 'native.js'));

let css = '', licences = '';
for (const [family, pkg, faces] of FONTS) {
  const dir = join(mobile, 'node_modules/@fontsource', pkg);
  licences += `${family}\n${readFileSync(join(dir, 'LICENSE'), 'utf8')}\n\n`;
  for (const [weight, style] of faces) {
    const file = `${pkg}-latin-${weight}-${style}.woff2`;
    cpSync(join(dir, 'files', file), join(www, 'fonts', file));
    css += `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};font-display:block;src:url(fonts/${file}) format("woff2")}\n`;
  }
}
/* The website lays a faint film grain over the whole screen with a blend mode,
   which makes the GPU recomposite every frame. It is barely visible and it
   brought down a software-rendered emulator, so the phone app goes without. */
css += 'body::after{display:none!important}.chead{backdrop-filter:none!important;background:#0e1618!important}\n';
writeFileSync(join(www, 'fonts.css'), css);
writeFileSync(join(www, 'fonts/LICENCES.txt'), licences);

const swap = (s, find, to) => {
  if (!find.test(s)) throw new Error(`index.html no longer matches ${find}`);
  return s.replace(find, to);
};
let html = readFileSync(join(web, 'index.html'), 'utf8');
html = swap(html, /<link rel="preconnect"[^>]*googleapis[^>]*>\s*/, '');
html = swap(html, /<link rel="preconnect"[^>]*gstatic[^>]*>\s*/, '');
html = swap(html, /<link href="https:\/\/fonts\.googleapis[^>]*>/, '<link rel="stylesheet" href="fonts.css">');
html = swap(html, /<script>if\("serviceWorker"[^<]*<\/script>/, '<script src="native.js"></script>');
if (/https?:\/\/(?!www\.w3\.org)/.test(html)) throw new Error('index.html still loads something from the internet');
writeFileSync(join(www, 'index.html'), html);
console.log('www built, no internet needed');
