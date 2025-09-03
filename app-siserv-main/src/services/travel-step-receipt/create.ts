import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM_COMPR } from '@/db/tables/tabviagem_compr'
import { Not } from 'typeorm'

interface IImages {
    imagem: string
    filename: string
    noviagem: number
}

export interface IInsertTravelStepListReceipt {
    noviagem: number
    id_company?: string
    itemetapa: number
    recebedor: string
    imagens: IImages[]
    compr_entrega: string
    isThirdParty?: boolean
}

export async function create(stepItemReceipt: IInsertTravelStepListReceipt) {
    const {
        noviagem,
        id_company,
        itemetapa,
        recebedor,
        imagens,
        compr_entrega,
        isThirdParty,
    } = stepItemReceipt

    // if (isThirdParty) {
    const stepReceiptsRepository = AppDataSource.getRepository(TABVIAGEM_COMPR)
    const insertResults = []

    for (const imagem of imagens) {
        const maxIdResult = await stepReceiptsRepository
            .createQueryBuilder('tabviagem_compr')
            .select('COALESCE(MAX(tabviagem_compr.id), 0) + 1', 'maxId')
            .getRawOne()

        const newId = maxIdResult.maxId

        const where = isThirdParty
            ? { third_party: true }
            : { access_token: Not(null) as unknown as string }
        const user = await AppDataSource.getRepository(TABUSER).findOne({
            where,
            order: {
                last_login: 'DESC',
            },
        })

        const newRecord = await stepReceiptsRepository.create({
            noviagem,
            id_company,
            id_user: user?.id_user,
            id: newId,
            itemetapa,
            recebedor: recebedor || null,
            imagem: imagem.imagem,
            compr_entrega: compr_entrega || 'F',
        })

        const result = await stepReceiptsRepository.save(newRecord)
        insertResults.push(result)
    }

    return insertResults
    // }

    // const request = {
    //     noviagem,
    //     itemetapa,
    //     recebedor,
    //     imagens,
    //     compr_entrega,
    // }

    // const { data } = await httpClient.post(
    //     '/viagem/comprovante/inserirLista',
    //     request,
    //     { signal: newAbortSignal(10000) }
    // )

    // return data ?? []
}
