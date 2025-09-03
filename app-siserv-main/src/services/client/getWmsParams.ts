import { httpClient } from '@/lib/axios/http-client'

export async function getWmsParams(nocli: number) {
    const { data } = await httpClient.get('/wms/paramCliente', {
        params: { nocli },
    })

    return data ?? []
}
