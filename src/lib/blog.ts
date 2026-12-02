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
}

export interface BlogPost extends BlogPostMeta {
  html: string;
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

const BLOG_ROOT =path.join(process.cwd(), 'src', 'content', 'blog');

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(3, Math.ceil(words / 210));
}

async function renderMarkdownWithShiki(markdown: string): Promise<string> {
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

  return html;
}

export function getAllPostMeta(locale: Locale): BlogPostMeta[] {
  const dir = path.join(BLOG_ROOT, locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));
  const posts = files.map((filename) => {
    const slug = filename.replace(/\.(md|mdx)$/, '');
    const raw = fs.readFileSync(path.join(dir, filename), 'utf8');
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
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(locale: Locale, slug: string): Promise<BlogPost | null> {
  const mdPath = path.join(BLOG_ROOT, locale, `${slug}.md`);
  const mdxPath = path.join(BLOG_ROOT, locale, `${slug}.mdx`);
  const target = fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null;

  if (!target) return null;

  const raw = fs.readFileSync(target, 'utf8');
  const { data, content } = matter(raw);
  const html = await renderMarkdownWithShiki(content);

  return {
    slug,
    locale,
    title: String(data.title ?? slug),
    date: String(data.date ?? '2026-12-01'),
    category: String(data.category ?? 'ENGINEERING'),
    summary: String(data.summary ?? ''),
    readingTime: Number(data.readingTime ?? estimateReadingTime(content)),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    html,
  };
}
