import { MaterialCommunityIcons } from '@expo/vector-icons'
import { FlatList, Text, View } from 'react-native'

import { colors } from '@/styles/colors'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { router, Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { Screen } from '@/components/ui/screen'
import { showErrorMessage } from '@/lib/toast/toasts'
import { usePackingsItens } from '@/hooks/packings/use-packings-itens'
import {
    IPacking,
    IPackingConcludeCheck,
    IPackingItem,
} from '@/types/entities/packing'
import { PackingCardItem } from '@/components/packings/packing-card-item'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/useAuth'
import { formatDateToSQL } from '@/utils/formatters/format-date-time'
import { usePackingsVolumes } from '@/hooks/packings/use-packings-volumes'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { Card } from '@/components/ui/card'
import React from 'react'

export default function Packing() {
    const { push } = useRouter()

    const { accountInfo } = useAuth()
    const { packing }: any = useLocalSearchParams()
    const _packing: IPacking = JSON.parse(packing)

    const [packingItemToSearch, setPackingItemToSearch] = useState('')
    const [showConcluded, setShowConcluded] = useState(false)
    const [filteredPackings, setFilteredPackings] = useState([])

    const {
        packingsItens,
        packingsItensLength,
        isErrorPackingsItens,
        refetchPackingsItens,
        isLoadingPackingsItens,
        isFetchingPackingsItens,

        concludeCheckAsync,
        isPendingConcludeCheck,
    } = usePackingsItens(_packing.noosmovtransp)

    const handleConcludeCheck = async (packingItem: IPackingItem) => {
        try {
            const date = formatDateToSQL(new Date())
            const concludeCheck: IPackingConcludeCheck = {
                noosmovtransp: _packing.noosmovtransp,
                noosmov: packingItem.noosmov,
                confvolume_datahora: date,
                confvolume_noseparador: accountInfo?.user?.separatorId,
            }
            // console.log(JSON.stringify(concludeCheck, null, 2))
            await concludeCheckAsync(concludeCheck)
        } catch (error) {
            console.log(error)
        }
    }

    const handleRemakeCheck = async (packingItem: IPackingItem) => {
        try {
            const concludeCheck: IPackingConcludeCheck = {
                noosmovtransp: _packing.noosmovtransp,
                noosmov: packingItem.noosmov,
                confvolume_datahora: null,
                confvolume_noseparador: null,
            }
            // console.log(JSON.stringify(concludeCheck, null, 2))
            await concludeCheckAsync(concludeCheck)
        } catch (error) {
            console.log(error)
        }
    }

    const renderItem = useCallback(
        ({ item }: { item: IPackingItem }) => {
            if (!showConcluded && item.confvolume_datahora === null) {
                let packingJSON = JSON.stringify(_packing)
                let packingItemJSON = JSON.stringify(item)
                return (
                    <PackingCardItem
                        packing={_packing}
                        packingItem={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(packings)/packingItem/${packingJSON}/${packingItemJSON}`
                            )
                        }}
                        isLoading={isPendingConcludeCheck}
                        handleConcludeCheck={() => handleConcludeCheck(item)}
                        handleRemakeCheck={() => handleRemakeCheck(item)}
                    />
                )
            }

            if (showConcluded) {
                let packingJSON = JSON.stringify(_packing)
                let packingItemJSON = JSON.stringify(item)
                return (
                    <PackingCardItem
                        packing={_packing}
                        packingItem={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(packings)/packingItem/${packingJSON}/${packingItemJSON}`
                            )
                        }}
                        isLoading={isPendingConcludeCheck}
                        handleConcludeCheck={() => handleConcludeCheck(item)}
                        handleRemakeCheck={() => handleRemakeCheck(item)}
                    />
                )
            }

            return null
        },
        [
            packingItemToSearch,
            isPendingConcludeCheck,
            packingsItens,
            refetchPackingsItens,
            showConcluded,
        ]
    )

    useEffect(() => {
        if (isErrorPackingsItens) {
            showErrorMessage(
                'Falha na comunicação.',
                'Não foi possível listar as tarefas'
            )
        }
    }, [isErrorPackingsItens])

    const sortedPackingsItens = packingsItens.sort(
        (a, b) => a.noosmov - b.noosmov
    )

    const concludedPackingsItens = packingsItens.filter(
        (item) => item.confvolume_datahora !== null
    )

    useEffect(() => {
        if (packingItemToSearch) {
            const searchResults = sortedPackingsItens.filter(
                (packingItem: IPackingItem) => {
                    return (
                        packingItem?.noosmov ===
                            parseInt(packingItemToSearch) ||
                        packingItem?.nomtransp?.includes(packingItemToSearch) ||
                        packingItem?.codcli
                            ?.toLowerCase()
                            .includes(packingItemToSearch.toLowerCase()) ||
                        packingItem?.refcli
                            ?.toLowerCase()
                            .includes(packingItemToSearch.toLowerCase()) ||
                        packingItem?.numarm
                            ?.toLowerCase()
                            .includes(packingItemToSearch.toLowerCase()) ||
                        packingItem?.pedido
                            ?.toLowerCase()
                            .includes(packingItemToSearch.toLowerCase())
                    )
                }
            )
            if (
                JSON.stringify(searchResults) !==
                JSON.stringify(filteredPackings)
            ) {
                setFilteredPackings(searchResults)
            }
        } else {
            if (
                JSON.stringify(sortedPackingsItens) !==
                JSON.stringify(filteredPackings)
            ) {
                setFilteredPackings(sortedPackingsItens)
            }
        }
    }, [packingItemToSearch, sortedPackingsItens])

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Romaneio N.º ${_packing.noosmovtransp}`,
                }}
            />

            <Screen>
                <View className="pb-4">
                    <Input>
                        <Input.Field
                            placeholder="Pesquisar tarefas"
                            onChangeText={setPackingItemToSearch}
                            autoCorrect={false}
                            autoCapitalize="none"
                            returnKeyType="next"
                            enablesReturnKeyAutomatically
                            value={packingItemToSearch}
                        />
                    </Input>
                </View>

                <TouchableOpacity
                    onPress={() => setShowConcluded(!showConcluded)}
                >
                    <Card>
                        <View className="flex-row items-center justify-between w-full gap-1 rounded-lg">
                            <View className="flex-row ">
                                <Card.Title>Itens concluídos: </Card.Title>

                                <Text className="text-[13px] leading-[20px]  font-subtitle text-zinc-300">
                                    {concludedPackingsItens.length} de{' '}
                                    {sortedPackingsItens.length}
                                </Text>
                            </View>

                            <View>
                                <MaterialCommunityIcons
                                    name={showConcluded ? 'eye' : 'eye-off'}
                                    size={22}
                                    color={colors.white}
                                />
                            </View>
                        </View>
                    </Card>
                </TouchableOpacity>

                <FlatList
                    data={filteredPackings}
                    renderItem={renderItem}
                    // keyExtractor={(item) => item.noseparamov.toString()}
                    contentContainerClassName="gap-4"
                    ListEmptyComponent={() => (
                        <View className="items-center opacity-50">
                            <MaterialCommunityIcons
                                name="playlist-remove"
                                size={42}
                                color={colors.white}
                            />

                            <Text className="text-base text-white font-title">
                                Nenhum item encontrado
                            </Text>
                        </View>
                    )}
                    onRefresh={refetchPackingsItens}
                    refreshing={
                        isLoadingPackingsItens || isFetchingPackingsItens
                    }
                />
            </Screen>
        </>
    )
}
