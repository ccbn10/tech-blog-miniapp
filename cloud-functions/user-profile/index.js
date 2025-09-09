// 用户资料云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();

  if (!OPENID) {
    return null;
  }

  try {
    const userResult = await db.collection('users').where({ openid: OPENID }).get();

    if (userResult.data.length === 0) {
      return null;
    }

    const user = userResult.data[0];
    return {
      _id: user._id,
      openid: user.openid,
      nickname: user.nickname,
      avatarUrl: user.avatarUrl,
      roles: user.roles || ['user'],
    };
  } catch (error) {
    console.error('user-profile error:', error);
    return null;
  }
};
