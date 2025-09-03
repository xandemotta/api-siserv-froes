import { httpClient } from '@/lib/axios/http-client'
import { IPackingConcludeCheck } from '@/types/entities/packing'

export async function concludeCheck(concludeCheck: IPackingConcludeCheck) {
    const { data } = await httpClient.post(
        '/romaneios/tarefa/concluir',
        concludeCheck
    )

    return data ?? []
}
