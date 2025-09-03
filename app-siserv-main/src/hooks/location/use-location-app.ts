import { locationAppService } from '@/services/location-app'
import { useQuery } from '@tanstack/react-query'

export default function useLocationApp() {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['location-app'],
        queryFn: () => locationAppService.get(),
    })

    return {
        location: data ?? {
            coords: {
                latitude: 0,
                longitude: 0,
            },
        },
        refetchLocationApp: refetch,
        isFetchingLocationApp: isFetching,
        isErrorLocationApp: isError,
        isLoadingLocationApp: isLoading,
    }
}
