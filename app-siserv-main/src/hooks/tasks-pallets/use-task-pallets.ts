import { useQuery } from '@tanstack/react-query'

import { useAuth } from '../useAuth'
import { taskPalletsService } from '@/services/tasks-pallets'

export function useTaskPallets() {
    const { accountInfo } = useAuth()
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [
            accountInfo?.user?.separatorId
                ? `/pallets/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                : `/pallets/listaTarefas`,
        ],
        queryFn: () =>
            taskPalletsService.getAll(accountInfo?.user?.separatorId),
    })

    // const filteredData = data?.filter((task: any) => task.appwms == 'T')

    // console.log({ filteredData })

    return {
        taskPallets: data ?? [],
        taskPalletsLength: data ? data?.length : 0,
        refetchTaskPallets: refetch,
        isFetchingTaskPallets: isFetching,
        isErrorTaskPallets: isError,
        isLoadingTaskPallets: isLoading,
    }
}
