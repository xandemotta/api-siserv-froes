import { httpClient } from '@/lib/axios/http-client'
import { ITaskChecklistImage } from '@/types/entities/tasks'

export async function createAll(imagesList) {
    const { data } = await httpClient.post(
        '/checklist/inserirListaImagens',
        imagesList
    )

    return data ?? []
}
