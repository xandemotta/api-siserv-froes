import { AppDataSource } from '@/db/source'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'

export interface IRedeliveryStepRespParams {
    noviagem: number
    id_company?: string
    sequencia: number
    reentrega_motivo: string
    reentrega_data: string
    isThirdParty: boolean
}

export async function redelivery({
    noviagem,
    id_company,
    sequencia,
    reentrega_motivo,
    reentrega_data,
    isThirdParty,
}: IRedeliveryStepRespParams) {
    // if (isThirdParty) {
    const stepRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA)
    const stepRespRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA_RESP)

    const steps = await stepRepository.find({
        where: {
            noviagem,
            id_company,
        },
    })

    if (steps?.length == 0 || !steps) {
        showErrorMessage(
            'Erro',
            'Etapas não geradas para essa viagem. Por favor solicite a geração das etapas.'
        )
        return null
    }

    const stepResps = await stepRespRepository.find({
        where: {
            noviagem,
            id_company,
        },
    })

    if (stepResps?.every((stepResp) => stepResp.concluido == 'T')) {
        showSuccessMessage('Etapas já concluidas.')
        return
    }

    let stepToUpdate = await stepRepository.findOneBy({
        noviagem,
        id_company,
        sequencia,
    })
    stepToUpdate['reentrega'] = 'T'
    stepToUpdate['reentrega_motivo'] = reentrega_motivo
    stepToUpdate['reentrega_data'] = new Date()

    await stepRepository.save(stepToUpdate)

    let stepRespsToUpdate = await stepRespRepository.find({
        where: {
            noviagem,
            id_company,
            itemetapa: sequencia,
        },
    })
    stepRespsToUpdate.forEach((stepResp) => {
        stepResp['concluido'] = null
    })
    await stepRespRepository.save(stepRespsToUpdate)
    return { noviagem }
    // }

    // const { data } = await httpClient.post('/viagem/etapa/reiniciar', {
    //     noviagem,
    //     sequencia,
    //     reentrega_motivo,
    //     reentrega_data,
    // })

    // return data
}
