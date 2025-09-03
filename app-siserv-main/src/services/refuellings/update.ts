import { AppDataSource } from '@/db/source'
import { TABABAST } from '@/db/tables/tababast'

export interface UpdateRefuellingParams {
	noabast: number
	id_company: string
	situacao: number
	motivo: string
	nocli_posto: number
	nf: number
	chavenfe: string
	km: number
	qtde: number
	vlrunit: number
	vlrtotal: number
	nopro_abast: number
	obs: string
}

export async function update({
	noabast,
	id_company,
	situacao,
	motivo,
	nocli_posto,
	nf,
	chavenfe,
	km,
	qtde,
	vlrunit,
	vlrtotal,
	nopro_abast,
	obs,
}: UpdateRefuellingParams) {
	const refuellingsRepository = AppDataSource.getRepository(TABABAST)
	let refuellingToUpdate = await refuellingsRepository.findOneBy({
		noabast,
		id_company,
	})

	refuellingToUpdate['app_situacao'] = situacao
	refuellingToUpdate['app_justif_cancelamento'] = motivo
	refuellingToUpdate['nocli_posto'] = nocli_posto
	refuellingToUpdate['nf'] = nf
	refuellingToUpdate['chavenfe'] = chavenfe
	refuellingToUpdate['km'] = km
	refuellingToUpdate['qtde'] = qtde
	refuellingToUpdate['vlrunit'] = vlrunit
	refuellingToUpdate['vlrtotal'] = vlrtotal
	refuellingToUpdate['nopro_abast'] = nopro_abast
	refuellingToUpdate['obs'] = obs

	await refuellingsRepository.save(refuellingToUpdate)
	return refuellingToUpdate
}