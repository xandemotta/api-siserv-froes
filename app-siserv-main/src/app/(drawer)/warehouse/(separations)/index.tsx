import { useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { SeparationCard } from '@/components/separations/separation-card'
import { Button } from '@/components/ui/button'
import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import { useSeparations } from '@/hooks/separations/use-separations'
import { useAuth } from '@/hooks/useAuth'
import { showErrorMessage } from '@/lib/toast/toasts'
import { ISeparation } from '@/types/entities/separations'

export default function Separations() {
    const { push } = useRouter()

    const { accountInfo } = useAuth()
    const { bottom } = useSafeAreaInsets()
    const [separationToSearch, setSeparationToSearch] = useState('')

    const [isDesc, setIsDesc] = useState(false)

    const {
        separations,
        refetchSeparations,
        isLoadingSeparations,
        isErrorSeparations,
        isFetchingSeparations,
    } = useSeparations()

    const renderItem = useCallback(
        ({ item }: { item: ISeparation }) => {
            if (item.nosepara === parseInt(separationToSearch)) {
                let separationJSON = JSON.stringify(item)
                let separationItemJSON = JSON.stringify({})
                let codeJSON = JSON.stringify({ code: null })

                return (
                    <SeparationCard
                        separation={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(separations)/separation/${separationJSON}/${separationItemJSON}/${codeJSON}`
                            )
                        }}
                    />
                )
            }

            if (separationToSearch == '') {
                let separationJSON = JSON.stringify(item)
                let separationItemJSON = JSON.stringify({})
                let codeJSON = JSON.stringify({ code: null })

                return (
                    <SeparationCard
                        separation={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(separations)/separation/${separationJSON}/${separationItemJSON}/${codeJSON}`
                            )
                        }}
                    />
                )
            }

            return null
        },
        [separationToSearch]
    )

    useEffect(() => {
        if (isErrorSeparations) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorSeparations])

    const sortedSeparations = useMemo(() => {
        return [...separations].sort((a, b) => {
            if (isDesc) {
                return b.nosepara - a.nosepara
            }

            return a.nosepara - b.nosepara
        })
        // .filter(
        //     (separation: any) =>
        //         separation.concluido != 'T' &&
        //         separation.concluido != 'R' &&
        //         separation.noseparador == accountInfo?.user?.separatorId
        // )
    }, [separations, isDesc])

    return (
        <SafeScreen>
            <MenuHeader />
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

            <Button
                title="Ordenar"
                icon={isDesc ? 'arrow-down' : 'arrow-up'}
                onPress={() => setIsDesc(!isDesc)}
            />

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={sortedSeparations}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={
                                isFetchingSeparations || isLoadingSeparations
                            }
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={isFetchingSeparations || isLoadingSeparations}
                    onRefresh={refetchSeparations}
                />
            </View>
        </SafeScreen>
    )
}
