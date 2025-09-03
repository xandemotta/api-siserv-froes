import { httpClient } from '@/lib/axios/http-client'
import { IProductUpdate } from '@/types/entities/product'

export async function update(product: IProductUpdate) {
    const { data } = await httpClient.post('/produtos/atualizar', product)

    return data ?? []
}
