import { callFunction } from '@/services/cloudbase';

export async function toggleFavorite(params: { articleId: string }): Promise<{ favorited: boolean; error?: string }> {
  return callFunction<typeof params, { favorited: boolean; error?: string }>({ name: 'favorite-toggle', data: params });
}

export type FavoriteItem = {
  _id: string;
  articleId: string;
  createdAt: string;
};

export async function fetchFavorites(params: {
  page?: number;
  pageSize?: number;
}): Promise<{ list: FavoriteItem[]; total: number; hasMore: boolean; page: number; pageSize: number }> {
  return callFunction<
    typeof params,
    { list: FavoriteItem[]; total: number; hasMore: boolean; page: number; pageSize: number }
  >({ name: 'favorite-list', data: params });
}
