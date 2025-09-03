import { httpClient } from '@/lib/axios/http-client'
import { ITaskChecklistImage } from '@/types/entities/tasks'

export async function create(image: ITaskChecklistImage) {
    const { data } = await httpClient.post<ITaskChecklistImage>(
        '/checklist/inserirImagem',
        { ...image }
    )

    return data ?? []
}
