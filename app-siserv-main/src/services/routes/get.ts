import { AppDataSource } from '@/db/source'
import { TABROTAS } from '@/db/tables/tabrotas'

export interface IPoints {
    origin: number[] // [longitude, latitude]
    destination: number[] // [longitude, latitude]
}

export async function get(points: IPoints) {
    const route = await AppDataSource.getRepository(TABROTAS).findOne({
        where: {
            origin_long: points.origin[0],
            origin_lat: points.origin[1],
            destination_long: points.destination[0],
            destination_lat: points.destination[1],
        },
    })

    return route
}
