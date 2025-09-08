import { defineStore } from 'pinia';
import { fetchCategories, type Category } from '@/api/category';

export const useCategoryStore = defineStore('category', {
  state: () => ({
    list: [] as Category[],
  }),
  actions: {
    async load() {
      if (this.list.length) return this.list;
      this.list = await fetchCategories();
      return this.list;
    },
  },
});


