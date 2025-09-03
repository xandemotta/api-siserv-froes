import { useRouter } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'
import { AppState, FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { PortOpCard } from '@/components/portops/portop-card'
import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { showErrorMessage } from '@/lib/toast/toasts'
import { ITravel } from '@/types/entities/travel'

export default function PortOpsPending() {
    const { push } = useRouter()
    const { bottom } = useSafeAreaInsets()
    const [travelToSearch, setTravelToSearch] = useState('')

    const [appState, setAppState] = useState(AppState.currentState)
    const [isForeground, setIsForeground] = useState(false)
    const [isRunning, setIsRunning] = useState(true)
    const [isRunningTask, setIsRunningTask] = useState(false)

    // const {
    //     travels,
    //     refetchTravels,
    //     isFetchingTravels,
    //     isErrorTravels,
    //     isLoadingTravels,
    // } = useTravels()

    const travels = [
        {
            id: 13,
            id_user: 'clv5ly6vo0006tsh9zu283noe',
            id_sync: 'cm7ntmskb0002djkot5pw6zkw',
            id_company: 'clv5ly6kp0000tsh99f85za43',
            noviagem: 64,
            statusviagem: 'Pendente                                ',
            data: '2025-02-27T03:00:00.000Z',
            placacav: 'AAD7A59',
            placacar: 'ACN8D58',
            placacar2: null,
            kmpercorrer: null,
            peso_carga: 1,
            especie: 'CAIXAS',
            prod_pred: 'TESTE',
            nommot: 'MARCELO OLINDINO DA CUNHA',
            vlr_mot: 1500,
            app_situacao: 1,
            end_coleta: 'AVENIDA OSVALDO REIS N 3385 SALA 811',
            end_entrega: 'RUA DONA FRANCISCA N 7200',
            nocli_tom: 1003,
            nomcli_tom: '1003 TESTE NOME CNPJ',
            nomcli_contr: null,
            nomcid_ori: 'ITAJAI',
            ufcid_ori: 'SC',
            nomcid_dest: 'JOINVILLE',
            ufcid_dest: 'SC',
            tipo_reboque: 'PORTA CONTAINER 40 3 EIXOS',
            tipo_reboque2: null,
            dataagend: '2025-02-28T03:00:00.000Z',
            horaagend: '12X12',
            datacoleta: null,
            horacoleta: null,
            list_ctrc: null,
            app_justif_cancelamento: '',
            nfaemp: '1 - NOME FANTASIA EMPRESA',
            cpfmot: '005.943.879-73    ',
            controle_cntr: 'T',
            local_agend: '1167 - TESTE',
            local_vazio: '1864 - TESTE',
            datavazio: null,
            datacoletavazio: null,
            datademurge: '2025-01-25T03:00:00.000Z',
            created_at: '2025-02-27T20:52:46.000Z',
            updated_at: '2025-02-27T21:19:28.000Z',
        },
    ]

    const isErrorTravels = false
    const refetchTravels = () => null
    const isFetchingTravels = false
    const isLoadingTravels = false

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
                    <PortOpCard
                        data={item}
                        onDelete={onDelete}
                        onPress={() =>
                            push(
                                `/(drawer)/driver/portops/portop/${travelJSON}`
                            )
                        }
                    />
                )
            }
            if (travelToSearch === '' && item.app_situacao === 0) {
                let travelJSON = JSON.stringify(item)
                return (
                    <PortOpCard
                        data={item}
                        onDelete={onDelete}
                        onPress={() =>
                            push(
                                `/(drawer)/driver/portops/portop/${travelJSON}`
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
