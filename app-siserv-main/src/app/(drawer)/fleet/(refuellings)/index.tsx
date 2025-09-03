import { router, useRouter } from 'expo-router'
import { useCallback } from 'react'
import { FlatList, View, TouchableOpacity } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { RefuellingCard } from '@/components/refuelling/refuelling-card'
import { Input } from '@/components/ui/input'
import { MenuButton } from '@/components/ui/menu-button'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import { IRefuelling } from '@/types/entities/refuelling'
import { REFUELLINGS } from '@/utils/mocks/refuellings'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'

export default function Refuellings() {
    const { replace, push } = useRouter()
    const { bottom } = useSafeAreaInsets()

    const renderItem = useCallback(
        ({ item }: { item: IRefuelling }) => (
            <RefuellingCard
                data={item}
                onPress={() =>
                    push(
                        `/(drawer)/fleet/(refuellings)/refuelling/${item.noabastaut}/${item.datareg}/${item.placacav}/${item.nomot}/${item.total}/${item.obs}/${item.noposto}/${item.nomposto}/${item.nf}/${item.km}/${item.situacao}/${item.valorsolicitado}/${item.valorautorizado}/${item.valortotalpedidos}/${item.cancelado}/${item.dataabast}/${item.numero}`
                    )
                }
            />
        ),
        []
    )

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field placeholder="Pesquisar abastecimentos" />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={REFUELLINGS}
                    keyExtractor={(item) => item.noabastaut.toString()}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    contentContainerClassName="gap-2"
                />
            </View>
            <View className="absolute bottom-0 right-0 items-center justify-center w-16 h-16 p-2 m-4 my-6 rounded-full bg-primary-700">
                <TouchableOpacity
                    onPress={() => {
                        let refuelling = '{}'

                        replace(
                            `/(drawer)/fleet/(refuellings)/newrefuelling/${refuelling}`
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
