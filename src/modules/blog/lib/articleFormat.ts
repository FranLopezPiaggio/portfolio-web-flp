import type { BlogArticle } from '@/modules/blog/data/articles';

const WORDS_PER_MINUTE = 220;

function collectArticleText(article: BlogArticle): string {
  return article.blocks
    .map((block) => {
      if (block.type === 'list') return block.items.join(' ');
      return block.text;
    })
    .join(' ');
}

export function getReadingTime(article: BlogArticle): number {
  const words = collectArticleText(article).trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export function formatPublishedDate(publishedAt: string): string {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(publishedAt));
}
