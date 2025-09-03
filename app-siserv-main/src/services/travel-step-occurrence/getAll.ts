import { AppDataSource } from '@/db/source'
import { TABVIAGEM_OCORRENCIA } from '@/db/tables/tabviagem_ocorrencia'
import { ITravelStepOccurrence } from '@/types/entities/travel'

type TravelStepOccurrenceResponse = ITravelStepOccurrence[]

export async function getAll(
    noviagem: number,
    id_company?: string,
    isThirdParty?: boolean
) {
    // if (isThirdParty) {
    const ocorrRepository = AppDataSource.getRepository(TABVIAGEM_OCORRENCIA)

    const occurrences = await ocorrRepository.find({
        where: {
            noviagem,
            id_company,
        },
    })

    return occurrences ?? []
    // }

    // const { data } = await httpClient.post<TravelStepOccurrenceResponse>(
    //     '/viagem/ocorrencia/listar',
    //     {
    //         noviagem,
    //     }
    // )

    // return data ?? []
}
