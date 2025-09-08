<template>
  <view class="page">
    <ArticleSkeleton v-if="loading && list.length === 0" />
    <ArticleList v-else :items="list" :loading="loading" :finished="finished" @item-click="goDetail" />
  </view>
</template>

<script setup lang="ts">
import ArticleList from '@/components/ArticleList.vue';
import ArticleSkeleton from '@/components/ArticleSkeleton.vue';
import { usePaginatedList } from '@/composables/usePaginatedList';
import { fetchArticles } from '@/api/article';
import { onMounted } from 'vue';

const { list, loading, finished, refresh } = usePaginatedList<any>(({ page, pageSize }) =>
  fetchArticles({ page, pageSize })
);

onMounted(() => {
  refresh();
});

const goDetail = (item: any) => {
  uni.navigateTo({ url: `/pages/article/detail?id=${item._id}` });
};
</script>

<style>
.page {
  padding: 12px;
}
</style>
