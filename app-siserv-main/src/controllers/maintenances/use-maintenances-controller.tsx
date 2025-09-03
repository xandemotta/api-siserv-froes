import { useMutation } from '@tanstack/react-query'
import { useNavigation } from 'expo-router'
import { useState } from 'react'

import { useMaintenances } from '@/hooks/maintenances/use-maintenances'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { maintenancesService } from '@/services/maintenances'
import {
    IMaintenance,
    IMaintenanceImageInsert,
    IMaintenanceInsert,
    IMaintenanceWithImagesInsert,
} from '@/types/entities/maintenance'
import { maintenanceImagesService } from '@/services/maintenance-images'

export function useMaintenancesController() {
    const {
        maintenances,
        refetchMaintenances,
        isFetchingMaintenances,
        isErrorMaintenances,
        isLoadingMaintenances,
    } = useMaintenances()

    const { goBack } = useNavigation()

    const {
        mutateAsync: insertMaintenanceMutateAsync,
        isPending: isPendingInsertMaintenance,
        isError: isErrorInsertMaintenance,
        isSuccess: isSuccessInsertMaintenance,
    } = useMutation({
        mutationFn: async (maintenance: IMaintenanceInsert) => {
            return maintenancesService.create(maintenance)
        },
        onSuccess: (data) => {
            showSuccessMessage(
                `Solicitação de manutenção enviada!`,
                'Atualizando manutenções...'
            )

            queryClient.invalidateQueries({
                queryKey: ['/frota/listarSolicManut'],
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

    const {
        mutateAsync: insertMaintenanceImageMutateAsync,
        isPending: isPendingInsertMaintenanceImage,
        isError: isErrorInsertMaintenanceImage,
        isSuccess: isSuccessInsertMaintenanceImage,
    } = useMutation({
        mutationFn: async (maintenance: IMaintenanceImageInsert) => {
            return maintenanceImagesService.create(maintenance)
        },
        onSuccess: (data) => {
            showSuccessMessage(
                `Solicitação de manutenção enviada!`,
                'Atualizando manutenções...'
            )

            queryClient.invalidateQueries({
                queryKey: ['/frota/listarSolicManut'],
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

    const {
        mutateAsync: insertMaintenanceWithImagesMutateAsync,
        isPending: isPendingInsertMaintenanceWithImages,
        isError: isErrorInsertMaintenanceWithImages,
        isSuccess: isSuccessInsertMaintenanceWithImages,
    } = useMutation({
        mutationFn: async (maintenance: any) => {
            return maintenancesService.createWithImage(maintenance)
        },
        onSuccess: (data: any) => {
            if (!data.nosolicmanut) {
                if (data.includes('FK_TABSOLICMANUT_PLACA')) {
                    showErrorMessage(
                        'Falha ao enviar solicitação.',
                        'Placa não está cadastrada no sistema.'
                    )
                } else {
                    console.log(JSON.stringify(data, null, 2))
                    showErrorMessage(
                        'Falha ao enviar solicitação.',
                        `${JSON.stringify(data, null, 2)}`
                    )
                }
            } else {
                showSuccessMessage(
                    `Solicitação de manutenção enviada!`,
                    'Atualizando manutenções...'
                )

                queryClient.invalidateQueries({
                    queryKey: ['/frota/listarSolicManut'],
                })
            }
        },
        onError: (error: any) => {
            console.log(error?.response?.data?.data?.message ?? error)
            showErrorMessage(
                'Falha na comunicação',
                `Motivo: ${error?.response?.data?.data?.message ?? error}`
            )
        },
    })

    const maintenancesLength = maintenances?.length ?? 0

    return {
        maintenances,
        refetchMaintenances,
        isFetchingMaintenances,
        isErrorMaintenances,
        isLoadingMaintenances,
        maintenancesLength,

        insertMaintenanceMutateAsync,
        isPendingInsertMaintenance,
        isErrorInsertMaintenance,
        isSuccessInsertMaintenance,

        insertMaintenanceImageMutateAsync,
        isPendingInsertMaintenanceImage,
        isErrorInsertMaintenanceImage,
        isSuccessInsertMaintenanceImage,

        insertMaintenanceWithImagesMutateAsync,
        isPendingInsertMaintenanceWithImages,
        isErrorInsertMaintenanceWithImages,
        isSuccessInsertMaintenanceWithImages,
    }
}
