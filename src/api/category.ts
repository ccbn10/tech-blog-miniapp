import { callFunction } from '@/services/cloudbase';

export type Category = {
  _id: string;
  name: string;
  slug: string;
  order?: number;
};

export async function fetchCategories(): Promise<Category[]> {
  return callFunction<undefined, Category[]>({ name: 'category-list' });
}

export async function fetchCategoryArticles(params: { categoryId: string; page?: number; pageSize?: number }): Promise<any> {
  return callFunction<typeof params, any>({ name: 'article-list', data: { ...params } });
}


