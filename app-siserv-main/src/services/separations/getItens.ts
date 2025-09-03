import { httpClient } from '@/lib/axios/http-client'
import { ISeparation, ISeparationMov } from '@/types/entities/separations'

export async function getItens(nosepara: number) {
    const { data } = await httpClient.post<ISeparationMov[]>(
        '/separacoes/consulta',
        { nosepara }
    )

    return data ?? []
}
