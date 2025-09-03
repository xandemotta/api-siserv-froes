import { useMutation } from '@tanstack/react-query'
import { useNavigation } from 'expo-router'
import { useState } from 'react'

import { useThirdParty } from '@/contexts/third-party-context'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { travelsService } from '@/services/travels'
import { ITravel } from '@/types/entities/travel'

export function useTravelController() {
    const { isThirdParty } = useThirdParty()
    const { goBack } = useNavigation()

    const [justify, setJustify] = useState('')
    const [isDeclineModalVisible, setIsDeclineModalVisible] = useState(false)
    const [isCancelStepVisible, setIsCancelStepVisible] = useState(false)
    const [isRedeliveryStepVisible, setIsRedeliveryStepVisible] =
        useState(false)
    const [isOccurrenceStepVisible, setIsOccurrenceStepVisible] =
        useState(false)
    const [isReceiptStepVisible, setIsReceiptStepVisible] = useState(false)

    const {
        mutateAsync: declineTravelMutateAsync,
        isPending: isPendingDeclineTravel,
    } = useMutation({
        mutationFn: async (travel: ITravel) => {
            return travelsService.update({
                noviagem: travel?.noviagem,
                id_company: travel?.id_company,
                situacao: 4,
                motivo: justify,
                isThirdParty,
            })
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            setJustify('')

            showSuccessMessage(
                `Viagem ${data.noviagem} recusada!`,
                'Atualizando viagens...'
            )

            setIsDeclineModalVisible(false)

            goBack()
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: createTravelMutateAsync,
        isPending: isPendingCreateTravel,
        isError: isErrorCreateTravel,
    } = useMutation({
        mutationFn: async (travel: ITravel) => {
            return travelsService.create(travel, isThirdParty)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data?.noviagem],
            })
        },
        onError: (error: any) => {
            console.log('createTravelMutateAsync', error)
            showErrorMessage(
                'Falha ao criar viagem. Por favor atualize a tela e tente novamente.'
            )
        },
    })

    const {
        mutateAsync: acceptTravelMutateAsync,
        isPending: isPendingAcceptTravel,
    } = useMutation({
        mutationFn: async (travel: ITravel) => {
            // return travelsService.update({ noviagem, situacao: 1, motivo: '' })
            return travelsService.accept(travel, isThirdParty)
        },
        onSuccess: (data) => {
            showSuccessMessage(
                `Viagem ${data?.noviagem} aceita!`,
                'Atualizando viagens...'
            )

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data?.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data?.noviagem],
            })
        },
        onError: (error: any) => {
            console.log('acceptTravelMutateAsync ', error)
            showErrorMessage(
                'Falha ao aceitar viagem, por favor atualize a tela e tente novamente.'
            )
        },
    })

    const {
        mutateAsync: activateTravelMutateAsync,
        isPending: isPendingActivateTravel,
    } = useMutation({
        mutationFn: async (travel: ITravel) => {
            return travelsService.update({
                noviagem: travel?.noviagem,
                id_company: travel?.id_company,
                situacao: 2,
                motivo: '',
                isThirdParty,
            })
        },
        onSuccess: (data) => {
            showSuccessMessage(
                `Viagem ${data.noviagem} iniciada!`,
                'Atualizando viagens...'
            )

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data.noviagem],
            })
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: finishTravelMutateAsync,
        isPending: isPendingFinishTravel,
    } = useMutation({
        mutationFn: async (travel: ITravel) => {
            return travelsService.update({
                noviagem: travel?.noviagem,
                id_company: travel?.id_company,
                situacao: 3,
                motivo: '',
                isThirdParty,
            })
        },
        onSuccess: (data) => {
            showSuccessMessage(
                `Viagem ${data.noviagem} concluída!`,
                'Atualizando viagens...'
            )

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data.noviagem],
            })
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: removeTravelMutateAsync,
        isPending: isPendingRemoveTravel,
        isError: isErrorRemoveTravel,
    } = useMutation({
        mutationFn: async (travel: ITravel) => {
            return travelsService.remove(travel, isThirdParty)
        },
        onSuccess: (data) => {
            showSuccessMessage(
                `Viagem ${data.noviagem} removida!`,
                'Atualizando viagens...'
            )

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapa', data.noviagem],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarItensEtapaResp', data.noviagem],
            })
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            // showErrorMessage(
            //     'Falha na comunicação',
            //     `Motivo: ${error?.response?.data?.data?.message ?? error}`
            // )
        },
    })

    // const travelsLength = travels?.length ?? 0

    return {
        // travels,
        // refetchTravels,
        // isFetchingTravels,
        // isErrorTravels,
        // isLoadingTravels,
        // travelsLength,

        justify,
        setJustify,

        createTravelMutateAsync,
        isPendingCreateTravel,
        isErrorCreateTravel,

        isDeclineModalVisible,
        setIsDeclineModalVisible,

        declineTravelMutateAsync,
        isPendingDeclineTravel,

        acceptTravelMutateAsync,
        isPendingAcceptTravel,

        activateTravelMutateAsync,
        isPendingActivateTravel,

        finishTravelMutateAsync,
        isPendingFinishTravel,

        removeTravelMutateAsync,
        isPendingRemoveTravel,
        isErrorRemoveTravel,

        isCancelStepVisible,
        setIsCancelStepVisible,

        isRedeliveryStepVisible,
        setIsRedeliveryStepVisible,

        isOccurrenceStepVisible,
        setIsOccurrenceStepVisible,

        isReceiptStepVisible,
        setIsReceiptStepVisible,
    }
}
