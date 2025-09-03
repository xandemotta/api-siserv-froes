import { httpClient } from '@/lib/axios/http-client'

export async function getAllSerialItens(getAllSerialItens: any) {
    console.log({ getAllSerialItens })
    const { data } = await httpClient.post(
        '/separacoes/serial/listarItens',
        getAllSerialItens
    )

    return data ?? []
}
