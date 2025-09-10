<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-10 15:30:00
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-10 15:30:00
 * @FilePath: \tech-blog-miniapp\src\pages\article\add.vue
 * @Description: 新增文章页面 - 使用流式布局
 * 功能：文章创建表单，包含标题、摘要、内容、分类、封面等字段
 * 校验：前后端双重校验
-->
<template>
  <view class="add-article-page">
    <!-- 表单内容 -->
    <scroll-view scroll-y class="form-container">
      <view class="form-content">
        <!-- 文章标题 -->
        <view class="form-section">
          <view class="section-title">
            <text class="title-text">文章标题</text>
            <text class="required">*</text>
          </view>
          <input
            v-model="formData.title"
            class="form-input title-input"
            :class="{ error: errors.title }"
            placeholder="请输入文章标题"
            maxlength="100"
            @input="validateField('title')"
            @blur="validateField('title')" />
          <view class="input-footer">
            <text v-if="errors.title" class="error-text">{{ errors.title }}</text>
            <text class="char-count">{{ formData.title.length }}/100</text>
          </view>
        </view>

        <!-- 文章摘要 -->
        <view class="form-section">
          <view class="section-title">
            <text class="title-text">文章摘要</text>
          </view>
          <textarea
            v-model="formData.summary"
            class="form-textarea summary-textarea"
            :class="{ error: errors.summary }"
            placeholder="请输入文章摘要（可选）"
            maxlength="300"
            @input="validateField('summary')"
            @blur="validateField('summary')" />
          <view class="input-footer">
            <text v-if="errors.summary" class="error-text">{{ errors.summary }}</text>
            <text class="char-count">{{ formData.summary.length }}/300</text>
          </view>
        </view>

        <!-- 文章分类 -->
        <view class="form-section">
          <view class="section-title">
            <text class="title-text">文章分类</text>
            <text class="required">*</text>
          </view>
          <picker
            :value="selectedCategoryIndex"
            :range="categoryOptions"
            range-key="name"
            @change="onCategoryChange"
            @columnchange="onCategoryChange">
            <view class="picker-view" :class="{ error: errors.categoryId }">
              <text class="picker-text">{{ selectedCategoryName || '请选择分类' }}</text>
              <text class="picker-arrow">></text>
            </view>
          </picker>
          <text v-if="errors.categoryId" class="error-text">{{ errors.categoryId }}</text>
        </view>

        <!-- 文章内容 -->
        <view class="form-section">
          <view class="section-title">
            <text class="title-text">文章内容</text>
            <text class="required">*</text>
          </view>
          <textarea
            v-model="formData.content"
            class="form-textarea content-textarea"
            :class="{ error: errors.content }"
            placeholder="请输入文章内容"
            @input="validateField('content')"
            @blur="validateField('content')" />
          <view class="input-footer">
            <text v-if="errors.content" class="error-text">{{ errors.content }}</text>
            <text class="char-count">{{ formData.content.length }} 字</text>
          </view>
        </view>

        <!-- 封面图片 -->
        <view class="form-section">
          <view class="section-title">
            <text class="title-text">封面图片</text>
          </view>
          <view class="cover-upload">
            <view v-if="formData.coverUrl" class="cover-preview">
              <image :src="formData.coverUrl" mode="aspectFill" class="cover-image" />
              <view class="cover-actions">
                <view class="action-btn" @tap="previewCover">
                  <text class="action-text">预览</text>
                </view>
                <view class="action-btn delete" @tap="removeCover">
                  <text class="action-text">删除</text>
                </view>
              </view>
            </view>
            <view v-else class="cover-upload-btn" @tap="chooseCover" :class="{ uploading: isUploading }">
              <text class="upload-icon">{{ isUploading ? '⏳' : '📷' }}</text>
              <text class="upload-text">{{ isUploading ? '上传中...' : '选择封面图片' }}</text>
            </view>
          </view>
          <text v-if="errors.coverUrl" class="error-text">{{ errors.coverUrl }}</text>
        </view>

        <!-- 标签 -->
        <view class="form-section">
          <view class="section-title">
            <text class="title-text">文章标签</text>
          </view>
          <view class="tags-container">
            <view v-for="(tag, index) in formData.tags" :key="index" class="tag-item">
              <text class="tag-text">{{ tag }}</text>
              <text class="tag-remove" @tap="removeTag(index)">×</text>
            </view>
            <view v-if="formData.tags.length < 5" class="tag-add" @tap="addTag">
              <text class="tag-add-text">+ 添加标签</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 底部操作栏 -->
    <view class="bottom-actions">
      <view class="action-buttons">
        <view class="btn secondary" @tap="goBack">
          <text class="btn-text">取消</text>
        </view>
        <view class="btn primary" @tap="saveArticle" :class="{ disabled: !canSave, loading: isSaving }">
          <text v-if="isSaving" class="loading-icon">⏳</text>
          <text class="btn-text">{{ isSaving ? '保存中...' : '保存文章' }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import { useCategoryStore } from '@/stores/category';
import { createArticle } from '@/api/article';
import { uploadFile, generateCloudPath } from '@/services/cloudbase';

/**
 * 表单数据类型定义
 */
interface ArticleFormData {
  title: string;
  summary: string;
  content: string;
  categoryId: string;
  coverUrl: string;
  tags: string[];
}

/**
 * 表单数据
 */
const formData = reactive<ArticleFormData>({
  title: '',
  summary: '',
  content: '',
  categoryId: '',
  coverUrl: '',
  tags: [],
});

/**
 * 表单错误信息
 */
const errors = reactive<Partial<ArticleFormData>>({});

/**
 * 分类相关状态
 */
const categoryStore = useCategoryStore();
const selectedCategoryIndex = ref(-1);
const categoryOptions = ref<any[]>([]);

/**
 * 其他状态
 */
const isSaving = ref(false);
const isUploading = ref(false);

/**
 * 计算属性
 */
const selectedCategoryName = computed(() => {
  if (selectedCategoryIndex.value >= 0 && categoryOptions.value[selectedCategoryIndex.value]) {
    return categoryOptions.value[selectedCategoryIndex.value].name;
  }
  return '';
});

const canSave = computed(() => {
  return formData.title.trim() && formData.content.trim() && formData.categoryId && !isSaving.value;
});

/**
 * 页面挂载时初始化
 */
onMounted(async () => {
  await loadCategories();
});

/**
 * 加载分类数据
 */
const loadCategories = async () => {
  try {
    await categoryStore.load();
    categoryOptions.value = categoryStore.list;
  } catch (error) {
    console.error('加载分类失败:', error);
    uni.showToast({
      title: '加载分类失败',
      icon: 'error',
    });
  }
};

/**
 * 分类选择变化
 */
const onCategoryChange = (e: any) => {
  const index = e.detail.value;
  selectedCategoryIndex.value = index;
  if (categoryOptions.value[index]) {
    formData.categoryId = categoryOptions.value[index]._id;
    delete errors.categoryId;
  }
};

/**
 * 字段校验
 */
const validateField = (field: keyof ArticleFormData) => {
  delete errors[field];

  switch (field) {
    case 'title':
      if (!formData.title.trim()) {
        errors.title = '请输入文章标题';
      } else if (formData.title.length > 100) {
        errors.title = '标题不能超过100个字符';
      }
      break;
    case 'summary':
      if (formData.summary.length > 300) {
        errors.summary = '摘要不能超过300个字符';
      }
      break;
    case 'content':
      if (!formData.content.trim()) {
        errors.content = '请输入文章内容';
      }
      break;
    case 'categoryId':
      if (!formData.categoryId) {
        errors.categoryId = '请选择文章分类';
      }
      break;
  }
};

/**
 * 选择封面图片
 */
const chooseCover = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: async (res) => {
      const tempFilePath = res.tempFilePaths[0];
      await uploadCoverImage(tempFilePath);
    },
    fail: (error) => {
      console.error('选择图片失败:', error);
      uni.showToast({
        title: '选择图片失败',
        icon: 'error',
      });
    },
  });
};

/**
 * 上传封面图片到云存储
 */
const uploadCoverImage = async (filePath: string) => {
  isUploading.value = true;

  try {
    // 生成唯一的云存储路径
    const cloudPath = generateCloudPath('article-covers', 'jpg');

    // 上传到云存储
    const fileID = await uploadFile(filePath, cloudPath);

    // 更新表单数据
    formData.coverUrl = fileID;
    delete errors.coverUrl;

    uni.showToast({
      title: '图片上传成功',
      icon: 'success',
      duration: 1500,
    });
  } catch (error) {
    console.error('图片上传失败:', error);
    uni.showToast({
      title: '图片上传失败',
      icon: 'error',
    });
  } finally {
    isUploading.value = false;
  }
};

/**
 * 预览封面
 */
const previewCover = () => {
  uni.previewImage({
    urls: [formData.coverUrl],
  });
};

/**
 * 删除封面
 */
const removeCover = () => {
  formData.coverUrl = '';
};

/**
 * 添加标签
 */
const addTag = () => {
  uni.showModal({
    title: '添加标签',
    editable: true,
    placeholderText: '请输入标签名称',
    success: (res) => {
      if (res.confirm && res.content) {
        const tag = res.content.trim();
        if (tag && !formData.tags.includes(tag) && formData.tags.length < 5) {
          formData.tags.push(tag);
        } else if (formData.tags.includes(tag)) {
          uni.showToast({
            title: '标签已存在',
            icon: 'none',
          });
        } else if (formData.tags.length >= 5) {
          uni.showToast({
            title: '最多只能添加5个标签',
            icon: 'none',
          });
        }
      }
    },
  });
};

/**
 * 删除标签
 */
const removeTag = (index: number) => {
  formData.tags.splice(index, 1);
};

/**
 * 保存文章
 */
const saveArticle = async () => {
  if (!canSave.value) return;

  // 校验所有必填字段
  validateField('title');
  validateField('content');
  validateField('categoryId');

  // 检查是否有错误
  if (Object.keys(errors).length > 0) {
    uni.showToast({
      title: '请完善必填信息',
      icon: 'none',
    });
    return;
  }

  isSaving.value = true;

  try {
    const articleData = {
      ...formData,
      publishedAt: new Date().toISOString(),
    };

    const result = await createArticle(articleData);

    uni.showToast({
      title: '文章保存成功',
      icon: 'success',
    });

    // 延迟跳转，让用户看到成功提示
    setTimeout(() => {
      uni.navigateBack();
    }, 1500);
  } catch (error) {
    console.error('保存文章失败:', error);
    uni.showToast({
      title: '保存失败，请重试',
      icon: 'error',
    });
  } finally {
    isSaving.value = false;
  }
};

/**
 * 返回上一页
 */
const goBack = () => {
  uni.navigateBack();
};
</script>

<script lang="ts">
export default {};
</script>

<style scoped>
.add-article-page {
  height: 100vh;
  background-color: #f8f9fa;
  display: flex;
  flex-direction: column;
}

/* 表单容器 */
.form-container {
  flex: 1;
  padding: 0 32rpx;
}

.form-content {
  padding: 32rpx 0;
}

/* 表单区块 */
.form-section {
  margin-bottom: 48rpx;
}

.section-title {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.title-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #1a1a1a;
}

.required {
  color: #ff4757;
  font-size: 32rpx;
  margin-left: 8rpx;
}

/* 输入框样式 */
.form-input {
  width: 100%;
  padding: 24rpx;
  background-color: #fff;
  border: 2rpx solid #e9ecef;
  border-radius: 12rpx;
  font-size: 28rpx;
  color: #1a1a1a;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.title-input {
  height: 88rpx;
  line-height: 88rpx;
  padding: 0 24rpx;
}

.form-input:focus {
  border-color: #007aff;
  box-shadow: 0 0 0 4rpx rgba(0, 122, 255, 0.1);
}

.form-input.error {
  border-color: #ff4757;
  box-shadow: 0 0 0 4rpx rgba(255, 71, 87, 0.1);
}

.form-textarea {
  width: 100%;
  min-height: 200rpx;
  padding: 24rpx;
  background-color: #fff;
  border: 2rpx solid #e9ecef;
  border-radius: 12rpx;
  font-size: 28rpx;
  color: #1a1a1a;
  box-sizing: border-box;
  resize: none;
  transition: all 0.3s ease;
}

.summary-textarea {
  min-height: 160rpx;
}

.content-textarea {
  min-height: 400rpx;
}

.form-textarea:focus {
  border-color: #007aff;
  box-shadow: 0 0 0 4rpx rgba(0, 122, 255, 0.1);
}

.form-textarea.error {
  border-color: #ff4757;
  box-shadow: 0 0 0 4rpx rgba(255, 71, 87, 0.1);
}

/* 选择器样式 */
.picker-view {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx;
  background-color: #fff;
  border: 2rpx solid #e9ecef;
  border-radius: 12rpx;
  height: 88rpx;
  transition: all 0.3s ease;
}

.picker-view:active {
  border-color: #007aff;
  box-shadow: 0 0 0 4rpx rgba(0, 122, 255, 0.1);
}

.picker-view.error {
  border-color: #ff4757;
  box-shadow: 0 0 0 4rpx rgba(255, 71, 87, 0.1);
}

.picker-text {
  font-size: 28rpx;
  color: #1a1a1a;
}

.picker-arrow {
  font-size: 24rpx;
  color: #999;
  transform: rotate(90deg);
}

/* 封面上传 */
.cover-upload {
  width: 100%;
}

.cover-preview {
  position: relative;
  width: 100%;
  height: 300rpx;
  border-radius: 12rpx;
  overflow: hidden;
}

.cover-image {
  width: 100%;
  height: 100%;
}

.cover-actions {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
  padding: 24rpx;
}

.action-btn {
  flex: 1;
  padding: 12rpx 24rpx;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 8rpx;
  margin-right: 16rpx;
  text-align: center;
}

.action-btn.delete {
  background-color: rgba(255, 71, 87, 0.9);
}

.action-text {
  font-size: 24rpx;
  color: #1a1a1a;
}

.action-btn.delete .action-text {
  color: #fff;
}

.cover-upload-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300rpx;
  background-color: #fff;
  border: 2rpx dashed #e9ecef;
  border-radius: 12rpx;
  transition: all 0.3s ease;
}

.cover-upload-btn.uploading {
  background-color: #f8f9fa;
  border-color: #007aff;
  opacity: 0.8;
}

.upload-icon {
  font-size: 64rpx;
  margin-bottom: 16rpx;
}

.upload-text {
  font-size: 28rpx;
  color: #999;
}

/* 标签样式 */
.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.tag-item {
  display: flex;
  align-items: center;
  padding: 12rpx 20rpx;
  background-color: #007aff;
  border-radius: 20rpx;
}

.tag-text {
  font-size: 24rpx;
  color: #fff;
  margin-right: 8rpx;
}

.tag-remove {
  font-size: 28rpx;
  color: #fff;
  font-weight: bold;
}

.tag-add {
  padding: 12rpx 20rpx;
  background-color: #fff;
  border: 2rpx dashed #e9ecef;
  border-radius: 20rpx;
}

.tag-add-text {
  font-size: 24rpx;
  color: #999;
}

/* 输入框底部样式 */
.input-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8rpx;
  min-height: 32rpx;
}

/* 错误提示 */
.error-text {
  font-size: 24rpx;
  color: #ff4757;
  flex: 1;
}

/* 字符计数 */
.char-count {
  font-size: 24rpx;
  color: #999;
  text-align: right;
}

/* 底部操作栏 */
.bottom-actions {
  background-color: #fff;
  border-top: 1rpx solid #f0f0f0;
  padding: 24rpx 32rpx;
  flex-shrink: 0;
}

.action-buttons {
  display: flex;
  gap: 24rpx;
}

.btn {
  flex: 1;
  padding: 24rpx;
  border-radius: 12rpx;
  text-align: center;
  transition: all 0.3s ease;
}

.btn.secondary {
  background-color: #f8f9fa;
  border: 2rpx solid #e9ecef;
}

.btn.primary {
  background-color: #007aff;
}

.btn.disabled {
  background-color: #e9ecef;
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-text {
  font-size: 32rpx;
  font-weight: 600;
}

.btn.secondary .btn-text {
  color: #666;
}

.btn.primary .btn-text {
  color: #fff;
}

.btn.disabled .btn-text {
  color: #999;
}

.loading-icon {
  margin-right: 8rpx;
  font-size: 28rpx;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
