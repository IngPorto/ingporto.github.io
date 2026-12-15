import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import { codeToHtml } from 'shiki';
import rehypeArticleHub, { type ArticleTocItem } from './rehype-article-hub';
import type { Locale } from '@/data/site';

export interface BlogPostMeta {
  slug: string;
  locale: Locale;
  title: string;
  date: string;
  category: string;
  summary: string;
  readingTime: number;
  tags: string[];
  /** Only true in the local draft preview (never in a build). */
  draft?: boolean;
}

export interface BlogPost extends BlogPostMeta {
  html: string;
  /**
   * Sections listed in the article's "En este artículo:" block, for the sticky
   * side rail. Empty when the article has no index or sets `toc: false`.
   */
  toc: ArticleTocItem[];
}

/** "2026-12-01" -> "1 dic 2026" / "Dec 1, 2026". Parsed as UTC so the day never shifts. */
export function formatPostDate(iso: string, locale: Locale): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-CO' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);
}

const BLOG_ROOT = path.join(process.cwd(), 'src', 'content', 'blog');

/**
 * Draft preview for Personal Brand Studio (github.com/IngPorto/personal-brand-studio).
 * PBS starts `next dev` with PBS_DRAFTS_DIR pointing at its drafts folder
 * (<dir>/<slug>/borrador.<locale>.md) so a draft renders with the real blog
 * styles. Only the dev server reads it, so `next build` can never include a
 * draft; CI also checks that out/ has none.
 */
const DRAFTS_ROOT =
  process.env.NODE_ENV === 'development' && process.env.PBS_DRAFTS_DIR ? path.resolve(process.env.PBS_DRAFTS_DIR) : null;
const STUDIO_PREVIEW = DRAFTS_ROOT !== null;

function draftPath(locale: Locale, slug: string): string | null {
  if (!STUDIO_PREVIEW || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const file = path.join(DRAFTS_ROOT!, slug, `borrador.${locale}.md`);
  return fs.existsSync(file) ? file : null;
}

function draftSlugs(locale: Locale): string[] {
  if (!DRAFTS_ROOT || !fs.existsSync(DRAFTS_ROOT)) return [];
  return fs
    .readdirSync(DRAFTS_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && draftPath(locale, d.name))
    .map((d) => d.name);
}

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(3, Math.ceil(words / 210));
}

async function renderMarkdownWithShiki(markdown: string): Promise<{ html: string; toc: ArticleTocItem[] }> {
  // Replace fenced code blocks first with Shiki pre-rendered HTML blocks
  const codeBlocks: string[] = [];
  const tokenized = markdown.replace(/```(\w+)?\r?\n([\s\S]*?)```/g, (_, lang = 'text', code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(JSON.stringify({ lang, code: code.replace(/\n$/, '') }));
    return `\n\n<div data-shiki-slot="${idx}"></div>\n\n`;
  });

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeArticleHub)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(tokenized);

  let html = String(file);

  for (let i = 0; i < codeBlocks.length; i++) {
    const { lang, code } = JSON.parse(codeBlocks[i]) as { lang: string; code: string };
    let highlighted: string;
    try {
      highlighted = await codeToHtml(code, {
        lang,
        theme: 'github-dark',
      });
    } catch {
      highlighted = await codeToHtml(code, {
        lang: 'text',
        theme: 'github-dark',
      });
    }
    html = html.replace(`<div data-shiki-slot="${i}"></div>`, highlighted);
  }

  return { html, toc: (file.data.articleToc as ArticleTocItem[] | undefined) ?? [] };
}

export function getAllPostMeta(locale: Locale): BlogPostMeta[] {
  const dir = path.join(BLOG_ROOT, locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));
  const sources = new Map<string, { file: string; draft: boolean }>();
  for (const filename of files) {
    sources.set(filename.replace(/\.(md|mdx)$/, ''), { file: path.join(dir, filename), draft: false });
  }
  for (const slug of draftSlugs(locale)) {
    sources.set(slug, { file: draftPath(locale, slug)!, draft: true });
  }

  const posts = [...sources].map(([slug, source]) => {
    const raw = fs.readFileSync(source.file, 'utf8');
    const { data, content } = matter(raw);

    return {
      slug,
      locale,
      title: String(data.title ?? slug),
      date: String(data.date ?? '2026-12-01'),
      category: String(data.category ?? 'ENGINEERING'),
      summary: String(data.summary ?? ''),
      readingTime: Number(data.readingTime ?? estimateReadingTime(content)),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      ...(source.draft ? { draft: true } : {}),
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(locale: Locale, slug: string): Promise<BlogPost | null> {
  const mdPath = path.join(BLOG_ROOT, locale, `${slug}.md`);
  const mdxPath = path.join(BLOG_ROOT, locale, `${slug}.mdx`);
  const draft = draftPath(locale, slug);
  const target = draft ?? (fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null);

  if (!target) return null;

  const raw = fs.readFileSync(target, 'utf8');
  const { data, content } = matter(raw);
  const { html, toc } = await renderMarkdownWithShiki(content);

  return {
    slug,
    locale,
    title: String(data.title ?? slug),
    date: String(data.date ?? '2026-12-01'),
    category: String(data.category ?? 'ENGINEERING'),
    summary: String(data.summary ?? ''),
    readingTime: Number(data.readingTime ?? estimateReadingTime(content)),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    ...(draft ? { draft: true } : {}),
    html,
    toc: data.toc === false ? [] : toc,
  };
}
