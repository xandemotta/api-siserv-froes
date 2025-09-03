import { AppDataSource } from '@/db/source'
import { TABVIAGEM_ETAPA_DESCR } from '@/db/tables/tabviagem_etapa_descr'

export async function getNames(id_company: string) {
    // if (isThirdParty) {
    const stepDescrRepository = AppDataSource.getRepository(
        TABVIAGEM_ETAPA_DESCR
    )
    const stepDescrs = await stepDescrRepository.find({
        where: {
            id_company,
        },
    })

    return stepDescrs ?? []
}
