// 用户登录云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();

  if (!OPENID) {
    return { error: '获取用户信息失败' };
  }

  try {
    // 查找现有用户
    const userResult = await db.collection('users').where({ openid: OPENID }).get();

    if (userResult.data.length > 0) {
      // 用户已存在，返回用户信息
      return {
        userId: userResult.data[0]._id,
        openid: OPENID,
        nickname: userResult.data[0].nickname,
        avatarUrl: userResult.data[0].avatarUrl,
        roles: userResult.data[0].roles || ['user'],
      };
    } else {
      // 创建新用户
      const createResult = await db.collection('users').add({
        data: {
          openid: OPENID,
          nickname: '用户' + Date.now(),
          avatarUrl: '',
          roles: ['user'],
          favoriteCount: 0,
          createdAt: new Date(),
        },
      });

      return {
        userId: createResult._id,
        openid: OPENID,
        nickname: '用户' + Date.now(),
        avatarUrl: '',
        roles: ['user'],
      };
    }
  } catch (error) {
    console.error('user-login error:', error);
    return { error: error.message };
  }
};
