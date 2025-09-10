import { callFunction } from '@/services/cloudbase';

export type Article = {
  _id: string;
  title: string;
  slug?: string;
  summary?: string;
  content?: string;
  coverUrl?: string;
  categoryId?: string;
  tagIds?: string[];
  tags?: string[];
  authorId?: string;
  publishedAt?: string;
  views?: number;
  likes?: number;
};

export type Paginated<T> = {
  list: T[];
  total: number;
  hasMore: boolean;
  page: number;
  pageSize: number;
};

export async function fetchArticles(params: {
  page?: number;
  pageSize?: number;
  keyword?: string;
  categoryId?: string;
}): Promise<Paginated<Article>> {
  return callFunction<typeof params, Paginated<Article>>({ name: 'article-list', data: params });
}

export async function fetchArticleDetail(idOrSlug: string): Promise<Article> {
  return callFunction<{ idOrSlug: string }, Article>({ name: 'article-detail', data: { idOrSlug } });
}

export async function createArticle(articleData: Omit<Article, '_id'>): Promise<Article> {
  return callFunction<Omit<Article, '_id'>, Article>({ name: 'article-create', data: articleData });
}
