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
import { Dispatch, SetStateAction, useCallback, useEffect } from 'react'
import { IPallet } from '@/types/entities/pallets'
import { IWarehouse } from '@/types/entities/address'
import { formatDateTimeString } from '@/utils/formatters/format-date-time'
import { Card } from '@/components/ui/card'
import { EmptyList } from '@/components/ui/empty-list'
import { Stack, useLocalSearchParams } from 'expo-router'
import { Screen } from '@/components/ui/screen'
import { usePalletsProducts } from '@/hooks/pallets/use-pallets-products'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { showErrorMessage } from '@/lib/toast/toasts'

export default function PalletProducts() {
    const { bottom } = useSafeAreaInsets()
    const { products }: any = useLocalSearchParams()
    const _pallet: IPallet = JSON.parse(products)

    const {
        palletsProducts,
        refetchPalletsProducts,
        isFetchingPalletsProducts,
        isErrorPalletsProducts,
        isLoadingPalletsProducts,
    } = usePalletsProducts(_pallet.nopallet)

    useEffect(() => {
        if (isErrorPalletsProducts) {
            showErrorMessage(
                'Falha na comunicação',
                'Tente novamente mais tarde'
            )
        }
    }, [isErrorPalletsProducts])

    const renderItem = useCallback(
        ({ item }: { item: any }) => {
            return (
                <View className="p-2 my-2 rounded-lg bg-zinc-800">
                    <View className="flex-col gap-2">
                        {item.nompro ? (
                            <View className="flex-row gap-2">
                                <Card.Subtitle>Produto:</Card.Subtitle>
                                <Card.Title>
                                    {item.nopro} -{' '}
                                    {item.nompro
                                        .split(' ')
                                        .slice(0, 4)
                                        .join(' ')}
                                </Card.Title>
                            </View>
                        ) : null}

                        {item.codcli ? (
                            <View className="flex-row gap-2">
                                <Card.Subtitle>Cod. Cliente:</Card.Subtitle>
                                <Card.Title>{item.codcli}</Card.Title>
                            </View>
                        ) : null}

                        {item.fconv_qtde || item.nomun ? (
                            <View className="flex-row justify-between gap-2">
                                {item.fconv_qtde ? (
                                    <View className="flex-row gap-2">
                                        <Card.Subtitle>
                                            Fator conversão:
                                        </Card.Subtitle>
                                        <Card.Title>
                                            {item.fconv_qtde}
                                        </Card.Title>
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
                </View>
            )
        },
        [palletsProducts, isFetchingPalletsProducts]
    )

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Pallet N.º ${_pallet.nopallet}`,
                }}
            />
            <Screen>
                {/* <View className="items-center justify-center flex-1 pt-4 "> */}
                <View className="items-center justify-center ">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Produtos</Card.Title>
                    </View>
                    <View className="flex-row">
                        <Card.Subtitle>Qtde: </Card.Subtitle>
                        <Card.Title>
                            {palletsProducts.length}{' '}
                            {palletsProducts[0] &&
                            palletsProducts[0].nomun &&
                            (_pallet.misto === 'F' || _pallet.misto === null)
                                ? palletsProducts[0].nomun
                                : ''}
                        </Card.Title>
                    </View>
                </View>

                <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                    <FlatList
                        data={palletsProducts}
                        renderItem={renderItem}
                        keyExtractor={(_, index) => `item-${index}`}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <EmptyList isLoading={isLoadingPalletsProducts} />
                        }
                        // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                        refreshing={
                            isLoadingPalletsProducts ||
                            isFetchingPalletsProducts
                        }
                        onRefresh={refetchPalletsProducts}
                    />
                </View>
            </Screen>
        </>
    )
}
