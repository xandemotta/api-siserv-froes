import { useQuery } from '@tanstack/react-query'

import { taskChecklistService } from '@/services/tasks-checklist'
import { tasksService } from '@/services/tasks'
import { useAuth } from '../useAuth'

export function useTasks() {
    const { accountInfo } = useAuth()
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [
            accountInfo?.user?.separatorId
                ? `/checklists/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                : `/checklists/listaTarefas`,
        ],
        queryFn: () => tasksService.getAll(accountInfo?.user?.separatorId),
    })

    // const filteredData = data?.filter((task: any) => task.appwms == 'T')

    // console.log({ filteredData })

    return {
        tasks: data ?? [],
        tasksLength: data ? data?.length : 0,
        refetchTasks: refetch,
        isFetchingTasks: isFetching,
        isErrorTasks: isError,
        isLoadingTasks: isLoading,
    }
}
