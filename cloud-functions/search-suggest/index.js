// 搜索建议云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  const { keyword } = event;

  if (!keyword || keyword.length < 2) {
    return [];
  }

  try {
    // 搜索文章标题中包含关键词的
    const result = await db
      .collection('articles')
      .where({
        status: 'published',
        title: db.RegExp({ regexp: keyword, options: 'i' }),
      })
      .field({ title: true })
      .limit(5)
      .get();

    // 提取标题中的关键词作为建议
    const suggestions = result.data.map((article) => {
      const title = article.title;
      const index = title.toLowerCase().indexOf(keyword.toLowerCase());
      if (index !== -1) {
        return title.substring(Math.max(0, index - 10), index + keyword.length + 10);
      }
      return title.substring(0, 20);
    });

    return [...new Set(suggestions)]; // 去重
  } catch (error) {
    console.error('search-suggest error:', error);
    return [];
  }
};
