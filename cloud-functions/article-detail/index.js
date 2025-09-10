// 文章详情云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

exports.main = async (event, context) => {
  const { idOrSlug } = event;

  try {
    // 先按ID查询
    let result = await db.collection('articles').where({ _id: idOrSlug, status: 'published' }).get();

    // 如果按ID没找到，按slug查询
    if (result.data.length === 0) {
      result = await db.collection('articles').where({ slug: idOrSlug, status: 'published' }).get();
    }

    if (result.data.length === 0) {
      return { error: '文章不存在' };
    }

    const article = result.data[0];

    // 增加浏览量
    await db
      .collection('articles')
      .doc(article._id)
      .update({
        data: {
          views: (article.views || 0) + 1,
        },
      });

    // 获取作者信息
    let author = null;
    if (article.authorId) {
      try {
        const authorResult = await db.collection('users').doc(article.authorId).get();
        author = authorResult.data;
      } catch (error) {
        console.warn('获取作者信息失败:', error.message);
        // 如果作者不存在，使用默认作者信息
        author = {
          _id: article.authorId,
          nickname: '未知作者',
          avatarUrl: 'https://via.placeholder.com/40x40',
        };
      }
    }

    // 获取分类信息
    let category = null;
    if (article.categoryId) {
      try {
        const categoryResult = await db.collection('categories').doc(article.categoryId).get();
        category = categoryResult.data;
      } catch (error) {
        console.warn('获取分类信息失败:', error.message);
        category = {
          _id: article.categoryId,
          name: '未分类',
          slug: 'uncategorized',
        };
      }
    }

    // 获取标签信息
    let tags = [];
    if (article.tagIds && article.tagIds.length > 0) {
      const tagsResult = await db
        .collection('tags')
        .where({ _id: db.command.in(article.tagIds) })
        .get();
      tags = tagsResult.data;
    }

    return {
      ...article,
      author,
      category,
      tags,
    };
  } catch (error) {
    console.error('article-detail error:', error);
    return { error: error.message };
  }
};
