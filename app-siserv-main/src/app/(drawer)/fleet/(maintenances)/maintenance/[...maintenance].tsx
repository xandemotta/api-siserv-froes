import { router, Stack, useLocalSearchParams } from 'expo-router'
import React, { useEffect } from 'react'
import { Screen } from '@/components/ui/screen'
import { IMaintenance } from '@/types/entities/maintenance'
import { MaintenanceCardDetails } from '@/components/maintenance/maintenance-card-details'
import { MaintenanceImagesList } from '@/components/maintenance/maintenance-image-list'
import { TouchableOpacity, View } from 'react-native'
import { useMaintenanceImages } from '@/hooks/maintenances/use-maintenance-images'
import { showErrorMessage } from '@/lib/toast/toasts'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'

export default function Maintenance() {
    const { maintenance }: any = useLocalSearchParams()

    const _maintenance: IMaintenance = JSON.parse(maintenance)

    const {
        maintenanceImages,
        isLoadingMaintenanceImages,
        isFetchingMaintenanceImages,
        isErrorMaintenanceImages,
        refetchMaintenanceImages,
    } = useMaintenanceImages(_maintenance.nosolicmanut)

    useEffect(() => {
        if (isErrorMaintenanceImages) {
            showErrorMessage(
                'Falha ao listar imagens.',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorMaintenanceImages])

    useEffect(() => {
        refetchMaintenanceImages()
    }, [])

    // useEffect(() => {
    //     refetchMaintenanceImages()
    // }, [maintenanceImages])

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Solicitação N.º ${_maintenance.nosolicmanut}`,
                    headerLeft: () => (
                        <View className="items-center justify-center m-4">
                            <TouchableOpacity
                                onPress={() => {
                                    router.back()
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="arrow-left"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    ),
                }}
            />

            <Screen>
                {_maintenance.app_situacao === 0 ? (
                    <MaintenanceCardDetails maintenance={_maintenance} />
                ) : null}

                <View className="flex-1 gap-4">
                    <View className="flex-1">
                        <MaintenanceImagesList
                            images={maintenanceImages}
                            maintenance={_maintenance}
                            loading={
                                isFetchingMaintenanceImages ||
                                isLoadingMaintenanceImages
                            }
                            handleRefresh={refetchMaintenanceImages}
                        />
                    </View>
                </View>
            </Screen>
        </>
    )
}
