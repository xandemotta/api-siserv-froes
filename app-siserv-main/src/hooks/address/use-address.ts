import { useMutation, useQuery } from '@tanstack/react-query'

import { addressService } from '@/services/address'
import { useAddressStore } from '@/stores/warehouse/use-address-store'
import { useEffect } from 'react'
import { queryClient } from '@/lib/react-query/query-client'
import { IAddress } from '@/types/entities/address'
import { showErrorMessage } from '@/lib/toast/toasts'

export function useAddress(noarm?: number) {
    // const {
    //     address,
    //     addressLength,
    //     setAddress,
    //     setAddressLength,
    //     setIsFetching,
    //     setIsError,
    //     setIsLoading,
    // } = useAddressStore()

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/enderecos/lista', noarm],
        queryFn: () => addressService.getAll(noarm),
    })

    // useEffect(() => {
    //     setIsFetching(isFetching)
    //     setIsError(isError)
    //     setIsLoading(isLoading)

    //     if (data) {
    //         setAddress(data ?? [])
    //         setAddressLength(data ? data.length : 0)
    //     } else {
    //         setAddress([])
    //         setAddressLength(0)
    //     }
    // }, [
    //     data,
    //     isFetching,
    //     isError,
    //     isLoading,
    //     setAddress,
    //     setAddressLength,
    //     setIsFetching,
    //     setIsError,
    //     setIsLoading,
    // ])

    const {
        mutateAsync: validateAddressAsync,
        isPending: isPendingValidateAddress,
        isError: isErrorValidateAddress,
        isSuccess: isSuccessValidateAddress,
    } = useMutation({
        mutationFn: async (address: any) => {
            return addressService.validate(address)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/enderecos/lista'],
            })
            console.log('Endereço validado com sucesso!', data)
        },
        onError: (error: any) => {
            showErrorMessage(
                'Falha ao validar endereço.',
                'Por favor tente novamente ou contate o suporte!'
            )
            console.log('Falha ao validar endereço.', error.toString())
        },
    })

    return {
        // addresses: address,
        // addressesLength: addressLength,
        // refetchAddress: refetch,
        // isFetchingAddress: isFetching,
        // isErrorAddress: isError,
        // isLoadingAddress: isLoading,

        addresses: data ?? [],
        addressesLength: data?.length ?? 0,
        refetchAddress: refetch,
        isFetchingAddress: isFetching,
        isErrorAddress: isError,
        isLoadingAddress: isLoading,

        validateAddressAsync,
        isPendingValidateAddress,
        isErrorValidateAddress,
        isSuccessValidateAddress,
    }
}
