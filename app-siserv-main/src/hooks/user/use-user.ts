import { useQuery } from '@tanstack/react-query'

import { userService } from '@/services/user'

export function useUser() {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/user'],
        queryFn: () => userService.get(),
    })

    return {
        user: data ?? {},
        refetchUser: refetch,
        isFetchingUser: isFetching,
        isErrorUser: isError,
        isLoadingUser: isLoading,
    }
}
