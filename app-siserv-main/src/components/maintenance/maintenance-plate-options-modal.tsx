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
    plateOptions: () => string[]
    setPlateOptions: (plateOption: string) => string | undefined
    setSelectedPlate: Dispatch<SetStateAction<string>>
    deletePlateOption: (plateOption: string) => string | undefined
    isMaintenancePlateOptionsModalVisible: boolean
    handleIsMaintenancePlateOptionsModalVisible: (value: boolean) => void
}

export function MaintenancePlateOptionsModal({
    plateOptions,
    setPlateOptions,
    setSelectedPlate,
    deletePlateOption,
    isMaintenancePlateOptionsModalVisible,
    handleIsMaintenancePlateOptionsModalVisible,
}: Props) {
    const renderItem = ({ item }: any) => {
        return (
            <View className="flex-row items-center justify-between">
                <TouchableOpacity
                    onPress={() => {
                        setSelectedPlate(item)
                        setPlateOptions(item)
                        handleIsMaintenancePlateOptionsModalVisible(false)
                        console.log(item)
                    }}
                >
                    <Text className="text-base text-white font-title">
                        {item}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => {
                        deletePlateOption(item)
                    }}
                >
                    <MaterialCommunityIcons
                        name="trash-can"
                        size={22}
                        color={colors.danger}
                    />
                </TouchableOpacity>
            </View>
        )
    }
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isMaintenancePlateOptionsModalVisible}
            onRequestClose={() => {
                handleIsMaintenancePlateOptionsModalVisible(
                    !isMaintenancePlateOptionsModalVisible
                )
                // //
            }}
        >
            <View className="items-center justify-center flex-1 m-4 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Escolha uma placa</Card.Title>

                        <TouchableOpacity
                            onPress={() => {
                                handleIsMaintenancePlateOptionsModalVisible(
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
                            data={plateOptions()}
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
                                        Nenhuma placa encontrada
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
