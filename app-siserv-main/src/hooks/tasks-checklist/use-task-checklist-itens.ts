import { useMutation, useQuery } from '@tanstack/react-query'

import { taskChecklistService } from '@/services/tasks-checklist'
import { queryClient } from '@/lib/react-query/query-client'
import { ITaskSave } from '@/types/entities/tasks'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'

export function useTaskChecklistItens(noosmov: number) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/tarefas/checklistTarefa', noosmov],
        queryFn: () => taskChecklistService.getAllItens(noosmov),
    })

    const {
        mutateAsync: saveTaskChecklistAsync,
        isPending: isPendingSaveTaskChecklist,
        isError: isErrorSaveTaskChecklist,
        isSuccess: isSuccessSaveTaskChecklist,
    } = useMutation({
        mutationFn: async (taskChecklist: ITaskSave) => {
            return taskChecklistService.save(taskChecklist)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/tarefas/listar'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/tarefas/checklistTarefa', noosmov],
            })

            showSuccessMessage('Checklist da tarefa salvo com sucesso!')
            console.log('Checklist da tarefa salvo com sucesso!', data)
        },
        onError: (error: any) => {
            showErrorMessage(
                `Falha ao salvar checklist da tarefa. ${error?.response?.data?.data?.message ?? error}`
            )
            console.log(
                'Falha ao salvar checklist da tarefa.',
                error?.response?.data?.data?.message ?? error
            )
        },
    })

    return {
        taskChecklists: data ?? [],
        refetchTaskChecklists: refetch,
        isFetchingTaskChecklists: isFetching,
        isErrorTaskChecklists: isError,
        isLoadingTaskChecklists: isLoading,

        saveTaskChecklistAsync,
        isPendingSaveTaskChecklist,
        isErrorSaveTaskChecklist,
        isSuccessSaveTaskChecklist,
    }
}
