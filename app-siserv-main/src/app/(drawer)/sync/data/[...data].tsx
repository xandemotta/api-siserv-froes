import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Screen } from '@/components/ui/screen'
import { ScrollView, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { syncService } from '@/services/sync'
import useSync from '@/hooks/sync/use-sync'
import JSONInput from 'react-json-editor-ajrm'
import locale from 'react-json-editor-ajrm/locale/en'

export default function Data() {
    const { push, replace, back } = useRouter()
    const { data }: any = useLocalSearchParams()
    const [sync, setSync] = useState<any>(null)
    const [syncData, setSyncData] = useState<any>(null)
    const [syncMessage, setSyncMessage] = useState<any>(null)

    useEffect(() => {
        if (data) {
            try {
                const decodedData = decodeURIComponent(data)
                const parsedSync = JSON.parse(decodedData)
                const parsedData = JSON.parse(parsedSync?.data)
                const parsedMessage = JSON.parse(parsedSync?.message)
                setSync(parsedSync)
                setSyncData(parsedData)
                setSyncMessage(parsedMessage)
            } catch (error) {
                console.error('Erro ao decodificar e parsear o JSON:', error)
            }
        }
    }, [])

    const { refetchSync } = useSync()

    const remove = async () => {
        await syncService.remove(sync?.id)
        refetchSync()

        back()
    }

    const update = async () => {
        await syncService.update(sync?.id, syncData)
    }

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Sincronização N.º ${sync?.id}`,
                }}
            />

            <Screen>
                <ScrollView>
                    <View className="flex-1 gap-4">
                        <View className="flex-1 gap-4">
                            <View>
                                <Text className="font-bold text-white">
                                    DATA:{' '}
                                </Text>
                                <Text className="text-white">
                                    {JSON.stringify(syncData, null, 2)}
                                </Text>
                            </View>

                            <View>
                                <Text className="font-bold text-white">
                                    MESSAGE:{' '}
                                </Text>
                                <Text className="text-white">
                                    {JSON.stringify(syncMessage, null, 2)}
                                </Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>

                <View className="absolute bottom-0 right-0 z-50 items-center justify-center pb-4">
                    <View className="flex-col gap-2">
                        <View className="items-center justify-center w-16 h-16 p-2 m-4 bg-red-600 rounded-full">
                            <TouchableOpacity onPress={remove}>
                                <MaterialCommunityIcons
                                    name="trash-can"
                                    size={35}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Screen>
        </>
    )
}
