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
      if (this.detailMap[idOrSlug]) {
        console.log('从缓存获取文章详情:', idOrSlug);
        return this.detailMap[idOrSlug];
      }
      console.log('开始加载文章详情:', idOrSlug);
      const detail = await fetchArticleDetail(idOrSlug);
      console.log('文章详情加载完成:', detail);
      this.detailMap[idOrSlug] = detail;
      return detail;
    },
  },
});
