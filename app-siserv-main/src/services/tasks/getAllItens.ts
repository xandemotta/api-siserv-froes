import { httpClient } from '@/lib/axios/http-client'
import { ITaskItem } from '@/types/entities/tasks'

export async function getAllItens(noosmov: number) {
    const { data } = await httpClient.post<ITaskItem[]>(
        '/tarefas/listarItens',
        { noosmov }
    )

    return data ?? []
}
