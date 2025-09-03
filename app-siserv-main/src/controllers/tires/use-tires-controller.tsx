import { useMutation } from '@tanstack/react-query'
import { useNavigation } from 'expo-router'
import { useState } from 'react'

import { useTireMaintenances } from '@/hooks/tires/use-tire-maintenances'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { tireMaintenancesService } from '@/services/tire-maintenances'
import {
    ITireMaintenance,
    ITireMaintenanceInsert,
} from '@/types/entities/tires'

export function useTiresController() {
    const {
        tireMaintenances,
        refetchTireMaintenances,
        isFetchingTireMaintenances,
        isErrorTireMaintenances,
        isLoadingTireMaintenances,
    } = useTireMaintenances()

    const { goBack } = useNavigation()

    const {
        mutateAsync: insertTireMaintenanceMutateAsync,
        isPending: isPendingInsertTireMaintenance,
        isError: isErrorInsertTireMaintenance,
        isSuccess: isSuccessInsertTireMaintenance,
    } = useMutation({
        mutationFn: async (tireMaintenance: ITireMaintenanceInsert) => {
            return tireMaintenancesService.create(tireMaintenance)
        },
        onSuccess: (data) => {
            showSuccessMessage(
                `Solicitação de manutenção de pneus enviada!`,
                'Atualizando manutenções de pneus...'
            )

            queryClient.invalidateQueries({
                queryKey: ['/frota/listarManutPneu'],
            })
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const tireMaintenancesLength = tireMaintenances?.length ?? 0

    return {
        tireMaintenances,
        refetchTireMaintenances,
        isFetchingTireMaintenances,
        isErrorTireMaintenances,
        isLoadingTireMaintenances,
        tireMaintenancesLength,

        insertTireMaintenanceMutateAsync,
        isPendingInsertTireMaintenance,
        isErrorInsertTireMaintenance,
        isSuccessInsertTireMaintenance,
    }
}
