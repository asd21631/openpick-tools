import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const guidesPath = path.join(root, 'src/data/guides.ts');
const presetsPath = path.join(root, 'src/data/presets.ts');

function extractSlugs(filePath) {
  const src = fs.readFileSync(filePath, 'utf8');
  return [...src.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
}

function checkUnique(name, slugs) {
  const seen = new Set();
  for (const s of slugs) {
    if (seen.has(s)) {
      console.error(`[SEO-GATE] Duplicate ${name} slug: ${s}`);
      process.exit(1);
    }
    seen.add(s);
  }
}

const guideSlugs = extractSlugs(guidesPath);
const presetSlugs = extractSlugs(presetsPath);

checkUnique('guide', guideSlugs);
checkUnique('preset', presetSlugs);

if (guideSlugs.length === 0 || presetSlugs.length === 0) {
  console.error('[SEO-GATE] Missing guides or presets.');
  process.exit(1);
}

console.log(
  `[SEO-GATE] PASS — ${presetSlugs.length} presets, ${guideSlugs.length} guides (0 duplicates).`,
);
