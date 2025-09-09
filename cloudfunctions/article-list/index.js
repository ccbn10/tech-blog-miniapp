// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { page = 1, pageSize = 10, keyword, categoryId } = event;

  try {
    // 构建查询条件
    let where = {};

    // 关键词搜索
    if (keyword) {
      where.$or = [
        { title: db.RegExp({ regexp: keyword, options: 'i' }) },
        { summary: db.RegExp({ regexp: keyword, options: 'i' }) },
        { content: db.RegExp({ regexp: keyword, options: 'i' }) },
      ];
    }

    // 分类筛选
    if (categoryId) {
      where.categoryId = categoryId;
    }

    // 只显示已发布的文章
    where.publishedAt = db.command.neq(null);

    // 查询文章列表
    const result = await db
      .collection('articles')
      .where(where)
      .orderBy('publishedAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .field({
        _id: true,
        title: true,
        slug: true,
        summary: true,
        coverUrl: true,
        categoryId: true,
        tagIds: true,
        authorId: true,
        publishedAt: true,
        views: true,
        likes: true,
      })
      .get();

    // 获取总数
    const countResult = await db.collection('articles').where(where).count();

    return {
      list: result.data,
      total: countResult.total,
      hasMore: result.data.length === pageSize,
      page,
      pageSize,
    };
  } catch (error) {
    console.error('获取文章列表失败:', error);
    throw error;
  }
};
