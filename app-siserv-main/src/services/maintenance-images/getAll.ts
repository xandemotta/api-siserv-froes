import { httpClient } from '@/lib/axios/http-client'
import { IMaintenanceImage } from '@/types/entities/maintenance'

type MaintenanceImageResponse = IMaintenanceImage

export async function getAll(nosolicmanut: number) {
    const { data } = await httpClient.post<MaintenanceImageResponse>(
        '/frota/listarSolicManutImagens',
        { nosolicmanut: nosolicmanut }
    )

    return data ?? []
}
