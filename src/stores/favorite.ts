import { defineStore } from 'pinia';
import { fetchFavorites, toggleFavorite } from '@/api/favorite';

export const useFavoriteStore = defineStore('favorite', {
  state: () => ({
    ids: new Set<string>(),
    list: [] as { _id: string; articleId: string; createdAt: string }[],
  }),
  actions: {
    async load(params: { page?: number; pageSize?: number } = {}) {
      const res = await fetchFavorites(params);
      this.list = params.page && params.page > 1 ? this.list.concat(res.list) : res.list;
      this.ids = new Set(this.list.map((i) => i.articleId));
      return res;
    },
    async toggle(articleId: string) {
      const res = await toggleFavorite({ articleId });

      // 检查是否有错误
      if (res.error) {
        throw new Error(res.error);
      }

      if (res.favorited) this.ids.add(articleId);
      else this.ids.delete(articleId);
      return res.favorited;
    },
    isFavorited(articleId: string) {
      return this.ids.has(articleId);
    },
  },
});
