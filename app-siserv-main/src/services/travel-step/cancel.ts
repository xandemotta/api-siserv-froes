import { AppDataSource } from '@/db/source'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'

export interface ICancelStepParams {
    noviagem: number
    id_company?: string
    sequencia: number
    cancelar_motivo?: string
    cancelar_data?: string
    isThirdParty?: boolean
}

export async function cancel({
    noviagem,
    id_company,
    sequencia,
    cancelar_motivo,
    cancelar_data,
    isThirdParty,
}: ICancelStepParams) {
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
            // itemetapa: sequencia,
            item: sequencia,
        },
    })

    if (stepResps?.every((stepResp) => stepResp.concluido == 'T')) {
        showWarningMessage(
            'Respostas das etapas já concluidas. Não é possivel cancelar'
        )
        return null
    }

    let stepToUpdate = await stepRepository.findOneBy({
        noviagem,
        id_company,
        sequencia,
    })
    stepToUpdate['cancelar'] = 'T'
    stepToUpdate['cancelar_motivo'] = cancelar_motivo
    stepToUpdate['cancelar_data'] = new Date()

    await stepRepository.save(stepToUpdate)

    let stepRespsToUpdate = await stepRespRepository.find({
        where: {
            noviagem,
            id_company,
            itemetapa: sequencia,
        },
    })
    stepRespsToUpdate.forEach((stepResp) => {
        stepResp['concluido'] = 'T'
    })
    await stepRespRepository.save(stepRespsToUpdate)
    return { noviagem }
    // }

    // const { data } = await httpClient.post('/viagem/etapa/cancelar', {
    //     noviagem,
    //     sequencia,
    //     cancelar_motivo: cancelar_motivo ? cancelar_motivo : null,
    //     cancelar_data: cancelar_data ? cancelar_data : null,
    // })

    // return data
}
