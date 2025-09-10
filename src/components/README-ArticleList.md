<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-10 14:46:11
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-10 14:47:11
 * @FilePath: \tech-blog-miniapp\src\components\README-ArticleList.md
 * @Description: 
-->
# 文章列表组件使用指南

## 概述

这是一个使用 Vue3 Composition API 开发的 UniApp 小程序文章列表组件，集成了 uView UI 框架，支持下拉刷新和上拉加载更多功能。

## 功能特性

- ✅ 使用 Vue3 Composition API
- ✅ 使用原生组件替代 uView（避免依赖问题）
- ✅ 使用 Pinia 进行状态管理
- ✅ 从云开发数据库获取数据
- ✅ 智能下拉刷新（仅在顶部时触发）
- ✅ 支持上拉加载更多
- ✅ 显示文章标题、摘要、分类和发布时间
- ✅ 详细的代码注释
- ✅ TypeScript 支持
- ✅ 解决滚动冲突问题

## 组件结构

```
src/components/
├── ArticleList.vue          # 主列表组件
├── ArticleCard.vue          # 文章卡片组件
└── ArticleListExample.vue   # 使用示例
```

## 使用方法

### 1. 基本使用

```vue
<template>
  <ArticleList 
    :items="articleList" 
    :loading="loading" 
    :finished="finished"
    :refreshing="refreshing"
    @item-click="handleArticleClick"
    @refresh="handleRefresh"
    @load-more="handleLoadMore"
  />
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ArticleList from '@/components/ArticleList.vue'
import { usePaginatedList } from '@/composables/usePaginatedList'
import { fetchArticles } from '@/api/article'

// 使用分页列表组合式函数
const { 
  list: articleList, 
  loading, 
  finished, 
  refresh, 
  loadMore 
} = usePaginatedList<any>(({ page, pageSize }) =>
  fetchArticles({ page, pageSize })
)

const refreshing = ref(false)

onMounted(() => {
  refresh()
})

const handleArticleClick = (article: any) => {
  uni.navigateTo({
    url: `/pages/article/detail?id=${article._id}`
  })
}

const handleRefresh = async () => {
  refreshing.value = true
  try {
    await refresh()
    uni.showToast({ title: '刷新成功', icon: 'success' })
  } finally {
    refreshing.value = false
  }
}

const handleLoadMore = async () => {
  await loadMore()
}
</script>
```

### 2. 组件属性

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| items | Array | [] | 文章列表数据 |
| loading | Boolean | false | 是否正在加载 |
| finished | Boolean | false | 是否已加载完所有数据 |
| refreshing | Boolean | false | 是否正在刷新 |

### 3. 组件事件

| 事件名 | 参数 | 说明 |
|--------|------|------|
| item-click | article | 文章点击事件 |
| refresh | - | 下拉刷新事件 |
| load-more | - | 上拉加载更多事件 |

## 数据格式

### 文章数据格式

```typescript
interface Article {
  _id: string           // 文章ID
  title: string         // 文章标题
  summary?: string      // 文章摘要
  coverUrl?: string     // 封面图片URL
  categoryId?: string   // 分类ID
  publishedAt?: string  // 发布时间
  views?: number        // 浏览次数
  likes?: number        // 点赞次数
}
```

### 分页响应格式

```typescript
interface PaginatedResponse<T> {
  list: T[]        // 数据列表
  total: number    // 总数量
  hasMore: boolean // 是否还有更多数据
  page: number     // 当前页码
  pageSize: number  // 每页数量
}
```

## 依赖组件

### 原生组件

- `scroll-view` - 滚动列表容器（支持下拉刷新和上拉加载）
- 自定义加载动画 - CSS 动画实现
- 自定义空状态 - 使用 emoji 图标
- 自定义标签样式 - CSS 实现
- 自定义图标 - 使用 emoji

### 自定义组件

- `ArticleCard` - 文章卡片组件

## 状态管理

使用 Pinia 进行状态管理：

- `useArticleStore` - 文章数据管理
- `useCategoryStore` - 分类数据管理

## 组合式函数

- `usePaginatedList` - 分页列表管理逻辑

## 样式特性

- 响应式设计
- 现代化UI风格
- 流畅的动画效果
- 适配小程序环境

## 注意事项

1. 使用原生组件，无需额外配置 UI 框架
2. 确保云开发环境已正确初始化
3. 确保 API 接口返回正确的数据格式
4. 分类数据需要在页面加载时预先获取
5. 下拉刷新仅在滚动到顶部时触发，避免误操作
6. 页面布局使用 flex 布局，确保滚动区域正确计算

## 扩展功能

可以根据需要扩展以下功能：

- 搜索功能
- 分类筛选
- 排序功能
- 收藏功能
- 分享功能
