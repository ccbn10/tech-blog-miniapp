import { callFunction } from '@/services/cloudbase';

export type UserProfile = {
  _id: string;
  openid: string;
  nickname?: string;
  avatarUrl?: string;
  roles?: string[];
};

export async function fetchUser(): Promise<UserProfile | null> {
  try {
    return await callFunction<undefined, UserProfile>({ name: 'user-profile' });
  } catch (e) {
    return null;
  }
}


