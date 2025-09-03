import { useQuery } from '@tanstack/react-query'

import { useThirdParty } from '@/contexts/third-party-context'
import { AppDataSource } from '@/db/source'
import { TABVIAGEM_ETAPA_RESP } from '@/db/tables/tabviagem_etapa_resp'
import { travelsStepResponseService } from '@/services/travel-step-response'
import { ITravel, ITravelStepResp } from '@/types/entities/travel'

export function useTravelStepResponse(travel: ITravel) {
    const { isThirdParty } = useThirdParty()

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/viagem/listarItensEtapaResp', travel?.noviagem],
        queryFn: () =>
            travelsStepResponseService.getAll(
                travel?.noviagem,
                travel?.id_company,
                isThirdParty
            ),
    })

    const saveStepResp = async (stepResp: ITravelStepResp) => {
        try {
            const travelStepsRepository =
                AppDataSource.getRepository(TABVIAGEM_ETAPA_RESP)
            const result: any = await travelStepsRepository.find({
                where: {
                    noviagem: stepResp?.noviagem,
                    id_company: stepResp?.id_company,
                },
            })

            if (result.length == 0 || !result[0]?.noviagem) {
                try {
                    let respToSave = stepResp

                    const newRespToSave = new TABVIAGEM_ETAPA_RESP()
                    Object.assign(newRespToSave, respToSave)

                    const saveResult =
                        await travelStepsRepository.save(newRespToSave)
                    console.log('saveStepResp: ', 'Step has been saved')
                    return saveResult
                } catch (error) {
                    console.log('saveStepResp: ', 'Failed.')
                    console.log(error)
                }
            }

            return result
            //  else {
            //     console.log('saveStep: ', 'Updating...')
            //     await updateStep(step)
            // }
        } catch (error) {
            console.log(error)
        }
    }

    return {
        stepResps: data ?? ([] as ITravelStepResp[] | any[]),
        refetchStepItensResp: refetch,
        isFetchingStepItensResp: isFetching,
        isErrorStepItensResp: isError,
        isLoadingStepItensResp: isLoading,

        saveStepResp,
    }
}
