import { httpClient } from '@/lib/axios/http-client'
import { ISeparation, ISeparationMov } from '@/types/entities/separations'

export async function revert(nosepara: number) {
    const { data } = await httpClient.post('/separacoes/reverterSeparacao', {
        nosepara,
    })

    return data ?? []
}
