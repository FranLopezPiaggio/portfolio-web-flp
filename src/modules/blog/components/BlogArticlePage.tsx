import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { MAILTO_HREF } from '@/modules/contact/data/channels';
import type { BlogArticle } from '@/modules/blog/data/articles';
import {
  formatPublishedDate,
  getReadingTime,
} from '@/modules/blog/lib/articleFormat';

interface BlogArticlePageProps {
  article: BlogArticle;
}

export function BlogArticlePage({ article }: BlogArticlePageProps) {
  const publishedDate = formatPublishedDate(article.publishedAt);
  const readingTime = getReadingTime(article);

  return (
    <article className="pb-28 sm:pb-36">
      <header className="border-b border-rule">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 pt-8">
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-2 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Todas las notas
            </Link>
            <span className="font-mono text-[11px] tracking-[0.14em] text-ink-4">
              Notas de ingeniería
            </span>
          </div>

          <div className="max-w-4xl pb-14 pt-14">
            <time
              dateTime={article.publishedAt}
              className="font-mono text-[11px] tracking-[0.14em] text-ink-4"
            >
              {publishedDate}
            </time>
            <h1 className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">{article.summary}</p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rule pt-5 font-mono text-xs text-ink-4">
              <span>{article.author}</span>
              <time dateTime={article.publishedAt} className="tabular-nums">
                {publishedDate}
              </time>
              <span className="tabular-nums">{readingTime} min de lectura</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-[720px] py-16 text-[17px] leading-[1.75] text-ink-2">
          {article.blocks.map((block, index) => (
            <ArticleBlockContent
              key={block.type === 'heading' ? block.id : String(index)}
              block={block}
            />
          ))}
        </div>

        <div className="max-w-[720px] border-t border-rule pt-10">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            ¿Tiene sentido en su sistema?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-3">
            Conversemos sobre los límites actuales, las integraciones y el corte con menor riesgo
            para avanzar.
          </p>
          <a
            href={MAILTO_HREF}
            className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-cta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Conversemos
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

function ArticleBlockContent({
  block,
}: {
  block: BlogArticle['blocks'][number];
}) {
  if (block.type === 'heading') {
    return (
      <h2
        id={block.id}
        className="mt-14 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
      >
        {block.text}
      </h2>
    );
  }

  if (block.type === 'list') {
    return (
      <ul className="mt-8 list-disc space-y-3 pl-5 marker:text-accent">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return <p className="mt-7">{block.text}</p>;
}
