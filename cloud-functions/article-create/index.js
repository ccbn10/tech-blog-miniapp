// 新增文章云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

/**
 * 数据校验函数
 */
function validateArticleData(data) {
  const errors = [];

  // 标题校验
  if (!data.title || typeof data.title !== 'string') {
    errors.push('文章标题不能为空');
  } else if (data.title.trim().length === 0) {
    errors.push('文章标题不能为空');
  } else if (data.title.length > 100) {
    errors.push('文章标题不能超过100个字符');
  }

  // 内容校验
  if (!data.content || typeof data.content !== 'string') {
    errors.push('文章内容不能为空');
  } else if (data.content.trim().length === 0) {
    errors.push('文章内容不能为空');
  } else if (data.content.length > 50000) {
    errors.push('文章内容不能超过50000个字符');
  }

  // 摘要校验
  if (data.summary && data.summary.length > 300) {
    errors.push('文章摘要不能超过300个字符');
  }

  // 分类校验
  if (!data.categoryId || typeof data.categoryId !== 'string') {
    errors.push('请选择文章分类');
  }

  // 封面URL校验
  if (data.coverUrl && typeof data.coverUrl !== 'string') {
    errors.push('封面图片URL格式不正确');
  }

  // 标签校验
  if (data.tags) {
    if (!Array.isArray(data.tags)) {
      errors.push('标签必须是数组格式');
    } else if (data.tags.length > 5) {
      errors.push('最多只能添加5个标签');
    } else {
      // 检查标签内容
      for (let i = 0; i < data.tags.length; i++) {
        const tag = data.tags[i];
        if (typeof tag !== 'string' || tag.trim().length === 0) {
          errors.push('标签内容不能为空');
          break;
        } else if (tag.length > 20) {
          errors.push('单个标签不能超过20个字符');
          break;
        }
      }
    }
  }

  // 发布时间校验
  if (data.publishedAt && typeof data.publishedAt !== 'string') {
    errors.push('发布时间格式不正确');
  }

  return errors;
}

/**
 * 生成文章slug
 */
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // 移除特殊字符
    .replace(/\s+/g, '-') // 空格替换为连字符
    .replace(/-+/g, '-') // 多个连字符合并为一个
    .trim();
}

/**
 * 检查分类是否存在
 */
async function validateCategory(categoryId) {
  try {
    const result = await db.collection('categories').doc(categoryId).get();
    return result.data;
  } catch (error) {
    console.error('检查分类失败:', error);
    return null;
  }
}

/**
 * 检查标题是否重复
 */
async function checkTitleDuplicate(title, excludeId = null) {
  try {
    let query = db.collection('articles').where({
      title: title.trim(),
    });

    if (excludeId) {
      query = query.where({
        _id: db.command.neq(excludeId),
      });
    }

    const result = await query.get();
    return result.data.length > 0;
  } catch (error) {
    console.error('检查标题重复失败:', error);
    return false;
  }
}

exports.main = async (event, context) => {
  console.log('article-create 云函数调用:', event);

  try {
    const articleData = event;

    // 1. 数据校验
    const validationErrors = validateArticleData(articleData);
    if (validationErrors.length > 0) {
      return {
        success: false,
        error: '数据校验失败',
        details: validationErrors,
      };
    }

    // 2. 检查分类是否存在
    const category = await validateCategory(articleData.categoryId);
    if (!category) {
      return {
        success: false,
        error: '选择的分类不存在',
      };
    }

    // 3. 检查标题是否重复
    const isTitleDuplicate = await checkTitleDuplicate(articleData.title);
    if (isTitleDuplicate) {
      return {
        success: false,
        error: '文章标题已存在，请使用其他标题',
      };
    }

    // 4. 准备插入数据
    const now = new Date();
    const insertData = {
      title: articleData.title.trim(),
      summary: articleData.summary ? articleData.summary.trim() : '',
      content: articleData.content.trim(),
      categoryId: articleData.categoryId,
      coverUrl: articleData.coverUrl || '',
      tags: articleData.tags || [],
      slug: generateSlug(articleData.title),
      authorId: context.OPENID || 'anonymous', // 使用用户openid作为作者ID
      publishedAt: articleData.publishedAt || now.toISOString(),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      status: 'published', // 默认发布状态
      views: 0,
      likes: 0,
      // 添加一些元数据
      wordCount: articleData.content.length,
      readTime: Math.ceil(articleData.content.length / 500), // 假设每分钟阅读500字
    };

    // 5. 插入数据到数据库
    const result = await db.collection('articles').add({
      data: insertData,
    });

    console.log('文章创建成功:', result);

    // 6. 返回创建的文章数据
    const createdArticle = await db.collection('articles').doc(result._id).get();

    return {
      success: true,
      data: createdArticle.data,
      message: '文章创建成功',
    };
  } catch (error) {
    console.error('article-create 云函数错误:', error);
    return {
      success: false,
      error: '服务器内部错误',
      details: error.message,
    };
  }
};
