import { router, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { showErrorMessage } from '@/lib/toast/toasts'
import { MenuHeader } from '@/components/ui/menu-header'
import { useContainers } from '@/hooks/depot/use-containers'
import { IContainer } from '@/types/entities/containers'
import { ContainerCard } from '@/components/depot/container-card'

export default function ContainersPending() {
    const { push } = useRouter()
    const { bottom } = useSafeAreaInsets()
    const [containerToSearch, setContainerToSearch] = useState('')

    const {
        containers,
        refetchContainers,
        isLoadingContainers,
        isErrorContainers,
        isFetchingContainers,
    } = useContainers()

    const renderItem = useCallback(
        ({ item }: { item: IContainer }) => {
            if (containerToSearch.includes(item.container) && !item.end_bloco) {
                let containerJSON = JSON.stringify(item)

                return (
                    <ContainerCard
                        item={item}
                        onPress={() => {
                            push(
                                `/(drawer)/depot/(containers)/container/${containerJSON}`
                            )
                        }}
                    />
                )
            }

            if (containerToSearch == '' && !item.end_bloco) {
                let containerJSON = JSON.stringify(item)
                return (
                    <ContainerCard
                        item={item}
                        onPress={() => {
                            push(
                                `/(drawer)/depot/(containers)/container/${containerJSON}`
                            )
                        }}
                    />
                )
            }

            return null
        },
        [containerToSearch]
    )

    useEffect(() => {
        if (isErrorContainers) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorContainers])

    const sortedContainers = useMemo(() => {
        return [...containers].sort((a, b) => b.nocontainer - a.nocontainer)
    }, [containers])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar separações"
                    onChangeText={setContainerToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={containerToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={sortedContainers}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={
                                isFetchingContainers || isLoadingContainers
                            }
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={isFetchingContainers || isLoadingContainers}
                    onRefresh={refetchContainers}
                />
            </View>
        </SafeScreen>
    )
}
