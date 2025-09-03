import { AppDataSource } from '@/db/source'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { ITravelStep } from '@/types/entities/travel'

type TravelStepResponse = ITravelStep[]

export async function getAll(
    noviagem: number,
    id_company?: string,
    isThirdParty?: boolean
) {
    const stepRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA)
    const steps = await stepRepository.find({
        where: { noviagem: noviagem, id_company: id_company },
    })

    return steps ?? []
}
