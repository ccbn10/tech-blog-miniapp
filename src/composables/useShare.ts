export function useShare(options?: { title?: string; path?: string; imageUrl?: string }) {
  // 小程序分享钩子
  // 在页面中使用 onShareAppMessage(() => ({ ... }))
  const getShareInfo = () => ({
    title: options?.title || '技术博客',
    path: options?.path || '/pages/index/index',
    imageUrl: options?.imageUrl,
  });
  return { getShareInfo };
}


