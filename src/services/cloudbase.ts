/*
 * @Author: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @Date: 2025-09-08 14:56:55
 * @LastEditors: zhangfulin.ex zhangfulin.ex@hx-partners.com
 * @LastEditTime: 2025-09-09 10:20:02
 * @FilePath: \tech-blog-miniapp\src\services\cloudbase.ts
 * @Description:
 */
export type CloudCallFunctionParams<T = any> = {
  name: string;
  data?: T;
};

export async function callFunction<TReq = any, TRes = any>(params: CloudCallFunctionParams<TReq>): Promise<TRes> {
  if (!params || !params.name) throw new Error('callFunction: name is required');
  // #ifdef MP-WEIXIN
  console.log('调用云函数:', params.name, '参数:', params.data);
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    wx.cloud.callFunction({
      name: params.name,
      data: params.data || {},
      success: (res: any) => {
        console.log('云函数调用成功:', params.name, '返回:', res);
        resolve(res.result as TRes);
      },
      fail: (err: any) => {
        console.error('云函数调用失败:', params.name, '错误:', err);
        reject(err);
      },
    });
  });
  // #endif

  // #ifndef MP-WEIXIN
  // 非小程序平台：给出模拟提示
  return Promise.reject(new Error('wx.cloud 仅在小程序端可用，请在真机/开发者工具中运行'));
  // #endif
}

export function initCloud(envId?: string): void {
  // #ifdef MP-WEIXIN
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  wx.cloud.init({
    env: envId || 'cloud1-7gys7k1g1fa559ca',
    traceUser: true,
  });
  console.log('云开发初始化完成，环境ID:', envId || 'cloud1-7gys7k1g1fa559ca');
  // #endif
}

/**
 * 上传文件到云存储
 * @param filePath 本地文件路径
 * @param cloudPath 云存储路径
 * @returns Promise<string> 返回云存储文件ID
 */
export async function uploadFile(filePath: string, cloudPath: string): Promise<string> {
  // #ifdef MP-WEIXIN
  console.log('上传文件到云存储:', filePath, '->', cloudPath);
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    wx.cloud.uploadFile({
      cloudPath,
      filePath,
      success: (res: any) => {
        console.log('文件上传成功:', res);
        resolve(res.fileID);
      },
      fail: (err: any) => {
        console.error('文件上传失败:', err);
        reject(err);
      },
    });
  });
  // #endif

  // #ifndef MP-WEIXIN
  // 非小程序平台：给出模拟提示
  return Promise.reject(new Error('wx.cloud.uploadFile 仅在小程序端可用，请在真机/开发者工具中运行'));
  // #endif
}

/**
 * 生成唯一的云存储路径
 * @param prefix 路径前缀
 * @param extension 文件扩展名
 * @returns 云存储路径
 */
export function generateCloudPath(prefix: string = 'uploads', extension: string = 'jpg'): string {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 8);
  return `${prefix}/${timestamp}_${randomStr}.${extension}`;
}
