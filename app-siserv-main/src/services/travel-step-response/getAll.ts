import { AppDataSource } from '@/db/source'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { ITravelStepResp } from '@/types/entities/travel'

type TravelStepResponse = ITravelStepResp[]

export async function getAll(
    noviagem: number,
    id_company?: string,
    isThirdParty?: boolean
): Promise<TABVIAGEM_ETAPA_RESP[]> {
    // if (isThirdParty) {
    const stepRespRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA_RESP)
    const stepResps: TABVIAGEM_ETAPA_RESP[] = await stepRespRepository.find({
        where: {
            noviagem,
            id_company,
        },
    })

    return stepResps ?? []
    // }

    // const { data } = await httpClient.post<TravelStepResponse>(
    //     '/viagem/listarItensEtapaResp',
    //     {
    //         noviagem,
    //     }
    // )

    // return data ?? []
}
