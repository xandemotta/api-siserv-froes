import { router, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { TravelCard } from '@/components/travel/travel-card'
import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { ITravel } from '@/types/entities/travel'
import { MenuHeader } from '@/components/ui/menu-header'
import { useTravels } from '@/hooks/use-travels'

export default function Travels() {
    const { push } = useRouter()
    const { bottom } = useSafeAreaInsets()

    const [travelToSearch, setTravelToSearch] = useState('')

    const {
        travels,
        refetchTravels,
        isFetchingTravels,
        isErrorTravels,
        isLoadingTravels,
    } = useTravels()

    const onDelete = (travel: ITravel) => {
        showWarningMessage('Não é possivel remover viagem em andamento.')
    }

    const renderItem = useCallback(
        ({ item }: { item: ITravel }) => {
            if (
                item.noviagem === parseInt(travelToSearch) &&
                item.app_situacao >= 1 &&
                item.app_situacao < 3
            ) {
                let travelJSON = JSON.stringify(item)
                return (
                    <TravelCard
                        data={item}
                        onDelete={onDelete}
                        onPress={() =>
                            push(
                                `/(drawer)/driver/(travels)/travel/${travelJSON}`
                            )
                        }
                    />
                )
            }

            if (
                travelToSearch === '' &&
                item.app_situacao >= 1 &&
                item.app_situacao < 3
            ) {
                let travelJSON = JSON.stringify(item)
                return (
                    <TravelCard
                        data={item}
                        onDelete={onDelete}
                        onPress={() =>
                            push(
                                `/(drawer)/driver/(travels)/travel/${travelJSON}`
                            )
                        }
                    />
                )
            }
            return null
        },

        [travelToSearch]
    )

    useEffect(() => {
        if (isErrorTravels) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorTravels])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar viagens"
                    onChangeText={setTravelToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={travelToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={travels}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={isFetchingTravels || isLoadingTravels}
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={isFetchingTravels || isLoadingTravels}
                    onRefresh={refetchTravels}
                />
            </View>
        </SafeScreen>
    )
}
