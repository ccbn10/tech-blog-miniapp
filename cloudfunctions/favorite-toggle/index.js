// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { articleId } = event;
  const { OPENID } = cloud.getWXContext();

  if (!articleId) {
    throw new Error('articleId 参数不能为空');
  }

  if (!OPENID) {
    throw new Error('用户未登录');
  }

  try {
    // 检查文章是否存在
    const articleResult = await db.collection('articles').doc(articleId).get();

    if (articleResult.data.length === 0) {
      throw new Error('文章不存在');
    }

    // 检查是否已收藏
    const favoriteResult = await db
      .collection('favorites')
      .where({
        articleId: articleId,
        userId: OPENID,
      })
      .get();

    if (favoriteResult.data.length > 0) {
      // 已收藏，取消收藏
      await db.collection('favorites').doc(favoriteResult.data[0]._id).remove();

      return { favorited: false };
    } else {
      // 未收藏，添加收藏
      await db.collection('favorites').add({
        data: {
          articleId: articleId,
          userId: OPENID,
          createdAt: new Date(),
        },
      });

      return { favorited: true };
    }
  } catch (error) {
    console.error('切换收藏状态失败:', error);
    throw error;
  }
};
