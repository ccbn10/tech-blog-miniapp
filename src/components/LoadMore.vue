<template>
  <view class="load-more">
    <text v-if="loading">加载中...</text>
    <text v-else>没有更多了</text>
  </view>
</template>

<script setup lang="ts">
defineProps<{ loading?: boolean }>();
</script>

<style scoped>
.load-more { text-align: center; color: #888; padding: 24rpx; }
</style>


