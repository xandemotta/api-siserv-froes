import { AppDataSource } from '@/db/source'
import { TABABAST } from '@/db/tables/tababast'
import { TABUSER } from '@/db/tables/tabuser'
import { IRefuelling } from '@/types/entities/refuelling'
import { Not } from 'typeorm'

export async function create(refuelling: IRefuelling) {

	const where = { access_token: Not(null) as unknown as string }
    const user = await AppDataSource.getRepository(TABUSER).findOne({
        where,
        order: {
            last_login: 'DESC',
        },
    })
	const refuellingsRepository = AppDataSource.getRepository(TABABAST)
	const result: any = await refuellingsRepository.find({
		where: {
			noabast: refuelling.noabast,
			id_company: refuelling.id_company
		},
	})

	if (result.lenght === 0 || !result[0]?.noviagem) {
		let refuellingToSave = refuelling
		refuellingToSave['id_user'] = user?.id_user

		const newRefuelling = new TABABAST()
		Object.assign(newRefuelling, refuellingToSave)

		const saveResult = await refuellingsRepository.save(newRefuelling)

		console.log('saveRefuelling: ', 'Success!', refuellingToSave?.id_user)

		return saveResult
	} else { 
		console.log('Abastecimento já existente');
		
	}
}