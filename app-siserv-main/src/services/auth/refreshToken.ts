import { httpClient } from '@/lib/axios/http-client';
import { ISignInResponse } from '@/types/entities/auth';

export async function refreshToken(refreshToken: string) {
  const { data } = await httpClient.post<ISignInResponse>('/refresh-token', {
    refreshToken,
  });

  return data;
}
