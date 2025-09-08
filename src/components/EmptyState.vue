<template>
  <view class="empty">
    <text class="text">{{ text }}</text>
  </view>
</template>

<script setup lang="ts">
defineProps<{ text?: string }>();
</script>

<style scoped>
.empty { padding: 40rpx; text-align: center; color: #999; }
.text { font-size: 26rpx; }
</style>


