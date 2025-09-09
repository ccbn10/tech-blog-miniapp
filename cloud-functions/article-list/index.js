// 文章列表云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  const { page = 1, pageSize = 10, keyword = '', categoryId = '' } = event;

  try {
    let query = db.collection('articles').where({
      status: 'published',
    });

    // 关键词搜索
    if (keyword) {
      query = query.where({
        $or: [
          { title: db.RegExp({ regexp: keyword, options: 'i' }) },
          { summary: db.RegExp({ regexp: keyword, options: 'i' }) },
        ],
      });
    }

    // 分类筛选
    if (categoryId) {
      query = query.where({ categoryId });
    }

    // 分页查询
    const result = await query
      .orderBy('publishedAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    // 获取总数
    const countResult = await query.count();
    const total = countResult.total;

    return {
      list: result.data,
      total,
      hasMore: page * pageSize < total,
      page,
      pageSize,
    };
  } catch (error) {
    console.error('article-list error:', error);
    return { error: error.message };
  }
};
