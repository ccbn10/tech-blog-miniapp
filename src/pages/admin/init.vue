<template>
  <view class="page">
    <view class="content">
      <view class="warning">
        <text class="warning-text">⚠️ 注意：此操作会创建新的数据，如果数据已存在可能会重复</text>
      </view>

      <view class="init-section">
        <button class="init-btn" :disabled="loading" @click="handleInit">
          {{ loading ? '初始化中...' : '开始初始化' }}
        </button>
      </view>

      <view v-if="result" class="result-section">
        <view class="result-title">执行结果：</view>
        <view class="result-content">
          <text class="result-status" :class="{ success: result.success, error: !result.success }">
            {{ result.success ? '✅ 成功' : '❌ 失败' }}
          </text>
          <text class="result-message">{{ result.message }}</text>

          <view v-if="result.success && result.data" class="result-data">
            <text class="data-title">创建的数据：</text>
            <text class="data-item">分类：{{ result.data.categories }} 个</text>
            <text class="data-item">标签：{{ result.data.tags }} 个</text>
            <text class="data-item">用户：{{ result.data.users }} 个</text>
            <text class="data-item">文章：{{ result.data.articles }} 篇</text>
          </view>

          <view v-if="result.error" class="error-details">
            <text class="error-title">错误详情：</text>
            <text class="error-text">{{ result.error }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { initDatabase } from '@/api/init';

const loading = ref(false);
const result = ref<any>(null);

const handleInit = async () => {
  loading.value = true;
  result.value = null;

  try {
    console.log('开始初始化数据库...');
    const response = await initDatabase();
    result.value = response;
    console.log('初始化结果:', response);
  } catch (error) {
    console.error('初始化失败:', error);
    result.value = {
      success: false,
      message: '初始化失败',
      error: (error as Error).message || '未知错误',
    };
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.page {
  padding: 20rpx;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.content {
  background: white;
  border-radius: 16rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.warning {
  background: #fff3cd;
  border: 2rpx solid #ffeaa7;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 40rpx;
}

.warning-text {
  color: #856404;
  font-size: 28rpx;
  line-height: 1.5;
}

.init-section {
  text-align: center;
  margin-bottom: 40rpx;
}

.init-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 50rpx;
  padding: 24rpx 60rpx;
  font-size: 32rpx;
  font-weight: bold;
  box-shadow: 0 8rpx 20rpx rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.init-btn:disabled {
  background: #ccc;
  box-shadow: none;
}

.init-btn:active {
  transform: translateY(2rpx);
}

.result-section {
  border-top: 2rpx solid #eee;
  padding-top: 40rpx;
}

.result-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.result-content {
  background: #f8f9fa;
  border-radius: 12rpx;
  padding: 30rpx;
}

.result-status {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 15rpx;
}

.result-status.success {
  color: #28a745;
}

.result-status.error {
  color: #dc3545;
}

.result-message {
  display: block;
  font-size: 28rpx;
  color: #666;
  margin-bottom: 20rpx;
}

.result-data {
  background: white;
  border-radius: 8rpx;
  padding: 20rpx;
  margin-top: 20rpx;
}

.data-title {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
}

.data-item {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 8rpx;
  padding-left: 20rpx;
}

.error-details {
  background: #f8d7da;
  border: 2rpx solid #f5c6cb;
  border-radius: 8rpx;
  padding: 20rpx;
  margin-top: 20rpx;
}

.error-title {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #721c24;
  margin-bottom: 10rpx;
}

.error-text {
  display: block;
  font-size: 26rpx;
  color: #721c24;
  line-height: 1.5;
}
</style>
