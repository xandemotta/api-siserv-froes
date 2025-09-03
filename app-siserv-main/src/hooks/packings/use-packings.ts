import { useMutation, useQuery } from '@tanstack/react-query'

import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { packingsService } from '@/services/packings'
import { IPackingUpdate } from '@/types/entities/packing'
import { useEffect, useMemo } from 'react'

export function usePackings(noseparador?: number, enabled?: boolean) {
    const { data, refetch, isFetching, isError, isLoading, error } = useQuery({
        queryKey: noseparador
            ? [`/romaneios/lista`, noseparador]
            : [`/romaneios/lista`],
        queryFn: () => packingsService.getAll(noseparador),
        enabled: enabled ?? true,
    })

    useEffect(() => {
        if (isError) console.log(error.toString())
    }, [isError])

    const packingsPendingLength = useMemo(() => {
        const packingsPending = data
            ? data.filter((packing) => packing.status != 3)
            : []
        return packingsPending.length
    }, [data, refetch])

    const {
        mutateAsync: updatePackingAsync,
        isPending: isPendingUpdatePacking,
        isError: isErrorUpdatePacking,
        isSuccess: isSuccessUpdatePacking,
    } = useMutation({
        mutationFn: async (update: IPackingUpdate) => {
            return packingsService.update(update)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/romaneios/lista'],
            })

            if (data.noosmovtransp == null) {
                showErrorMessage(
                    'Falha.',
                    `Não foi possível atualizar o romaneio. Por favor tente novamente.`
                )
                return
            }

            console.log('Sucesso!', 'Romaneio atualizado.')
            showSuccessMessage('Sucesso!', 'Romaneio atualizado.')
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Não foi possível atualizar o romaneio. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Não foi possível atualizar o romaneio. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        packings: data ?? [],
        packingsLength: data ? data.length : 0,
        packingsPendingLength,
        refetchPackings: refetch,
        isFetchingPackings: isFetching,
        isErrorPackings: isError,
        isLoadingPackings: isLoading,

        updatePackingAsync,
        isPendingUpdatePacking,
        isErrorUpdatePacking,
        isSuccessUpdatePacking,
    }
}
