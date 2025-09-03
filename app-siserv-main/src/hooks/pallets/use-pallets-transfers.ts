import { useMutation, useQuery } from '@tanstack/react-query'

import { palletsService } from '@/services/pallets'
import { IPallet } from '@/types/entities/pallets'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { useTasks } from '../tasks/use-tasks'
import { useMemo } from 'react'
import { useAuth } from '../useAuth'
import { ITask } from '@/types/entities/tasks'
import { useTaskPallets } from '../tasks-pallets/use-task-pallets'

export function usePalletsTransfers() {
    const { accountInfo } = useAuth()
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [`/pallets/listaTransferencias`],
        queryFn: () => palletsService.getAllTransfers(),
    })

    const { taskPallets } = useTaskPallets()

    const palletsToAddress = (currentTask: ITask) => {
        const pallets = data ?? []
        const sortedPallets = pallets.filter(
            (pallet) => pallet.noosmov_ori == currentTask.noosmov
        )
        const allToAddress = sortedPallets.filter(
            (pallet) => pallet.status == 'P'
        )

        return allToAddress.length
    }

    const sortedTasks = useMemo(() => {
        return [...taskPallets].sort((a, b) => b.noosmov - a.noosmov)
        // .filter(
        //     (task: any) =>
        //         task.noseparador != null &&
        //         task.noseparador == accountInfo?.user?.separatorId
        // )
    }, [taskPallets])

    const allPalletsToAddress = useMemo(() => {
        let sum: number = 0

        sortedTasks.forEach((task: ITask) => {
            const pallets = palletsToAddress(task)
            sum += pallets
        })

        return sum
    }, [taskPallets, data])

    // const filteredData = data?.filter((task: any) => task.status == 'P')

    const {
        mutateAsync: addressPalletAsync,
        isPending: isPendingAddressPallet,
        isError: isErrorAddressPallet,
        isSuccess: isSuccessAddressPallet,
    } = useMutation({
        mutationFn: async (pallet: IPallet) => {
            return palletsService.address(pallet)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [`/pallets/listaTransferencias`],
            })
            console.log('Sucesso!', 'Endereçamento do pallet concluido.', data)
            showSuccessMessage('Sucesso!', 'Endereçamento do pallet concluido.')
        },
        onError: (error: any) => {
            console.log(
                'Falha na comunicação!',
                `Endereçamento do pallet não realizado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Endereçamento do pallet não realizado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: getPalletAsync,
        isPending: isPendingGetPallet,
        isError: isErrorGetPallet,
        isSuccess: isSuccessGetPallet,
    } = useMutation({
        mutationFn: async (nopallet: number) => {
            return palletsService.get(nopallet)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [`/pallets/listaTransferencias`],
            })
            console.log('Consulta do pallet concluido com sucesso!', data)
        },
        onError: (error: any) => {
            console.log(
                'Falha ao consultar pallet.',
                error?.response?.data?.data?.message ?? error
            )
        },
    })

    const {
        mutateAsync: transferPalletAsync,
        isPending: isPendingTransferPallet,
        isError: isErrorTransferPallet,
        isSuccess: isSuccessTransferPallet,
    } = useMutation({
        mutationFn: async (nopallet: number) => {
            return palletsService.transfer(nopallet)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [`/pallets/listaTransferencias`],
            })
            console.log('Transferência do pallet concluido com sucesso!', data)
        },
        onError: (error: any) => {
            console.log('Falha ao transferir pallet.', error)
            showErrorMessage(
                `Falha ao transferir pallet. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        palletsTransfer: data ?? [],
        palletsTransferLength: data ? data?.length : 0,
        allPalletsToAddress,
        refetchPalletsTransfer: refetch,
        isFetchingPalletsTransfer: isFetching,
        isErrorPalletsTransfer: isError,
        isLoadingPalletsTransfer: isLoading,

        addressPalletAsync,
        isPendingAddressPallet,
        isErrorAddressPallet,
        isSuccessAddressPallet,

        getPalletAsync,
        isPendingGetPallet,
        isErrorGetPallet,
        isSuccessGetPallet,

        transferPalletAsync,
        isPendingTransferPallet,
        isErrorTransferPallet,
        isSuccessTransferPallet,
    }
}
