import { ref } from 'vue';

export function useRequest<TParams extends object | undefined, TData>(fn: (params: TParams) => Promise<TData>) {
  const loading = ref(false);
  const error = ref<string | null>(null);
  const data = ref<TData | null>(null);

  const run = async (params: TParams): Promise<TData | null> => {
    loading.value = true;
    error.value = null;
    try {
      const res = await fn(params);
      data.value = res;
      return res;
    } catch (e: any) {
      error.value = e?.message || '请求失败';
      return null;
    } finally {
      loading.value = false;
    }
  };

  return { loading, error, data, run };
}


