#!/usr/bin/env node
/**
 * Validates blog posts against the article guide of Personal Brand Studio.
 *
 *   npm run article:check                   all published posts (CI)
 *   npm run article:check -- <slug>         one post
 *   npm run article:check -- <slug> --strict   publication rules as errors
 *   PBS_DRAFTS_DIR=<dir> npm run article:check -- <slug> --drafts   read PBS drafts
 *   npm run article:check -- --links        also check external links
 *   npm run article:check -- --json         machine-readable output
 *
 * Exit code 1 when there are errors. Warnings never fail the build.
 */
import fs from 'node:fs';
import path from 'node:path';
import { checkLinks, checkPair } from './lib/article.mjs';

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const slugsArg = args.filter((a) => !a.startsWith('--'));
const root = process.cwd();
const BLOG = path.join(root, 'src', 'content', 'blog');
const BRIEFS = path.resolve(process.env.PBS_DRAFTS_DIR || path.join(root, 'drafts'));

function readEntry(file) {
  return fs.existsSync(file) ? { raw: fs.readFileSync(file, 'utf8'), file: path.relative(root, file) } : null;
}

function sourceFor(slug, locale) {
  if (flags.has('--drafts')) return readEntry(path.join(BRIEFS, slug, `borrador.${locale}.md`));
  return readEntry(path.join(BLOG, locale, `${slug}.md`)) ?? readEntry(path.join(BLOG, locale, `${slug}.mdx`));
}

function allSlugs() {
  const set = new Set();
  for (const locale of ['es', 'en']) {
    const dir = path.join(BLOG, locale);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) if (/\.mdx?$/.test(f)) set.add(f.replace(/\.mdx?$/, ''));
  }
  return [...set].sort();
}

const slugs = slugsArg.length ? slugsArg : allSlugs();
const reports = [];
for (const slug of slugs) {
  const report = checkPair({
    slug,
    es: sourceFor(slug, 'es'),
    en: sourceFor(slug, 'en'),
    root,
    strict: flags.has('--strict'),
  });
  if (flags.has('--links')) {
    const urls = Object.values(report.results).flatMap((r) => r.analysis.links);
    report.warnings.push(...(await checkLinks(urls)));
  }
  reports.push(report);
}

if (flags.has('--json')) {
  const slim = reports.map(({ slug, errors, warnings, results }) => ({
    slug,
    errors,
    warnings,
    metrics: Object.fromEntries(Object.entries(results).map(([k, r]) => [k, r.metrics])),
  }));
  console.log(JSON.stringify(slim, null, 2));
} else {
  for (const r of reports) {
    const m = r.results.es?.metrics ?? r.results.en?.metrics;
    const head = m
      ? `${m.words} palabras · párrafos largos ${m.longParagraphPct} % · frase media ${m.avgSentenceWords} · negrita ${m.boldPct} %`
      : '';
    console.log(`\n${r.errors.length ? '✖' : '✔'} ${r.slug}  ${head}`);
    for (const e of r.errors) console.log(`  error  ${e}`);
    for (const w of r.warnings) console.log(`  aviso  ${w}`);
  }
  const nErr = reports.reduce((n, r) => n + r.errors.length, 0);
  const nWarn = reports.reduce((n, r) => n + r.warnings.length, 0);
  console.log(`\n${reports.length} artículo(s) · ${nErr} error(es) · ${nWarn} aviso(s)`);
}

process.exit(reports.some((r) => r.errors.length) ? 1 : 0);
