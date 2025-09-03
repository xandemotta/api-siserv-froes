import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { ITravel } from '@/types/entities/travel'
import { Not } from 'typeorm'

export async function accept(travel: ITravel, isThirdParty?: boolean) {
    const travelRepository = AppDataSource.getRepository(TABVIAGEM)
    const stepRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA)
    const stepRespRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA_RESP)
    const where = isThirdParty
        ? { third_party: true }
        : { access_token: Not(null) as unknown as string }
    const user = await AppDataSource.getRepository(TABUSER).findOne({
        where,
        order: {
            last_login: 'DESC',
        },
    })

    let travelToUpdate = await travelRepository.findOneBy({
        noviagem: travel?.noviagem,
        id_company: travel?.id_company,
    })

    travelToUpdate['app_situacao'] = 1

    const steps = await stepRepository.find({
        where: {
            noviagem: travel?.noviagem,
            id_company: travel?.id_company,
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
            noviagem: travel?.noviagem,
            id_company: travel?.id_company,
        },
    })

    if (stepResps?.length >= 4) {
        await travelRepository.update(
            {
                noviagem: travel?.noviagem,
                id_company: travel?.id_company,
            },
            { app_situacao: 1 }
        )
        showSuccessMessage(
            'Respostas das etapas já estão ativas ou concluidas.'
        )
        return { ...travel }
    }

    for (let step in steps) {
        for (let tipo = 0; tipo <= 3; tipo++) {
            let newResp = {
                id_user: user?.id_user,
                id_company: travel?.id_company,
                noviagem: travel?.noviagem,
                itemetapa: steps[step].item,
                item: steps[step].sequencia,
                tipo,
                data: null,
                km: null,
            }

            const newRespToSave = new TABVIAGEM_ETAPA_RESP()
            Object.assign(newRespToSave, newResp)

            await stepRespRepository.save(newRespToSave)
        }
    }

    await travelRepository.save(travelToUpdate)
    return { ...travelToUpdate }
}
