import { httpClient } from '@/lib/axios/http-client'
import { ITire } from '@/types/entities/tires'

type TiresResponse = ITire[]

export async function getAll(plate: string) {
    const { data } = await httpClient.post<TiresResponse>(
        '/frota/listarPneus',
        {
            placa: plate,
        }
    )

    return data
}
