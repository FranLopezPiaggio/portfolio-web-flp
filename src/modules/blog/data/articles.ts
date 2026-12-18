import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

export const BLOG_AUTHOR = 'Equipo flp-dev';
const WORDS_PER_MINUTE = 220;
const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  author: string;
  publishedAt: string;
  html: string;
  readingTime: number;
}

function getReadingTime(content: string): number {
  const plain = content.replace(/[#>*_`~\-[\]()]/g, ' ');
  const words = plain.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function loadArticles(): BlogArticle[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), 'utf8');
      const { data, content } = matter(raw);
      const slug = file.replace(/\.md$/, '');

      return {
        slug,
        title: String(data.title ?? slug),
        summary: String(data.summary ?? ''),
        author: String(data.author ?? BLOG_AUTHOR),
        publishedAt: String(data.publishedAt ?? ''),
        html: marked.parse(content, { async: false }) as string,
        readingTime: getReadingTime(content),
      };
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export const BLOG_ARTICLES: BlogArticle[] = loadArticles();
