<template>
  <view class="page">
    <ArticleList :items="list" :loading="loading" :finished="finished" @item-click="goDetail" />
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import ArticleList from '@/components/ArticleList.vue';
import { useFavoriteStore } from '@/stores/favorite';

const favoriteStore = useFavoriteStore();
const list = computed(() => favoriteStore.list.map(i => ({ _id: i.articleId })));
const loading = ref(false);
const finished = ref(false);

onMounted(async () => {
  loading.value = true;
  try {
    const res = await favoriteStore.load({ page: 1, pageSize: 20 });
    finished.value = !res.hasMore;
  } finally {
    loading.value = false;
  }
});

const goDetail = (item: any) => {
  uni.navigateTo({ url: `/pages/article/detail?id=${item._id}` });
};
</script>

<style scoped>
.page { padding: 12px; }
</style>


