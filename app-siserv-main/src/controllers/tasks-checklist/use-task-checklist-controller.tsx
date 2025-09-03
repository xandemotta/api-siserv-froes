import { useAuth } from '@/hooks/useAuth'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { taskChecklistService } from '@/services/tasks-checklist'
import { taskChecklistImagesService } from '@/services/tasks-checklist-images'
import { ITaskChecklistImage } from '@/types/entities/tasks'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'

export function useTaskChecklistController() {
    const { accountInfo } = useAuth()
    const [isRevertVisible, setIsRevertVisible] = useState(false)
    const [isConcludeVisible, setIsConcludeVisible] = useState(false)

    const [isTaskOptionsModalVisible, setIsTaskOptionsModalVisible] =
        useState(false)

    const {
        mutateAsync: concludeTaskAsync,
        isPending: isPendingConcludeTask,
        isError: isErrorConcludeTask,
        isSuccess: isSuccessConcludeTask,
    } = useMutation({
        mutationFn: async (noosmov: number) => {
            return taskChecklistService.conclude(noosmov)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/checklist/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                        : `/checklist/listaTarefas`,
                ],
            })
            showSuccessMessage('Sucesso!', 'Checklist da tarefa concluido.')
            console.log('Checklist da tarefa concluido com sucesso!', data)
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: insertTaskChecklistImageAsync,
        isPending: isPendingInsertTaskChecklistImage,
        isError: isErrorInsertTaskChecklistImage,
        isSuccess: isSuccessInsertTaskChecklistImage,
    } = useMutation({
        mutationFn: async (image: ITaskChecklistImage) => {
            return taskChecklistImagesService.create(image)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/checklist/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                        : `/checklist/listaTarefas`,
                ],
            })
            queryClient.invalidateQueries({
                queryKey: ['/tarefas/checklistTarefa'],
            })
            queryClient.invalidateQueries({
                queryKey: ['/checklist/listaImagem'],
            })
            showSuccessMessage('Sucesso!', 'Imagem do checklist enviada.')
            console.log('Imagem do checklist enviada com sucesso!', data)
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: insertAllTaskChecklistImageAsync,
        isPending: isPendingInsertAllTaskChecklistImage,
        isError: isErrorInsertAllTaskChecklistImage,
        isSuccess: isSuccessInsertAllTaskChecklistImage,
    } = useMutation({
        mutationFn: async (imagesList) => {
            return taskChecklistImagesService.createAll(imagesList)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/checklist/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                        : `/checklist/listaTarefas`,
                ],
            })
            queryClient.invalidateQueries({
                queryKey: ['/tarefas/checklistTarefa'],
            })
            queryClient.invalidateQueries({
                queryKey: ['/checklist/listaImagem'],
            })
            showSuccessMessage('Sucesso!', 'Imagem do checklist enviada.')
            console.log('Imagem do checklist enviada com sucesso!', data)
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: deleteTaskChecklistImageAsync,
        isPending: isPendingDeleteTaskChecklistImage,
        isError: isErrorDeleteTaskChecklistImage,
        isSuccess: isSuccessDeleteTaskChecklistImage,
    } = useMutation({
        mutationFn: async (image: ITaskChecklistImage) => {
            return taskChecklistImagesService.remove(image)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/checklist/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                        : `/checklist/listaTarefas`,
                ],
            })
            queryClient.invalidateQueries({
                queryKey: ['/tarefas/checklistTarefa'],
            })
            queryClient.invalidateQueries({
                queryKey: ['/checklist/listaImagem'],
            })
            showSuccessMessage('Sucesso!', 'Imagem do checklist excluida.')
            console.log('Imagem do checklist excluida com sucesso!', data)
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: revertTaskAsync,
        isPending: isPendingRevertTask,
        isError: isErrorRevertTask,
        isSuccess: isSuccessRevertTask,
    } = useMutation({
        mutationFn: async (noosmov: number) => {
            return taskChecklistService.revert(noosmov)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: [
                    accountInfo?.user?.separatorId
                        ? `/checklist/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                        : `/checklist/listaTarefas`,
                ],
            })
            console.log(
                'Checklist da tarefa revertido ao sistema com sucesso!',
                data
            )
            showSuccessMessage(
                'Sucesso!',
                'Checklist da tarefa revertido ao sistema.'
            )
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const handleConclude = async (noosmov: number) => {
        try {
            await concludeTaskAsync(noosmov)
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const handleRevert = async (noosmov: number) => {
        try {
            await revertTaskAsync(noosmov)
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    return {
        isRevertVisible,
        setIsRevertVisible,

        isConcludeVisible,
        setIsConcludeVisible,

        isTaskOptionsModalVisible,
        setIsTaskOptionsModalVisible,

        handleConclude,
        handleRevert,

        concludeTaskAsync,
        isPendingConcludeTask,
        isErrorConcludeTask,
        isSuccessConcludeTask,

        revertTaskAsync,
        isPendingRevertTask,
        isErrorRevertTask,
        isSuccessRevertTask,

        insertTaskChecklistImageAsync,
        isPendingInsertTaskChecklistImage,
        isErrorInsertTaskChecklistImage,
        isSuccessInsertTaskChecklistImage,

        deleteTaskChecklistImageAsync,
        isPendingDeleteTaskChecklistImage,
        isErrorDeleteTaskChecklistImage,
        isSuccessDeleteTaskChecklistImage,

        insertAllTaskChecklistImageAsync,
        isPendingInsertAllTaskChecklistImage,
        isErrorInsertAllTaskChecklistImage,
        isSuccessInsertAllTaskChecklistImage,
    }
}
