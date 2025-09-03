import { useQuery } from '@tanstack/react-query'

import { taskChecklistService } from '@/services/tasks-checklist'
import { tasksService } from '@/services/tasks'

export function useTasksItens(noosmov: number) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/tarefas/listarItens'],
        queryFn: () => tasksService.getAllItens(noosmov),
    })

    return {
        taskItens: data ?? [],
        taskItensLength: data ? data.length : 0,
        refetchTasksItens: refetch,
        isFetchingTaskItens: isFetching,
        isErrorTaskItens: isError,
        isLoadingTaskItens: isLoading,
    }
}
