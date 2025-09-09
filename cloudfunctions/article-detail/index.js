// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { idOrSlug } = event;

  if (!idOrSlug) {
    throw new Error('idOrSlug 参数不能为空');
  }

  try {
    // 构建查询条件：支持通过ID或slug查询
    let where = {};
    if (idOrSlug.length === 24) {
      // 假设是ObjectId格式
      where._id = idOrSlug;
    } else {
      // 假设是slug
      where.slug = idOrSlug;
    }

    // 查询文章详情
    const result = await db.collection('articles').where(where).get();

    if (result.data.length === 0) {
      throw new Error('文章不存在');
    }

    const article = result.data[0];

    // 增加浏览次数
    await db
      .collection('articles')
      .doc(article._id)
      .update({
        data: {
          views: (article.views || 0) + 1,
        },
      });

    // 更新返回的文章数据
    article.views = (article.views || 0) + 1;

    return article;
  } catch (error) {
    console.error('获取文章详情失败:', error);
    throw error;
  }
};
