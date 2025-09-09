<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-05 17:41:50
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 15:18:01
 * @FilePath: \tech-blog-miniapp\src\pages\index\index.vue
 * @Description: 
-->
<template>
  <view class="page">
    <!-- 调试信息 -->
    <!-- <view class="debug-info" v-if="true">
      <text>调试信息:</text>
      <text>loading: {{ loading }}</text>
      <text>list长度: {{ list.length }}</text>
      <text>finished: {{ finished }}</text>
      <text>total: {{ total }}</text>
    </view> -->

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

.debug-info {
  background: #f0f0f0;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 4px;
}

.debug-info text {
  display: block;
  font-size: 12px;
  color: #666;
  margin: 2px 0;
}
</style>
