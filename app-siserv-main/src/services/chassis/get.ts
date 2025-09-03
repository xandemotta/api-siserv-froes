import { httpClient } from '@/lib/axios/http-client'
import { IChassi } from '@/types/entities/chassis'

type ChassisResponse = IChassi[]

export async function get(plate: string) {
    const { data } = await httpClient.get<ChassisResponse>(
        `/frota/obterChassi/${plate}`
    )

    return data
}
