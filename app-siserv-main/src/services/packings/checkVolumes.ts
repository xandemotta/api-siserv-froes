import { httpClient } from '@/lib/axios/http-client'
import { IPackingCheckVolume } from '@/types/entities/packing'

export async function checkVolumes(checkVolume: IPackingCheckVolume) {
    const { data } = await httpClient.post(
        '/romaneios/volumes/conferir',
        checkVolume
    )

    return data ?? []
}
