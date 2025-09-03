import { httpClient } from '@/lib/axios/http-client'

export async function insertSerialItens(insertSerialItens: any) {
    const { data } = await httpClient.post(
        '/separacoes/serial/inserirItens',
        insertSerialItens
    )

    return data ?? []
}
