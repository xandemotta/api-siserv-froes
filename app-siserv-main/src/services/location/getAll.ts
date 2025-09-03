import { useAuth } from '@/hooks/useAuth'
import { httpClient } from '@/lib/axios/http-client'

export async function getAll(plate: string | undefined) {
    console.log(plate)

    const { data } = await httpClient.post('/frota/localizacao/listar', {
        placa: plate,
    })

    return data ?? []
}
