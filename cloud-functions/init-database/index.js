// 数据库初始化云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  try {
    console.log('开始执行数据库初始化...');

    // 步骤1：创建分类数据
    console.log('创建分类数据...');
    const categoriesResult = await db.collection('categories').add({
      data: [
        { name: '前端开发', slug: 'frontend', order: 1 },
        { name: '后端开发', slug: 'backend', order: 2 },
        { name: '移动开发', slug: 'mobile', order: 3 },
        { name: '数据库', slug: 'database', order: 4 },
        { name: '运维部署', slug: 'devops', order: 5 },
      ],
    });
    console.log('分类创建成功');

    // 步骤2：创建标签数据
    console.log('创建标签数据...');
    const tagsResult = await db.collection('tags').add({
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
    console.log('标签创建成功');

    // 步骤3：创建默认作者用户
    console.log('创建用户数据...');
    const usersResult = await db.collection('users').add({
      data: {
        openid: 'default_author_openid',
        nickname: '技术博主',
        avatarUrl: 'https://via.placeholder.com/40x40',
        roles: ['author'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
    console.log('用户创建成功，ID:', usersResult._id);

    // 步骤4：获取创建的数据ID
    console.log('获取数据ID...');
    const [categoriesData, tagsData] = await Promise.all([
      db.collection('categories').get(),
      db.collection('tags').get(),
    ]);

    // 创建映射关系
    const categoryMap = {};
    categoriesData.data.forEach((cat) => {
      categoryMap[cat.slug] = cat._id;
    });

    const tagMap = {};
    tagsData.data.forEach((tag) => {
      tagMap[tag.slug] = tag._id;
    });

    console.log('分类映射:', categoryMap);
    console.log('标签映射:', tagMap);

    // 步骤5：创建示例文章数据
    console.log('创建文章数据...');
    const articlesResult = await db.collection('articles').add({
      data: [
        {
          title: 'Vue3 Composition API 最佳实践',
          slug: 'vue3-composition-api-best-practices',
          summary: '深入探讨 Vue3 Composition API 的使用技巧和最佳实践，帮助开发者更好地构建现代前端应用。',
          content: '# Vue3 Composition API 最佳实践\n\nVue3 的 Composition API 为我们提供了更灵活的组件逻辑组织方式...',
          coverUrl: 'https://via.placeholder.com/300x200',
          categoryId: categoryMap['frontend'],
          tagIds: [tagMap['vue'], tagMap['typescript']],
          authorId: usersResult._id,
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
          categoryId: categoryMap['mobile'],
          tagIds: [tagMap['miniprogram'], tagMap['cloudbase']],
          authorId: usersResult._id,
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
          categoryId: categoryMap['frontend'],
          tagIds: [tagMap['typescript'], tagMap['vue']],
          authorId: usersResult._id,
          status: 'published',
          publishedAt: new Date('2024-01-05'),
          views: 980,
          likes: 67,
        },
      ],
    });
    console.log('文章创建成功');

    // 步骤6：更新现有文章（如果有的话）
    console.log('更新现有文章数据...');
    const existingArticles = await db
      .collection('articles')
      .where({
        categoryId: 'categories_frontend_id',
      })
      .get();

    if (existingArticles.data.length > 0) {
      console.log(`发现 ${existingArticles.data.length} 篇需要更新的文章`);

      // 更新分类ID
      await db
        .collection('articles')
        .where({
          categoryId: 'categories_frontend_id',
        })
        .update({
          data: {
            categoryId: categoryMap['frontend'],
          },
        });

      // 更新标签ID
      await db
        .collection('articles')
        .where({
          tagIds: db.command.in(['tags_typescript_id', 'tags_vue_id']),
        })
        .update({
          data: {
            tagIds: [tagMap['typescript'], tagMap['vue']],
          },
        });

      // 更新作者ID
      await db
        .collection('articles')
        .where({
          authorId: 'author_id',
        })
        .update({
          data: {
            authorId: usersResult._id,
          },
        });

      console.log('现有文章更新完成');
    }

    console.log('数据库初始化完成！');

    return {
      success: true,
      message: '数据库初始化成功',
      data: {
        categories: categoriesData.data.length,
        tags: tagsData.data.length,
        users: 1,
        articles: articlesResult.inserted + existingArticles.data.length,
        categoryMap,
        tagMap,
        authorId: usersResult._id,
      },
    };
  } catch (error) {
    console.error('数据库初始化失败:', error);
    return {
      success: false,
      message: '数据库初始化失败',
      error: error.message,
    };
  }
};
