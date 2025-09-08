import { ref } from 'vue';

export function usePaginatedList<T>(
  fetcher: (params: {
    page: number;
    pageSize: number;
  }) => Promise<{ list: T[]; total: number; hasMore: boolean; page: number; pageSize: number }>
) {
  const page = ref(1);
  const pageSize = ref(10);
  const list = ref<T[]>([]);
  const total = ref(0);
  const loading = ref(false);
  const finished = ref(false);

  const refresh = async () => {
    page.value = 1;
    finished.value = false;
    list.value = [];
    await loadMore();
  };

  const loadMore = async () => {
    if (loading.value || finished.value) return;
    loading.value = true;
    try {
      const res = await fetcher({ page: page.value, pageSize: pageSize.value });
      list.value = page.value === 1 ? res.list : [...(list.value as T[]), ...res.list];
      total.value = res.total;
      finished.value = !res.hasMore;
      page.value += 1;
    } finally {
      loading.value = false;
    }
  };

  return { page, pageSize, list, total, loading, finished, refresh, loadMore };
}
