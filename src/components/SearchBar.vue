<template>
  <view class="search-bar">
    <input class="input" :value="modelValue" @input="onInput" :placeholder="placeholder || '搜索文章'" confirm-type="search" @confirm="$emit('search', inner)" />
    <view class="btn" @tap="$emit('search', inner)">搜索</view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
const props = defineProps<{ modelValue: string; placeholder?: string }>();
const emit = defineEmits<{ (e: 'update:modelValue', v: string): void; (e: 'search', v: string): void }>();
const inner = ref(props.modelValue || '');
watch(() => props.modelValue, v => inner.value = v);
const onInput = (e: any) => {
  inner.value = e.detail.value;
  emit('update:modelValue', inner.value);
};
</script>

<script lang="ts">
export default {};
</script>

<style scoped>
.search-bar { display: flex; align-items: center; padding: 12px; }
.input { flex: 1; background: #f5f5f5; border-radius: 999rpx; padding: 12rpx 20rpx; }
.btn { margin-left: 12rpx; padding: 12rpx 20rpx; background: #2979ff; color: #fff; border-radius: 999rpx; }
</style>


