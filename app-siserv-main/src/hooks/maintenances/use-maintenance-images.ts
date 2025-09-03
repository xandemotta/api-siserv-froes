import { useQuery } from '@tanstack/react-query'
import { maintenanceImagesService } from '@/services/maintenance-images'

export function useMaintenanceImages(nosolicmanut: number) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/frota/listarSolicManutImagens'],
        queryFn: () => maintenanceImagesService.getAll(nosolicmanut),
    })

    return {
        maintenanceImages: data ?? [],
        refetchMaintenanceImages: refetch,
        isFetchingMaintenanceImages: isFetching,
        isErrorMaintenanceImages: isError,
        isLoadingMaintenanceImages: isLoading,
    }
}
