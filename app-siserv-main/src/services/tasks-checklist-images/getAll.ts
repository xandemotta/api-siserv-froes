import { httpClient } from '@/lib/axios/http-client'
import { ITaskChecklistImage } from '@/types/entities/tasks'

export async function getAll(noosmov: number) {
    const { data } = await httpClient.post<ITaskChecklistImage[]>(
        '/checklist/listaImagem',
        { noosmov }
    )

    return data ?? []
}
