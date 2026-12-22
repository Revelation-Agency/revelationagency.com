// Writes the 13 service pages. Each page's head, menu and footer stay as they are in the file;
// only the middle (<main>) is replaced. Run: node scripts/service-pages/build.mjs [slug ...]
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url)), root = here + '../../';
const only = process.argv.slice(2);
const VER = '20261222a';
const LINKS = `<!-- SVC-MOTION:start -->
<script>document.documentElement.classList.add('sm-wait');setTimeout(function(){document.documentElement.classList.remove('sm-wait')},2500)</script>
<link rel="stylesheet" href="/assets/css/svc-motion.css?v=${VER}">
<script src="/assets/js/svc-motion.js?v=${VER}" defer></script>
<!-- SVC-MOTION:end -->`;

for (const file of readdirSync(here + 'pages').sort()) {
  const slug = file.replace('.mjs', '');
  if (only.length && !only.includes(slug)) continue;
  const page = (await import(`./pages/${file}`)).default;
  const path = `${root}services/${page.path}.html`;
  let html = readFileSync(path, 'utf8');
  // Head: keep everything through the shared brand stylesheet.
  const mark = html.indexOf('/assets/css/ra-premium-brand-2026.css');
  const cut = html.indexOf('\n', mark);
  const head = html.slice(0, cut);
  const nav = html.slice(html.indexOf('</head>'), html.indexOf('<main'));
  let foot = html.slice(html.indexOf('</main>') + 7);
  const last = foot.indexOf('ra-refresh-2026.js');
  foot = foot.slice(0, foot.indexOf('</script>', last) + 9) + '\n</body>\n</html>\n';
  const css = page.css ? `\n<style>${page.css.trim()}</style>` : '';
  writeFileSync(path, `${head}\n${LINKS}${css}\n${nav}<main class="sm">\n${page.main.join('\n\n')}\n</main>${foot}`);
  console.log(slug, Math.round(page.main.join('').length / 1024) + ' KB');
}
