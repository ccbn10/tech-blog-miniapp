<template>
  <view class="skeleton" v-for="n in 5" :key="n">
    <view class="left" />
    <view class="right">
      <view class="line short" />
      <view class="line" />
    </view>
  </view>
</template>

<script setup lang="ts"></script>

<style scoped>
.skeleton { display: flex; flex-direction: row; padding: 12px; }
.left { width: 120rpx; height: 120rpx; background: #f1f2f4; border-radius: 8rpx; margin-right: 12px; }
.right { flex: 1; }
.line { height: 24rpx; background: #f1f2f4; margin: 12rpx 0; border-radius: 8rpx; }
.short { width: 60%; }
</style>


