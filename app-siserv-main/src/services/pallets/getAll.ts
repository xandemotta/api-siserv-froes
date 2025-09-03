import { useAuth } from '@/hooks/useAuth'
import { httpClient } from '@/lib/axios/http-client'
import { IPallet } from '@/types/entities/pallets'

export async function getAll(noosmov?: number) {
    const { data } = await httpClient.get<IPallet[]>('/pallets/lista', {
        params: { noosmov },
    })

    return data ?? []
}
