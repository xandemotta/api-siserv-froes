import { httpClient } from '@/lib/axios/http-client'
import { getItem } from '@/lib/mmkv/storage'
import { IAccountInfoResponse } from '@/types/entities/auth'
import { IMaintenanceImageInsert } from '@/types/entities/maintenance'
import { ACCOUNT_INFO } from '@/utils/constants/storage-keys'
import { isValidCPF } from '@/utils/helpers/is-valid-cpf'

type MaintenanceImageResponse = IMaintenanceImageInsert

export async function create(maintenance: IMaintenanceImageInsert) {
    const accountInfo = getItem<IAccountInfoResponse | null>(ACCOUNT_INFO)

    const cpf_valid = isValidCPF(accountInfo?.user.cpf)

    if (!cpf_valid) {
        return []
    }

    const { data } = await httpClient.post<MaintenanceImageResponse>(
        '/frota/inserirSolicManut',
        maintenance
    )

    return data
}
