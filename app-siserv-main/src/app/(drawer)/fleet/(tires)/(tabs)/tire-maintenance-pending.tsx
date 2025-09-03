import { router, useRouter } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import { FlatList, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { MenuHeader } from '@/components/ui/menu-header'
import { showErrorMessage } from '@/lib/toast/toasts'
import { EmptyList } from '@/components/ui/empty-list'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { useTiresController } from '@/controllers/tires/use-tires-controller'
import { ITireMaintenance } from '@/types/entities/tires'
import { TireMaintenanceCard } from '@/components/tires/tire-maintenance-card'
import InDevelopmentCard from '@/components/ui/in-development-card'

export default function TireMaintenancePending() {
    const { push } = useRouter()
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
                item.app_situacao === 0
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

            <View className="absolute bottom-0 right-0 items-center justify-center w-16 h-16 p-2 m-4 my-6 rounded-full bg-primary-700">
                <TouchableOpacity
                    onPress={() => {
                        let tireMaintenance = '{}'

                        push(`/(drawer)/fleet/(tires)/new/${tireMaintenance}`)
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
