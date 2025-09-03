import { httpClient } from '@/lib/axios/http-client'
import { IPallet } from '@/types/entities/pallets'

export async function get(nopallet: number) {
    const { data } = await httpClient.post<IPallet[]>('/pallets/consulta', {
        nopallet,
    })

    return data ?? []
}
