// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
});

const db = cloud.database();

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();

  if (!OPENID) {
    throw new Error('用户未登录');
  }

  try {
    // 查询用户信息
    const result = await db
      .collection('users')
      .where({
        openid: OPENID,
      })
      .get();

    if (result.data.length === 0) {
      // 用户不存在，创建新用户
      const userData = {
        openid: OPENID,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const createResult = await db.collection('users').add({
        data: userData,
      });

      return {
        _id: createResult._id,
        openid: OPENID,
        createdAt: userData.createdAt,
        updatedAt: userData.updatedAt,
      };
    }

    return result.data[0];
  } catch (error) {
    console.error('获取用户信息失败:', error);
    throw error;
  }
};
