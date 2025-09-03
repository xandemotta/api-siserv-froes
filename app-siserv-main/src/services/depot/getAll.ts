import { httpClient } from '@/lib/axios/http-client'
import { IContainer } from '@/types/entities/containers'

export async function getAll() {
    const { data } = await httpClient.get<IContainer[]>(
        '/depot/listarContainer'
    )

    return data ?? []
}
