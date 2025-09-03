import { httpClient } from '@/lib/axios/http-client'
import { ITask } from '@/types/entities/tasks'

export async function getAll(noseparador?: number) {
    const { data } = await httpClient.get('/checklist/listaTarefas', {
        params: {
            noseparador,
        },
    })

    return data ?? []
}
