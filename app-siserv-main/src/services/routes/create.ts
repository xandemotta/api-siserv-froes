import { AppDataSource } from '@/db/source'
import { TABROTAS } from '@/db/tables/tabrotas'

export interface IRouteCreate {
    origin_lat: number
    origin_long: number
    destination_lat: number
    destination_long: number
    data: string
}

export async function create(route: IRouteCreate): Promise<TABROTAS> {
    const newRoute = new TABROTAS()
    Object.assign(newRoute, route)

    const result = await AppDataSource.getRepository(TABROTAS).save(newRoute)

    return result ?? null
}
