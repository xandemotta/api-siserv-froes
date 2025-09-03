import { httpClient } from '@/lib/axios/http-client'

export async function conclude(noosmov: number) {
    const { data } = await httpClient.post('/checklist/concluir', {
        noosmov,
    })

    return data ?? []
}
