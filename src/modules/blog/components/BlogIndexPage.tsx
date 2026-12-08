import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
} from '@/modules/blog/data/articles';
import {
  formatPublishedDate,
  getReadingTime,
} from '@/modules/blog/lib/articleFormat';

export function BlogIndexPage() {
  return (
    <section className="pb-28 sm:pb-36">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <header className="grid gap-10 border-b border-rule pb-14 pt-16 sm:pt-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.14em] text-ink-4">
              Blog · flp-dev
            </p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-ink">
              Notas de ingeniería
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink-3 lg:col-span-4 lg:justify-self-end">
            Decisiones de arquitectura, integración y operación explicadas desde criterios técnicos
            aplicables.
          </p>
        </header>

        <div className="mt-16 border-t border-rule">
          {BLOG_ARTICLES.map((article, index) => (
            <ArticleRow
              key={article.slug}
              article={article}
              index={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleRow({ article, index }: { article: BlogArticle; index: number }) {
  return (
    <article className="group grid gap-6 border-b border-rule py-12 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-2">
        <p className="font-mono text-[11px] tracking-[0.14em] text-ink-4">
          {String(index).padStart(2, '0')}
        </p>
        <time
          dateTime={article.publishedAt}
          className="mt-3 block font-mono text-xs tabular-nums text-ink-4"
        >
          {formatPublishedDate(article.publishedAt)}
        </time>
      </div>

      <div className="lg:col-span-8">
        <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          <Link
            href={`/blog/${article.slug}`}
            className="inline-flex items-start gap-3 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {article.title}
            <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-4 transition-colors group-hover:text-accent" />
          </Link>
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-2">
          {article.summary}
        </p>
        <p className="mt-6 font-mono text-xs text-ink-4">
          {article.author} · {getReadingTime(article)} min de lectura
        </p>
      </div>
    </article>
  );
}
