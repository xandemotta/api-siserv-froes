import { useAuth } from '@/hooks/useAuth'
import { httpClient } from '@/lib/axios/http-client'
import { ITask } from '@/types/entities/tasks'

export async function getAll(noseparador?: number) {
    const { data } = await httpClient.get<ITask[]>('/tarefas/listar', {
        params: { noseparador },
    })

    return data ?? []
}
