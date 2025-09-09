<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-08 14:58:37
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 15:05:32
 * @FilePath: \tech-blog-miniapp\src\components\ArticleList.vue
 * @Description: 
-->
<template>
  <view>
    <ArticleCard
      v-for="item in items"
      :key="item._id"
      :title="item.title"
      :summary="item.summary"
      :coverUrl="item.coverUrl"
      @click="$emit('item-click', item)" />
    <view v-if="loading" class="loading">加载中...</view>
    <view v-else-if="finished" class="finished">没有更多了</view>
  </view>
</template>

<script setup lang="ts">
import ArticleCard from './ArticleCard.vue';

defineProps<{ items: any[]; loading?: boolean; finished?: boolean }>();
defineEmits<{ (e: 'item-click', item: any): void }>();
</script>

<script lang="ts">
export default {};
</script>

<style scoped>
.loading {
  text-align: center;
  color: #888;
  padding: 24rpx;
}
.finished {
  text-align: center;
  color: #aaa;
  padding: 24rpx;
}
</style>
