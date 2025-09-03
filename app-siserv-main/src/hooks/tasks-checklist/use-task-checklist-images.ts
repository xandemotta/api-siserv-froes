import { useMutation, useQuery } from '@tanstack/react-query'

import { taskChecklistImagesService } from '@/services/tasks-checklist-images'
import { queryClient } from '@/lib/react-query/query-client'

export function useTaskChecklistImages(noosmov: number) {
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/checklist/listaImagem', noosmov],
        queryFn: () => taskChecklistImagesService.getAll(noosmov),
    })

    const {
        mutateAsync: uploadTaskChecklistImageAsync,
        isPending: isPendingUploadTaskChecklistImage,
        isError: isErrorUploadTaskChecklistImage,
        isSuccess: isSuccessUploadTaskChecklistImage,
    } = useMutation({
        mutationFn: async (fileLocation: string) => {
            return taskChecklistImagesService.upload(fileLocation)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/tarefas/listar'],
            })
            console.log('Upload da imagem concluido com sucesso!', data)
        },
        onError: (error: any) => {
            console.log(
                'Falha ao realizar upload da imagem.',
                error?.response?.data?.data?.message ?? error
            )
        },
    })

    return {
        taskChecklistImages: data ?? [],
        refetchTaskChecklistImages: refetch,
        isFetchingTaskChecklistImages: isFetching,
        isErrorTaskChecklistImages: isError,
        isLoadingTaskChecklistImages: isLoading,

        uploadTaskChecklistImageAsync,
        isPendingUploadTaskChecklistImage,
        isErrorUploadTaskChecklistImage,
        isSuccessUploadTaskChecklistImage,
    }
}
