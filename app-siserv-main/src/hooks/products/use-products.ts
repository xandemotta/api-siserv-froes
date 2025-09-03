import { useMutation, useQuery } from '@tanstack/react-query'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { useAuth } from '../useAuth'
import { productsService } from '@/services/products'
import { IProduct, IProductUpdate } from '@/types/entities/product'

export function useProducts() {
    const { accountInfo } = useAuth()
    const { data, refetch, isFetching, isError, isLoading, error } = useQuery({
        queryKey: [`/produtos/lista`],
        queryFn: () => productsService.getAll(),
    })

    const productsPendingLength =
        data?.length > 0
            ? data?.filter(
                  (product: IProduct) =>
                      product.barpro == 'SEM GTIN' || product.barpro == null
              ).length
            : 0

    // console.log(products)

    const {
        mutateAsync: updateProductAsync,
        isPending: isPendingUpdateProduct,
        isError: isErrorUpdateProduct,
        isSuccess: isSuccessUpdateProduct,
    } = useMutation({
        mutationFn: async (product: IProductUpdate) => {
            return productsService.update(product)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [`/produtos/lista`],
            })
            showSuccessMessage('Produto atualizado com sucesso!')
            console.log('Produto atualizado com sucesso!', data)
        },

        onError: (error: any) => {
            showErrorMessage(
                `Falha ao atualizar produto. ${error?.response?.data?.data?.message ?? error}`
            )
            console.log(
                'Falha ao atualizar produto.',
                error?.response?.data?.data?.message ?? error
            )
        },
    })

    return {
        products: data ?? [],
        productsLength: data?.length ?? 0,
        productsPendingLength,

        refetchProducts: refetch,
        isFetchingProducts: isFetching,
        isLoadingProducts: isLoading,
        isErrorProducts: isError,

        updateProductAsync,
        isPendingUpdateProduct,
        isErrorUpdateProduct,
        isSuccessUpdateProduct,
    }
}
