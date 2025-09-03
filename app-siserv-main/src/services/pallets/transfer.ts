import { httpClient } from '@/lib/axios/http-client'
import { IPallet } from '@/types/entities/pallets'

export async function transfer(nopallet: number) {
    const { data } = await httpClient.post('/pallets/iniciarTransferencia', {
        nopallet,
    })

    return data ?? []
}
