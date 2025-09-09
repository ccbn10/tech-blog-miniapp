// 收藏切换云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  const { articleId } = event;
  const { OPENID } = cloud.getWXContext();

  if (!OPENID) {
    return { error: '请先登录' };
  }

  try {
    // 查找用户信息
    const userResult = await db.collection('users').where({ openid: OPENID }).get();

    if (userResult.data.length === 0) {
      return { error: '用户不存在' };
    }

    const userId = userResult.data[0]._id;

    // 检查是否已收藏
    const favoriteResult = await db
      .collection('favorites')
      .where({
        userId,
        articleId,
      })
      .get();

    if (favoriteResult.data.length > 0) {
      // 取消收藏
      await db.collection('favorites').doc(favoriteResult.data[0]._id).remove();

      // 更新用户收藏数
      await db
        .collection('users')
        .doc(userId)
        .update({
          data: {
            favoriteCount: _.inc(-1),
          },
        });

      return { favorited: false };
    } else {
      // 添加收藏
      await db.collection('favorites').add({
        data: {
          userId,
          articleId,
          createdAt: new Date(),
        },
      });

      // 更新用户收藏数
      await db
        .collection('users')
        .doc(userId)
        .update({
          data: {
            favoriteCount: _.inc(1),
          },
        });

      return { favorited: true };
    }
  } catch (error) {
    console.error('favorite-toggle error:', error);
    return { error: error.message };
  }
};
