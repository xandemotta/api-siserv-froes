import { httpClient } from '@/lib/axios/http-client'
import { getItem } from '@/lib/mmkv/storage'
import { IAccountInfoResponse } from '@/types/entities/auth'
import {
    IMaintenance,
    IMaintenanceImageInsert,
    IMaintenanceInsert,
    IMaintenanceWithImagesInsert,
} from '@/types/entities/maintenance'
import { ITravel } from '@/types/entities/travel'
import { ACCOUNT_INFO } from '@/utils/constants/storage-keys'
import { formatCpf } from '@/utils/formatters/format-cpf'
import { isValidCPF } from '@/utils/helpers/is-valid-cpf'

type MaintenanceWithImageResponse = IMaintenanceImageInsert

export async function createWithImage(
    maintenance: IMaintenanceWithImagesInsert
) {
    const { data } = await httpClient.post<MaintenanceWithImageResponse>(
        '/frota/solicManut/imagens/inserir',
        maintenance
    )

    return data ?? []
}
