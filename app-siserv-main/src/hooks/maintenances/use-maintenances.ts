import { useQuery } from '@tanstack/react-query'

import { maintenancesService } from '@/services/maintenances'
import { useAuth } from '../useAuth'
import { isValidCPF } from '@/utils/helpers/is-valid-cpf'

export function useMaintenances() {
    const { accountInfo } = useAuth()
    const cpf_valid = isValidCPF(accountInfo?.user.cpf)
    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: [
            '/frota/listarSolicManut',
            { cpfmot: cpf_valid ? accountInfo?.user?.cpf : null },
        ],
        queryFn: () => maintenancesService.getAll(accountInfo),
    })

    return {
        maintenances: data ?? [],
        refetchMaintenances: refetch,
        isFetchingMaintenances: isFetching,
        isErrorMaintenances: isError,
        isLoadingMaintenances: isLoading,
    }
}
