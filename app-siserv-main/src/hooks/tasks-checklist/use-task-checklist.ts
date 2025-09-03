import { useQuery } from '@tanstack/react-query'

import { taskChecklistService } from '@/services/tasks-checklist'
import { tasksService } from '@/services/tasks'
import { useAuth } from '../useAuth'

export function useTaskChecklist() {
    const { accountInfo } = useAuth()
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [
            accountInfo?.user?.separatorId
                ? `/checklist/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                : `/checklist/listaTarefas`,
        ],
        queryFn: () =>
            taskChecklistService.getAll(accountInfo?.user?.separatorId),
    })

    // const filteredData = data?.filter((task: any) => task.appwms == 'T')

    // console.log({ filteredData })

    return {
        taskChecklists: data ?? [],
        taskChecklistsLength: data ? data?.length : 0,
        refetchTaskChecklists: refetch,
        isFetchingTaskChecklists: isFetching,
        isErrorTaskChecklists: isError,
        isLoadingTaskChecklists: isLoading,
    }
}
