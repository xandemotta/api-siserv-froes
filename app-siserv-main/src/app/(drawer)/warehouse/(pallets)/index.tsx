import { router, useRouter, useSegments } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
    Animated,
    Dimensions,
    Easing,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { MenuHeader } from '@/components/ui/menu-header'
import { useTasks } from '@/hooks/tasks/use-tasks'
import { ITask } from '@/types/entities/tasks'
import { TaskCard } from '@/components/tasks/task-card'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { useCurrentTaskStore } from '@/stores/warehouse/use-current-task-store'
import { usePalletsController } from '@/controllers/pallets/use-pallets-controller'
import { Camera } from 'react-native-vision-camera'
import { usePallets } from '@/hooks/pallets/use-pallets'
import clsx from 'clsx'
import { httpClient } from '@/lib/axios/http-client'
import { useTaskPallets } from '@/hooks/tasks-pallets/use-task-pallets'
import { Audio } from 'expo-av'
import delay from '@/utils/helpers/delay'
import { SafeScreenY } from '@/components/ui/safe-screen-y'
import * as Linking from 'expo-linking'

export default function TasksPallet() {
    const { push } = useRouter()

    const segments = useSegments()

    useEffect(() => {
        // Construct the path from segments
        const currentPath = `/${segments.join('/')}`
        console.log('Current Path:', currentPath)
    }, [segments])

    const [isExpanded, setIsExpanded] = useState(false)
    const animatedWidth = useRef(new Animated.Value(60)).current
    const descriptionOpacity = useRef(new Animated.Value(0)).current
    const descriptionTranslate = useRef(new Animated.Value(0)).current
    const containerRef = useRef<View>(null)

    const handlePress = () => {
        setIsExpanded((prev) => !prev)

        const targetWidth = isExpanded ? 60 : 200
        const targetOpacity = isExpanded ? 0 : 1
        const targetTranslate = isExpanded ? 20 : 0

        Animated.timing(animatedWidth, {
            toValue: targetWidth,
            duration: 300,
            easing: Easing.ease,
            useNativeDriver: false,
        }).start()

        Animated.timing(descriptionOpacity, {
            toValue: targetOpacity,
            duration: 300,
            useNativeDriver: true,
        }).start()

        Animated.timing(descriptionTranslate, {
            toValue: targetTranslate,
            duration: 300,
            easing: Easing.out(Easing.exp),
            useNativeDriver: true,
        }).start()

        // if (isExpanded) {
        //     closeQrCodeButton()
        // }
    }

    const closeQrCodeButton = () => {
        setIsExpanded(false)
        animatedWidth.setValue(60)
        descriptionOpacity.setValue(0)
        descriptionTranslate.setValue(20)
    }

    const openQrCodeCamera = () => {
        setIsOpenCamera(true)
        setActive(true)
    }

    const { accountInfo } = useAuth()
    const { bottom } = useSafeAreaInsets()
    const [taskToSearch, setTaskToSearch] = useState('')

    const { currentTask, setCurrentTask } = useCurrentTaskStore()

    const [stretchFix, setStretchFix] = useState(0)

    const {
        device,
        hasPermission,

        scanned,
        setScanned,

        active,
        setActive,

        isOpenCamera,
        setIsOpenCamera,

        codeScanner,
        qrCodeRead,
        formatPalletNumberQrCode,
    } = usePalletsController()

    const {
        taskPallets,
        refetchTaskPallets,
        isFetchingTaskPallets,
        isErrorTaskPallets,
        isLoadingTaskPallets,
    } = useTaskPallets()

    const {
        pallets,
        refetchPallets,
        isFetchingPallets,
        isErrorPallets,
        isLoadingPallets,

        getPalletAsync,
        isPendingGetPallet,
    } = usePallets()

    const refetchAll = () => {
        refetchPallets()
        refetchTaskPallets()
    }

    const handleFindPallet = async () => {
        try {
            const nopallet = formatPalletNumberQrCode(qrCodeRead)
            const result: any = await getPalletAsync(nopallet)
            const foundPallet = result[0]
            if (
                foundPallet.nopallet != null ||
                foundPallet.nopallet != undefined
            ) {
                console.log({ foundPallet })
                const palletJSON = JSON.stringify(foundPallet)
                push(
                    `/(drawer)/warehouse/(pallets)/(pallet)/pallet/${palletJSON}`
                )
                return
            }
            showErrorMessage('Não foi encontrado um pallet com este número.')
            return
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const playBeepSound = async () => {
        try {
            const { sound } = await Audio.Sound.createAsync(
                require('@/assets/sounds/warehouse/separations/beep.mp3')
            )
            await sound.playAsync()
        } catch (error) {
            console.error('Error playing sound', error)
        }
    }

    const handleScan = async () => {
        const palletExist = pallets.find(
            (pallet) => pallet.nopallet === formatPalletNumberQrCode(qrCodeRead)
        )

        if (!palletExist) {
            await playBeepSound()
            await delay(100)
            await playBeepSound()

            showWarningMessage(
                'Alerta!',
                'Este pallet não faz parte das tarefas de endereçamento.'
            )
        } else {
            await playBeepSound()
        }

        closeQrCodeButton()
        setStretchFix(0)
        setActive(false)
        await delay(400)
        setIsOpenCamera(false)
        setScanned(false)

        handleFindPallet()
    }

    useEffect(() => {
        setActive(true)
        setScanned(false)

        return () => {
            setActive(false)
            setScanned(false)
        }
    }, [])

    useEffect(() => {
        if (scanned) {
            handleScan()
        }

        const timer = setTimeout(() => {
            if (scanned) {
                setActive(true)
                setScanned(false)
            }
        }, 1000)

        return () => clearTimeout(timer)
    }, [scanned])

    const allPalletsAddressed = (currentTask: ITask) => {
        const sortedPallets = pallets.filter(
            (pallet) => pallet.noosmov_ori == currentTask.noosmov
        )
        const allAddressed = sortedPallets.every(
            (pallet) => pallet.status == 'E'
        )

        if (allAddressed) {
            return true
        }
        return false
    }

    const renderItem = useCallback(
        ({ item }: { item: ITask }) => {
            const allAddressed = allPalletsAddressed(item)

            if (item.noosmov === parseInt(taskToSearch) && !allAddressed) {
                let taskJSON = JSON.stringify(item)
                return (
                    <TaskCard
                        item={item}
                        disableOptions
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(pallets)/(pallet)/(tabs)/pending/${taskJSON}`
                            )
                            setCurrentTask(item)
                        }}
                    />
                )
            }

            if (taskToSearch == '' && !allAddressed) {
                let taskJSON = JSON.stringify(item)
                return (
                    <TaskCard
                        item={item}
                        disableOptions
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(pallets)/(pallet)/(tabs)/pending/${taskJSON}`
                            )
                            setCurrentTask(item)
                        }}
                    />
                )
            }

            return null
        },
        [taskToSearch, taskPallets, pallets]
    )

    useEffect(() => {
        if (isErrorTaskPallets) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorTaskPallets])

    useEffect(() => {
        if (isErrorPallets) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorPallets])

    const sortedTasks = useMemo(() => {
        return [...taskPallets].sort((a, b) => b.noosmov - a.noosmov)
        // .filter(
        //     (task: any) =>
        //         // task.appwms == 'T' &&
        //         task.noseparador != null &&
        //         task.noseparador == accountInfo?.user?.separatorId
        // )
    }, [taskPallets])

    if (isOpenCamera) {
        return (
            <SafeScreenY>
                {!hasPermission ? (
                    <View className="items-center justify-center h-full gap-8 m-4">
                        <MaterialCommunityIcons
                            name="camera-off"
                            size={42}
                            color={colors.white}
                        />

                        <Text className="text-xl text-white font-title">
                            Não foi permitido o uso da câmera, por gentileza
                            tente novamente
                        </Text>

                        <Button
                            title="Permitir o uso da câmera"
                            className="bg-green-600"
                            onPress={async () => {
                                await Camera.requestCameraPermission()
                            }}
                        />
                    </View>
                ) : device && hasPermission ? (
                    <View className="items-center justify-end h-full min-w-full">
                        <Camera
                            isActive={active}
                            device={device}
                            codeScanner={codeScanner}
                            style={{
                                ...StyleSheet.absoluteFillObject,
                                width:
                                    Dimensions.get('screen').width -
                                    1 +
                                    stretchFix,
                            }}
                            onInitialized={() => setStretchFix(1)}
                            onError={(error) => console.log(error)}
                        />

                        <View className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 m-4 rounded-full bg-slate-100">
                            <TouchableOpacity
                                onPress={async () => {
                                    closeQrCodeButton()
                                    setStretchFix(0)
                                    setActive(false)
                                    await delay(400)
                                    setIsOpenCamera(false)
                                    setScanned(false)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="arrow-left"
                                    size={20}
                                />
                            </TouchableOpacity>
                        </View>
                        {scanned ? (
                            <View className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full">
                                <TouchableOpacity
                                    onPress={() => {
                                        setStretchFix(0)
                                        setActive(false)
                                        setIsOpenCamera(false)
                                        setScanned(false)
                                    }}
                                >
                                    <MaterialCommunityIcons
                                        name="check"
                                        size={30}
                                        color={colors.white}
                                    />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <></>
                        )}
                    </View>
                ) : (
                    <View className="items-center justify-center">
                        <Text className="font-bold text-white">
                            Não foi possível encontrar a Câmera, tente novamente
                        </Text>
                    </View>
                )}
            </SafeScreenY>
        )
    }

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar tarefas"
                    onChangeText={setTaskToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={taskToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={sortedTasks}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={
                                isFetchingTaskPallets ||
                                isLoadingTaskPallets ||
                                isPendingGetPallet
                            }
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={
                        isFetchingTaskPallets ||
                        isLoadingTaskPallets ||
                        isFetchingPallets ||
                        isLoadingPallets ||
                        isPendingGetPallet
                    }
                    onRefresh={refetchAll}
                    initialNumToRender={10}
                />
            </View>

            {/* <View className="absolute bottom-0 right-0 items-center justify-center pb-4 ">
                <View className="flex-col gap-2 ">
                    <View className="relative items-center justify-center w-16 h-16 p-2 m-4 bg-blue-500 rounded-full">
                        <TouchableOpacity
                            onPress={() => {
                                console.log('teste')
                                setIsOpenCamera(true)
                                setActive(true)
                            }}
                        >
                            <MaterialCommunityIcons
                                name="qrcode"
                                size={35}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </View> */}

            {isExpanded ? (
                <Pressable
                    className="absolute z-40 w-full h-full p-8 "
                    onPress={closeQrCodeButton}
                ></Pressable>
            ) : null}

            <View className="absolute bottom-0 right-0 z-50 items-center justify-center pb-4">
                <View className="flex-col gap-2 ">
                    <TouchableOpacity
                        onPress={() => {
                            if (isExpanded) {
                                openQrCodeCamera()
                            } else {
                                handlePress()
                            }
                        }}
                        disabled={
                            isLoadingPallets ||
                            isFetchingPallets ||
                            isPendingGetPallet
                        }
                    >
                        <Animated.View
                            className={clsx(
                                'items-center justify-center w-16 h-16 p-2 m-4 bg-blue-500 rounded-full',
                                {
                                    'opacity-40':
                                        isLoadingPallets ||
                                        isFetchingPallets ||
                                        isPendingGetPallet,
                                }
                            )}
                            style={{
                                width: animatedWidth,
                            }}
                        >
                            <View className="flex-row items-center justify-start gap-2 px-2">
                                <MaterialCommunityIcons
                                    name="qrcode"
                                    size={35}
                                    color={colors.white}
                                />

                                {isExpanded && (
                                    <Animated.View
                                        style={{
                                            opacity: descriptionOpacity,
                                            transform: [
                                                {
                                                    translateX:
                                                        descriptionTranslate,
                                                },
                                            ],
                                        }}
                                    >
                                        <Text className="text-center text-white">
                                            Ler pallet
                                        </Text>
                                    </Animated.View>
                                )}
                            </View>
                        </Animated.View>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeScreen>
    )
}
