/*
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-08 14:57:49
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 14:58:43
 * @FilePath: \tech-blog-miniapp\src\composables\usePaginatedList.ts
 * @Description:
 */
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
      console.log('分页数据加载成功:', res);

      // 检查返回的数据结构
      if (!res || typeof res !== 'object') {
        console.error('云函数返回数据格式错误:', res);
        return;
      }

      if (!Array.isArray(res.list)) {
        console.error('云函数返回的list不是数组:', res.list);
        return;
      }

      list.value = page.value === 1 ? res.list : [...(list.value as T[]), ...res.list];
      total.value = res.total || 0;
      finished.value = !res.hasMore;
      page.value += 1;

      console.log('数据更新完成 - list长度:', list.value.length, 'total:', total.value, 'finished:', finished.value);
    } catch (error) {
      console.error('分页数据加载失败:', error);
    } finally {
      loading.value = false;
    }
  };

  return { page, pageSize, list, total, loading, finished, refresh, loadMore };
}
