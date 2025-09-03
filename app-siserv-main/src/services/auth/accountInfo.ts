import { httpClient } from '@/lib/axios/http-client'
import { siservHttpClient } from '@/lib/axios/siserv-http-client'
import { IAccountInfoResponse } from '@/types/entities/auth'
import { newAbortSignal } from '@/utils/helpers/abort-signal'

export async function accountInfo() {
    const { data } = await httpClient.get<IAccountInfoResponse>(
        '/account-info',
        { signal: newAbortSignal(10000) }
    )

    siservHttpClient.defaults.baseURL = data.user.company.apiUrl

    return data
}
