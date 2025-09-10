import type { Article } from '@/api/article';

export const sampleArticle: Article = {
  _id: 'sample-article-1',
  title: 'Vue 3 Composition API 最佳实践指南',
  slug: 'vue3-composition-api-best-practices',
  summary: '深入探讨 Vue 3 Composition API 的核心概念和使用技巧，帮助开发者更好地构建现代化的前端应用。',
  content: `# Vue 3 Composition API 最佳实践指南

Vue 3 的 Composition API 为开发者提供了更灵活和可复用的代码组织方式。本文将详细介绍 Composition API 的核心概念，包括：

## 1. setup() 函数

setup() 是 Composition API 的核心，它在组件创建之前执行，可以访问 props 和 context。

\`\`\`javascript
export default {
  setup(props, context) {
    // 响应式数据
    const count = ref(0)
    
    // 计算属性
    const doubleCount = computed(() => count.value * 2)
    
    // 方法
    const increment = () => {
      count.value++
    }
    
    return {
      count,
      doubleCount,
      increment
    }
  }
}
\`\`\`

## 2. 响应式引用

使用 ref() 和 reactive() 创建响应式数据：

- **ref()**：适用于基本类型
- **reactive()**：适用于对象类型

### 示例代码

\`\`\`typescript
import { ref, reactive } from 'vue'

// 基本类型使用 ref
const count = ref(0)
const message = ref('Hello')

// 对象类型使用 reactive
const state = reactive({
  name: '张三',
  age: 25,
  hobbies: ['编程', '阅读']
})
\`\`\`

## 3. 生命周期钩子

Composition API 提供了对应的生命周期钩子函数：

- \`onMounted\` - 组件挂载后
- \`onUpdated\` - 组件更新后
- \`onUnmounted\` - 组件卸载前

## 最佳实践

1. **合理使用 ref 和 reactive**
   - 基本类型优先使用 ref
   - 对象类型使用 reactive

2. **提取可复用的逻辑到 composables**
   \`\`\`typescript
   // useCounter.ts
   export function useCounter(initialValue = 0) {
     const count = ref(initialValue)
     
     const increment = () => count.value++
     const decrement = () => count.value--
     
     return { count, increment, decrement }
   }
   \`\`\`

3. **保持 setup 函数的简洁性**
   - 将复杂逻辑提取到 composables
   - 使用计算属性处理派生状态

## 总结

通过掌握这些概念，您可以构建更加模块化和可维护的 Vue 3 应用。

> **提示**：Composition API 不是 Vue 3 的唯一选择，您仍然可以使用 Options API，或者混合使用两种方式。

---

### 相关资源

- [Vue 3 官方文档](https://vuejs.org/)
- [Composition API RFC](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0013-composition-api.md)
- [Vue 3 迁移指南](https://v3-migration.vuejs.org/)`,
  coverUrl: 'https://picsum.photos/800/400?random=1',
  categoryId: 'frontend',
  tagIds: ['vue3', 'composition-api', 'frontend', 'javascript'],
  tags: ['Vue3', 'Composition API', '前端开发', 'JavaScript'],
  authorId: 'author-1',
  publishedAt: '2024-01-15T10:00:00Z',
  views: 1250,
  likes: 89,
};
