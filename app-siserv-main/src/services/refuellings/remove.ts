import { AppDataSource } from '@/db/source'
import { TABABAST } from '@/db/tables/tababast'
import { showWarningMessage } from '@/lib/toast/toasts'
import { IRefuelling } from '@/types/entities/refuelling'

export async function remove(refuelling: IRefuelling) {

	const refuellingRepository = AppDataSource.getRepository(TABABAST)
	const refuellingToRemove = await refuellingRepository.findOneBy({
		noabast: refuelling?.noabast,
		id_company: refuelling?.id_company,
	})

	if (!refuellingToRemove) {
		showWarningMessage('Abastecimento não encontrado!')
		return
	}

	try {
		await AppDataSource.transaction(async (manager) => {
			await manager.remove(TABABAST, [refuellingToRemove])
		})

		console.log(
			`Abastecimento ${refuelling?.noabast}, ID ${refuelling?.id} removido com sucesso.`
		)

		return {
			noabast: refuelling?.noabast,
			id_company: refuelling?.id_company,
		}
	} catch (error) {
		console.error('Erro ao excluir abastecimento: ', error)
		showWarningMessage('Erro ao excluir a viagem, tente novamente.')
	}
}