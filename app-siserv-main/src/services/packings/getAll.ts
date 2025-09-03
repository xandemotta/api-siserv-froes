import { useAuth } from '@/hooks/useAuth'
import { httpClient } from '@/lib/axios/http-client'

export async function getAll(noseparador?: number) {
    const { data } = await httpClient.post('/romaneios/lista', {
        noseparador: noseparador ? noseparador : null,
    })

    return data ?? []
}
