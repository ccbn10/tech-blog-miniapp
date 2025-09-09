// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { keyword } = event;

  if (!keyword || keyword.trim().length === 0) {
    return [];
  }

  try {
    // 搜索文章标题中包含关键词的建议
    const result = await db
      .collection('articles')
      .where({
        title: db.RegExp({
          regexp: keyword,
          options: 'i',
        }),
        publishedAt: db.command.neq(null),
      })
      .field({
        title: true,
      })
      .limit(10)
      .get();

    // 提取标题中的关键词建议
    const suggestions = new Set();
    result.data.forEach((article) => {
      const title = article.title;
      // 简单的关键词提取逻辑
      const words = title.split(/[\s\-_]+/);
      words.forEach((word) => {
        if (word.toLowerCase().includes(keyword.toLowerCase()) && word.length > keyword.length) {
          suggestions.add(word);
        }
      });
    });

    return Array.from(suggestions).slice(0, 8);
  } catch (error) {
    console.error('获取搜索建议失败:', error);
    throw error;
  }
};
