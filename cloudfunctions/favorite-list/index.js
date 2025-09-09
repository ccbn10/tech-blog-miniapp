// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { page = 1, pageSize = 10 } = event;
  const { OPENID } = cloud.getWXContext();

  if (!OPENID) {
    throw new Error('用户未登录');
  }

  try {
    // 查询用户的收藏列表
    const result = await db
      .collection('favorites')
      .where({
        userId: OPENID,
      })
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    // 获取总数
    const countResult = await db
      .collection('favorites')
      .where({
        userId: OPENID,
      })
      .count();

    return {
      list: result.data,
      total: countResult.total,
      hasMore: result.data.length === pageSize,
      page,
      pageSize,
    };
  } catch (error) {
    console.error('获取收藏列表失败:', error);
    throw error;
  }
};
