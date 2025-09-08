import { callFunction } from '@/services/cloudbase';
import type { Paginated, Article } from './article';

export async function searchArticles(params: { keyword: string; page?: number; pageSize?: number }): Promise<Paginated<Article>> {
  return callFunction<typeof params, Paginated<Article>>({ name: 'article-list', data: params });
}

export async function suggestKeywords(params: { keyword: string }): Promise<string[]> {
  return callFunction<typeof params, string[]>({ name: 'search-suggest', data: params });
}


