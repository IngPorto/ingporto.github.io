/**
 * Deterministic checks for blog posts, shared by:
 *   - scripts/article-check.mjs (CLI and GitHub Actions)
 *   - Personal Brand Studio (canonical copy; this one serves the site CI)
 *
 * Rules come from the article guide in Personal Brand Studio
 * (github.com/IngPorto/personal-brand-studio, docs/blog/GUIA_ARTICULOS.md).
 * This file is a copy of PBS scripts/lib/article.mjs: keep them in sync. Anything a script can measure
 * lives here; judgement calls (is the thesis arguable?) belong to the editor.
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';
import { FORBIDDEN_PHRASES } from './forbidden.mjs';

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Guide section 10.11 and 10.12: borrowed formulas and difficulty judgements. */
const STYLE_WARNINGS = [
  { re: /\btoday,? we cover\b/i, why: 'fórmula de Orosz («Today, we cover»)' },
  { re: /\blet'?s jump in\b/i, why: 'fórmula de Orosz («Let’s jump in»)' },
  { re: /\bdeepdive\b/i, why: 'marca de Orosz («deepdive»)' },
  { re: /\bthis is gergely\b/i, why: 'fórmula de Orosz' },
  { re: /\bhoy,? (cubrimos|vemos)\b/i, why: 'calco de «Today, we cover»' },
  { re: /\bentremos en materia\b/i, why: 'calco de «Let’s jump in»' },
  { re: /\bsimplemente\b/i, why: '«simplemente» juzga la dificultad para el lector' },
  { re: /\bes (muy )?f[aá]cil\b/i, why: '«es fácil» juzga la dificultad para el lector' },
  { re: /\bsimply\b/i, why: '«simply» judges difficulty for the reader' },
  { re: /\bit'?s (really |very )?easy\b/i, why: '«it’s easy» judges difficulty for the reader' },
  { re: /en el (vertiginoso|acelerado) mundo/i, why: 'apertura de relleno' },
  { re: /in today'?s fast[- ]paced/i, why: 'filler opening' },
];

const PLACEHOLDERS = [
  { re: /\[FALTA[^\]]*\]/, why: 'queda un [FALTA]' },
  { re: /\bTODO\b/, why: 'queda un TODO' },
  { re: /AAAA-MM-DD/, why: 'queda la fecha de plantilla AAAA-MM-DD' },
  { re: /<!--\s*Intenci[oó]n:/, why: 'queda el comentario de la plantilla' },
  { re: /\[(P[aá]rrafo|Paragraph) \d/, why: 'queda un hueco de la plantilla' },
  { re: /\[\.\.\.\]/, why: 'queda un [...] de la plantilla' },
];

const DISCLAIMER = /(no representan a mi empleador|do not represent (those of )?my employer|not represent my employer)/i;
const INDEX_RE = /^\*{0,2}(En este art[ií]culo|In this article)\b/im;
const SUMMARY_HEADING = /^(\d+\.\s*)?(En resumen|In summary|In short|Summary)\b/i;

function stripCode(body) {
  return body.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1\s*$/gm, '\n');
}

/** Plain words of a markdown fragment (no syntax, no URLs, no HTML tags). */
function words(text) {
  const plain = text
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`[^`]*`/g, ' code ')
    .replace(/[*_~#>|]/g, ' ')
    .replace(/\s-{1,3}\s/g, ' ');
  return plain.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
}

function lineOf(raw, index) {
  return raw.slice(0, index).split('\n').length;
}

/**
 * Splits the body into blocks separated by blank lines, keeping the line number
 * where each block starts (relative to the whole file, frontmatter included).
 */
function blocks(raw, bodyStart) {
  const out = [];
  const lines = raw.split('\n');
  let inFence = false;
  let current = null;
  for (let i = bodyStart; i < lines.length; i++) {
    const line = lines[i];
    if (/^(```|~~~)/.test(line)) {
      inFence = !inFence;
      if (current) {
        out.push(current);
        current = null;
      }
      continue;
    }
    if (inFence) continue;
    if (line.trim() === '') {
      if (current) out.push(current);
      current = null;
      continue;
    }
    // A heading is always its own block, even without a blank line after it.
    if (/^#{1,6}\s/.test(line)) {
      if (current) out.push(current);
      out.push({ line: i + 1, text: line });
      current = null;
      continue;
    }
    if (!current) current = { line: i + 1, text: line };
    else current.text += `\n${line}`;
  }
  if (current) out.push(current);
  return out;
}

function kindOf(text) {
  if (/^#{1,6}\s/.test(text)) return 'heading';
  if (/^\s*([-*+]|\d+[.)])\s/.test(text)) return 'list';
  if (/^\s*\|/.test(text)) return 'table';
  if (/^\s*>/.test(text)) return 'quote';
  if (/^\s*</.test(text)) return 'html';
  if (/^\s*(-{3,}|\*{3,})\s*$/.test(text)) return 'rule';
  if (/^\s*!\[/.test(text)) return 'image';
  return 'paragraph';
}

/**
 * Measures one markdown file. Returns metrics and the raw material other
 * checks need (headings, anchors, images).
 */
export function analyzeMarkdown(raw) {
  const parsed = matter(raw);
  const fmMatch = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  const bodyStartLine = fmMatch ? fmMatch[0].split('\n').length - 1 : 0;
  const body = parsed.content;
  const prose = stripCode(body);

  const all = blocks(raw.replace(/\r\n/g, '\n'), bodyStartLine);
  const paragraphs = all.filter((b) => kindOf(b.text) === 'paragraph');
  const textBlocks = all.filter((b) => ['paragraph', 'list', 'quote', 'table'].includes(kindOf(b.text)));

  const totalWords = textBlocks.reduce((n, b) => n + words(b.text).length, 0);
  const paraWords = paragraphs.map((p) => ({ line: p.line, n: words(p.text).length }));
  const longParas = paraWords.filter((p) => p.n > 60);

  let boldWords = 0;
  for (const b of textBlocks) {
    for (const m of b.text.matchAll(/\*\*([^*]+)\*\*/g)) boldWords += words(m[1]).length;
  }

  const sentences = paragraphs
    .flatMap((p) => p.text.replace(/\n/g, ' ').split(/(?<=[.!?…])\s+(?=[¿¡A-ZÁÉÍÓÚÑ0-9"«*])/u))
    .map((s) => words(s).length)
    .filter((n) => n > 0);

  // Headings and the anchors rehype-slug will produce for them.
  const slugger = new GithubSlugger();
  const headings = [];
  let fence = false;
  raw.split('\n').forEach((line, i) => {
    if (/^(```|~~~)/.test(line)) fence = !fence;
    if (fence) return;
    const m = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (m && i >= bodyStartLine) {
      const text = m[2].replace(/[*_`]/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
      headings.push({ level: m[1].length, text, line: i + 1, anchor: slugger.slug(text) });
    }
  });

  // Words between consecutive headings (guide: a subtitle every 200–350 words).
  const sections = [];
  {
    let current = { title: '(inicio)', line: bodyStartLine + 1, words: 0 };
    for (const b of all) {
      if (kindOf(b.text) === 'heading') {
        sections.push(current);
        current = { title: b.text.replace(/^#+\s*/, ''), line: b.line, words: 0 };
      } else if (['paragraph', 'list', 'quote', 'table'].includes(kindOf(b.text))) {
        current.words += words(b.text).length;
      }
    }
    sections.push(current);
  }

  const anchors = [...prose.matchAll(/\]\(#([^)\s]+)\)/g)].map((m) => ({
    anchor: decodeURIComponent(m[1]),
    line: lineOf(raw, raw.indexOf(m[0])),
  }));

  const images = [];
  for (const m of prose.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)) {
    images.push({ alt: m[1], src: m[2], line: lineOf(raw, raw.indexOf(m[0])) });
  }
  for (const m of prose.matchAll(/<img\b[^>]*>/gi)) {
    const src = m[0].match(/\ssrc=["']([^"']+)["']/i)?.[1];
    const alt = m[0].match(/\salt=["']([^"']*)["']/i)?.[1] ?? '';
    if (src) images.push({ alt, src, line: lineOf(raw, raw.indexOf(m[0])) });
  }

  const links = [...prose.matchAll(/(?<!!)\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => m[1]);
  const codeBlocks = (body.match(/^(```|~~~)\w*/gm) || []).length / 2;

  return {
    data: parsed.data,
    body,
    bodyStartLine,
    headings,
    anchors,
    images,
    links,
    sections,
    metrics: {
      words: totalWords,
      paragraphs: paragraphs.length,
      longParagraphPct: paragraphs.length ? Math.round((longParas.length / paragraphs.length) * 100) : 0,
      longParagraphs: longParas.map((p) => ({ line: p.line, words: p.n })),
      avgSentenceWords: sentences.length
        ? Math.round((sentences.reduce((a, b) => a + b, 0) / sentences.length) * 10) / 10
        : 0,
      boldPct: totalWords ? Math.round((boldWords / totalWords) * 1000) / 10 : 0,
      maxWordsBetweenHeadings: Math.max(0, ...sections.map((s) => s.words)),
      readingMinutes: Math.max(3, Math.ceil(totalWords / 210)),
      h2: headings.filter((h) => h.level === 2).length,
      codeBlocks: Math.floor(codeBlocks),
      tables: (prose.match(/^\s*\|\s*-{3,}/gm) || []).length,
      hasIndex: INDEX_RE.test(prose),
      hasSummary: headings.some((h) => h.level === 2 && SUMMARY_HEADING.test(h.text)),
      hasDisclaimer: DISCLAIMER.test(prose),
    },
  };
}

/**
 * Checks one file. `strict` is for new posts (studio, step 9): it promotes the
 * guide's publication requirements to errors. Without it, legacy posts only
 * fail on things that break the site.
 */
export function checkFile({ raw, file, locale, root = process.cwd(), strict = false, today = new Date() }) {
  const errors = [];
  const warnings = [];
  const at = (line) => `${file}${line ? `:${line}` : ''}`;
  const a = analyzeMarkdown(raw);
  const { data, metrics } = a;

  // Frontmatter
  for (const key of ['title', 'date', 'category', 'summary']) {
    if (!data[key] || String(data[key]).trim() === '') errors.push(`${at()} → falta \`${key}\` en el frontmatter`);
  }
  if (!Array.isArray(data.tags) || data.tags.length === 0) {
    (strict ? errors : warnings).push(`${at()} → \`tags\` vacío`);
  }
  if (data.date) {
    const iso = String(data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date);
    const d = new Date(`${iso}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || Number.isNaN(d.getTime())) {
      errors.push(`${at()} → fecha inválida «${iso}» (usa AAAA-MM-DD entre comillas)`);
    } else if (d.getTime() > today.getTime() + 86400000) {
      warnings.push(`${at()} → la fecha ${iso} está en el futuro`);
    }
  }
  if (data.category && String(data.category) !== String(data.category).toUpperCase()) {
    warnings.push(`${at()} → \`category\` va en mayúsculas`);
  }
  if (data.summary && String(data.summary).length > 320) {
    warnings.push(`${at()} → el \`summary\` pasa de 320 caracteres; es un subtítulo, no un párrafo`);
  }

  // Body structure
  for (const h of a.headings) {
    if (h.level === 1) errors.push(`${at(h.line)} → el cuerpo no lleva H1; el título sale del frontmatter`);
  }
  for (let i = 1; i < a.headings.length; i++) {
    if (a.headings[i].level > a.headings[i - 1].level + 1) {
      warnings.push(`${at(a.headings[i].line)} → salta de H${a.headings[i - 1].level} a H${a.headings[i].level}`);
    }
  }
  const anchorSet = new Set(a.headings.map((h) => h.anchor));
  for (const { anchor, line } of a.anchors) {
    if (!anchorSet.has(anchor)) errors.push(`${at(line)} → el ancla #${anchor} no existe en este idioma`);
  }

  // Leftovers
  for (const p of PLACEHOLDERS) {
    const m = raw.match(p.re);
    if (m) (strict ? errors : warnings).push(`${at(lineOf(raw, m.index))} → ${p.why}`);
  }

  // Images
  for (const img of a.images) {
    if (img.src.startsWith('/')) {
      const local = path.join(root, 'public', decodeURI(img.src.split(/[?#]/)[0]));
      if (!fs.existsSync(local)) errors.push(`${at(img.line)} → no existe la imagen ${img.src} en public/`);
    } else if (!/^https?:/.test(img.src)) {
      errors.push(`${at(img.line)} → ruta de imagen relativa «${img.src}»; usa /images/<slug>/…`);
    }
    if (!img.alt.trim()) (strict ? errors : warnings).push(`${at(img.line)} → imagen sin texto alternativo`);
  }

  // Words
  const lower = raw.toLowerCase();
  for (const phrase of FORBIDDEN_PHRASES) {
    const idx = lower.indexOf(phrase);
    if (idx >= 0) errors.push(`${at(lineOf(raw, idx))} → frase prohibida «${phrase}» (check:copy)`);
  }
  for (const s of STYLE_WARNINGS) {
    const m = raw.match(s.re);
    if (m) warnings.push(`${at(lineOf(raw, m.index))} → ${s.why}`);
  }

  // Guide metrics (sections 4, 5 and 11). Always warnings: the editor decides.
  if (metrics.longParagraphPct > 15) {
    warnings.push(
      `${at()} → ${metrics.longParagraphPct} % de párrafos pasan de 60 palabras (objetivo ≤ 15 %): líneas ${metrics.longParagraphs
        .map((p) => p.line)
        .join(', ')}`,
    );
  }
  if (metrics.avgSentenceWords > 24) warnings.push(`${at()} → frases de ${metrics.avgSentenceWords} palabras de media (objetivo ~20)`);
  if (metrics.words >= 400 && (metrics.boldPct < 2 || metrics.boldPct > 10)) {
    warnings.push(`${at()} → negrita en el ${metrics.boldPct} % del texto (objetivo 4–8 %)`);
  }
  const wall = a.sections.filter((s) => s.words > 400);
  for (const s of wall) warnings.push(`${at(s.line)} → ${s.words} palabras sin subtítulo («${s.title.slice(0, 40)}»)`);
  if (metrics.words > 900 && metrics.words < 1500) {
    warnings.push(`${at()} → ${metrics.words} palabras: entre «nota» (400–800) y «artículo» (1.500–4.000)`);
  }
  if (metrics.words >= 1500) {
    if (!metrics.hasIndex) (strict ? errors : warnings).push(`${at()} → artículo de ${metrics.words} palabras sin índice «En este artículo:»`);
    if (!metrics.hasSummary) (strict ? errors : warnings).push(`${at()} → artículo sin sección «En resumen»`);
  }
  if (!metrics.hasDisclaimer) {
    (strict ? errors : warnings).push(`${at()} → falta el descargo «Las opiniones son personales y no representan a mi empleador»`);
  }

  return { file, locale, errors, warnings, metrics, analysis: a };
}

/** Same slug in both languages, equivalent structure. */
export function checkPair({ slug, es, en, root = process.cwd(), strict = false }) {
  const errors = [];
  const warnings = [];
  if (!SLUG_RE.test(slug)) errors.push(`${slug} → el slug debe ser minúsculas, números y guiones, sin tildes`);
  const results = {};
  // `traduccionPendiente: true` in the frontmatter of the version that exists lets
  // one language go out first: the missing one becomes a warning until it lands.
  const pendiente = [es, en].some((e) => /^traduccionPendiente:\s*true\s*$/m.test(e?.raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''));
  for (const [locale, entry] of [
    ['es', es],
    ['en', en],
  ]) {
    if (!entry) {
      (pendiente ? warnings : errors).push(
        `${slug} → falta la versión ${locale.toUpperCase()}${pendiente ? ' (traducción pendiente)' : ''}`,
      );
      continue;
    }
    results[locale] = checkFile({ ...entry, locale, root, strict });
  }
  if (results.es && results.en) {
    const A = results.es.metrics;
    const B = results.en.metrics;
    const pairs = [
      ['secciones H2', A.h2, B.h2],
      ['bloques de código', A.codeBlocks, B.codeBlocks],
      ['tablas', A.tables, B.tables],
      ['imágenes', results.es.analysis.images.length, results.en.analysis.images.length],
    ];
    for (const [label, x, y] of pairs) {
      if (x !== y) warnings.push(`${slug} → ES y EN no son equivalentes: ${label} ${x} vs ${y}`);
    }
    const ratio = A.words && B.words ? B.words / A.words : 1;
    if (ratio < 0.7 || ratio > 1.3) {
      warnings.push(`${slug} → ES ${A.words} palabras vs EN ${B.words}: revisa que no falte contenido`);
    }
    const esDate = String(results.es.analysis.data.date ?? '');
    const enDate = String(results.en.analysis.data.date ?? '');
    if (esDate !== enDate) warnings.push(`${slug} → fecha distinta en ES (${esDate}) y EN (${enDate})`);
  }
  for (const r of Object.values(results)) {
    errors.push(...r.errors);
    warnings.push(...r.warnings);
  }
  return { slug, errors, warnings, results };
}

/** Optional network check for external links. Never blocks: returns warnings. */
export async function checkLinks(urls, { timeoutMs = 8000 } = {}) {
  const warnings = [];
  const unique = [...new Set(urls)];
  await Promise.all(
    unique.map(async (url) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: ctrl.signal });
        if (res.status === 405 || res.status === 403) {
          res = await fetch(url, { method: 'GET', redirect: 'follow', signal: ctrl.signal });
        }
        if (res.status >= 400) warnings.push(`${url} → HTTP ${res.status}`);
      } catch (err) {
        warnings.push(`${url} → no responde (${err.name === 'AbortError' ? 'tiempo agotado' : err.message})`);
      } finally {
        clearTimeout(timer);
      }
    }),
  );
  return warnings;
}
