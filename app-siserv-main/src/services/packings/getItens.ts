import { httpClient } from '@/lib/axios/http-client'

export async function getItens(noosmovtransp: number) {
    const { data } = await httpClient.post('/romaneios/tarefa', {
        noosmovtransp,
    })

    return data ?? []
}
