import { useInfiniteQuery, useMutation, useQuery } from '@tanstack/react-query'

import { palletsService } from '@/services/pallets'
import { IPallet } from '@/types/entities/pallets'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { useTasks } from '../tasks/use-tasks'
import { useMemo } from 'react'
import { useAuth } from '../useAuth'
import { ITask } from '@/types/entities/tasks'
import { useTaskPallets } from '../tasks-pallets/use-task-pallets'
import { productsService } from '@/services/products'
import { IProductUpdate } from '@/types/entities/product'

export function useProductsPaginated(qtde: number, pendentes: string) {
    const { accountInfo } = useAuth()
    const {
        data,
        refetch,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        isLoading,
        isError,
    } = useInfiniteQuery({
        queryKey: [
            `/produtos/listaPaginado?qtde=${qtde}page=0&pendentes=${pendentes}`,
        ],
        queryFn: ({ pageParam = 0 }) =>
            productsService.getAllPaginated(qtde, pageParam, pendentes),
        getNextPageParam: (
            lastPage,
            allPages,
            lastPageParam,
            allPageParams
        ) => {
            if (!lastPageParam) {
                // console.log('no last page param!')
                // return undefined
            }

            if (!lastPage) {
                // console.log('no last page too!')
                return undefined
            }

            const nextPage = lastPageParam
                ? lastPageParam + 1
                : lastPage?.offset
                  ? parseInt(lastPage.offset) + 1
                  : undefined
            return nextPage
        },
        initialPageParam: 0,
    })

    const products = data?.pages.flatMap((page) => page?.produtos) || []
    const productsTotal = data?.pages[0]?.total || 0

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
                queryKey: [
                    `/produtos/listaPaginado?qtde=${qtde}page=0&pendentes=${pendentes}`,
                ],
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
        products,
        productsTotal,
        productsLength: products.length,

        refetchProducts: refetch,

        fetchNextPageProducts: fetchNextPage,
        hasNextPageProducts: hasNextPage,
        isFetchingNextPageProducts: isFetchingNextPage,
        isLoadingProducts: isLoading,
        isErrorProducts: isError,

        updateProductAsync,
        isPendingUpdateProduct,
        isErrorUpdateProduct,
        isSuccessUpdateProduct,
    }
}
