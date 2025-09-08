<template>
  <view class="article-card" @tap="$emit('click')">
    <image v-if="coverUrl" :src="coverUrl" mode="aspectFill" class="cover" />
    <view class="content">
      <text class="title">{{ title }}</text>
      <text v-if="summary" class="summary">{{ summary }}</text>
      <slot name="extra" />
    </view>
  </view>
</template>

<script setup lang="ts">
defineProps<{ title: string; summary?: string; coverUrl?: string }>();
// 作为 setup 组件默认导出由 SFC 编译器处理，这里无需额外 export default
</script>

<style scoped>
.article-card {
  display: flex;
  flex-direction: row;
  padding: 12px;
}
.cover {
  width: 120rpx;
  height: 120rpx;
  border-radius: 8rpx;
  margin-right: 12px;
}
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.title {
  font-weight: 600;
  font-size: 30rpx;
  color: #111;
}
.summary {
  color: #666;
  font-size: 26rpx;
  margin-top: 6rpx;
}
</style>
