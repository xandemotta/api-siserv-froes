import { httpClient } from '@/lib/axios/http-client'

export async function conclude(nosepara: number) {
    console.log('???')
    const { data } = await httpClient.post('/separacoes/concluirSeparacao', {
        nosepara,
    })

    console.log('at conclude', { data })

    return data ?? []
}
