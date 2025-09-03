import { httpClient } from '@/lib/axios/http-client'

export async function getAll(noseparador?: number) {
    const { data } = await httpClient.get('/pallets/listaTarefas', {
        params: {
            noseparador,
        },
    })

    return data ?? []
}
