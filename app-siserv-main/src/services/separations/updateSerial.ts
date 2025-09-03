import { httpClient } from '@/lib/axios/http-client'

export async function updateSerial(updateSerial: any) {
    console.log({ updateSerial })
    const { data } = await httpClient.post(
        '/separacoes/serial/utilizar',
        updateSerial
    )

    return data ?? []
}
