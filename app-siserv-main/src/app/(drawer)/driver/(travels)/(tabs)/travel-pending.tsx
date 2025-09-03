import { useRouter } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'
import { AppState, FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { TravelCard } from '@/components/travel/travel-card'
import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { useTravels } from '@/hooks/use-travels'
import { showErrorMessage } from '@/lib/toast/toasts'
import { ITravel } from '@/types/entities/travel'

export default function Travels() {
    const { push } = useRouter()
    const { bottom } = useSafeAreaInsets()
    const [travelToSearch, setTravelToSearch] = useState('')

    const [appState, setAppState] = useState(AppState.currentState)
    const [isForeground, setIsForeground] = useState(false)
    const [isRunning, setIsRunning] = useState(true)
    const [isRunningTask, setIsRunningTask] = useState(false)

    const {
        travels,
        refetchTravels,
        isFetchingTravels,
        isErrorTravels,
        isLoadingTravels,
    } = useTravels()

    const { removeTravelMutateAsync } = useTravelController()

    const onDelete = async (travel: ITravel) => {
        try {
            await removeTravelMutateAsync(travel)
        } catch (error) {
            console.log('onDelete', error)
        }
    }

    const renderItem = useCallback(
        ({ item }: { item: ITravel }) => {
            if (
                item.noviagem === parseInt(travelToSearch) &&
                item.app_situacao === 0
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
            if (travelToSearch === '' && item.app_situacao === 0) {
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

    const handleAppStateChange = async (nextAppState) => {
        console.log('AppState changed to:', nextAppState)

        setAppState(nextAppState)
        setIsForeground(nextAppState === 'active')

        if (nextAppState === 'active') {
            setIsRunning(true) // Ativa o loop das tarefas
        } else {
            setIsRunning(false) // Para o loop das tarefas
        }
    }

    useEffect(() => {
        const subscription = AppState.addEventListener(
            'change',
            handleAppStateChange
        )

        return () => {
            subscription.remove()
        }
    }, [])

    useEffect(() => {
        let interval: NodeJS.Timeout | null = null

        if (isRunning && !isRunningTask) {
            setIsRunningTask(true)

            interval = setInterval(async () => {
                try {
                    await refetchTravels()
                } catch (error) {
                    console.log(`Error in the task loop: ${error}`)
                }
            }, 20000)
        } else if (!isRunning) {
            if (interval) {
                clearInterval(interval)
            }
            setIsRunningTask(false)
        }

        return () => {
            if (interval) {
                clearInterval(interval)
            }
        }
    }, [isRunning])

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
