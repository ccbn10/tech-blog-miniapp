<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-08 14:58:30
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 15:16:26
 * @FilePath: \tech-blog-miniapp\src\components\ArticleCard.vue
 * @Description: 文章卡片组件 - 显示文章标题、摘要、分类、发布时间等信息
 * 使用uView UI框架的组件和样式
-->
<template>
  <view class="article-card" @tap="$emit('click')">
    <!-- 文章封面图片 -->
    <image v-if="article.coverUrl" :src="article.coverUrl" mode="aspectFill" class="cover-image" :lazy-load="true" />

    <!-- 文章内容区域 -->
    <view class="content">
      <!-- 文章标题 -->
      <text class="title">{{ article.title }}</text>

      <!-- 文章摘要 -->
      <text v-if="article.summary" class="summary">{{ article.summary }}</text>

      <!-- 文章元信息 -->
      <view class="meta-info">
        <!-- 分类标签 -->
        <view v-if="categoryName" class="category-tag">{{ categoryName }}</view>

        <!-- 发布时间 -->
        <text v-if="article.publishedAt" class="publish-time">
          {{ formatTime(article.publishedAt) }}
        </text>
      </view>

      <!-- 文章统计信息 -->
      <view class="stats" v-if="article.views || article.likes">
        <view v-if="article.views" class="stat-item">
          <text class="stat-icon">👁</text>
          <text class="stat-text">{{ article.views }}</text>
        </view>
        <view v-if="article.likes" class="stat-item">
          <text class="stat-icon">👍</text>
          <text class="stat-text">{{ article.likes }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useCategoryStore } from '@/stores/category';
import dayjs from 'dayjs';

/**
 * 文章数据类型定义
 */
interface Article {
  _id: string;
  title: string;
  summary?: string;
  coverUrl?: string;
  categoryId?: string;
  publishedAt?: string;
  views?: number;
  likes?: number;
}

/**
 * 组件属性定义
 */
interface Props {
  /** 文章数据对象 */
  article: Article;
}

// 定义属性
const props = defineProps<Props>();

// 获取分类store
const categoryStore = useCategoryStore();

/**
 * 获取分类名称
 */
const categoryName = computed(() => {
  if (!props.article.categoryId || !categoryStore.list.length) {
    return '';
  }
  const category = categoryStore.list.find((cat) => cat._id === props.article.categoryId);
  return category?.name || '';
});

/**
 * 格式化发布时间
 * @param time 时间字符串
 * @returns 格式化后的时间
 */
const formatTime = (time: string): string => {
  const now = dayjs();
  const publishTime = dayjs(time);
  const diff = now.diff(publishTime, 'day');

  if (diff === 0) {
    return '今天';
  } else if (diff === 1) {
    return '昨天';
  } else if (diff < 7) {
    return `${diff}天前`;
  } else if (diff < 30) {
    return `${Math.floor(diff / 7)}周前`;
  } else {
    return publishTime.format('MM-DD');
  }
};
</script>

<script lang="ts">
export default {};
</script>

<style scoped>
.article-card {
  display: flex;
  flex-direction: row;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.article-card:active {
  transform: scale(0.98);
  box-shadow: 0 1rpx 4rpx rgba(0, 0, 0, 0.1);
}

/* 封面图片样式 */
.cover-image {
  width: 160rpx;
  height: 120rpx;
  border-radius: 12rpx;
  margin-right: 24rpx;
  flex-shrink: 0;
}

/* 内容区域样式 */
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0; /* 防止内容溢出 */
}

/* 标题样式 */
.title {
  font-weight: 600;
  font-size: 32rpx;
  color: #1a1a1a;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  margin-bottom: 12rpx;
}

/* 摘要样式 */
.summary {
  color: #666;
  font-size: 28rpx;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  margin-bottom: 16rpx;
}

/* 元信息样式 */
.meta-info {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.category-tag {
  background-color: #007aff;
  color: #fff;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  margin-right: 16rpx;
}

.publish-time {
  color: #999;
  font-size: 24rpx;
}

/* 统计信息样式 */
.stats {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.stat-icon {
  font-size: 20rpx;
  color: #999;
}

.stat-text {
  color: #999;
  font-size: 24rpx;
}
</style>
