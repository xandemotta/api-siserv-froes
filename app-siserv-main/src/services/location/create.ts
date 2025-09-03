import { useAuth } from '@/hooks/useAuth'
import { httpClient } from '@/lib/axios/http-client'

export interface ILocation {
    nogps?: number
    placa: string | undefined
    latitude: string
    longitude: string
    dataposicao: string
    datareg: string
    cidade: string
    uf: string
    rua: string
}

export async function create(location: ILocation) {
    const { data } = await httpClient.post(
        '/frota/localizacao/inserir',
        location
    )

    return data ?? []
}
