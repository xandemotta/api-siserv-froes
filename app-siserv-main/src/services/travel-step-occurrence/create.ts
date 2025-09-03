import { AppDataSource } from '@/db/source'
import { TABVIAGEM_OCORRENCIA } from '@/db/tables/tabviagem_ocorrencia'
import { ITravelStepOccurrence } from '@/types/entities/travel'

interface ITravelStepOccurrenceInsert extends ITravelStepOccurrence {
    noviagem: number
    id_company?: string
    id_user?: string
    id?: number
    id_ocorrencia?: number
    itemetapa: number
    data: string
    latitude: string
    longitude: string
    descricao?: string
    isThirdParty?: boolean
}

export async function create(stepOccurrence: ITravelStepOccurrenceInsert) {
    const { noviagem, isThirdParty } = stepOccurrence

    // if (isThirdParty) {
    delete stepOccurrence['isThirdParty']
    const ocorrRepository = AppDataSource.getRepository(TABVIAGEM_OCORRENCIA)

    const occurrenceToSave = new TABVIAGEM_OCORRENCIA()
    Object.assign(occurrenceToSave, stepOccurrence)

    const result = ocorrRepository.save(occurrenceToSave)

    return { noviagem }
    // }

    // const { data } = await httpClient.post(
    //     '/viagem/ocorrencia/inserir',
    //     stepOccurrence
    // )

    // return data ?? []
}
