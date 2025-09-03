import { useQuery } from '@tanstack/react-query'

import { locationService } from '@/services/location'

export function useLocation(plate: string | undefined) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/frota/localizacao/listar'],
        queryFn: () => locationService.getAll(plate),
    })

    return {
        locations: data ?? [],
        refetchLocations: refetch,
        isFetchingLocations: isFetching,
        isErrorLocations: isError,
        isLoadingLocations: isLoading,
    }
}
