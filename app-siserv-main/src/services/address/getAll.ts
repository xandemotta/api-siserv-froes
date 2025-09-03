import { httpClient } from '@/lib/axios/http-client'
import { IAddress } from '@/types/entities/address'

export async function getAll(noarm?: number) {
    console.log({ noarm })
    const { data } = await httpClient.post<IAddress[]>('/enderecos/lista', {
        noarm,
    })

    return data ?? []
}
