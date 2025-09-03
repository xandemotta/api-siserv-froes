import { httpClient } from '@/lib/axios/http-client'
import { ITaskChecklistImage } from '@/types/entities/tasks'

export async function remove(image: ITaskChecklistImage) {
    const { data } = await httpClient.post('/checklist/deletarImagem', {
        item: image.item,
    })

    return data ?? []
}
