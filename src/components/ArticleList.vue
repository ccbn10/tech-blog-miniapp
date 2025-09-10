<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-08 14:58:37
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-10 15:25:11
 * @FilePath: \tech-blog-miniapp\src\components\ArticleList.vue
 * @Description: 文章列表组件 - 使用Vue3 Composition API和uView UI框架
 * 功能：显示文章列表，支持下拉刷新和上拉加载更多
 * 显示：文章标题、摘要、分类、发布时间等信息
-->
<template>
  <!-- 使用原生scroll-view组件实现下拉刷新和上拉加载 -->
  <scroll-view
    ref="scrollListRef"
    :refresher-enabled="canRefresh"
    :refresher-triggered="refreshing"
    @refresherrefresh="onRefresh"
    @scrolltolower="onLoadMore"
    @scroll="onScroll"
    :lower-threshold="100"
    :refresher-threshold="80"
    scroll-y
    enhanced
    :show-scrollbar="false"
    class="article-list-container">
    <!-- 文章卡片列表 -->
    <view class="article-list">
      <ArticleCard v-for="item in items" :key="item._id" :article="item" @click="$emit('item-click', item)" />
    </view>

    <!-- 加载状态提示 -->
    <view v-if="loading && items.length > 0" class="loading-more">
      <view class="loading-spinner"></view>
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 没有更多数据提示 -->
    <view v-else-if="finished && items.length > 0" class="no-more">
      <text class="no-more-text">没有更多了</text>
    </view>

    <!-- 空状态 -->
    <view v-if="!loading && items.length === 0" class="empty-state">
      <view class="empty-icon">📄</view>
      <text class="empty-text">暂无文章</text>
    </view>
  </scroll-view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import ArticleCard from './ArticleCard.vue';

/**
 * 组件属性定义
 */
interface Props {
  /** 文章列表数据 */
  items: any[];
  /** 是否正在加载 */
  loading?: boolean;
  /** 是否已加载完所有数据 */
  finished?: boolean;
  /** 是否正在刷新 */
  refreshing?: boolean;
}

/**
 * 组件事件定义
 */
interface Emits {
  /** 文章点击事件 */
  (e: 'item-click', item: any): void;
  /** 下拉刷新事件 */
  (e: 'refresh'): void;
  /** 上拉加载更多事件 */
  (e: 'load-more'): void;
}

// 定义属性和事件
const props = withDefaults(defineProps<Props>(), {
  loading: false,
  finished: false,
  refreshing: false,
});

const emit = defineEmits<Emits>();

// 滚动列表引用
const scrollListRef = ref();

// 滚动位置状态
const scrollTop = ref(0);
const canRefresh = ref(true);

/**
 * 滚动事件处理
 */
const onScroll = (e: any) => {
  scrollTop.value = e.detail.scrollTop;
  // 当滚动位置大于50px时，禁用下拉刷新
  canRefresh.value = scrollTop.value <= 50;
};

/**
 * 下拉刷新处理函数
 */
const onRefresh = () => {
  if (canRefresh.value) {
    console.log('触发下拉刷新');
    emit('refresh');
  } else {
    console.log('不在顶部，忽略下拉刷新');
    // 立即结束下拉刷新
    setTimeout(() => {
      if (scrollListRef.value) {
        scrollListRef.value.finishPullDown();
      }
    }, 50);
  }
};

/**
 * 上拉加载更多处理函数
 */
const onLoadMore = () => {
  // 如果正在加载或已加载完所有数据，则不执行加载更多
  if (props.loading || props.finished) {
    return;
  }
  console.log('触发上拉加载更多');
  emit('load-more');
};

/**
 * 重置滚动位置到顶部
 * 在刷新完成后调用，确保下次可以正常下拉刷新
 */
const resetScrollPosition = () => {
  scrollTop.value = 0;
  canRefresh.value = true;
};

// 暴露方法给父组件
defineExpose({
  resetScrollPosition,
});
</script>

<script lang="ts">
export default {};
</script>

<style scoped>
.article-list-container {
  height: 100%;
  background-color: #f8f9fa;
}

.article-list {
  padding: 0 24rpx;
}

/* 加载更多状态样式 */
.loading-more {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32rpx 0;
  color: #999;
}

.loading-spinner {
  width: 32rpx;
  height: 32rpx;
  border: 4rpx solid #f3f3f3;
  border-top: 4rpx solid #007aff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.loading-text {
  margin-left: 16rpx;
  font-size: 28rpx;
}

/* 没有更多数据样式 */
.no-more {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32rpx 0;
}

.no-more-text {
  color: #ccc;
  font-size: 28rpx;
}

/* 空状态样式 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 0;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 24rpx;
  opacity: 0.5;
}

.empty-text {
  color: #999;
  font-size: 28rpx;
}
</style>
