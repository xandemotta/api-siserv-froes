import { httpClient } from '@/lib/axios/http-client'
import { getItem } from '@/lib/mmkv/storage'
import { IAccountInfoResponse } from '@/types/entities/auth'
import {
    ITireMaintenance,
    ITireMaintenanceInsert,
} from '@/types/entities/tires'
import { ACCOUNT_INFO } from '@/utils/constants/storage-keys'
import { formatCpf } from '@/utils/formatters/format-cpf'
import { isValidCPF } from '@/utils/helpers/is-valid-cpf'

type TireMaintenanceResponse = ITireMaintenance

export async function create(tireMaintenance: ITireMaintenanceInsert) {
    const accountInfo = getItem<IAccountInfoResponse | null>(ACCOUNT_INFO)

    const cpf_valid = isValidCPF(accountInfo?.user.cpf)

    if (!cpf_valid) {
        return []
    }

    const { data } = await httpClient.post<TireMaintenanceResponse>(
        '/frota/inserirManutPneuLista',
        tireMaintenance
    )

    return []

    // return data
}
