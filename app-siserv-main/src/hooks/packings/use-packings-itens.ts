import { useMutation, useQuery } from '@tanstack/react-query'
import { packingsService } from '@/services/packings'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { queryClient } from '@/lib/react-query/query-client'
import { IPackingConcludeCheck } from '@/types/entities/packing'

export function usePackingsItens(noosmovtransp: number) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/romaneios/tarefa', noosmovtransp],
        queryFn: () => packingsService.getItens(noosmovtransp),
    })

    const {
        mutateAsync: concludeCheckAsync,
        isPending: isPendingConcludeCheck,
        isError: isErrorConcludeCheck,
        isSuccess: isSuccessConcludeCheck,
    } = useMutation({
        mutationFn: async (concludeCheck: IPackingConcludeCheck) => {
            return packingsService.concludeCheck(concludeCheck)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/romaneios/tarefa', noosmovtransp],
            })

            if (data.noosmovtransp == null) {
                showErrorMessage(
                    'Falha.',
                    `Não foi possível concluir a conferência. Por favor tente novamente.`
                )
                return
            }

            console.log('Sucesso!', 'Conferência atualizada.')
            showSuccessMessage('Sucesso!', 'Conferência atualizada.')
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Não foi possível concluir a conferência. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Não foi possível concluir a conferência. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        packingsItens: data ?? [],
        packingsItensLength: data ? data?.length : 0,
        refetchPackingsItens: refetch,
        isFetchingPackingsItens: isFetching,
        isErrorPackingsItens: isError,
        isLoadingPackingsItens: isLoading,

        concludeCheckAsync,
        isPendingConcludeCheck,
        isErrorConcludeCheck,
        isSuccessConcludeCheck,
    }
}
