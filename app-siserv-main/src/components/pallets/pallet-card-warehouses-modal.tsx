import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
    FlatList,
    Modal,
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

import { colors } from '@/styles/colors'
import { Card } from '../ui/card'
import {
    Dispatch,
    SetStateAction,
    useCallback,
    useEffect,
    useState,
} from 'react'
import { IPallet } from '@/types/entities/pallets'
import { IWarehouse } from '@/types/entities/address'
import { useWarehouses } from '@/hooks/address/use-warehouses'

interface Props {
    warehouses: IWarehouse[]
    setWarehouse: Dispatch<SetStateAction<any>>
    warehousesModalVisible: boolean
    setWarehousesModalVisible: (value: boolean) => void
}

export function PalletCardWarehousesModal({
    warehouses,
    setWarehouse,
    warehousesModalVisible,
    setWarehousesModalVisible,
}: Props) {
    const renderItem = useCallback(({ item }: { item: IWarehouse }) => {
        return (
            <TouchableOpacity
                onPress={() => {
                    // console.log('Selected warehouse:', item)
                    // // Deep clone the item to ensure immutability
                    // const selectedWarehouse = JSON.parse(
                    //     JSON.stringify(item)
                    // )
                    // setAddressForm((prevForm: any) => ({
                    //     ...prevForm,
                    //     noarm: selectedWarehouse.noarm,
                    // }))

                    setWarehouse({ noarm: item.noarm, nomarm: item.nomarm })
                    setWarehousesModalVisible(false)
                }}
            >
                <Card.Title className="p-2 text-base text-center text-white rounded-lg font-title bg-zinc-700">
                    {item.noarm} - {item.nomarm}
                </Card.Title>
            </TouchableOpacity>
        )
    }, [])

    return (
        <Modal
            animationType="fade"
            transparent
            visible={warehousesModalVisible}
            onRequestClose={() => {
                setWarehousesModalVisible(!warehousesModalVisible)
            }}
        >
            <View className="items-center justify-center flex-1 m-4 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Escolha um armazém</Card.Title>

                        <TouchableOpacity
                            onPress={() => {
                                setWarehousesModalVisible(false)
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
                            data={warehouses}
                            renderItem={renderItem}
                            keyExtractor={(item) => item.noarm.toString()}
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
