import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { ITravelStep } from '@/types/entities/travel'
import { Not } from 'typeorm'

export async function create(step: ITravelStep, isThirdParty: boolean) {
    const where = isThirdParty
        ? { third_party: true }
        : { access_token: Not(null) as unknown as string }
    const user = await AppDataSource.getRepository(TABUSER).findOne({
        where,
        order: {
            last_login: 'DESC',
        },
    })
    const travelStepsRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA)
    const result: any = await travelStepsRepository.find({
        where: {
            noviagem: step?.noviagem,
            id_company: step?.id_company,
        },
    })

    if (result.length == 0 || !result[0]?.noviagem) {
        let stepToSave = step
        stepToSave['id_user'] = user?.id_user

        const newStep = new TABVIAGEM_ETAPA()
        Object.assign(newStep, stepToSave)

        const saveResult = await travelStepsRepository.save(newStep)
        console.log('saveStep: ', 'Step has been saved')
        return saveResult
    }

    return result
}
