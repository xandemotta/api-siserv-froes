import { MaterialCommunityIcons } from '@expo/vector-icons'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'

import { SeparationConcludeModal } from '@/components/separations/separation-conclude-modal'
import { SeparationItemCard } from '@/components/separations/separation-item-card'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Screen } from '@/components/ui/screen'
import { useSeparationsController } from '@/controllers/separations/use-separations-controller'
import { useSeparations } from '@/hooks/separations/use-separations'
import { useSeparationsItens } from '@/hooks/separations/use-separations-itens'
import { useSeparationsSerialsItens } from '@/hooks/separations/use-separations-serials-itens'
import { showErrorMessage } from '@/lib/toast/toasts'
import { colors } from '@/styles/colors'
import { ISeparation, ISeparationMov } from '@/types/entities/separations'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'

export default function Separation() {
    const { push, back } = useRouter()

    const [isLoading, setIsLoading] = useState(false)
    const [separationToSearch, setSeparationToSearch] = useState('')
    const [filteredSeparations, setFilteredSeparations] = useState([])

    const [currentSeparationMov, setCurrentSeparationMov] =
        useState<ISeparationMov | null>(null)

    const { separation }: any = useLocalSearchParams()

    const _separation: ISeparation = JSON.parse(separation[0])
    const _separationItem: ISeparationMov = JSON.parse(separation[1])
    const _code: any = JSON.parse(separation[2])

    const {
        separationsItens,
        refetchSeparationsItens,
        isFetchingSeparationsItens,
        isErrorSeparationsItens,
        isLoadingSeparationsItens,

        isPendingGetSeparationMovSerials,
        isPendingUpdateSeparationMovSerial,
    } = useSeparationsItens(_separation.nosepara)

    const {
        isPendingConcludeSeparation,
        concludeSeparation,

        isConcludeVisible,
        setIsConcludeVisible,
    } = useSeparationsController()

    const {
        separationSerialsItensLength,
        isPendingInsertSeparationSerialItens,

        isPendingRevertSeparationSerialItens,
    } = useSeparationsSerialsItens({
        nosepara: _separation.nosepara,
        noosmov: currentSeparationMov?.noosmov,
        itemnoosmov: currentSeparationMov?.itemnoosmov,
    })

    const { isPendingSeparateItens } = useSeparations(_separation.nosepara)

    const [separatedValue, setSeparatedValue] = useState<number | null>(
        separationSerialsItensLength
    )
    const [showConcluded, setShowConcluded] = useState(false)
    const [isAllConcluded, setIsAllConcluded] = useState(false)

    const compare = (a, b) => {
        a = a !== undefined ? a : ''
        b = b !== undefined ? b : ''

        const isANumber = !isNaN(a)
        const isBNumber = !isNaN(b)

        if (isANumber && isBNumber) {
            // Ambos são numeros, comparar numericamente
            return Number(a) - Number(b)
        } else if (!isANumber && !isBNumber) {
            // Ambos são letras, comparar alfabeticamente
            return a.localeCompare(b)
        } else if (isANumber) {
            // Se A for um numero e B uma letra, numero vem primeiro
            return -1
        } else {
            // Se B for um numero e A uma letra, letra vem primeiro
            return 1
        }
    }

    const sortAddresses = (a, b) => {
        let result = compare(a.linha, b.linha)
        if (result !== 0) return result

        result = compare(a.bloco, b.bloco)
        if (result !== 0) return result

        result = compare(a.nivel, b.nivel)
        if (result !== 0) return result

        return compare(a.apto, b.apto)
    }

    const handleConclude = async (nosepara: number) => {
        if (!isAllConcluded) {
            showErrorMessage(
                'Falha ao concluir.',
                'Precisa separar todos os itens da separação'
            )
            return
        }

        await concludeSeparation(nosepara)

        push('/warehouse/separations')
    }

    useEffect(() => {
        let loading =
            isPendingSeparateItens ||
            isLoadingSeparationsItens ||
            isFetchingSeparationsItens ||
            isPendingGetSeparationMovSerials ||
            isPendingUpdateSeparationMovSerial ||
            isPendingInsertSeparationSerialItens ||
            isPendingRevertSeparationSerialItens
        setIsLoading(loading)
    }, [
        isPendingSeparateItens,
        isLoadingSeparationsItens,
        isFetchingSeparationsItens,
        isPendingGetSeparationMovSerials,
        isPendingUpdateSeparationMovSerial,
        isPendingInsertSeparationSerialItens,
        isPendingRevertSeparationSerialItens,
    ])

    useEffect(() => {
        if (isErrorSeparationsItens) {
            showErrorMessage(
                'Falha na comunicação.',
                'Por favor verifique a conexão.'
            )
        }
    }, [isErrorSeparationsItens])

    const sortedSeparationsItens = separationsItens.sort(sortAddresses)
    const concludedSeparationsItens = separationsItens.filter(
        (item) => item.qtdeseparado !== 0
    )

    useEffect(() => {
        const isSameItemAsCode =
            _code?.separationItem?.noosmov === _separationItem.noosmov &&
            _code?.separationItem?.itemnoosmov ===
                _separationItem.itemnoosmov &&
            _code?.separationItem?.nopro === _separationItem.nopro &&
            _code?.separationItem?.gen_noseparamov ===
                _separationItem.gen_noseparamov
        if (
            _code.isAddressCorrect &&
            _code.isPalletCorrect &&
            isSameItemAsCode
        ) {
            setCurrentSeparationMov(_code.separationItem)
            return
        }

        if (currentSeparationMov === null) {
            setCurrentSeparationMov(sortedSeparationsItens[0])
            return
        }
    }, [])

    useEffect(() => {
        const isAllConcludedAlready =
            concludedSeparationsItens.length === sortedSeparationsItens.length
        setIsAllConcluded(isAllConcludedAlready)

        if (isAllConcludedAlready) {
            setShowConcluded(false)
        }

        if (separationToSearch) {
            const searchResults = sortedSeparationsItens.filter(
                (separationItem: ISeparationMov) => {
                    return (
                        separationItem?.nomtransp?.includes(
                            separationToSearch
                        ) ||
                        separationItem?.codcli
                            ?.toLowerCase()
                            .includes(separationToSearch.toLowerCase()) ||
                        separationItem?.refcli
                            ?.toLowerCase()
                            .includes(separationToSearch.toLowerCase()) ||
                        separationItem?.numarm
                            ?.toLowerCase()
                            .includes(separationToSearch.toLowerCase()) ||
                        separationItem?.pedido
                            ?.toLowerCase()
                            .includes(separationToSearch.toLowerCase()) ||
                        separationItem?.nopro ===
                            parseInt(separationToSearch) ||
                        separationItem?.descricao
                            ?.toLowerCase()
                            .includes(separationToSearch.toLowerCase())
                    )
                }
            )
            if (
                JSON.stringify(searchResults) !==
                JSON.stringify(filteredSeparations)
            ) {
                setFilteredSeparations(searchResults)
            }
        } else {
            if (
                JSON.stringify(sortedSeparationsItens) !==
                JSON.stringify(filteredSeparations)
            ) {
                setFilteredSeparations(sortedSeparationsItens)
            }
        }
    }, [separationToSearch, sortedSeparationsItens])

    const renderItem = useCallback(
        ({ item }: { item: ISeparationMov }) => {
            if (
                !showConcluded &&
                (item.qtdeseparado === 0 || item.qtdeseparado === null)
            ) {
                return (
                    <SeparationItemCard
                        addressCode={_code}
                        separation={_separation}
                        separationItem={item}
                        separationsItens={sortedSeparationsItens}
                        separatedValue={separatedValue}
                        setSeparatedValue={setSeparatedValue}
                        currentSeparationMov={currentSeparationMov}
                        setCurrentSeparationMov={setCurrentSeparationMov}
                        isLoading={isLoading}
                    />
                )
            }

            if (showConcluded) {
                return (
                    <SeparationItemCard
                        addressCode={_code}
                        separation={_separation}
                        separationItem={item}
                        separationsItens={sortedSeparationsItens}
                        separatedValue={separatedValue}
                        setSeparatedValue={setSeparatedValue}
                        currentSeparationMov={currentSeparationMov}
                        setCurrentSeparationMov={setCurrentSeparationMov}
                        isLoading={isLoading}
                    />
                )
            }

            return null
        },
        [separatedValue, separationsItens, showConcluded, currentSeparationMov]
    )

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Separação N.º ${_separation.nosepara}`,
                }}
            />

            <Screen>
                <View className="pb-4">
                    <Input>
                        <Input.Field
                            placeholder="Pesquisar separações"
                            onChangeText={setSeparationToSearch}
                            autoCorrect={false}
                            autoCapitalize="none"
                            returnKeyType="next"
                            enablesReturnKeyAutomatically
                            value={separationToSearch}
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
                                    {concludedSeparationsItens.length} de{' '}
                                    {sortedSeparationsItens.length}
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
                    data={filteredSeparations}
                    renderItem={renderItem}
                    // keyExtractor={(item: ISeparationMov) => item.nosepara.toString()}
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
                    onRefresh={refetchSeparationsItens}
                    refreshing={isFetchingSeparationsItens}
                />
            </Screen>

            {isAllConcluded ? (
                <View className="absolute bottom-0 w-full p-4">
                    <Button
                        title="Concluir separação"
                        className="flex-1 bg-green-800"
                        icon="check-circle"
                        onPress={() => setIsConcludeVisible(true)}
                    />
                </View>
            ) : null}

            <SeparationConcludeModal
                separation={_separation}
                handleConclude={handleConclude}
                isConcludeVisible={isConcludeVisible}
                handleIsConcludeVisible={setIsConcludeVisible}
                isLoading={isPendingConcludeSeparation}
            />

            {/* <LoadingOverlay shouldRender={isPendingSeparateItens} /> */}
        </>
    )
}
