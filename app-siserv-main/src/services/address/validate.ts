import { httpClient } from '@/lib/axios/http-client'

export async function validate(address: any) {
    const { data } = await httpClient.post('/enderecos/verificar', address)

    return data ?? []
}
