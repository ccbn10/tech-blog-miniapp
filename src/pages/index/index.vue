<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-05 17:41:50
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-10 16:21:26
 * @FilePath: \tech-blog-miniapp\src\pages\index\index.vue
 * @Description: 首页 - 文章列表页面
 * 使用Vue3 Composition API、Pinia状态管理和uView UI框架
 * 功能：显示文章列表，支持下拉刷新和上拉加载更多
-->
<template>
  <view class="page">
    <!-- 文章列表组件 -->
    <view class="article-list-wrapper">
      <ArticleList
        ref="articleListRef"
        :items="list"
        :loading="loading"
        :finished="finished"
        :refreshing="refreshing"
        @item-click="goDetail"
        @refresh="handleRefresh"
        @load-more="handleLoadMore" />
    </view>

    <!-- 新增文章按钮 -->
    <view class="add-button" @tap="goToAddArticle">
      <text class="add-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import ArticleList from '@/components/ArticleList.vue';
import { usePaginatedList } from '@/composables/usePaginatedList';
import { fetchArticles } from '@/api/article';
import { useCategoryStore } from '@/stores/category';

/**
 * 使用分页列表组合式函数
 * 管理文章列表的状态和分页逻辑
 */
const { list, loading, finished, refresh, loadMore } = usePaginatedList<any>(({ page, pageSize }) =>
  fetchArticles({ page, pageSize })
);

// 刷新状态
const refreshing = ref(false);

// 文章列表组件引用
const articleListRef = ref();

// 获取分类store
const categoryStore = useCategoryStore();

/**
 * 页面挂载时初始化数据
 */
onMounted(async () => {
  // 加载分类数据
  await categoryStore.load();
  // 刷新文章列表
  await refresh();
});

/**
 * 处理下拉刷新
 */
const handleRefresh = async () => {
  refreshing.value = true;
  try {
    await refresh();
    // 显示刷新成功提示
    uni.showToast({
      title: '刷新成功',
      icon: 'success',
      duration: 1500,
    });
    // 重置滚动位置状态
    if (articleListRef.value) {
      articleListRef.value.resetScrollPosition();
    }
  } catch (error) {
    console.error('刷新失败:', error);
    uni.showToast({
      title: '刷新失败',
      icon: 'error',
      duration: 2000,
    });
  } finally {
    refreshing.value = false;
  }
};

/**
 * 处理上拉加载更多
 */
const handleLoadMore = async () => {
  try {
    await loadMore();
  } catch (error) {
    console.error('加载更多失败:', error);
    uni.showToast({
      title: '加载失败',
      icon: 'error',
      duration: 2000,
    });
  }
};

/**
 * 跳转到文章详情页
 * @param item 文章数据
 */
const goDetail = (item: any) => {
  console.log('点击文章:', item);
  uni.navigateTo({
    url: `/pages/article/detail?id=${item._id}`,
  });
};

/**
 * 跳转到新增文章页面
 */
const goToAddArticle = () => {
  uni.navigateTo({
    url: '/pages/article/add',
  });
};
</script>

<style scoped>
.page {
  height: 100vh;
  background-color: #f8f9fa;
  display: flex;
  flex-direction: column;
}

.article-list-wrapper {
  flex: 1;
  overflow: hidden;
}

/* 新增文章按钮样式 */
.add-button {
  position: fixed;
  right: 32rpx;
  bottom: 32rpx;
  width: 120rpx;
  height: 120rpx;
  background-color: #007aff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(0, 122, 255, 0.3);
  z-index: 1000;
  transition: all 0.3s ease;
}

.add-button:active {
  transform: scale(0.95);
  box-shadow: 0 4rpx 12rpx rgba(0, 122, 255, 0.4);
}

.add-icon {
  color: #fff;
  font-size: 48rpx;
  font-weight: 300;
  line-height: 1;
}
</style>
