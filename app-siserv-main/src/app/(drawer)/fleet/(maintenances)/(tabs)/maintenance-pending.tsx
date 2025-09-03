import { router, useRouter } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { FlatList, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { MaintenanceCard } from '@/components/maintenance/maintenance-card'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { IMaintenance } from '@/types/entities/maintenance'
import { useMaintenancesController } from '@/controllers/maintenances/use-maintenances-controller'
import { MenuHeader } from '@/components/ui/menu-header'
import { showErrorMessage } from '@/lib/toast/toasts'
import { EmptyList } from '@/components/ui/empty-list'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'

export default function MaintenancePending() {
    const { replace, push } = useRouter()
    const { bottom } = useSafeAreaInsets()
    const {
        maintenances,
        isFetchingMaintenances,
        isLoadingMaintenances,
        isErrorMaintenances,
        refetchMaintenances,
    } = useMaintenancesController()

    const [maintenanceToSearch, setMaintenanceToSearch] = useState('')

    const renderItem = useCallback(
        ({ item }: { item: IMaintenance }) => {
            if (
                item.nosolicmanut === parseInt(maintenanceToSearch) &&
                item.app_situacao === 0
            ) {
                let maintenanceJSON = JSON.stringify(item)
                return (
                    <MaintenanceCard
                        data={item}
                        onPress={() =>
                            push(
                                `/(drawer)/fleet/(maintenances)/maintenance/${maintenanceJSON}`
                            )
                        }
                    />
                )
            }

            if (maintenanceToSearch === '' && item.app_situacao === 0) {
                let maintenanceJSON = JSON.stringify(item)
                return (
                    <MaintenanceCard
                        data={item}
                        onPress={() =>
                            push(
                                `/(drawer)/fleet/(maintenances)/maintenance/${maintenanceJSON}`
                            )
                        }
                    />
                )
            }
            return null
        },
        [maintenanceToSearch]
    )

    useEffect(() => {
        if (isErrorMaintenances) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorMaintenances])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar manutenções"
                    onChangeText={setMaintenanceToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={maintenanceToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={maintenances}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={
                                isFetchingMaintenances || isLoadingMaintenances
                            }
                        />
                    }
                    // contentContainerClassName="gap-2"
                    refreshing={isFetchingMaintenances || isLoadingMaintenances}
                    onRefresh={refetchMaintenances}
                />
            </View>

            <View className="absolute bottom-0 right-0 items-center justify-center w-16 h-16 p-2 m-4 my-6 rounded-full bg-primary-700">
                <TouchableOpacity
                    onPress={() => {
                        let maintenance = '{}'

                        replace(
                            `/(drawer)/fleet/(maintenances)/newmaintenance/${maintenance}`
                        )
                    }}
                >
                    <MaterialCommunityIcons
                        name="plus"
                        size={35}
                        color={colors.white}
                    />
                </TouchableOpacity>
            </View>
        </SafeScreen>
    )
}
