import { router, Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
    ActivityIndicator,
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
import { usePallets } from '@/hooks/pallets/use-pallets'
import { IPallet } from '@/types/entities/pallets'
import { PalletCard } from '@/components/pallets/pallet-card'
import { usePalletsController } from '@/controllers/pallets/use-pallets-controller'
import { Button } from '@/components/ui/button'
import { Camera } from 'react-native-vision-camera'
import { Screen } from '@/components/ui/screen'
import { useCurrentTaskStore } from '@/stores/warehouse/use-current-task-store'
import { useTasksItens } from '@/hooks/tasks/use-tasks-itens'
import clsx from 'clsx'
import { usePalletsTransfers } from '@/hooks/pallets/use-pallets-transfers'
import { Audio } from 'expo-av'
import delay from '@/utils/helpers/delay'
import { SafeScreenY } from '@/components/ui/safe-screen-y'

export default function PalletsTransfered() {
    const { push } = useRouter()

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

    const { bottom } = useSafeAreaInsets()
    const [palletToSearch, setPalletToSearch] = useState('')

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
        palletsTransfer,
        refetchPalletsTransfer,
        isFetchingPalletsTransfer,
        isErrorPalletsTransfer,
        isLoadingPalletsTransfer,

        getPalletAsync,
        isPendingGetPallet,
    } = usePalletsTransfers()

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
                push(`/(drawer)/warehouse/(transfers)/pallet/${palletJSON}`)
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
        const palletExist = palletsTransfer.find(
            (pallet) => pallet.nopallet === formatPalletNumberQrCode(qrCodeRead)
        )

        if (!palletExist) {
            await playBeepSound()
            await delay(100)
            await playBeepSound()

            showWarningMessage(
                'Alerta!',
                'Este pallet não está para transferência.'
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

    const renderItem = useCallback(
        ({ item }: { item: IPallet }) => {
            if (
                item.nopallet === parseInt(palletToSearch) &&
                item.status === 'T'
            ) {
                let palletJSON = JSON.stringify(item)
                return (
                    <PalletCard
                        item={item}
                        onPress={() =>
                            push(
                                `/(drawer)/warehouse/(transfers)/pallet/${palletJSON}`
                            )
                        }
                    />
                )
            }

            if (palletToSearch == '' && item.status === 'T') {
                let palletJSON = JSON.stringify(item)
                return (
                    <PalletCard
                        item={item}
                        onPress={() =>
                            push(
                                `/(drawer)/warehouse/(transfers)/pallet/${palletJSON}`
                            )
                        }
                    />
                )
            }

            return null
        },
        [palletToSearch]
    )

    useEffect(() => {
        if (isErrorPalletsTransfer) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorPalletsTransfer])

    const sortedPallets = palletsTransfer
        // .filter((pallet) => pallet.status == 'T')
        .sort((a, b) => b.nopallet - a.nopallet)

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
                    placeholder="Pesquisar pallets"
                    onChangeText={setPalletToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={palletToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={sortedPallets}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={
                                isFetchingPalletsTransfer ||
                                isLoadingPalletsTransfer ||
                                isPendingGetPallet
                            }
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={
                        isFetchingPalletsTransfer ||
                        isLoadingPalletsTransfer ||
                        isPendingGetPallet
                    }
                    onRefresh={refetchPalletsTransfer}
                />
            </View>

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
                            isLoadingPalletsTransfer ||
                            isFetchingPalletsTransfer ||
                            isPendingGetPallet
                        }
                    >
                        <Animated.View
                            className={clsx(
                                'items-center justify-center w-16 h-16 p-2 m-4 bg-blue-500 rounded-full',
                                {
                                    'opacity-40':
                                        isLoadingPalletsTransfer ||
                                        isFetchingPalletsTransfer ||
                                        isPendingGetPallet,
                                }
                            )}
                            style={{
                                width: animatedWidth,
                            }}
                        >
                            <View className="flex-row items-center justify-start gap-2 px-2">
                                {isLoadingPalletsTransfer ||
                                isFetchingPalletsTransfer ||
                                isPendingGetPallet ? (
                                    <ActivityIndicator size="large" />
                                ) : (
                                    <MaterialCommunityIcons
                                        name="qrcode"
                                        size={35}
                                        color={colors.white}
                                    />
                                )}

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
