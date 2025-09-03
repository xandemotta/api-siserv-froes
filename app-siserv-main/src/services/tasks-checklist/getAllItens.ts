import { httpClient } from '@/lib/axios/http-client'
import { ITask } from '@/types/entities/tasks'

export async function getAllItens(noosmov: number) {
    const { data } = await httpClient.post('/tarefas/checklistTarefa', {
        noosmov,
    })

    return data ?? []
}
