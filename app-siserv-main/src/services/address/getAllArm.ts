import { httpClient } from '@/lib/axios/http-client'
import { IWarehouse } from '@/types/entities/address'

export async function getAllArm() {
    const { data } = await httpClient.get<IWarehouse[]>(
        '/enderecos/listaArmazens'
    )

    return data ?? []
}
