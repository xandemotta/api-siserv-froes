import { httpClient } from '@/lib/axios/http-client'

export async function getVolumes(noosmovtransp: number, noosmov: number) {
    const { data } = await httpClient.post('/romaneios/volumes/listar', {
        noosmovtransp,
        noosmov,
    })

    return data ?? []
}
