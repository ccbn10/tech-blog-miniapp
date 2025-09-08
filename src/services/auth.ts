import { callFunction } from './cloudbase';

export type LoginResult = {
  userId: string;
  openid: string;
  nickname?: string;
  avatarUrl?: string;
  roles?: string[];
};

export async function login(): Promise<LoginResult> {
  // 通过云函数 user-login 获取/创建用户
  const res = await callFunction<undefined, LoginResult>({ name: 'user-login' });
  return res;
}

export async function getUserProfile(): Promise<LoginResult | null> {
  try {
    const res = await callFunction<undefined, LoginResult>({ name: 'user-profile' });
    return res;
  } catch (e) {
    return null;
  }
}


