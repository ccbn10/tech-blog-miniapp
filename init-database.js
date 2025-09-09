/*
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-09 10:52:23
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 10:54:54
 * @FilePath: \tech-blog-miniapp\init-database.js
 * @Description:
 */
// 数据库初始化脚本 - 在云开发控制台执行
// 1. 打开云开发控制台 -> 数据库
// 2. 在控制台执行以下代码

// 创建分类数据
db.collection('categories').add({
  data: [
    { name: '前端开发', slug: 'frontend', order: 1 },
    { name: '后端开发', slug: 'backend', order: 2 },
    { name: '移动开发', slug: 'mobile', order: 3 },
    { name: '数据库', slug: 'database', order: 4 },
    { name: '运维部署', slug: 'devops', order: 5 },
  ],
});

// 创建标签数据
db.collection('tags').add({
  data: [
    { name: 'Vue.js', slug: 'vue' },
    { name: 'React', slug: 'react' },
    { name: 'TypeScript', slug: 'typescript' },
    { name: 'Node.js', slug: 'nodejs' },
    { name: '小程序', slug: 'miniprogram' },
    { name: '云开发', slug: 'cloudbase' },
    { name: '数据库', slug: 'database' },
    { name: 'API', slug: 'api' },
  ],
});

// 创建示例文章数据
db.collection('articles').add({
  data: [
    {
      title: 'Vue3 Composition API 最佳实践',
      slug: 'vue3-composition-api-best-practices',
      summary: '深入探讨 Vue3 Composition API 的使用技巧和最佳实践，帮助开发者更好地构建现代前端应用。',
      content: '# Vue3 Composition API 最佳实践\n\nVue3 的 Composition API 为我们提供了更灵活的组件逻辑组织方式...',
      coverUrl: 'https://via.placeholder.com/300x200',
      categoryId: 'categories_frontend_id', // 需要替换为实际分类ID
      tagIds: ['tags_vue_id', 'tags_typescript_id'], // 需要替换为实际标签ID
      authorId: 'author_id', // 需要替换为实际作者ID
      status: 'published',
      publishedAt: new Date('2024-01-15'),
      views: 1250,
      likes: 89,
    },
    {
      title: '微信小程序云开发入门指南',
      slug: 'wechat-miniprogram-cloudbase-guide',
      summary: '从零开始学习微信小程序云开发，包括数据库操作、云函数编写和前端集成。',
      content: '# 微信小程序云开发入门指南\n\n云开发为小程序提供了完整的后端解决方案...',
      coverUrl: 'https://via.placeholder.com/300x200',
      categoryId: 'categories_mobile_id',
      tagIds: ['tags_miniprogram_id', 'tags_cloudbase_id'],
      authorId: 'author_id',
      status: 'published',
      publishedAt: new Date('2024-01-10'),
      views: 2100,
      likes: 156,
    },
    {
      title: 'TypeScript 在大型项目中的应用',
      slug: 'typescript-in-large-projects',
      summary: '分享在大型前端项目中如何有效使用 TypeScript 提升代码质量和开发效率。',
      content: '# TypeScript 在大型项目中的应用\n\nTypeScript 为 JavaScript 添加了静态类型检查...',
      coverUrl: 'https://via.placeholder.com/300x200',
      categoryId: 'categories_frontend_id',
      tagIds: ['tags_typescript_id', 'tags_vue_id'],
      authorId: 'author_id',
      status: 'published',
      publishedAt: new Date('2024-01-05'),
      views: 980,
      likes: 67,
    },
  ],
});

console.log('数据库初始化完成！');
