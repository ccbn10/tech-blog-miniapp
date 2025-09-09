// 云函数入口文件
const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV,
});

const db = cloud.database();

exports.main = async (event, context) => {
  try {
    // 查询所有分类，按order字段排序
    const result = await db.collection('categories').orderBy('order', 'asc').orderBy('name', 'asc').get();

    return result.data;
  } catch (error) {
    console.error('获取分类列表失败:', error);
    throw error;
  }
};
