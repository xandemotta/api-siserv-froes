import { AppDataSource } from '@/db/source'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { formatDateToSQL } from '@/utils/formatters/format-date-time'

export interface IAdvanceStep {
    noviagem: number
    id_company?: string
    km: number
    latitude: string | undefined | null
    longitude: string | undefined | null
    isThirdParty?: boolean
}

export async function advance(advanceStep: IAdvanceStep) {
    const { noviagem, id_company, km, latitude, longitude, isThirdParty } =
        advanceStep

    const date = new Date()
    const currentDate = formatDateToSQL(date)

    // const request = {
    //     noviagem,
    //     data: currentDate,
    //     km,
    //     latitude,
    //     longitude,
    // }

    // if (isThirdParty) {
    const travelRepository = AppDataSource.getRepository(TABVIAGEM)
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

    if (
        stepResps?.every(
            (stepResp) =>
                stepResp.concluido == null || stepResp.concluido == 'F'
        )
    ) {
        let travelToUpdate = await travelRepository.findOneBy({
            noviagem,
            id_company,
        })

        travelToUpdate['app_situacao'] = 2
        await travelRepository.save(travelToUpdate)
    }

    let stepRespTipo = await stepRespRepository
        .createQueryBuilder('stepResp')
        .where('stepResp.noviagem = :noviagem', { noviagem })
        .andWhere('stepResp.id_company = :id_company', { id_company })
        .andWhere(
            '(stepResp.concluido IS NULL OR stepResp.concluido = :concluido)',
            { concluido: 'F' }
        )
        .orderBy({ 'stepResp.item': 'ASC' })
        .getOne()

    let stepRespItem = await stepRespRepository
        .createQueryBuilder('stepResp')
        .where('stepResp.noviagem = :noviagem', { noviagem })
        .andWhere('stepResp.id_company = :id_company', { id_company })
        .andWhere(
            '(stepResp.concluido IS NULL OR stepResp.concluido = :concluido)',
            { concluido: 'F' }
        )
        .orderBy({ 'stepResp.item': 'ASC' })
        .getOne()

    let stepRespToUpdate = await stepRespRepository
        .createQueryBuilder('stepResp')
        .where('stepResp.noviagem = :noviagem', { noviagem })
        .andWhere('stepResp.id_company = :id_company', { id_company })
        .andWhere(
            '(stepResp.concluido IS NULL OR stepResp.concluido = :concluido)',
            { concluido: 'F' }
        )
        .andWhere('stepResp.item = :item', { item: stepRespItem.item })
        .andWhere('stepResp.tipo = :tipo', { tipo: stepRespTipo.tipo })
        .getOne()

    if (!stepRespToUpdate) {
        showErrorMessage('Erro', 'Nenhuma etapa pendente para avançar')
        return null
    }

    const existingStep = await stepRepository.findOne({
        where: {
            sequencia: stepRespToUpdate.item,
            app_situacao: 1,
        },
    })

    if (!existingStep) {
        showErrorMessage(
            'Falha.',
            'A etapa ainda não está ativa. Ative-a antes de avançar.'
        )
        return null
    }

    stepRespToUpdate['concluido'] = 'T'
    stepRespToUpdate['data'] = new Date()
    stepRespToUpdate['km'] = km
    stepRespToUpdate['latitude'] = latitude
    stepRespToUpdate['longitude'] = longitude

    const result = await stepRespRepository.save(stepRespToUpdate)
    return result
    // }

    // const { data } = await httpClient.post('/viagem/etapa/avancar', request)

    // return data ?? {}
}
