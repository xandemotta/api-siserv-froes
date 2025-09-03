import { httpClient } from '@/lib/axios/http-client'
import { IPackingUpdate } from '@/types/entities/packing'

export async function update(updatePacking: IPackingUpdate) {
    const { data } = await httpClient.post(
        '/romaneios/atualizar',
        updatePacking
    )

    return data ?? []
}
