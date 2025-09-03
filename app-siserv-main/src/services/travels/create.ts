import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { ITravel } from '@/types/entities/travel'
import { Not } from 'typeorm'

export async function create(travel: ITravel, isThirdParty: boolean) {
    const where = isThirdParty
        ? { third_party: true }
        : { access_token: Not(null) as unknown as string }
    const user = await AppDataSource.getRepository(TABUSER).findOne({
        where,
        order: {
            last_login: 'DESC',
        },
    })
    const travelsRepository = AppDataSource.getRepository(TABVIAGEM)
    const result: any = await travelsRepository.find({
        where: {
            noviagem: travel.noviagem,
            id_company: travel.id_company,
        },
    })

    if (result.length == 0 || !result[0]?.noviagem) {
        let travelToSave = travel
        travelToSave['id_user'] = user?.id_user

        const newTravel = new TABVIAGEM()
        Object.assign(newTravel, travelToSave)

        const saveResult = await travelsRepository.save(newTravel)

        console.log('saveTravel: ', 'Success!', travelToSave?.noviagem)

        return saveResult
    } else {
        console.log('Viagem ja existente')
    }

    return result
}
