declare module '@dcloudio/uni-app' {
  export * from '@dcloudio/types';
  export function onLaunch(cb: () => void): void;
  export function onShow(cb: () => void): void;
  export function onHide(cb: () => void): void;
}
