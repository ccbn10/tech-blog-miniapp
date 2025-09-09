// 收藏列表云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  const { page = 1, pageSize = 10 } = event;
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

    // 查询收藏列表
    const result = await db
      .collection('favorites')
      .where({ userId })
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    // 获取总数
    const countResult = await db.collection('favorites').where({ userId }).count();

    return {
      list: result.data,
      total: countResult.total,
      hasMore: page * pageSize < countResult.total,
      page,
      pageSize,
    };
  } catch (error) {
    console.error('favorite-list error:', error);
    return { error: error.message };
  }
};
