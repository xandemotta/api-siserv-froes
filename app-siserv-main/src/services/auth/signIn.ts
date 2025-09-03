import { httpClient } from '@/lib/axios/http-client'
import { ISignInDTO, ISignInResponse } from '@/types/entities/auth'
import { newAbortSignal } from '@/utils/helpers/abort-signal'

export async function signIn({ username, password }: ISignInDTO) {
    const { data } = await httpClient.post<ISignInResponse>(
        '/sign-in',
        {
            username,
            password,
        },
        { signal: newAbortSignal(35000) }
    )

    return data
}
