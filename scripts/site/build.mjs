// Builds the rebuilt pages. Run: node scripts/site/build.mjs [page ...]
// Titles, descriptions and search data are read from the page that is already there and kept.
import { dirname } from 'node:path';
import { mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { page, root } from './shell.mjs';

const only = process.argv.slice(2);
for (const file of readdirSync(new URL('pages/', import.meta.url)).filter(f => f.endsWith('.mjs')).sort()) {
  const { default: pages } = await import(`./pages/${file}`);
  for (const p of pages) {
    if (only.length && !only.some(o => p.path.includes(o))) continue;
    // Keep a full stop on the same line as the underlined word before it.
    const html = (p.after || (h => h))(page(p)).replace(/(<span class="r-cut">[^<]*<\/span>)(<b>[.?!]<\/b>|[.?!,])/g, '<span class="r-glue">$1$2</span>');
    mkdirSync(dirname(root + p.path), { recursive: true });
    writeFileSync(root + p.path, html);
    console.log(p.path, Math.round(html.length / 1024) + ' KB');
  }
}
