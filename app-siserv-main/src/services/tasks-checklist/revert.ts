import { httpClient } from '@/lib/axios/http-client'

export async function revert(noosmov: number) {
    const { data } = await httpClient.post('/checklist/reverter', {
        noosmov,
    })

    return data ?? []
}
