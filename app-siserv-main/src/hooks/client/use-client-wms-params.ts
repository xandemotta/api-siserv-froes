import { useQuery } from '@tanstack/react-query'
import { clientService } from '@/services/client'

export function useClientWmsParams(nocli: number) {
    const { data, refetch, isFetching, isError, isLoading, error } = useQuery({
        queryKey: [`/wms/paramCliente?nocli=${nocli}`],
        queryFn: () => clientService.getWmsParams(nocli),
    })

    return {
        clientWmsParams: data ?? {},
        clientWmsParamsLength: data?.length ?? 0,

        refetchClientWmsParams: refetch,
        isFetchingClientWmsParams: isFetching,
        isLoadingClientWmsParams: isLoading,
        isErrorClientWmsParams: isError,
    }
}
