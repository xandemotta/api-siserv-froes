import { useQuery } from '@tanstack/react-query'

import { tiresService } from '@/services/tires'

export function useTires(placa: string) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/frota/listarPneus'],
        queryFn: () => tiresService.getAll(placa),
    })

    return {
        tires: data ?? [],
        refetchTires: refetch,
        isFetchingTires: isFetching,
        isErrorTires: isError,
        isLoadingTires: isLoading,
    }
}
