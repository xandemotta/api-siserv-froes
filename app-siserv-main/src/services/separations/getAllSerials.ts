import { httpClient } from '@/lib/axios/http-client'

export async function getAllSerial(getAllSerial: any) {
    const { data } = await httpClient.post(
        '/separacoes/serial/listar',
        getAllSerial
    )

    return data ?? []
}
