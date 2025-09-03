import { useMutation, useQuery } from '@tanstack/react-query'

import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { separationsService } from '@/services/separations'
import { ISeparationMovItem } from '@/types/entities/separations'
import { useAuth } from '../useAuth'

export function useSeparations(nosepara?: number) {
    const { accountInfo } = useAuth()
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [
            accountInfo?.user?.separatorId
                ? `/separacoes/lista?noseparador=${accountInfo?.user?.separatorId}`
                : `/separacoes/lista`,
        ],
        queryFn: () =>
            separationsService.getAll(accountInfo?.user?.separatorId),
    })

    // const filteredData = data?.filter((task: any) => task.status == 'P')

    const {
        mutateAsync: getItensSeparationMovAsync,
        isPending: isPendingGetItensSeparationMov,
        isError: isErrorGetItensSeparationMov,
        isSuccess: isSuccessGetItensSeparationMov,
    } = useMutation({
        mutationFn: async (nosepara: number) => {
            return separationsService.getItens(nosepara)
        },
        onError: (error: any) => {
            console.log(
                'Falha na comunicação!',
                `Separação não encontrada. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Separação não encontrada. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: concludeSeparationAsync,
        isPending: isPendingConcludeSeparation,
        isError: isErrorConcludeSeparation,
        isSuccess: isSuccessConcludeSeparation,
    } = useMutation({
        mutationFn: async (nosepara: number) => {
            return separationsService.conclude(nosepara)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/separacoes/lista?noseparador=${accountInfo?.user?.separatorId}`
                        : `/separacoes/lista`,
                ],
            })
            queryClient.invalidateQueries({
                queryKey: ['/separacoes/consulta', nosepara],
            })
            console.log('Sucesso!', 'Separação concluida.', data)
            showSuccessMessage('Sucesso!', 'Separação concluida.')
        },
        onError: (error: any) => {
            console.log(
                'Falha na comunicação!',
                `Separação não realizada. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Separação não realizada. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: revertSeparationAsync,
        isPending: isPendingRevertSeparation,
        isError: isErrorRevertSeparation,
        isSuccess: isSuccessRevertSeparation,
    } = useMutation({
        mutationFn: async (nosepara: number) => {
            return separationsService.revert(nosepara)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/separacoes/lista?noseparador=${accountInfo?.user?.separatorId}`
                        : `/separacoes/lista`,
                ],
            })
            queryClient.invalidateQueries({
                queryKey: ['/separacoes/consulta', nosepara],
            })

            console.log('Sucesso!', 'Separação revertida.', data)
            showSuccessMessage('Sucesso!', 'Separação revertida.')
        },
        onError: (error: any) => {
            console.log(
                'Falha na comunicação!',
                `Separação não revertida. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Separação não revertida. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: separateItensAsync,
        isPending: isPendingSeparateItens,
        isError: isErrorSeparateItens,
        isSuccess: isSuccessSeparateItens,
    } = useMutation({
        mutationFn: async (separationMovItem: ISeparationMovItem) => {
            return separationsService.separate(separationMovItem)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/separacoes/lista?noseparador=${accountInfo?.user?.separatorId}`
                        : `/separacoes/lista`,
                ],
            })
            queryClient.invalidateQueries({
                queryKey: ['/separacoes/consulta', nosepara],
            })

            console.log('Sucesso!', 'Separação dos itens atualizada.', data)
            showSuccessMessage('Sucesso!', 'Separação dos itens atualizada.')
        },
        onError: (error: any) => {
            console.log(
                'Falha na comunicação!',
                `Separação dos itens não atualizada. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Separação dos itens não atualizada. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        separations: data ?? [],
        separationsLength: data ? data?.length : 0,
        refetchSeparations: refetch,
        isFetchingSeparations: isFetching,
        isErrorSeparations: isError,
        isLoadingSeparations: isLoading,

        getItensSeparationMovAsync,
        isPendingGetItensSeparationMov,
        isErrorGetItensSeparationMov,
        isSuccessGetItensSeparationMov,

        concludeSeparationAsync,
        isPendingConcludeSeparation,
        isErrorConcludeSeparation,
        isSuccessConcludeSeparation,

        revertSeparationAsync,
        isPendingRevertSeparation,
        isErrorRevertSeparation,
        isSuccessRevertSeparation,

        separateItensAsync,
        isPendingSeparateItens,
        isErrorSeparateItens,
        isSuccessSeparateItens,
    }
}
