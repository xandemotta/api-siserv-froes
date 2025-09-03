import { httpClient } from '@/lib/axios/http-client'
import {
    IGetSeparationMovItemSerial,
    ISeparationMovItemSerial,
} from '@/types/entities/separations'

export async function getSerial(
    getSeparationMovSerial: IGetSeparationMovItemSerial
) {
    // console.log({ getSeparationMovSerial })
    const { data } = await httpClient.post(
        '/separacoes/serial/buscar',
        getSeparationMovSerial
    )

    return data ?? []
}
