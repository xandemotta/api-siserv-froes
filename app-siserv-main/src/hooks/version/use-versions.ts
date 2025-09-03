import { versionService } from '@/services/version'
import { useQuery } from '@tanstack/react-query'

export function useVersions() {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/app-siserv/releases'],
        queryFn: () => versionService.getAll(),
    })

    return {
        versions: data ?? [],
        refetchVersions: refetch,
        isFetchingVersions: isFetching,
        isErrorVersions: isError,
        isLoadingVersions: isLoading,
    }
}
