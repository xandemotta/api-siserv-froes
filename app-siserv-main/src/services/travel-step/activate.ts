import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { httpClient } from '@/lib/axios/http-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'

export interface IActivateStep {
    noviagem: number
    id_company?: string
    sequencia: number
    isThirdParty?: boolean
}

export async function activate({
    noviagem,
    sequencia,
    id_company,
    isThirdParty,
}: IActivateStep) {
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
        showSuccessMessage(
            'Respostas das etapas já concluidas. Não é possivel ativar'
        )
        return
    }

    let stepToUpdate = await stepRepository.findOneBy({
        noviagem,
        id_company,
        sequencia,
    })

    stepToUpdate['app_situacao'] = 1
    const newStepToUpdate = new TABVIAGEM_ETAPA()
    Object.assign(newStepToUpdate, stepToUpdate)

    const result = stepRepository.save(newStepToUpdate)

    return result
    // }

    // console.log({ noviagem, sequencia })

    // const { data } = await httpClient.post('/viagem/etapa/ativar', {
    //     noviagem,
    //     sequencia,
    // })

    // return data
}
