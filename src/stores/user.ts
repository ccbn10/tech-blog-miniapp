import { defineStore } from 'pinia';
import { fetchUser, type UserProfile } from '@/api/user';

export const useUserStore = defineStore('user', {
  state: () => ({
    profile: null as UserProfile | null,
  }),
  actions: {
    async load() {
      if (this.profile) return this.profile;
      this.profile = await fetchUser();
      return this.profile;
    },
    setProfile(p: UserProfile | null) {
      this.profile = p;
    },
  },
});


