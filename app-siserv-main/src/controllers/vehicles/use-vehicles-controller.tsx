import { useMutation } from '@tanstack/react-query'

import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { vehicleService } from '@/services/vehicles'

export function useVehiclesController() {
    const {
        mutateAsync: updateVehicleByQrMutateAsync,
        isPending: isPendingUpdateVehicleByQr,
        isError: isErrorUpdateVehicleByQr,
    } = useMutation({
        mutationFn: async (vehicle: any) => {
            return vehicleService.update(vehicle)
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/account-info'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            // queryClient.invalidateQueries({
            //     queryKey: ['/viagem/listarItensEtapa', noviagem],
            // })

            // queryClient.invalidateQueries({
            //     queryKey: ['/viagem/listarItensEtapaResp', noviagem],
            // })

            showSuccessMessage(`Veiculo atualizado!`)
        },

        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const {
        mutateAsync: deleteVehiclesByTypeMutateAsync,
        isPending: isPendingDeleteVehiclesByType,
        isError: isErrorDeleteVehiclesByType,
    } = useMutation({
        mutationFn: async (data: any) => {
            return vehicleService.deleteByType(data)
        },

        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/account-info'],
            })

            queryClient.invalidateQueries({
                queryKey: ['/viagem/listarViagens'],
            })

            // queryClient.invalidateQueries({
            //     queryKey: ['/viagem/listarItensEtapa', noviagem],
            // })

            // queryClient.invalidateQueries({
            //     queryKey: ['/viagem/listarItensEtapaResp', noviagem],
            // })

            showSuccessMessage(`Veiculo(s) desvinculados!`)
        },

        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })
    return {
        updateVehicleByQrMutateAsync,
        isPendingUpdateVehicleByQr,
        isErrorUpdateVehicleByQr,

        deleteVehiclesByTypeMutateAsync,
        isPendingDeleteVehiclesByType,
        isErrorDeleteVehiclesByType,
    }
}
