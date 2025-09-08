import { defineStore } from 'pinia';
import { fetchArticles, fetchArticleDetail, type Article } from '@/api/article';

export const useArticleStore = defineStore('article', {
  state: () => ({
    list: [] as Article[],
    detailMap: {} as Record<string, Article>,
  }),
  actions: {
    async loadList(params: { page?: number; pageSize?: number; keyword?: string; categoryId?: string }) {
      const res = await fetchArticles(params);
      this.list = params.page && params.page > 1 ? this.list.concat(res.list) : res.list;
      return res;
    },
    async loadDetail(idOrSlug: string) {
      if (this.detailMap[idOrSlug]) return this.detailMap[idOrSlug];
      const detail = await fetchArticleDetail(idOrSlug);
      this.detailMap[idOrSlug] = detail;
      return detail;
    },
  },
});


