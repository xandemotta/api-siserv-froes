import { httpClient } from '@/lib/axios/http-client'
import { IPallet } from '@/types/entities/pallets'

export async function address(pallet: IPallet) {
    const { data } = await httpClient.post('/pallets/enderecar', pallet)

    return data ?? []
}
