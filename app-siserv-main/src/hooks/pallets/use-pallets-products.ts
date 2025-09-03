import { useQuery } from '@tanstack/react-query'

import { palletsService } from '@/services/pallets'

export function usePalletsProducts(nopallet: number) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [`/pallets/listaProdutos?nopallet=${nopallet}`],
        queryFn: () => palletsService.getAllProducts(nopallet),
    })

    return {
        palletsProducts: data ?? [],
        palletsProductsLength: data ? data?.length : 0,
        refetchPalletsProducts: refetch,
        isFetchingPalletsProducts: isFetching,
        isErrorPalletsProducts: isError,
        isLoadingPalletsProducts: isLoading,
    }
}
