import { useMutation } from '@tanstack/react-query'

import { useThirdParty } from '@/contexts/third-party-context'
import { useTravelStep } from '@/hooks/use-travel-step'
import { useTravelStepNames } from '@/hooks/use-travel-step-names'
import { useTravelStepReceipt } from '@/hooks/use-travel-step-receipt'
import { useTravelStepResponse } from '@/hooks/use-travel-step-response'
import { useTravels } from '@/hooks/use-travels'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { travelsStepService } from '@/services/travel-step'
import { travelStepOccurrenceService } from '@/services/travel-step-occurrence'
import { travelsStepReceiptService } from '@/services/travel-step-receipt'
import { IInsertTravelStepListReceipt } from '@/services/travel-step-receipt/create'
import { travelsStepResponseService } from '@/services/travel-step-response'
import { IAdvanceStep } from '@/services/travel-step-response/advance'
import { IRedeliveryStepRespParams } from '@/services/travel-step-response/redelivery'
import { IActivateStep } from '@/services/travel-step/activate'
import { ICancelStepParams } from '@/services/travel-step/cancel'
import {
    ITravel,
    ITravelStep,
    ITravelStepOccurrence,
} from '@/types/entities/travel'

export function useTravelDetailController(travel: ITravel) {
    const { isThirdParty } = useThirdParty()
    const { refetchTravels } = useTravels()
    const { refetchSteps } = useTravelStep(travel)
    const { refetchStepItensResp } = useTravelStepResponse(travel)
    const { refetchStepReceipts } = useTravelStepReceipt(travel?.noviagem)
    const { refetchStepRespsNames } = useTravelStepNames(travel?.id_company)

    function handleRefresh() {
        refetchTravels()
        refetchSteps()
        refetchStepItensResp()
        refetchStepReceipts()
        refetchStepRespsNames()
    }

    async function handleRefreshAsync() {
        await refetchTravels()
        await refetchSteps()
        await refetchStepItensResp()
        await refetchStepReceipts()
        await refetchStepRespsNames()
    }

    const {
        mutateAsync: createStepMutateAsync,
        isPending: isPendingCreateStep,
        isError: isErrorCreateStep,
    } = useMutation({
        mutationFn: async (step: ITravelStep) => {
            return travelsStepService.create(step, isThirdParty)
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens', travel?.noviagem],
            })
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/comprovante/listar', travel?.noviagem],
            })
        },

        onError: (error: any) => {
            console.log('createStepMutateAsync: ', error)
            showErrorMessage('Falha na comunicação')
        },
    })

    const {
        mutateAsync: activateStepMutateAsync,
        isPending: isPendingActivateStep,
        isError: isErrorActivateStep,
    } = useMutation({
        mutationFn: async ({
            noviagem,
            id_company,
            sequencia,
        }: IActivateStep) => {
            return travelsStepService.activate({
                noviagem,
                id_company,
                sequencia,
                isThirdParty,
            })
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens', travel?.noviagem],
            })
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/comprovante/listar', travel?.noviagem],
            })
            showSuccessMessage(
                `Etapa da viagem ${travel?.noviagem} ativada!`,
                'Atualizando os itens da etapa...'
            )
        },

        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage('Falha na comunicação')
        },
    })

    const {
        mutateAsync: advanceStepMutateAsync,
        isPending: isPendingAdvanceStep,
        isError: isErrorAdvanceStep,
    } = useMutation({
        mutationFn: async ({
            noviagem,
            id_company,
            km,
            latitude,
            longitude,
        }: IAdvanceStep) => {
            return travelsStepResponseService.advance({
                noviagem,
                id_company: travel?.id_company,
                km,
                latitude,
                longitude,
                isThirdParty,
            })
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens', travel?.noviagem],
            })
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/comprovante/listar', travel?.noviagem],
            })

            refetchStepItensResp()

            showSuccessMessage(
                `Etapa viagem ${travel?.noviagem} avançada!`,
                'Atualizando os itens da etapa...'
            )
        },

        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage('Falha na comunicação')
        },
    })

    const {
        mutateAsync: redeliveryStepMutateAsync,
        isPending: isPendingRedeliveryStep,
        isError: isErrorRedeliveryStep,
    } = useMutation({
        mutationFn: async ({
            noviagem,
            id_company,
            sequencia,
            reentrega_motivo,
            reentrega_data,
        }: IRedeliveryStepRespParams) => {
            return travelsStepResponseService.redelivery({
                noviagem,
                id_company: travel?.id_company,
                sequencia,
                reentrega_motivo,
                reentrega_data,
                isThirdParty,
            })
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens', travel?.noviagem],
            })
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', travel?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/comprovante/listar', travel?.noviagem],
            })
            showSuccessMessage(
                `Reentrega da etapa da viagem ${travel?.noviagem} realizada!`,
                'Atualizando os itens da etapa...'
            )
        },

        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage('Falha na comunicação')
        },
    })

    const {
        mutateAsync: occurrenceMutateAsync,
        isPending: isPendingOccurrenceStep,
        isError: isErrorOccurrenceStep,
    } = useMutation({
        mutationFn: async ({
            noviagem,
            id_user,
            itemetapa,
            data,
            latitude,
            longitude,
            descricao,
        }: ITravelStepOccurrence) => {
            return travelStepOccurrenceService.create({
                noviagem,
                id_company: travel?.id_company,
                id_user,
                itemetapa,
                data,
                latitude,
                longitude,
                descricao,
                isThirdParty,
            })
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens', data.noviagem],
            })
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/comprovante/listar', data.noviagem],
            })

            if (data.noviagem) {
                showSuccessMessage(
                    `Ocorrencia da etapa da viagem ${data.noviagem} enviada!`,
                    'Atualizando os itens da etapa...'
                )
            } else {
                console.log(data)
                showErrorMessage(
                    'Falha ao atualizar etapa, por favor tente novamente.'
                )
            }
        },

        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage('Falha na comunicação')
        },
    })

    const {
        mutateAsync: cancelStepMutateAsync,
        isPending: isPendingCancelStep,
        isError: isErrorCancelStep,
    } = useMutation({
        mutationFn: async ({
            noviagem,
            sequencia,
            cancelar_motivo,
            cancelar_data,
        }: ICancelStepParams) => {
            return travelsStepService.cancel({
                noviagem,
                id_company: travel?.id_company,
                sequencia,
                cancelar_motivo,
                cancelar_data,
                isThirdParty,
            })
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens', data.noviagem],
            })
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/comprovante/listar', data.noviagem],
            })

            if (data.noviagem) {
                showSuccessMessage(
                    `Etapa da viagem ${data.noviagem} cancelada.`,
                    'Atualizando os itens da etapa...'
                )
            } else {
                showErrorMessage(
                    'Falha ao atualizar etapa, por favor tente novamente.'
                )
            }
        },

        onError: (error: any) => {
            console.log(error)
            showErrorMessage('Falha na comunicação')
        },
    })

    const {
        mutateAsync: insertTravelStepListReceiptMutateAsync,
        isPending: isPendingInsertTravelStepListReceipt,
        isError: isErrorInsertTravelStepListReceipt,
    } = useMutation({
        mutationFn: async ({
            noviagem,
            id_company,
            itemetapa,
            recebedor,
            imagens,
            compr_entrega,
            isThirdParty,
        }: IInsertTravelStepListReceipt) => {
            return travelsStepReceiptService.create({
                noviagem,
                id_company,
                itemetapa,
                recebedor,
                imagens,
                compr_entrega,
                isThirdParty,
            })
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/comprovante/listar', data[0].noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens', data[0].noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data[0].noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data[0].noviagem],
            })

            showSuccessMessage(
                `Envio do(s) comprovante(s) da viagem realizado!`,
                'Atualizando os itens da etapa...'
            )
        },

        onError: (error: any) => {
            if (error?.name === 'CanceledError') {
                showErrorMessage(
                    'Falha na comunicação',
                    `Tempo de requisição esgotado, tente novamente.`
                )
                console.log(error)
            } else {
                console.log(error)
                showErrorMessage('Falha na comunicação')
            }
        },
    })

    return {
        createStepMutateAsync,
        isPendingCreateStep,
        isErrorCreateStep,

        activateStepMutateAsync,
        isPendingActivateStep,
        isErrorActivateStep,

        advanceStepMutateAsync,
        isPendingAdvanceStep,
        isErrorAdvanceStep,

        redeliveryStepMutateAsync,
        isPendingRedeliveryStep,
        isErrorRedeliveryStep,

        occurrenceMutateAsync,
        isPendingOccurrenceStep,
        isErrorOccurrenceStep,

        cancelStepMutateAsync,
        isPendingCancelStep,
        isErrorCancelStep,

        insertTravelStepListReceiptMutateAsync,
        isPendingInsertTravelStepListReceipt,
        isErrorInsertTravelStepListReceipt,

        handleRefresh,
        handleRefreshAsync,
    }
}
