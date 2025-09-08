import { ref, watch } from 'vue';

export function useDebounce<T>(valueRef: any, delay = 300) {
  const debounced = ref(valueRef.value) as any;
  let timer: any = null;
  watch(valueRef, (val) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      debounced.value = val;
    }, delay);
  });
  return debounced;
}


