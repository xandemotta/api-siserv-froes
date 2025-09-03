import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
    FlatList,
    Modal,
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import clsx from 'clsx'
import { Dispatch, SetStateAction } from 'react'
import { Input } from '../ui/input'
import { EmptyList } from '../ui/empty-list'

interface Props {
    riskOptions: () => string[]
    // setRiskOptions: (RiskOption: string) => string | undefined
    setSelectedRisk: Dispatch<SetStateAction<string>>
    // deleteRiskOption: (RiskOption: string) => string | undefined
    isMaintenanceRiskOptionsModalVisible: boolean
    handleIsMaintenanceRiskOptionsModalVisible: (value: boolean) => void
}

export function MaintenanceRiskOptionsModal({
    riskOptions,
    // setRiskOptions,
    setSelectedRisk,
    // deleteRiskOption,
    isMaintenanceRiskOptionsModalVisible,
    handleIsMaintenanceRiskOptionsModalVisible,
}: Props) {
    const renderItem = ({ item }: any) => {
        return (
            <View className="flex-row items-center justify-between">
                <TouchableOpacity
                    onPress={() => {
                        setSelectedRisk(item)
                        // setRiskOptions(item)
                        handleIsMaintenanceRiskOptionsModalVisible(false)
                        console.log(item)
                    }}
                >
                    <Text className="text-base text-white font-title">
                        {item}
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isMaintenanceRiskOptionsModalVisible}
            onRequestClose={() => {
                handleIsMaintenanceRiskOptionsModalVisible(
                    !isMaintenanceRiskOptionsModalVisible
                )
                // //
            }}
        >
            <View className="items-center justify-center flex-1 m-4 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Escolha uma opção</Card.Title>

                        <TouchableOpacity
                            onPress={() => {
                                handleIsMaintenanceRiskOptionsModalVisible(
                                    false
                                )
                                // //
                            }}
                        >
                            <MaterialCommunityIcons
                                name="close"
                                size={22}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>
                    <View className="max-h-36 ">
                        <FlatList
                            data={riskOptions()}
                            renderItem={renderItem}
                            contentContainerClassName="gap-4"
                            ListEmptyComponent={() => (
                                <View className="items-center opacity-50">
                                    <MaterialCommunityIcons
                                        name="playlist-remove"
                                        size={42}
                                        color={colors.white}
                                    />

                                    <Text className="text-base text-white font-title">
                                        Nenhuma opção encontrada
                                    </Text>
                                </View>
                            )}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
