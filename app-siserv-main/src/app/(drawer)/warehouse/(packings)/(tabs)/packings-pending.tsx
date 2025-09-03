import { router, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { showErrorMessage } from '@/lib/toast/toasts'
import { MenuHeader } from '@/components/ui/menu-header'
import { ITask } from '@/types/entities/tasks'
import { TaskCard } from '@/components/tasks/task-card'
import { useAuth } from '@/hooks/useAuth'
import { usePackings } from '@/hooks/packings/use-packings'
import { IPacking, IPackingUpdate } from '@/types/entities/packing'
import { PackingCard } from '@/components/packings/packing-card'
import { packingsService } from '@/services/packings'

export default function PackingsPending() {
    const { push } = useRouter()
    const { accountInfo } = useAuth()
    const { bottom } = useSafeAreaInsets()
    const [packingToSearch, setPackingToSearch] = useState('')

    const {
        packings,
        refetchPackings,
        isLoadingPackings,
        isErrorPackings,
        isFetchingPackings,

        updatePackingAsync,
        isPendingUpdatePacking,
    } = usePackings(accountInfo?.user?.separatorId)

    const handleUpdate = async (packingUpdate: IPackingUpdate) => {
        try {
            await updatePackingAsync(packingUpdate)
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const renderItem = useCallback(
        ({ item }: { item: IPacking }) => {
            if (
                item.noosmovtransp === parseInt(packingToSearch) &&
                (item.status == 0 || item.status == null)
            ) {
                let packingJSON = JSON.stringify(item)

                return (
                    <PackingCard
                        packing={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(packings)/packing/${packingJSON}`
                            )
                        }}
                        isLoading={
                            isPendingUpdatePacking
                            // isFetchingPackings ||
                            // isLoadingPackings
                        }
                        handleUpdate={handleUpdate}
                    />
                )
            }

            if (
                packingToSearch == '' &&
                (item.status == 0 || item.status == null)
            ) {
                let packingJSON = JSON.stringify(item)
                return (
                    <PackingCard
                        packing={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(packings)/packing/${packingJSON}`
                            )
                        }}
                        isLoading={
                            isPendingUpdatePacking
                            // isFetchingPackings ||
                            // isLoadingPackings
                        }
                        handleUpdate={handleUpdate}
                    />
                )
            }

            return null
        },
        [packingToSearch]
    )

    useEffect(() => {
        if (isErrorPackings) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorPackings])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar romaneios"
                    onChangeText={setPackingToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={packingToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={packings}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={isFetchingPackings || isLoadingPackings}
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={isFetchingPackings || isLoadingPackings}
                    onRefresh={refetchPackings}
                />
            </View>
        </SafeScreen>
    )
}
