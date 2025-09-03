import { router } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { SyncCard } from '@/components/sync/sync-card'
import ConfirmModal from '@/components/ui/confirm-modal'
import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import useSync from '@/hooks/sync/use-sync'
import { showErrorMessage } from '@/lib/toast/toasts'
import { syncService } from '@/services/sync'
import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
// import * as FileSystem from 'expo-file-system'

export default function Sync() {
    const dbPath =
        'file:///data/user/0/com.mmsoftwares.siserv/databases/database.sqlite3'
    // const tempPath = FileSystem.cacheDirectory
    // const destinationPath = tempPath + 'database_backup.sqlite3'

    const { sync, refetchSync, isFetchingSync, isErrorSync, isLoadingSync } =
        useSync()

    const { bottom } = useSafeAreaInsets()
    const [syncToSearch, setSyncToSearch] = useState('')
    const [filteredSyncs, setFilteredSyncs] = useState([])
    const [isConfirmVisible, setIsConfirmVisible] = useState(false)
    const [isBackupVisible, setIsBackupVisible] = useState(false)

    useEffect(() => {
        if (isErrorSync) {
            showErrorMessage('Não foi possível listar as sincronizações.')
        }
    }, [isErrorSync])

    const removeAll = async () => {
        try {
            await syncService.removeAll()
            await refetchSync()
        } catch (error: any) {
            console.log('Sync: removeAll', error)
        }
    }

    // const backupDb = async () => {
    //     try {
    //         await FileSystem.copyAsync({
    //             from: dbPath,
    //             to: destinationPath,
    //         })

    //         console.log('Banco copiado para:', tempPath)

    //         // Abre o seletor de arquivos para o usuário escolher onde salvar
    //         const res = await DocumentPicker.getDocumentAsync({
    //             type: '*/*',
    //             copyToCacheDirectory: false,
    //         })

    //         if (res.canceled) {
    //             console.log('Usuário cancelou a operação.')
    //             return
    //         }

    //         const targetPath = res.assets[0].uri // Caminho escolhido pelo usuário

    //         // Copia o arquivo para o local escolhido
    //         await FileSystem.copyAsync({
    //             from: tempPath,
    //             to: targetPath,
    //         })

    //         console.log('Banco salvo em:', targetPath)
    //     } catch (error) {
    //         console.error('Erro ao copiar banco de dados: ', error)
    //     }
    // }

    const renderItem = useCallback(
        ({ item }: { item: any }) => {
            const syncItemStringified = encodeURIComponent(JSON.stringify(item))

            return (
                <SyncCard
                    data={item}
                    onPress={() =>
                        router.push(`/sync/data/${syncItemStringified}`)
                    }
                />
            )
        },
        [syncToSearch, refetchSync]
    )

    useEffect(() => {
        if (syncToSearch) {
            const searchResults = sync.filter((sync) => {
                return (
                    sync?.data.toString()?.includes(syncToSearch) ||
                    sync?.id === parseInt(syncToSearch)
                )
            })
            if (
                JSON.stringify(searchResults) !== JSON.stringify(filteredSyncs)
            ) {
                setFilteredSyncs(searchResults)
            }
        } else {
            if (JSON.stringify(sync) !== JSON.stringify(filteredSyncs)) {
                setFilteredSyncs(sync)
            }
        }
    }, [syncToSearch, sync])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar Sincronizações"
                    onChangeText={setSyncToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={syncToSearch}
                />
            </Input>
            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={sync}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={isFetchingSync || isLoadingSync}
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={isFetchingSync || isLoadingSync}
                    onRefresh={refetchSync}
                />
            </View>

            <View className="absolute bottom-0 right-0 z-50 items-center justify-center pb-4">
                {/* <View className="flex-col gap-2">
                    <View className="items-center justify-center w-16 h-16 p-2 m-4 bg-blue-600 rounded-full">
                        <TouchableOpacity onPress={() => backupDb()}>
                            <MaterialCommunityIcons
                                name="database-arrow-up"
                                size={35}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>
                </View> */}

                <View className="flex-col gap-2">
                    <View className="items-center justify-center w-16 h-16 p-2 m-4 bg-red-600 rounded-full">
                        <TouchableOpacity
                            onPress={() => setIsConfirmVisible(true)}
                        >
                            <MaterialCommunityIcons
                                name="trash-can"
                                size={35}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <ConfirmModal
                action="Deletar todas as sincronizações"
                handleConfirm={removeAll}
                iconName="trash-can"
                buttonTitle="Deletar"
                buttonClassName="bg-red-600"
                isConfirmVisible={isConfirmVisible}
                handleIsConfirmVisible={setIsConfirmVisible}
                isLoading={isFetchingSync}
            />
        </SafeScreen>
    )
}
