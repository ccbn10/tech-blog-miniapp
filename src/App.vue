<!--
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-05 17:41:50
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-08 15:37:44
 * @FilePath: \tech-blog-miniapp\src\App.vue
 * @Description: 
-->
<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app';
import { initCloud } from '@/services/cloudbase';
onLaunch(() => {
  console.log('App Launch');
  // 初始化云开发（小程序端）
  try {
    initCloud('cloud1-7gys7k1g1fa559ca');
  } catch (e) {
    /* 非小程序端忽略 */
  }
});
onShow(() => {
  console.log('App Show');
});
onHide(() => {
  console.log('App Hide');
});
</script>

<!-- 引入uView基础样式 -->
<style lang="scss">
/* 注意要写在第一行，同时给style标签加入lang="scss"属性 */
@import 'uview-plus/index.scss';
</style>
