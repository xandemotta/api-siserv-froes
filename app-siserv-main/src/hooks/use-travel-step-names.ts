import { useQuery } from '@tanstack/react-query'

import { useThirdParty } from '@/contexts/third-party-context'
import { AppDataSource } from '@/db/source'
import { TABUSER } from '@/db/tables/tabuser'
import { TABVIAGEM_ETAPA_DESCR } from '@/db/tables/tabviagem_etapa_descr'
import { travelsStepResponseService } from '@/services/travel-step-response'
import { Not } from 'typeorm'

export function useTravelStepNames(id_company: string) {
    const { isThirdParty } = useThirdParty()

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/viagem/etapa/nomes', id_company],
        queryFn: () => travelsStepResponseService.getNames(id_company),
    })

    const saveStepName = async (stepNames: any) => {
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
            const stepNamesRepository = AppDataSource.getRepository(
                TABVIAGEM_ETAPA_DESCR
            )
            const result: any = await stepNamesRepository.find({
                where: {
                    id_company,
                },
            })

            if (result.length == 0 || !result[0]?.id_company) {
                try {
                    let stepNameToSave = stepNames
                    stepNameToSave['id_user'] = user?.id_user
                    stepNameToSave['id_company'] = id_company

                    const newStep = new TABVIAGEM_ETAPA_DESCR()
                    Object.assign(newStep, stepNameToSave)

                    const saveResult = await stepNamesRepository.save(newStep)
                    console.log('saveStepName: ', 'stepName has been saved', {
                        saveResult,
                    })
                    return saveResult
                } catch (error) {
                    console.log('saveStepName: ', 'Failed.')
                    console.log(error)
                }
            } else {
                console.log('saveStepName: ', 'Updating...')
                await updateStepName(stepNames)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const updateStepName = async (stepNames: any) => {
        try {
            const stepsRepository = AppDataSource.getRepository(
                TABVIAGEM_ETAPA_DESCR
            )
            await stepsRepository.update({ id_company }, stepNames)

            console.log('updateStepName', 'stepName has been updated')
        } catch (error) {
            console.log(error)
        }
    }

    return {
        stepRespsNames: data ?? [],
        refetchStepRespsNames: refetch,
        isFetchingStepRespsNames: isFetching,
        isErrorStepRespsNames: isError,
        isLoadingStepRespsNames: isLoading,
        saveStepName,
    }
}
