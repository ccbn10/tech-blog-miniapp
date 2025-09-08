<template>
  <view class="page">
    <SearchBar v-model="keyword" @search="onSearch" />
    <ArticleList :items="list" :loading="loading" :finished="finished" @item-click="goDetail" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import SearchBar from '@/components/SearchBar.vue';
import ArticleList from '@/components/ArticleList.vue';
import { usePaginatedList } from '@/composables/usePaginatedList';
import { searchArticles } from '@/api/search';
import { useDebounce } from '@/composables/useDebounce';

const keyword = ref('');
const debounced = useDebounce(keyword, 300);

const { list, loading, finished, refresh } = usePaginatedList<any>(({ page, pageSize }) => {
  return searchArticles({ keyword: debounced.value, page, pageSize });
});

const onSearch = () => refresh();
const goDetail = (item: any) => uni.navigateTo({ url: `/pages/article/detail?id=${item._id}` });
</script>

<style scoped>
.page { padding: 12px; }
</style>


