<template>
  <view class="markdown-parser">
    <u-parse
      :content="parsedContent"
      :show-with-animation="true"
      :lazy-load="true"
      :selectable="true"
      class="markdown-content"></u-parse>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import MarkdownIt from 'markdown-it';

interface Props {
  content: string;
}

const props = defineProps<Props>();

// 创建 markdown-it 实例
const md = new MarkdownIt({
  html: true, // 允许HTML标签
  linkify: true, // 自动转换URL为链接
  typographer: true, // 启用一些语言中性的替换和引号美化
  breaks: true, // 转换 '\n' 为 <br>
});

// 使用 markdown-it 解析 Markdown 内容
const parsedContent = computed(() => {
  if (!props.content) return '';

  try {
    return md.render(props.content);
  } catch (error) {
    console.error('Markdown parsing error:', error);
    return props.content; // 如果解析失败，返回原始内容
  }
});
</script>

<script lang="ts">
export default {
  name: 'MarkdownParser',
};
</script>

<style scoped lang="scss">
.markdown-parser {
  .markdown-content {
    font-size: 32rpx;
    line-height: 1.8;
    color: #333;

    // 自定义样式覆盖 u-parse 默认样式
    :deep(h1) {
      font-size: 48rpx;
      font-weight: 700;
      margin: 40rpx 0 20rpx;
      color: #1a1a1a;
      border-bottom: 2rpx solid #e5e5e5;
      padding-bottom: 10rpx;
    }

    :deep(h2) {
      font-size: 40rpx;
      font-weight: 600;
      margin: 35rpx 0 18rpx;
      color: #1a1a1a;
    }

    :deep(h3) {
      font-size: 36rpx;
      font-weight: 600;
      margin: 30rpx 0 15rpx;
      color: #1a1a1a;
    }

    :deep(p) {
      margin: 20rpx 0;
      text-align: justify;
    }

    :deep(code) {
      background-color: #f1f3f4;
      padding: 4rpx 8rpx;
      border-radius: 6rpx;
      font-family: 'Courier New', monospace;
      font-size: 28rpx;
      color: #d63384;
    }

    :deep(pre) {
      background-color: #f8f9fa;
      padding: 20rpx;
      border-radius: 12rpx;
      overflow-x: auto;
      margin: 20rpx 0;
      border: 1rpx solid #e5e5e5;

      code {
        background: none;
        padding: 0;
        color: #333;
      }
    }

    :deep(strong) {
      font-weight: 600;
      color: #1a1a1a;
    }

    :deep(em) {
      font-style: italic;
      color: #666;
    }

    :deep(a) {
      color: #3c9cff;
      text-decoration: none;
      border-bottom: 1rpx solid #3c9cff;
    }

    :deep(img) {
      max-width: 100%;
      height: auto;
      border-radius: 12rpx;
      margin: 20rpx 0;
      box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
    }

    :deep(ul) {
      margin: 20rpx 0;
      padding-left: 30rpx;

      li {
        margin: 10rpx 0;
        list-style-type: disc;
      }
    }

    :deep(ol) {
      margin: 20rpx 0;
      padding-left: 30rpx;

      li {
        margin: 10rpx 0;
        list-style-type: decimal;
      }
    }

    :deep(blockquote) {
      border-left: 6rpx solid #3c9cff;
      background-color: #f8f9fa;
      padding: 20rpx;
      margin: 20rpx 0;
      border-radius: 0 12rpx 12rpx 0;
      font-style: italic;
      color: #666;
    }

    :deep(hr) {
      border: none;
      height: 2rpx;
      background-color: #e5e5e5;
      margin: 40rpx 0;
    }

    :deep(table) {
      width: 100%;
      border-collapse: collapse;
      margin: 20rpx 0;

      th,
      td {
        padding: 15rpx;
        border: 1rpx solid #e5e5e5;
        text-align: left;
      }

      th {
        background-color: #f8f9fa;
        font-weight: 600;
      }
    }
  }
}
</style>
