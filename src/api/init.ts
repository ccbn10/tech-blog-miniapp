import { callFunction } from '@/services/cloudbase';

export async function initDatabase(): Promise<{
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}> {
  return callFunction<
    {},
    {
      success: boolean;
      message: string;
      data?: any;
      error?: string;
    }
  >({ name: 'init-database', data: {} });
}
