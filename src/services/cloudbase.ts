export type CloudCallFunctionParams<T = any> = {
  name: string;
  data?: T;
};

export async function callFunction<TReq = any, TRes = any>(params: CloudCallFunctionParams<TReq>): Promise<TRes> {
  if (!params || !params.name) throw new Error('callFunction: name is required');
  // #ifdef MP-WEIXIN
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    wx.cloud.callFunction({
      name: params.name,
      data: params.data || {},
      success: (res: any) => resolve(res.result as TRes),
      fail: (err: any) => reject(err),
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
    env: envId || 'your-env-id',
    traceUser: true,
  });
  // #endif
}
