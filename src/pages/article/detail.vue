<template>
  <view class="page">
    <view v-if="!detail" class="loading">加载中...</view>
    <view v-else>
      <view class="title">{{ detail.title }}</view>
      <FavoriteButton :active="isFav" @toggle="onToggleFav" />
      <rich-text :nodes="detail.content || ''" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useArticleStore } from '@/stores/article';
import { useFavoriteStore } from '@/stores/favorite';
import FavoriteButton from '@/components/FavoriteButton.vue';

const articleStore = useArticleStore();
const favoriteStore = useFavoriteStore();
const detail = ref<any>(null);
const isFav = ref(false);

const load = async (id: string) => {
  detail.value = await articleStore.loadDetail(id);
  isFav.value = favoriteStore.isFavorited(detail.value._id);
};

const onToggleFav = async () => {
  if (!detail.value) return;
  isFav.value = await favoriteStore.toggle(detail.value._id);
};

onMounted(() => {
  // 通过页面参数获取 idOrSlug
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  const { id } = getCurrentPages().slice(-1)[0].options || {};
  if (id) load(id);
});
</script>

<style scoped>
.page { padding: 12px; }
.title { font-size: 36rpx; font-weight: 700; margin-bottom: 12rpx; }
.loading { text-align: center; color: #888; padding: 40rpx; }
</style>


