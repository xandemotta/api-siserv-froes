import { useMutation, useQuery } from '@tanstack/react-query'

import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { separationsService } from '@/services/separations'
import {
    IGetSeparationMovItemSerial,
    ISeparationMovItem,
} from '@/types/entities/separations'

export function useSeparationsItens(nosepara: number) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/separacoes/consulta', nosepara],
        queryFn: () => separationsService.getItens(nosepara),
    })

    const {
        mutateAsync: getSeparationMovSerialsAsync,
        isPending: isPendingGetSeparationMovSerials,
        isError: isErrorGetSeparationMovSerials,
        isSuccess: isSuccessGetSeparationMovSerials,
    } = useMutation({
        mutationFn: async (
            getSeparationMovSerial: IGetSeparationMovItemSerial
        ) => {
            return separationsService.getSerial(getSeparationMovSerial)
        },
        onSuccess: (data) => {
            if (data && data.message) {
                showErrorMessage('Falha.', `${data.message}`)
                return
            }

            console.log('Serial consultado.')
            showSuccessMessage('Serial consultado.')
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: updateSeparationMovSerialAsync,
        isPending: isPendingUpdateSeparationMovSerial,
        isError: isErrorUpdateSeparationMovSerial,
        isSuccess: isSuccessUpdateSeparationMovSerial,
    } = useMutation({
        mutationFn: async (updateSerial: any) => {
            return separationsService.updateSerial(updateSerial)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/separacoes/serial/listarItens'],
            })

            console.log('Sucesso!', `Serial atualizado.`)
            showSuccessMessage('Sucesso!', `Serial atualizado.`)
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        separationsItens: data ?? [],
        separationsItensLength: data ? data?.length : 0,
        refetchSeparationsItens: refetch,
        isFetchingSeparationsItens: isFetching,
        isErrorSeparationsItens: isError,
        isLoadingSeparationsItens: isLoading,

        getSeparationMovSerialsAsync,
        isPendingGetSeparationMovSerials,
        isErrorGetSeparationMovSerials,
        isSuccessGetSeparationMovSerials,

        updateSeparationMovSerialAsync,
        isPendingUpdateSeparationMovSerial,
        isErrorUpdateSeparationMovSerial,
        isSuccessUpdateSeparationMovSerial,
    }
}
