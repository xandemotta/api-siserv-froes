import { AppDataSource } from '@/db/source'
import { TABCOMPROVANTE } from '@/db/tables/tabcomprovante'
import { TABFOLLOW_APP } from '@/db/tables/tabfollow_app'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { TABVIAGEM_COMPR } from '@/db/tables/tabviagem_compr'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { TABVIAGEM_OCORRENCIA } from '@/db/tables/tabviagem_ocorrencia'
import { showWarningMessage } from '@/lib/toast/toasts'
import { ITravel } from '@/types/entities/travel'

export async function remove(travel: ITravel, isThirdParty: boolean) {
    // if (isThirdParty) {
    const travelRepository = AppDataSource.getRepository(TABVIAGEM)
    const travelToRemove = await travelRepository.findOneBy({
        noviagem: travel?.noviagem,
        id_company: travel?.id_company,
    })

    if (!travelToRemove) {
        showWarningMessage(`Viagem não encontrada!`)
        return
    }

    // if (travelToRemove?.app_situacao > 1) {
    //     showWarningMessage(
    //         `Viagem ${travelToRemove?.noviagem}, ID: ${travelToRemove?.id} já em andamento, não é possível remover.`
    //     )
    //     return
    // }

    try {
        await AppDataSource.transaction(async (manager) => {
            const steps = await manager.find(TABVIAGEM_ETAPA, {
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })
            const stepResps = await manager.find(TABVIAGEM_ETAPA_RESP, {
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })
            const stepReceipts = await manager.find(TABVIAGEM_COMPR, {
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })
            const occurrences = await manager.find(TABVIAGEM_OCORRENCIA, {
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })
            const receipts = await manager.find(TABCOMPROVANTE, {
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })
            const follows = await manager.find(TABFOLLOW_APP, {
                where: {
                    noviagem: travel?.noviagem,
                    id_company: travel?.id_company,
                },
            })

            // Remover as entidades
            await manager.remove(TABVIAGEM_ETAPA, steps)
            await manager.remove(TABVIAGEM_ETAPA_RESP, stepResps)
            await manager.remove(TABVIAGEM_OCORRENCIA, occurrences)
            await manager.remove(TABVIAGEM_COMPR, stepReceipts)
            await manager.remove(TABCOMPROVANTE, receipts)
            await manager.remove(TABFOLLOW_APP, follows)

            // Remover a viagem
            await manager.remove(TABVIAGEM, [travelToRemove])
        })

        console.log(
            `Viagem ${travel?.noviagem}, ID ${travel?.id} removida com sucesso!`
        )

        return {
            noviagem: travel?.noviagem,
            id_company: travel?.id_company,
        }
    } catch (error) {
        console.error('Erro ao excluir viagem:', error)
        showWarningMessage('Erro ao excluir a viagem, tente novamente.')
    }
    // }

    // return null
}
