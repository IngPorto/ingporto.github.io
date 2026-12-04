import fs from 'node:fs';
import path from 'node:path';

import { FORBIDDEN_PHRASES, FORBIDDEN_STYLE_TOKENS } from './lib/forbidden.mjs';

const TARGET_DIRS = ['src/data', 'src/content', 'src/components', 'src/app'];

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(ts|tsx|md|mdx|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const violations = [];

for (const relDir of TARGET_DIRS) {
  for (const file of walk(path.join(process.cwd(), relDir))) {
    const content = fs.readFileSync(file, 'utf8');
    const lower = content.toLowerCase();

    for (const phrase of FORBIDDEN_PHRASES) {
      if (lower.includes(phrase)) {
        violations.push(`${path.relative(process.cwd(), file)} -> forbidden phrase "${phrase}"`);
      }
    }

    for (const token of FORBIDDEN_STYLE_TOKENS) {
      if (content.includes(token)) {
        violations.push(`${path.relative(process.cwd(), file)} -> forbidden visual token "${token}"`);
      }
    }
  }
}

if (violations.length > 0) {
  console.error('Anti-slop check failed:');
  for (const v of violations) console.error(` - ${v}`);
  process.exit(1);
}

console.log('Anti-slop copy & visual token check passed (0 violations).');
