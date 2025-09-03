import { useMutation, useQuery } from '@tanstack/react-query'

import { palletsService } from '@/services/pallets'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { depotService } from '@/services/depot'
import { IContainerAddress } from '@/types/entities/containers'
import { useMemo } from 'react'

export function useContainers() {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/depot/listarContainer'],
        queryFn: () => depotService.getAll(),
    })

    const containersToAddressLength = useMemo(() => {
        const containers = data ?? []
        const filteredContainers = containers.filter(
            (container) => container.end_bloco == null
        )

        return filteredContainers.length
    }, [data])

    const {
        mutateAsync: addressContainerAsync,
        isPending: isPendingAddressContainer,
        isError: isErrorAddressContainer,
        isSuccess: isSuccessAddressContainer,
    } = useMutation({
        mutationFn: async (Container: IContainerAddress) => {
            return depotService.address(Container)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/depot/listarContainer'],
            })
            console.log(
                'Sucesso!',
                'Endereçamento do container concluido.',
                data
            )
            showSuccessMessage(
                'Sucesso!',
                'Endereçamento do container concluido.'
            )
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        containers: data ?? [],
        containersLength: data ? data?.length : 0,
        containersToAddressLength,
        refetchContainers: refetch,
        isFetchingContainers: isFetching,
        isErrorContainers: isError,
        isLoadingContainers: isLoading,

        addressContainerAsync,
        isPendingAddressContainer,
        isErrorAddressContainer,
        isSuccessAddressContainer,
    }
}
