import { httpClient } from '@/lib/axios/http-client'
import { ISeparation } from '@/types/entities/separations'

export async function getAll(noseparador?: number) {
    const { data } = await httpClient.get<ISeparation[]>('/separacoes/lista', {
        params: { noseparador },
    })

    return data ?? []
}
