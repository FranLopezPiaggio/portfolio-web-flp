import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  BLOG_ARTICLES,
  BlogArticlePage,
} from '@/modules/blog';
import { SecondaryPageShell } from '@/modules/shell/components/SecondaryPageShell';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find(({ slug: articleSlug }) => articleSlug === slug);

  if (!article) {
    return {
      title: 'Artículo no encontrado — flp-dev',
    };
  }

  return {
    title: `${article.title} — flp-dev`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find(({ slug: articleSlug }) => articleSlug === slug);

  if (!article) {
    notFound();
  }

  return (
    <SecondaryPageShell>
      <BlogArticlePage article={article} />
    </SecondaryPageShell>
  );
}
