import { existsSync, readFileSync, readdirSync } from 'node:fs';
import template from '../niche/template.mjs';

const settings = { public: false };
const dir = new URL('../niche/', import.meta.url);
const pages = [];
for (const file of readdirSync(new URL('words/', dir)).filter(f => f.endsWith('.json')).sort()) {
  const words = JSON.parse(readFileSync(new URL('words/' + file, dir), 'utf8'));
  const key = file.slice(0, -5);
  if (!/^[a-z0-9-]+--[a-z0-9-]+$/.test(key) || words.path !== 'for/' + key.replace('--', '/'))
    throw Error(`Check the path in ${file}. It must match the filename.`);
  const scene = new URL(`scenes/${key}.mjs`, dir);
  if (!existsSync(scene)) throw Error(`Missing scene file for ${words.hero.name}. Add scripts/site/niche/scenes/${key}.mjs`);
  const art = await import(scene);
  if (!art.open || art.steps?.length !== 4 || !art.steps.every(Boolean))
    throw Error(`${key}.mjs needs an opening and four step scenes.`);
  pages.push(template(words, art, settings));
}
export default pages;
