// 图片上传云函数
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

/**
 * 生成唯一的文件名
 */
function generateFileName(originalName) {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 8);
  const extension = originalName.split('.').pop() || 'jpg';
  return `${timestamp}_${randomStr}.${extension}`;
}

/**
 * 验证文件类型
 */
function validateFileType(fileName) {
  const allowedTypes = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
  const extension = fileName.split('.').pop().toLowerCase();
  return allowedTypes.includes(extension);
}

/**
 * 验证文件大小（限制为5MB）
 */
function validateFileSize(size) {
  const maxSize = 5 * 1024 * 1024; // 5MB
  return size <= maxSize;
}

exports.main = async (event, context) => {
  console.log('image-upload 云函数调用:', event);

  try {
    const { fileContent, fileName, fileType } = event;

    // 1. 参数校验
    if (!fileContent || !fileName) {
      return {
        success: false,
        error: '缺少必要参数：fileContent 和 fileName',
      };
    }

    // 2. 文件类型校验
    if (!validateFileType(fileName)) {
      return {
        success: false,
        error: '不支持的文件类型，仅支持 jpg、jpeg、png、gif、webp 格式',
      };
    }

    // 3. 文件大小校验
    if (!validateFileSize(fileContent.length)) {
      return {
        success: false,
        error: '文件大小超过限制，最大支持5MB',
      };
    }

    // 4. 生成云存储路径
    const cloudFileName = generateFileName(fileName);
    const cloudPath = `article-covers/${cloudFileName}`;

    // 5. 上传到云存储
    const uploadResult = await cloud.uploadFile({
      cloudPath,
      fileContent: Buffer.from(fileContent, 'base64'),
    });

    console.log('图片上传成功:', uploadResult);

    // 6. 记录上传日志（可选）
    try {
      await db.collection('upload_logs').add({
        data: {
          fileName: cloudFileName,
          cloudPath,
          fileID: uploadResult.fileID,
          uploadTime: new Date().toISOString(),
          uploader: context.OPENID || 'anonymous',
          fileSize: fileContent.length,
        },
      });
    } catch (logError) {
      console.warn('记录上传日志失败:', logError);
      // 不影响主要功能，继续执行
    }

    return {
      success: true,
      data: {
        fileID: uploadResult.fileID,
        cloudPath,
        fileName: cloudFileName,
      },
      message: '图片上传成功',
    };
  } catch (error) {
    console.error('image-upload 云函数错误:', error);
    return {
      success: false,
      error: '服务器内部错误',
      details: error.message,
    };
  }
};
