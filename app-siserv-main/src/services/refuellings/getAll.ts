import { AppDataSource } from "@/db/source"
import { TABABAST } from "@/db/tables/tababast"
import { TABUSER } from "@/db/tables/tabuser"
import { Not } from "typeorm"

export async function getAll() {
	
	const where = { access_token: Not(null) as unknown as string }

	const user = await AppDataSource.getRepository(TABUSER).findOne({
		where,
		order: {
			last_login: 'DESC',
		},
	})

	const refuellingsRepository = AppDataSource.getRepository(TABABAST)
	const refuellings = await refuellingsRepository.find({
		where: {
			id_user: user?.id_user,
		}
	})

	const sortedRefuellings = refuellings.sort((a, b) => b.id - a.id)
	
	return sortedRefuellings ?? []
}