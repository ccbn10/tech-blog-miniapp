<template>
  <view class="page">
    <ArticleList :items="list" :loading="loading" :finished="finished" @item-click="goDetail" />
  </view>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import ArticleList from '@/components/ArticleList.vue';
import { usePaginatedList } from '@/composables/usePaginatedList';
import { fetchArticles } from '@/api/article';

const { list, loading, finished, refresh } = usePaginatedList<any>(({ page, pageSize }) => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  const { categoryId } = getCurrentPages().slice(-1)[0].options || {};
  return fetchArticles({ page, pageSize, categoryId });
});

onMounted(() => {
  refresh();
});

const goDetail = (item: any) => {
  uni.navigateTo({ url: `/pages/article/detail?id=${item._id}` });
};
</script>

<style scoped>
.page { padding: 12px; }
</style>


