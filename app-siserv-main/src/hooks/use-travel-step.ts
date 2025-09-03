import { useQuery } from '@tanstack/react-query'

import { useThirdParty } from '@/contexts/third-party-context'
import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM_ETAPA } from '@/db/tables/tabviagem_etapa'
import { travelsStepService } from '@/services/travel-step'
import { ITravel, ITravelStep } from '@/types/entities/travel'
import { Not } from 'typeorm'

export function useTravelStep(travel: ITravel) {
    const { isThirdParty } = useThirdParty()

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/viagem/listarItensEtapa', travel?.noviagem],
        queryFn: () =>
            travelsStepService.getAll(
                travel?.noviagem,
                travel?.id_company,
                isThirdParty
            ),
    })

    const saveStep = async (step: ITravelStep) => {
        try {
            const where = isThirdParty
                ? { third_party: true }
                : { access_token: Not(null) as unknown as string }
            const user = await AppDataSource.getRepository(TABUSER).findOne({
                where,
                order: {
                    last_login: 'DESC',
                },
            })
            const travelStepsRepository =
                AppDataSource.getRepository(TABVIAGEM_ETAPA)
            const result: any = await travelStepsRepository.find({
                where: {
                    noviagem: step?.noviagem,
                    id_company: step?.id_company,
                },
            })

            if (result.length == 0 || !result[0]?.noviagem) {
                try {
                    let stepToSave = step
                    stepToSave['id_user'] = user?.id_user

                    const newStep = new TABVIAGEM_ETAPA()
                    Object.assign(newStep, stepToSave)

                    const saveResult = await travelStepsRepository.save(newStep)
                    console.log('saveStep: ', 'Step has been saved')
                    return saveResult
                } catch (error) {
                    console.log('saveStep: ', 'Failed.')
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

    const updateStep = async (step: ITravelStep) => {
        try {
            const stepsRepository = AppDataSource.getRepository(TABVIAGEM_ETAPA)
            await stepsRepository.update(
                { noviagem: step?.noviagem, id_company: step?.id_company },
                step
            )

            console.log('updateTravel', 'Travel has been updated')
        } catch (error) {
            console.log(error)
        }
    }

    return {
        steps: data ?? ([] as ITravelStep[] | any[]),
        refetchSteps: refetch,
        isFetchingSteps: isFetching,
        isErrorSteps: isError,
        isLoadingSteps: isLoading,
        saveStep,
        updateStep,
    }
}
