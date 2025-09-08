<template>
  <view class="page">
    <view v-if="!profile">未登录</view>
    <view v-else>
      <image :src="profile.avatarUrl" class="avatar" />
      <view>{{ profile.nickname || '游客' }}</view>
    </view>
    <u-button type="primary" @click="onLogin">微信登录</u-button>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useUserStore } from '@/stores/user';
import { useAuth } from '@/composables/useAuth';

const store = useUserStore();
store.load();
const profile = computed(() => store.profile);
const { ensureLogin } = useAuth();

const onLogin = async () => {
  const res = await ensureLogin();
  if (res)
    store.setProfile({
      _id: res.userId,
      openid: res.openid,
      nickname: res.nickname,
      avatarUrl: res.avatarUrl,
      roles: res.roles,
    });
};
</script>

<style scoped>
.page {
  padding: 12px;
}
.avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
}
</style>
