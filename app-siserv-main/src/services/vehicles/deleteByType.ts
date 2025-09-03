import { httpClient } from '@/lib/axios/http-client'

export async function deleteByType(vehicleTypes: any[]) {
    const { data } = await httpClient.post('/deleteVehiclesByType', {
        vehicleTypes,
    })
    return data ?? []
}
