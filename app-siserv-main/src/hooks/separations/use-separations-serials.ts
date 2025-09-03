import { useMutation, useQuery } from '@tanstack/react-query'

import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { separationsService } from '@/services/separations'
import {
    IGetSeparationMovItemSerial,
    ISeparationMovItem,
} from '@/types/entities/separations'

export function useSeparationsSerials() {
    const {
        mutateAsync: getAllSeparationMovSerialsAsync,
        isPending: isPendingGetAllSeparationMovSerials,
        isError: isErrorGetAllSeparationMovSerials,
        isSuccess: isSuccessGetAllSeparationMovSerials,
    } = useMutation({
        mutationFn: async (
            getSeparationMovSerial: IGetSeparationMovItemSerial
        ) => {
            return separationsService.getAllSerial(getSeparationMovSerial)
        },
        onSuccess: (data) => {
            console.log('Serial consultado.')
            showSuccessMessage('Serial consultado.')
        },
        onError: (error: any) => {
            console.log(
                'Falha.',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
            showErrorMessage(
                'Falha na comunicação!',
                `Serial não encontrado. Por favor tente novamente. ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    return {
        getAllSeparationMovSerialsAsync,
        isPendingGetAllSeparationMovSerials,
        isErrorGetAllSeparationMovSerials,
        isSuccessGetAllSeparationMovSerials,
    }
}
