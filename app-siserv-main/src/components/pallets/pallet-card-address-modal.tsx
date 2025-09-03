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
import { Dispatch, SetStateAction, useCallback, useEffect } from 'react'
import { IPallet } from '@/types/entities/pallets'
import { IWarehouse } from '@/types/entities/address'

interface Props {
    pallet: IPallet
    addresses: any[]
    refetchAddress: () => void
    warehouses: IWarehouse[]
    addressType: string
    addressForm: any
    setAddressForm: Dispatch<SetStateAction<any>>
    addressModalVisible: boolean
    setAddressModalVisible: (value: boolean) => void
}

export function PalletCardAddressModal({
    pallet,
    addresses,
    refetchAddress,
    warehouses,
    addressType,
    addressForm,
    setAddressForm,
    addressModalVisible,
    setAddressModalVisible,
}: Props) {
    const renderItem = useCallback(
        ({ item }: any) => {
            return (
                <TouchableOpacity
                    onPress={() => {
                        setAddressForm((prevForm: any) => ({
                            ...prevForm,
                            [addressType == 'linha' ? 'rua' : addressType]:
                                item[addressType],
                        }))
                        setAddressModalVisible(false)
                    }}
                >
                    <Card.Title className="p-2 text-base text-center text-white rounded-lg font-title bg-zinc-700">
                        {item[addressType]}
                    </Card.Title>
                </TouchableOpacity>
            )
        },
        [pallet.noarm, addressType, warehouses, addressForm.noarm]
    )

    const filteredAddresses = new Set()
    const uniqueItems = addresses.filter((item) => {
        if (filteredAddresses.has(item[addressType])) {
            return false // Skip items with the same category
        }
        filteredAddresses.add(item[addressType])
        return true // Keep only the first item for each category
    })

    return (
        <Modal
            animationType="fade"
            transparent
            visible={addressModalVisible}
            onRequestClose={() => {
                setAddressModalVisible(!addressModalVisible)
            }}
        >
            <View className="items-center justify-center flex-1 m-4 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Escolha um(a) {addressType}</Card.Title>

                        <TouchableOpacity
                            onPress={() => {
                                setAddressModalVisible(false)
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
                            data={uniqueItems}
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
