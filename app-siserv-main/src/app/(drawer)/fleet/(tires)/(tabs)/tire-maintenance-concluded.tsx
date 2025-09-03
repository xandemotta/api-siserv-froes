import { router } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { MaintenanceCard } from '@/components/maintenance/maintenance-card'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { IMaintenance } from '@/types/entities/maintenance'
import { useMaintenancesController } from '@/controllers/maintenances/use-maintenances-controller'
import { MenuHeader } from '@/components/ui/menu-header'
import { showErrorMessage } from '@/lib/toast/toasts'
import { EmptyList } from '@/components/ui/empty-list'
import { useTiresController } from '@/controllers/tires/use-tires-controller'
import { ITireMaintenance } from '@/types/entities/tires'
import { TireMaintenanceCard } from '@/components/tires/tire-maintenance-card'
import InDevelopmentCard from '@/components/ui/in-development-card'

export default function TireMaintenanceConcluded() {
    const { bottom } = useSafeAreaInsets()
    const {
        tireMaintenances,
        refetchTireMaintenances,
        isFetchingTireMaintenances,
        isErrorTireMaintenances,
        isLoadingTireMaintenances,
        tireMaintenancesLength,
    } = useTiresController()

    const [tireMaintenanceToSearch, setTireMaintenanceToSearch] = useState('')

    const renderItem = useCallback(
        ({ item }: { item: ITireMaintenance }) => {
            if (
                item.nomanutpneu === parseInt(tireMaintenanceToSearch) &&
                item.app_situacao === 2
            ) {
                let tireMaintenanceJSON = JSON.stringify(item)
                return (
                    <TireMaintenanceCard
                        data={item}
                        onPress={() => {
                            // router.push(
                            //     `/(drawer)/driver/(maintenances)/maintenance/${tireMaintenanceJSON}`
                            // )
                        }}
                    />
                )
            }

            if (tireMaintenanceToSearch === '' && item.app_situacao === 0) {
                let tireMaintenanceJSON = JSON.stringify(item)
                return (
                    <TireMaintenanceCard
                        data={item}
                        onPress={() => {
                            // router.push(
                            //     `/(drawer)/driver/(maintenances)/maintenance/${tireMaintenanceJSON}`
                            // )
                        }}
                    />
                )
            }
            return null
        },
        [tireMaintenanceToSearch]
    )

    useEffect(() => {
        if (isErrorTireMaintenances) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorTireMaintenances])

    return (
        <SafeScreen>
            <MenuHeader />
            <InDevelopmentCard />
            <Input>
                <Input.Field
                    placeholder="Pesquisar manutenções"
                    onChangeText={setTireMaintenanceToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={tireMaintenanceToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={tireMaintenances}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={
                                isFetchingTireMaintenances ||
                                isLoadingTireMaintenances
                            }
                        />
                    }
                    // contentContainerClassName="gap-2"
                    refreshing={
                        isFetchingTireMaintenances || isLoadingTireMaintenances
                    }
                    onRefresh={refetchTireMaintenances}
                />
            </View>
        </SafeScreen>
    )
}
