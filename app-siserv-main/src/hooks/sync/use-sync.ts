import { useThirdParty } from '@/contexts/third-party-context'
import { useAuth } from '../useAuth'
import { syncService } from '@/services/sync'
import { useQuery } from '@tanstack/react-query'

export default function useSync() {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [],
        queryFn: () => syncService.getAll(),
    })

    return {
        sync: data ?? [],
        refetchSync: refetch,
        isFetchingSync: isFetching,
        isErrorSync: isError,
        isLoadingSync: isLoading,
    }
}
