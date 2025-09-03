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
import { formatDateTimeString } from '@/utils/formatters/format-date-time'
import { EmptyList } from '../ui/empty-list'

interface Props {
    pallet: IPallet
    palletProducts: any[]
    refetchPalletProducts: () => void
    isLoadingPalletProducts: boolean
    palletProductsModalVisible: boolean
    setPalletProductsModalVisible: (value: boolean) => void
}

export function PalletCardProducts({
    pallet,
    palletProducts,
    refetchPalletProducts,
    isLoadingPalletProducts,
    palletProductsModalVisible,
    setPalletProductsModalVisible,
}: Props) {
    const renderItem = ({ item }: { item: any }) => {
        return (
            <View className="p-2 my-2 rounded-lg bg-zinc-800">
                {/* <View className="flex-row items-center justify-between"> */}
                <View className="flex-col gap-2">
                    {item.nompro ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle>Produto:</Card.Subtitle>
                            <Card.Title>
                                {item.nopro} -{' '}
                                {item.nompro.split(' ').slice(0, 4).join(' ')}
                            </Card.Title>
                        </View>
                    ) : null}

                    {item.codcli || item.nomun ? (
                        <View className="flex-row justify-between gap-2">
                            {item.codcli ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>Cod. Cliente:</Card.Subtitle>
                                    <Card.Title>{item.codcli}</Card.Title>
                                </View>
                            ) : null}

                            {item.nomun ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>UN:</Card.Subtitle>
                                    <Card.Title>{item.nomun}</Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {item.noserial || item.datavalidade ? (
                        <View className="flex-row justify-between gap-2">
                            {item.noserial ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>Serial:</Card.Subtitle>
                                    <Card.Title>{item.noserial}</Card.Title>
                                </View>
                            ) : null}

                            {item.datavalidade ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>Validade:</Card.Subtitle>
                                    <Card.Title>
                                        {formatDateTimeString(
                                            item.datavalidade
                                        ).substring(0, 10)}
                                    </Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}
                </View>
                {/* </View> */}
            </View>
        )
    }

    return (
        <Modal
            animationType="fade"
            transparent
            visible={palletProductsModalVisible}
            onRequestClose={() => {
                setPalletProductsModalVisible(!palletProductsModalVisible)
            }}
        >
            <View className="items-center justify-center flex-1 m-4 bg-zinc-950/40">
                <View className="flex-1 w-full gap-6 p-4 m-4 shadow-lg bg-zinc-900 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Produtos</Card.Title>

                        <TouchableOpacity
                            onPress={() => {
                                setPalletProductsModalVisible(false)
                            }}
                        >
                            <MaterialCommunityIcons
                                name="close"
                                size={22}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>
                    <View className="flex-row">
                        <Card.Subtitle>Qtde: </Card.Subtitle>
                        <Card.Title>
                            {palletProducts.length}{' '}
                            {palletProducts[0] &&
                            palletProducts[0].nomun &&
                            (pallet.misto === 'F' || pallet.misto === null)
                                ? palletProducts[0].nomun
                                : ''}
                        </Card.Title>
                    </View>

                    <View>
                        <FlatList
                            data={palletProducts}
                            renderItem={renderItem}
                            keyExtractor={(_, index) => `item-${index}`}
                            showsVerticalScrollIndicator={false}
                            ListEmptyComponent={
                                <EmptyList
                                    isLoading={isLoadingPalletProducts}
                                />
                            }
                            // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                            refreshing={isLoadingPalletProducts}
                            onRefresh={refetchPalletProducts}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
