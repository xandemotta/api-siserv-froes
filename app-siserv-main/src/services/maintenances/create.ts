import { httpClient } from '@/lib/axios/http-client'
import { getItem } from '@/lib/mmkv/storage'
import { IAccountInfoResponse } from '@/types/entities/auth'
import { IMaintenance, IMaintenanceInsert } from '@/types/entities/maintenance'
import { ITravel } from '@/types/entities/travel'
import { ACCOUNT_INFO } from '@/utils/constants/storage-keys'
import { formatCpf } from '@/utils/formatters/format-cpf'
import { isValidCPF } from '@/utils/helpers/is-valid-cpf'

type MaintenanceResponse = IMaintenance

export async function create(maintenance: IMaintenanceInsert) {
    const accountInfo = getItem<IAccountInfoResponse | null>(ACCOUNT_INFO)

    const cpf_valid = isValidCPF(accountInfo?.user.cpf)

    if (!cpf_valid) {
        return []
    }

    const { data } = await httpClient.post<MaintenanceResponse>(
        '/frota/inserirSolicManut',
        maintenance
    )

    return data
}
