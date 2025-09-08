<template>
  <view class="fav" :class="{ on: active }" @tap="$emit('toggle')">
    <text>{{ active ? '已收藏' : '收藏' }}</text>
  </view>
</template>

<script setup lang="ts">
defineProps<{ active?: boolean }>();
defineEmits<{ (e: 'toggle'): void }>();
</script>

<script lang="ts">
export default {};
</script>

<style scoped>
.fav {
  padding: 8rpx 16rpx;
  border-radius: 999rpx;
  border: 1px solid #ddd;
  color: #333;
}
.on {
  background: #ffedd5;
  border-color: #f59e0b;
  color: #b45309;
}
</style>
