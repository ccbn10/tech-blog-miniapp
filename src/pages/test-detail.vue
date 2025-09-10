<template>
  <view class="test-page">
    <view class="test-header">
      <text class="test-title">文章详情页测试</text>
      <u-button type="primary" size="small" @click="goToDetail">查看详情页</u-button>
    </view>

    <view class="test-content">
      <text class="test-desc">点击按钮跳转到文章详情页进行测试</text>

      <view class="test-features">
        <text class="features-title">测试功能：</text>
        <view class="feature-list">
          <text class="feature-item">✅ 使用 uview-plus 的 u-parse 组件解析 Markdown</text>
          <text class="feature-item">✅ 改进的收藏功能，自动处理用户不存在问题</text>
          <text class="feature-item">✅ 完善的错误处理和用户反馈</text>
          <text class="feature-item">✅ 加载状态和交互优化</text>
          <text class="feature-item">✅ 美观的文章详情页设计</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
const goToDetail = () => {
  // 跳转到文章详情页，使用示例文章ID
  uni.navigateTo({
    url: '/pages/article/detail?id=sample-article-1',
  });
};
</script>

<style scoped lang="scss">
.test-page {
  padding: 40rpx;
  min-height: 100vh;
  background-color: #f8f9fa;
}

.test-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40rpx;

  .test-title {
    font-size: 36rpx;
    font-weight: 600;
    color: #1a1a1a;
  }
}

.test-content {
  background-color: #fff;
  padding: 40rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);

  .test-desc {
    font-size: 28rpx;
    color: #666;
    line-height: 1.6;
    margin-bottom: 30rpx;
  }

  .test-features {
    .features-title {
      font-size: 32rpx;
      font-weight: 600;
      color: #1a1a1a;
      margin-bottom: 20rpx;
      display: block;
    }

    .feature-list {
      .feature-item {
        display: block;
        font-size: 26rpx;
        color: #333;
        line-height: 1.8;
        margin-bottom: 12rpx;
        padding-left: 20rpx;
      }
    }
  }
}
</style>
