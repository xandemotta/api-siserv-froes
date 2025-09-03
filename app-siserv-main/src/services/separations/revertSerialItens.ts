import { httpClient } from '@/lib/axios/http-client'

export async function revertSerialItens(revertSerialItens: any) {
    console.log(JSON.stringify(revertSerialItens, null, 2))
    const { data } = await httpClient.post(
        '/separacoes/serial/reverterItens',
        revertSerialItens
    )

    return data ?? []
}
