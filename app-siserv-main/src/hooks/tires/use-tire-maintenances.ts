import { useQuery } from '@tanstack/react-query'

import { tireMaintenancesService } from '@/services/tire-maintenances'

export function useTireMaintenances() {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/frota/listarManutPneu'],
        queryFn: () => tireMaintenancesService.getAll(),
    })

    return {
        tireMaintenances: data ?? [],
        refetchTireMaintenances: refetch,
        isFetchingTireMaintenances: isFetching,
        isErrorTireMaintenances: isError,
        isLoadingTireMaintenances: isLoading,
    }
}
