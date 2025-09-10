<template>
  <view class="article-detail-page">
    <!-- 加载状态 -->
    <view v-if="loading" class="loading-container">
      <u-loading-icon mode="spinner" size="40" color="#3c9cff"></u-loading-icon>
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 文章内容 -->
    <view v-else-if="article" class="article-container">
      <!-- 文章头部 -->
      <view class="article-header">
        <!-- 文章标题 -->
        <view class="article-title">{{ article.title }}</view>

        <!-- 文章元信息 -->
        <view class="article-meta">
          <view class="meta-item">
            <u-icon name="account" size="16" color="#666"></u-icon>
            <text class="meta-text">{{ article.authorId || '未知作者' }}</text>
          </view>
          <view class="meta-item">
            <u-icon name="clock" size="16" color="#666"></u-icon>
            <text class="meta-text">{{ formatDate(article.publishedAt) }}</text>
          </view>
          <view class="meta-item" v-if="article.views">
            <u-icon name="eye" size="16" color="#666"></u-icon>
            <text class="meta-text">{{ article.views }} 次阅读</text>
          </view>
        </view>

        <!-- 文章摘要 -->
        <view v-if="article.summary" class="article-summary">{{ article.summary }}</view>
      </view>

      <!-- 文章封面 -->
      <view v-if="article.coverUrl" class="article-cover">
        <u-image :src="article.coverUrl" width="100%" height="400rpx" mode="aspectFill" radius="12"></u-image>
      </view>

      <!-- 文章内容 -->
      <view class="article-content">
        <MarkdownParser :content="article.content || ''" />
      </view>

      <!-- 文章标签 -->
      <view v-if="article.tags && article.tags.length" class="article-tags">
        <u-tag
          v-for="tag in article.tags"
          :key="tag"
          :text="tag"
          type="primary"
          plain
          size="mini"
          class="tag-item"></u-tag>
      </view>

      <!-- 底部操作栏 -->
      <view class="article-actions">
        <view class="action-item" @click="handleShare">
          <u-icon name="share" size="24" color="#3c9cff"></u-icon>
          <text class="action-text">分享</text>
        </view>

        <view class="action-item" @click="handleFavorite">
          <u-loading-icon v-if="favoriteLoading" mode="spinner" size="24" color="#666"></u-loading-icon>
          <u-icon
            v-else
            :name="isFavorite ? 'heart-fill' : 'heart'"
            size="24"
            :color="isFavorite ? '#ff4757' : '#666'"></u-icon>
          <text class="action-text" :class="{ active: isFavorite }">
            {{ favoriteLoading ? '处理中...' : isFavorite ? '已收藏' : '收藏' }}
          </text>
        </view>

        <view class="action-item" @click="handleLike">
          <u-icon
            :name="isLiked ? 'thumb-up-fill' : 'thumb-up'"
            size="24"
            :color="isLiked ? '#3c9cff' : '#666'"></u-icon>
          <text class="action-text" :class="{ active: isLiked }">
            {{ article.likes || 0 }}
          </text>
        </view>
      </view>
    </view>

    <!-- 错误状态 -->
    <view v-else class="error-container">
      <u-empty mode="data" text="文章加载失败" icon="https://cdn.uviewui.com/uview/empty/data.png">
        <template #bottom>
          <u-button type="primary" size="small" @click="loadArticle"> 重新加载 </u-button>
        </template>
      </u-empty>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useArticleStore } from '@/stores/article';
import { useFavoriteStore } from '@/stores/favorite';
import { useShare } from '@/composables/useShare';
import { useAuth } from '@/composables/useAuth';
import type { Article } from '@/api/article';
import dayjs from 'dayjs';
import MarkdownParser from '@/components/MarkdownParser.vue';

// 响应式数据
const articleStore = useArticleStore();
const favoriteStore = useFavoriteStore();
const { getShareInfo } = useShare();
const { user, ensureLogin } = useAuth();

const article = ref<Article | null>(null);
const loading = ref(true);
const isFavorite = ref(false);
const isLiked = ref(false);
const articleId = ref<string>('');
const favoriteLoading = ref(false);

// 方法
const formatDate = (dateString?: string) => {
  if (!dateString) return '未知时间';
  return dayjs(dateString).format('YYYY年MM月DD日');
};

const loadArticle = async () => {
  if (!articleId.value) return;

  try {
    loading.value = true;
    article.value = await articleStore.loadDetail(articleId.value);
    isFavorite.value = favoriteStore.isFavorited(article.value._id);

    // 这里可以添加点赞状态的检查逻辑
    // isLiked.value = await checkLikeStatus(article.value._id);
  } catch (error) {
    console.error('加载文章详情失败:', error);
    uni.showToast({
      title: '加载失败',
      icon: 'error',
    });
  } finally {
    loading.value = false;
  }
};

const handleShare = () => {
  uni.showActionSheet({
    itemList: ['分享给朋友', '分享到朋友圈', '复制链接'],
    success: (res) => {
      switch (res.tapIndex) {
        case 0:
          // 分享给朋友
          uni.showToast({ title: '分享给朋友' });
          break;
        case 1:
          // 分享到朋友圈
          uni.showToast({ title: '分享到朋友圈' });
          break;
        case 2:
          // 复制链接
          uni.setClipboardData({
            data: `文章：${article.value?.title}`,
            success: () => {
              uni.showToast({ title: '链接已复制' });
            },
          });
          break;
      }
    },
  });
};

const handleFavorite = async () => {
  if (!article.value) return;

  // 检查用户是否已登录
  if (!user.value) {
    try {
      await ensureLogin();
    } catch (error) {
      console.error('登录失败:', error);
      uni.showToast({
        title: '请先登录',
        icon: 'none',
      });
      return;
    }
  }

  if (favoriteLoading.value) return;

  favoriteLoading.value = true;

  try {
    const result = await favoriteStore.toggle(article.value._id);
    isFavorite.value = result;

    uni.showToast({
      title: result ? '收藏成功' : '取消收藏',
      icon: 'success',
    });
  } catch (error: any) {
    console.error('收藏操作失败:', error);

    // 根据错误类型显示不同的提示
    let errorMessage = '操作失败';
    if (error.message) {
      if (error.message.includes('用户不存在')) {
        errorMessage = '用户信息异常，请重新登录';
      } else if (error.message.includes('请先登录')) {
        errorMessage = '请先登录';
      } else {
        errorMessage = error.message;
      }
    }

    uni.showToast({
      title: errorMessage,
      icon: 'error',
    });
  } finally {
    favoriteLoading.value = false;
  }
};

const handleLike = () => {
  // 这里可以实现点赞功能
  isLiked.value = !isLiked.value;
  if (article.value) {
    article.value.likes = (article.value.likes || 0) + (isLiked.value ? 1 : -1);
  }
  uni.showToast({
    title: isLiked.value ? '点赞成功' : '取消点赞',
    icon: 'success',
  });
};

// 生命周期
onMounted(async () => {
  // 获取页面参数
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const options = (currentPage as any).options || {};
  const id = options.id;

  if (id) {
    articleId.value = id;
    await loadArticle();
  } else {
    loading.value = false;
    uni.showToast({
      title: '文章ID不存在',
      icon: 'error',
    });
  }
});
</script>

<script lang="ts">
// 小程序分享配置
export default {
  onShareAppMessage() {
    return {
      title: '技术博客',
      path: '/pages/article/detail',
      imageUrl: '',
    };
  },
};
</script>

<style scoped lang="scss">
.article-detail-page {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400rpx;

  .loading-text {
    margin-top: 20rpx;
    color: #666;
    font-size: 28rpx;
  }
}

.article-container {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.article-header {
  padding: 40rpx 30rpx 20rpx;

  .article-title {
    font-size: 48rpx;
    font-weight: 700;
    line-height: 1.4;
    color: #1a1a1a;
    margin-bottom: 30rpx;
  }

  .article-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 30rpx;
    margin-bottom: 20rpx;

    .meta-item {
      display: flex;
      align-items: center;
      gap: 8rpx;

      .meta-text {
        font-size: 26rpx;
        color: #666;
      }
    }
  }

  .article-summary {
    font-size: 28rpx;
    color: #666;
    line-height: 1.6;
    background-color: #f8f9fa;
    padding: 20rpx;
    border-radius: 12rpx;
    border-left: 6rpx solid #3c9cff;
  }
}

.article-cover {
  margin: 0 30rpx 30rpx;
}

.article-content {
  padding: 0 30rpx 30rpx;
}

.article-tags {
  padding: 0 30rpx 30rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;

  .tag-item {
    margin: 0;
  }
}

.article-actions {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 30rpx;
  border-top: 1rpx solid #f0f0f0;
  background-color: #fff;

  .action-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8rpx;
    padding: 20rpx;
    border-radius: 12rpx;
    transition: background-color 0.3s;

    &:active {
      background-color: #f8f9fa;
    }

    .action-text {
      font-size: 24rpx;
      color: #666;
      transition: color 0.3s;

      &.active {
        color: #3c9cff;
      }
    }
  }
}

.error-container {
  padding: 100rpx 40rpx;
}
</style>
