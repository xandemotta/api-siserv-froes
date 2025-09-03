import { AppDataSource } from '@/db/source'
import { TABVIAGEM_COMPR } from '@/db/tables/tabviagem_compr'

export async function getAll(
    noviagem: number,
    id_company?: string,
    isThirdParty?: boolean
) {
    // if (isThirdParty) {
    const stepReceiptsRepository = AppDataSource.getRepository(TABVIAGEM_COMPR)

    const stepReceipts = stepReceiptsRepository.find({
        where: {
            noviagem,
            id_company,
        },
    })

    return stepReceipts ?? []
    // }

    // const request = {
    //     noviagem,
    // }

    // const { data } = await httpClient.post(
    //     '/viagem/comprovante/listar',
    //     request,
    //     { signal: newAbortSignal(10000) }
    // )

    // return data ?? []
}
