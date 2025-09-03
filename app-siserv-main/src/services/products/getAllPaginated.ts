import { httpClient } from '@/lib/axios/http-client'

export async function getAllPaginated(
    qtde: number,
    pag: number,
    pendentes: string
) {
    const { data } = await httpClient.get('/produtos/listaPaginado', {
        params: { qtde, pag, pendentes },
    })

    return data ?? []
}
