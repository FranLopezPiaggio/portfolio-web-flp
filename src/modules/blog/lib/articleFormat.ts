import type { BlogArticle } from '@/modules/blog/data/articles';

export function getReadingTime(article: BlogArticle): number {
  return article.readingTime;
}

export function formatPublishedDate(publishedAt: string): string {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(publishedAt));
}
