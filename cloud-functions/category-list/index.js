// 分类列表云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  try {
    const result = await db.collection('categories').orderBy('order', 'asc').get();

    return result.data;
  } catch (error) {
    console.error('category-list error:', error);
    return { error: error.message };
  }
};
