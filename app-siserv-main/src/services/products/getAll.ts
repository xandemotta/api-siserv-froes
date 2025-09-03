import { httpClient } from '@/lib/axios/http-client'

export async function getAll() {
    const { data } = await httpClient.get('/produtos/lista')

    return data ?? []
}
