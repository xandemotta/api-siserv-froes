import { httpClient } from '@/lib/axios/http-client'
import { IContainerAddress } from '@/types/entities/containers'

export async function address(container: IContainerAddress) {
    const { data } = await httpClient.post('/depot/enderecar', container)

    return data ?? []
}
