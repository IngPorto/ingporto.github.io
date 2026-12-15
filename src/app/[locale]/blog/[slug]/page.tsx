import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { UI_COPY, type Locale } from '@/data/site';
import { formatPostDate, getAllPostMeta, getPostBySlug } from '@/lib/blog';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ArticleRail } from '@/components/ArticleRail';

export function generateStaticParams() {
  const locales: Locale[] = ['es', 'en'];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const posts = getAllPostMeta(locale);
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (locale !== 'es' && locale !== 'en') return {};
  const post = await getPostBySlug(locale as Locale, slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (locale !== 'es' && locale !== 'en') notFound();
  const typedLocale = locale as Locale;
  const post = await getPostBySlug(typedLocale, slug);
  if (!post) notFound();

  const copy = UI_COPY[typedLocale].blog;
  // Articles with an "En este artículo:" index get a sticky side rail on wide screens.
  const conIndice = post.toc.length >= 3;

  return (
    <div className="min-h-screen bg-cream text-carbon">
      <Navbar locale={typedLocale} activePath="blog" />
      <main
        className={`mx-auto px-4 py-12 sm:px-6 lg:py-20 ${
          conIndice ? 'max-w-[840px] xl:grid xl:max-w-[1180px] xl:grid-cols-[minmax(0,792px)_240px] xl:justify-center xl:gap-x-16' : 'max-w-[840px]'
        }`}
      >
        <div className="min-w-0">
        <Link
          href={`/${typedLocale}/blog`}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-graphite transition-colors hover:text-carbon"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{copy.backToBlog}</span>
        </Link>

        {post.draft && (
          <p
            data-pbs-draft
            className="mt-6 rounded-[4px] border border-pulse px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] text-pulse"
          >
            Borrador · vista previa de Personal Brand Studio
          </p>
        )}

        <header className="mt-8 border-b border-stone pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.08em] text-graphite">
            <span>{post.category}</span>
            <span>·</span>
            <time dateTime={post.date} className="tabular-nums">
              {formatPostDate(post.date, typedLocale)}
            </time>
            <span>·</span>
            <span className="tabular-nums">
              {post.readingTime} {copy.minRead}
            </span>
          </div>

          <h1 className="mt-4 text-[30px] leading-[1.15] font-medium tracking-[-0.03em] text-carbon sm:text-[42px]">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-[1.6] text-graphite">{post.summary}</p>

          {post.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-stone bg-sand/60 px-2.5 py-1 font-mono text-xs text-carbon"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <article
          className="zll-prose mt-10"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        </div>
        {conIndice && (
          <ArticleRail
            toc={post.toc}
            labels={{ onThisPage: copy.onThisPage, backToIndex: copy.backToIndex, progress: copy.readingProgress }}
          />
        )}
      </main>
      <Footer locale={typedLocale} />
    </div>
  );
}
