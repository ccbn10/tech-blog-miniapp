<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-08 14:58:30
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 15:16:26
 * @FilePath: \tech-blog-miniapp\src\components\ArticleCard.vue
 * @Description: 
-->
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
</script>

<script lang="ts">
import { defineComponent } from 'vue';
export default defineComponent({});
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
