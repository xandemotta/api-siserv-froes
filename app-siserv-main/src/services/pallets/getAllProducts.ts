import { useAuth } from '@/hooks/useAuth'
import { httpClient } from '@/lib/axios/http-client'
import { IPallet } from '@/types/entities/pallets'

export async function getAllProducts(nopallet: number) {
    const { data } = await httpClient.get('/pallets/listaProdutos', {
        params: { nopallet },
    })

    return data ?? []
}
