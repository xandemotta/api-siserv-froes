import { useQuery } from '@tanstack/react-query'

import { travelsStepReceiptService } from '@/services/travel-step-receipt'
import { useThirdParty } from '@/contexts/third-party-context'

export function useTravelStepReceipt(noviagem: number, id_company?: string) {
    const { isThirdParty } = useThirdParty()

    const { data, refetch, isFetching, isError, isLoading } = useQuery({
        queryKey: ['/viagem/comprovante/listar', noviagem],
        queryFn: () =>
            travelsStepReceiptService.getAll(
                noviagem,
                id_company,
                isThirdParty
            ),
    })

    return {
        stepReceipts: data ?? [],
        refetchStepReceipts: refetch,
        isFetchingStepReceipts: isFetching,
        isErrorStepReceipts: isError,
        isLoadingStepReceipts: isLoading,
    }
}
