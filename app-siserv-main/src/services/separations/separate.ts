import { httpClient } from '@/lib/axios/http-client'
import { ISeparationMovItem } from '@/types/entities/separations'

export async function separate(separationMovItem: ISeparationMovItem) {
    console.log({ separationMovItem })
    const { data } = await httpClient.post(
        '/separacoes/separarItensSeparacao',
        separationMovItem
    )

    return data ?? []
}
