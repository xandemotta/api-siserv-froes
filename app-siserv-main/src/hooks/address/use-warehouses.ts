import { useMutation, useQuery } from '@tanstack/react-query'

import { addressService } from '@/services/address'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage } from '@/lib/toast/toasts'
import { useWarehousesStore } from '@/stores/warehouse/use-warehouses-store'
import { useEffect } from 'react'
import { isEqual } from '@/utils/helpers/is-equal'

// Esses dados aqui por algum motivo ficam sendo sobrescritos pelo app
// então armazeno eles em memoria e só troco se os dados realmente mudaram vindo da api, checando com o isEqual()
export function useWarehouses() {
    // const {
    //     warehouses,
    //     warehousesLength,
    //     setWarehouses,
    //     setWarehousesLength,
    //     setIsFetching,
    //     setIsError,
    //     setIsLoading,
    // } = useWarehousesStore()

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/enderecos/listaArmazens'],
        queryFn: () => addressService.getAllArm(),
    })

    // useEffect(() => {
    //     setIsFetching(isFetching)
    //     setIsError(isError)
    //     setIsLoading(isLoading)

    //     if (data) {
    //         if (!isEqual(warehouses, data)) {
    //             setWarehouses(data ?? [])
    //             setWarehousesLength(data ? data.length : 0)
    //         }
    //     } else {
    //         if (warehouses.length > 0) {
    //             setWarehouses([])
    //             setWarehousesLength(0)
    //         }
    //     }
    // }, [
    //     data,
    //     isFetching,
    //     isError,
    //     isLoading,
    //     warehouses,
    //     setWarehouses,
    //     setWarehousesLength,
    //     setIsFetching,
    //     setIsError,
    //     setIsLoading,
    // ])

    return {
        // warehouses: warehouses,
        // warehousesLength: warehousesLength,
        // refetchWarehouses: refetch,
        // isFetchingWarehouses: isFetching,
        // isErrorWarehouses: isError,
        // isLoadingWarehouses: isLoading,

        warehouses: data ?? [],
        warehousesLength: data?.length ?? 0,
        refetchWarehouses: refetch,
        isFetchingWarehouses: isFetching,
        isErrorWarehouses: isError,
        isLoadingWarehouses: isLoading,
    }
}
