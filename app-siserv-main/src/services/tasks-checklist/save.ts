import { httpClient } from '@/lib/axios/http-client'
import { ITaskSave } from '@/types/entities/tasks'

export async function save(taskChecklist: ITaskSave) {
    const { data } = await httpClient.post('/checklist/salvar', {
        ...taskChecklist,
    })

    return data ?? []
}
