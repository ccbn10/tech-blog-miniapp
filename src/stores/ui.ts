import { defineStore } from 'pinia';

export const useUiStore = defineStore('ui', {
  state: () => ({
    loadingGlobal: false,
  }),
  actions: {
    setLoading(status: boolean) {
      this.loadingGlobal = status;
    },
  },
});


