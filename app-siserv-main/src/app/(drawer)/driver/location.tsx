import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { SafeScreen } from '@/components/ui/safe-screen'
import { MenuHeader } from '@/components/ui/menu-header'
import { TouchableOpacity } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { Image } from 'expo-image'
import { Text } from 'react-native'
import { showErrorMessage } from '@/lib/toast/toasts'
import { Card } from '@/components/ui/card'
import { useLocationScreenController } from '@/controllers/location/use-location-screen-controller'
import { useLocation } from '@/hooks/location/use-location'
import { useAuth } from '@/hooks/useAuth'
import { useLocationController } from '@/controllers/location/use-location-controller'
import clsx from 'clsx'
import { Loading } from '@/components/ui/loading'
import { useTaskManager } from '@/contexts/task-context'

export default function Location() {
    const { taskMessages, clearTaskMessages } = useTaskManager()

    useEffect(() => {
        return () => {
            clearTaskMessages()
        }
    }, [])

    const { accountInfo } = useAuth()

    const vehicles = accountInfo?.user.vehicles
    const vehicle = vehicles?.find(
        (vehicle: any) => vehicle.vehicleType === 'TRACAO'
    )
    const plate = vehicle?.plate
    const {
        status,
        renderItem,
        statusLabel,
        keyExtractor,
        loadingFetch,
        isRegistered,
        toggleFetchTask,
        checkStatusAsync,
    } = useLocationScreenController()

    const {
        locations,
        refetchLocations,
        isFetchingLocations,
        isErrorLocations,
        isLoadingLocations,
    } = useLocation(plate)

    const {
        isSuccessInsertLocation,
        isErrorInsertLocation,
        isPendingInsertLocation,
    } = useLocationController()

    useEffect(() => {
        checkStatusAsync()
    }, [])

    // useEffect(() => {
    //     if (isErrorLocations) {
    //         showErrorMessage(
    //             'Falha na comunicação',
    //             'Verifique sua conexão com a internet e tente novamente.'
    //         )
    //     }
    // }, [isErrorLocations])

    const sortedLocations = useMemo(() => {
        return [...locations].sort((a, b) => b.nogps - a.nogps)
    }, [locations])

    return (
        <SafeScreen>
            <MenuHeader />

            <View className="items-center flex-1 h-full">
                <View className="justify-center flex-1">
                    <View className="flex-col gap-20">
                        <View className="items-center justify-center">
                            {isRegistered ? (
                                <View className="items-center justify-center">
                                    <Text className="text-xl text-white font-title">
                                        Obter localização:{' '}
                                    </Text>
                                    <Text className="text-xl text-white font-title">
                                        {status && statusLabel[status]}
                                    </Text>
                                </View>
                            ) : (
                                <View>
                                    <MaterialCommunityIcons
                                        name="access-point-remove"
                                        size={60}
                                        color={colors.white}
                                    />
                                </View>
                            )}
                        </View>

                        <View className="flex-row gap-4">
                            {isRegistered ? (
                                <View className="items-center justify-center animate-pulse-slow">
                                    <Image
                                        style={{
                                            width: 50,
                                            height: 50,
                                            resizeMode: 'center',
                                            alignSelf: 'center',
                                        }}
                                        source="https://www.mmsoftwares.com.br/assets/img/signal.png"
                                        contentFit="fill"
                                        transition={500}
                                    />
                                </View>
                            ) : (
                                <></>
                            )}

                            <View className="relative flex w-28 h-28">
                                {isRegistered ? (
                                    <View className="absolute items-center justify-center w-full h-full bg-green-700 rounded-full animate-ping-slow"></View>
                                ) : (
                                    <></>
                                )}
                                <TouchableOpacity
                                    className={clsx(
                                        'relative items-center justify-center bg-green-600 rounded-full w-28 h-28 ',
                                        { 'opacity-40': loadingFetch }
                                    )}
                                    disabled={loadingFetch}
                                    onPress={toggleFetchTask}
                                >
                                    {loadingFetch ? (
                                        <Loading size="large" />
                                    ) : (
                                        <MaterialCommunityIcons
                                            name="map-marker-radius"
                                            size={45}
                                            color={colors.white}
                                        />
                                    )}
                                </TouchableOpacity>
                            </View>

                            {isRegistered ? (
                                <View className="items-center justify-center transform rotate-180 animate-pulse-slow">
                                    <Image
                                        style={{
                                            width: 50,
                                            height: 50,
                                            resizeMode: 'center',
                                            alignSelf: 'center',
                                        }}
                                        source="https://www.mmsoftwares.com.br/assets/img/signal.png"
                                        contentFit="fill"
                                        transition={500}
                                    />
                                </View>
                            ) : (
                                <></>
                            )}
                        </View>
                    </View>
                </View>

                <View className="items-center justify-end w-full pb-4 text-center">
                    <Text className="text-white text-md font-title">
                        {taskMessages?.message}
                    </Text>
                    <View className="w-full">
                        <View className="items-center justify-center">
                            {taskMessages?.type == 'error' ? (
                                <Text className="text-danger text-md font-title">
                                    {taskMessages?.error_message}
                                </Text>
                            ) : taskMessages?.type == 'info' ? (
                                <Text className="text-yellow-400 text-md font-title">
                                    Aviso!
                                </Text>
                            ) : (
                                <Text className="text-primary-400 text-md font-title">
                                    OK
                                </Text>
                            )}
                        </View>
                    </View>
                </View>

                <View className="justify-end w-full h-1/5">
                    <Card>
                        <FlatList
                            data={sortedLocations}
                            keyExtractor={keyExtractor}
                            showsVerticalScrollIndicator={false}
                            renderItem={renderItem}
                            ListEmptyComponent={
                                <View className="items-center justify-center flex-1 ">
                                    <View className="items-center">
                                        <MaterialCommunityIcons
                                            name="playlist-remove"
                                            size={42}
                                            color={colors.white}
                                        />

                                        <Text className="text-xl text-white font-title">
                                            Nenhuma localização registrada
                                        </Text>
                                    </View>
                                </View>
                            }
                            contentContainerClassName="gap-2 "
                            onRefresh={refetchLocations}
                            refreshing={
                                isFetchingLocations || isLoadingLocations
                            }
                            maxToRenderPerBatch={5}
                            initialNumToRender={3}
                        />
                    </Card>
                </View>
            </View>
        </SafeScreen>
    )
}
