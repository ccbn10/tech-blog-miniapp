<template>
  <view class="page">
    <view v-for="c in categories" :key="c._id" class="item" @tap="goList(c)">{{ c.name }}</view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useCategoryStore } from '@/stores/category';

const store = useCategoryStore();
const categories = ref<any[]>([]);
onMounted(async () => {
  categories.value = await store.load();
});

const goList = (c: any) => {
  uni.navigateTo({ url: `/pages/category/list?categoryId=${c._id}&title=${encodeURIComponent(c.name)}` });
};
</script>

<style scoped>
.item { padding: 24rpx; border-bottom: 1px solid #f0f0f0; }
</style>


