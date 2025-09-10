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

  if (!articleId) {
    return { error: '文章ID不能为空' };
  }

  try {
    // 查找用户信息
    const userResult = await db.collection('users').where({ openid: OPENID }).get();
    let userId;

    if (userResult.data.length === 0) {
      // 如果用户不存在，自动创建用户
      console.log('用户不存在，自动创建用户:', OPENID);
      const createUserResult = await db.collection('users').add({
        data: {
          openid: OPENID,
          createdAt: new Date(),
          favoriteCount: 0,
        },
      });

      userId = createUserResult._id;
      console.log('用户创建成功:', userId);
    } else {
      userId = userResult.data[0]._id;
      console.log('找到用户:', userId);
    }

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
    return {
      error: error.message || '操作失败',
      success: false,
    };
  }
};
