import { useAuth } from '@/hooks/useAuth'
import { httpClient } from '@/lib/axios/http-client'
import { IPallet } from '@/types/entities/pallets'

export async function getAllTransfers() {
    const { data } = await httpClient.get<IPallet[]>(
        '/pallets/listaTransferencias'
    )

    return data ?? []
}
