import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { UI_COPY, type Locale } from '@/data/site';
import { formatPostDate, type BlogPostMeta } from '@/lib/blog';

interface BlogPreviewSectionProps {
  locale: Locale;
  posts: BlogPostMeta[];
  showViewAll?: boolean;
}

export function BlogPreviewSection({
  locale,
  posts,
  showViewAll = true,
}: BlogPreviewSectionProps) {
  const copy = UI_COPY[locale].blog;

  return (
    <section id="blog" className="border-b border-stone bg-sand/50">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-24 lg:pr-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-[24px] leading-[1.2] font-medium tracking-[-0.02em] text-carbon sm:text-[40px] sm:leading-[1.15]">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-graphite sm:text-[18px]">
              {copy.subtitle}
            </p>
          </div>

          {showViewAll && (
            <Link
              href={`/${locale}/blog`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[4px] border border-carbon px-4 text-sm font-medium text-carbon transition-colors hover:bg-cream"
            >
              <span>{copy.viewAll}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <div className="mt-12 divide-y divide-stone border border-stone bg-cream">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="grid grid-cols-1 gap-4 p-6 transition-colors hover:bg-sand/30 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-graphite">
                  {post.category}
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums text-graphite">
                  {formatPostDate(post.date, locale)} · {post.readingTime} {copy.minRead}
                </p>
              </div>

              <div className="md:col-span-7">
                <h3 className="text-[20px] leading-[1.3] font-medium tracking-[-0.015em] text-carbon">
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="hover:underline hover:decoration-pulse hover:underline-offset-4"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-graphite">{post.summary}</p>
              </div>

              <div className="flex md:col-span-2 md:justify-end">
                <Link
                  href={`/${locale}/blog/${post.slug}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border border-stone px-3.5 font-mono text-xs uppercase tracking-[0.08em] text-carbon transition-colors hover:border-carbon hover:bg-sand"
                >
                  <span>{copy.readArticle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
