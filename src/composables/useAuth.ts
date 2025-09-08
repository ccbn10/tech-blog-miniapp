import { ref } from 'vue';
import { login } from '@/services/auth';

export function useAuth() {
  const user = ref<any>(null);
  const loading = ref(false);

  const ensureLogin = async () => {
    if (user.value) return user.value;
    loading.value = true;
    try {
      const res = await login();
      user.value = res;
      return res;
    } finally {
      loading.value = false;
    }
  };

  return { user, loading, ensureLogin };
}


