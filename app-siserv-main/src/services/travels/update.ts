import { AppDataSource } from '@/db/source'
import { TABVIAGEM } from '@/db/tables/tabviagem'

export interface UpdateTravelParams {
    noviagem: number
    id_company: string
    situacao: number
    motivo: string
    isThirdParty?: boolean
}

export async function update({
    noviagem,
    id_company,
    situacao,
    motivo,
    isThirdParty,
}: UpdateTravelParams) {
    // if (isThirdParty) {
    const travelRepository = AppDataSource.getRepository(TABVIAGEM)
    let travelToUpdate = await travelRepository.findOneBy({
        noviagem,
        id_company,
    })

    travelToUpdate['app_situacao'] = situacao
    travelToUpdate['app_justif_cancelamento'] = motivo

    await travelRepository.save(travelToUpdate)
    return travelToUpdate
    // }

    // const { data } = await httpClient.post('/viagem/atualizar', {
    //     noviagem,
    //     situacao,
    //     motivo,
    // })

    // return data
}
