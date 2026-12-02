import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN_PHRASES = [
  // Spanish AI-slop clichés (Brandbook p. 33 + editorial rubric)
  'disruptivo',
  'disruptiva',
  'revolucionario',
  'revolucionaria',
  'sinergia',
  'de vanguardia',
  'llevar al siguiente nivel',
  'apasionado por la tecnología',
  'transformando el futuro',
  'en el vertiginoso mundo',
  // English AI-slop clichés
  'delve',
  'game-changer',
  'unleash',
  'tapestry',
  'cutting-edge',
  'crafting digital experiences',
  'passionate software engineer',
  'seamless',
  'leverage',
  'elevate your',
  'potenciar',
  'apasionado',
  'let us talk',
  // Design-process jargon leaking into visible copy
  'estilo remotion',
  'remotion-style',
  '· scrollytelling',
  'sistema visual de zero law lab',
  // Typos observed in legacy PDFs / earlier drafts
  'anthorpic',
  'ajustada ajustadas',
  'ruters',
];

const FORBIDDEN_STYLE_TOKENS = [
  'bg-gradient-',
  'backdrop-blur-xl',
  'shadow-2xl',
];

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
