import { SeparationPartialConfirmModal } from '@/components/separations/separation-partial-confirm-modal'
import { SeparationRevertSerialModal } from '@/components/separations/separation-revert-serial-modal'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Loading } from '@/components/ui/loading'
import CodeScannerScreen from '@/components/utils/code-scanner'
import useCodeScannerController from '@/controllers/utils/use-code-scanner-controller'
import { useSeparations } from '@/hooks/separations/use-separations'
import { useSeparationsItens } from '@/hooks/separations/use-separations-itens'
import { useSeparationsSerialsItens } from '@/hooks/separations/use-separations-serials-itens'
import { queryClient } from '@/lib/react-query/query-client'
import {
    showErrorMessage,
    showSuccessMessage,
    showWarningMessage,
} from '@/lib/toast/toasts'
import { colors } from '@/styles/colors'
import {
    IGetSeparationMovItemSerial,
    ISeparation,
    ISeparationMov,
    ISeparationMovItem,
    ISeparationMovItemSerial,
} from '@/types/entities/separations'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { clsx } from 'clsx'
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { useCallback, useEffect, useState } from 'react'
import {
    Dimensions,
    FlatList,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { Audio } from 'expo-av'
import { formatDateTimeStamp } from '@/utils/formatters/format-date-time'
import delay from '@/utils/helpers/delay'
import { useClientWmsParams } from '@/hooks/client/use-client-wms-params'

export default function SeparationItem() {
    // const [sound, setSound] = useState<Audio.Sound | null>(null)
    // const sound = useRef(new Audio.Sound())
    const { back } = useRouter()
    const { separationItem } = useLocalSearchParams()
    const _separation: ISeparation = JSON.parse(separationItem[0])
    const _separationItem: ISeparationMov = JSON.parse(separationItem[1])

    const screenHeight = Dimensions.get('window').width

    const [isPartialConfirmVisible, setIsPartialConfirmVisible] =
        useState(false)
    const [isRevertSerialModalVisible, setIsRevertSerialModalVisible] =
        useState(false)
    const [isRevertAllSerialsModalVisible, setIsRevertAllSerialsModalVisible] =
        useState(false)

    const [currentSeparationSerialItem, setCurrentSeparationSerialItem] =
        useState(null)

    const [isLoading, setIsLoading] = useState(false)

    const {
        isFetchingSeparationsItens,
        isLoadingSeparationsItens,

        getSeparationMovSerialsAsync,
        isPendingGetSeparationMovSerials,
        isPendingUpdateSeparationMovSerial,
    } = useSeparationsItens(_separation.nosepara)

    const {
        clientWmsParams,
        // clientWmsParamsLength,

        // refetchClientWmsParams,
        // isFetchingClientWmsParams,
        // isLoadingClientWmsParams,
        // isErrorClientWmsParams,
    } = useClientWmsParams(_separationItem.nocli)

    const {
        separationsSerialStorage,
        storeSeparationsSerialStorage,
        deleteSeparationsSerialStorage,
        deleteAllSeparationsSerialStorage,

        getMMKV_Serials,
        setMMKV_Serials,

        separationSerialsItens,
        separationSerialsItensLength,
        isLoadingSeparationSerialsItens,
        isFetchingSeparationSerialsItens,
        refetchSeparationSerialsItens,

        insertSeparationSerialItensAsync,
        isPendingInsertSeparationSerialItens,

        revertSeparationSerialItensAsync,
        isPendingRevertSeparationSerialItens,
        isErrorRevertSeparationSerialItens,
    } = useSeparationsSerialsItens({
        nosepara: _separation.nosepara,
        noosmov: _separationItem?.noosmov,
        itemnoosmov: _separationItem?.itemnoosmov,
    })

    const { separateItensAsync, isPendingSeparateItens, isErrorSeparateItens } =
        useSeparations(_separation.nosepara)

    const [separatedValue, setSeparatedValue] = useState<number | null>(
        separationSerialsItensLength
    )

    const {
        device,
        active,
        setActive,
        scanned,
        setScanned,
        hasPermission,
        setIsOpenCamera,
        qrCodeRead,
        codeScanner,
    } = useCodeScannerController()

    const getSeparateButtonTitle = useCallback(() => {
        if (_separationItem?.qtdeseparado != 0) {
            return 'Refazer'
        }
        if (
            separatedValue > 0 &&
            separatedValue != _separationItem?.qtdesolic
        ) {
            return 'Parcial'
        }
        return 'Total'
    }, [_separationItem, separatedValue, isLoading])

    const getButtonDisable = useCallback(() => {
        if (isLoading) {
            return true
        }

        if (_separationItem?.qtdeseparado != 0) {
            return false
        }

        if (
            (clientWmsParams?.obrig_leitor == 'T' &&
                _separationItem?.qtdesolic != separatedValue &&
                separatedValue == 0) ||
            separatedValue == null
        ) {
            return true
        }

        return false
    }, [isLoading, _separationItem, separatedValue])

    const getSeparateButtonStyle = useCallback(() => {
        if (_separationItem?.qtdeseparado != 0) {
            return 'flex-1 flex-col bg-orange-500'
        }

        if (
            (clientWmsParams?.obrig_leitor == 'T' &&
                _separationItem?.qtdesolic != separatedValue &&
                separatedValue == 0) ||
            separatedValue == null
        ) {
            return 'flex-1 flex-col bg-primary-700 opacity-40'
        }

        if (
            separatedValue > 0 &&
            separatedValue != _separationItem?.qtdesolic
        ) {
            return 'flex-1 flex-col bg-blue-600'
        }
        return 'flex-1 flex-col bg-primary-700'
    }, [_separationItem, separatedValue, isLoading])

    const handleButtonAction = useCallback(() => {
        if (_separationItem?.qtdeseparado != 0) {
            console.log({
                qtdeseparado: '0',
                nosepara: _separationItem.nosepara,
                itemnoosmov: _separationItem.itemnoosmov,
                noosmov: _separationItem.noosmov,
                nopro: _separationItem.nopro,
                gen_noseparamov: _separationItem.gen_noseparamov,
            })
            handleSeparateItens({
                qtdeseparado: '0',
                nosepara: _separationItem.nosepara,
                itemnoosmov: _separationItem.itemnoosmov,
                noosmov: _separationItem.noosmov,
                nopro: _separationItem.nopro,
                gen_noseparamov: _separationItem.gen_noseparamov,
            })
        } else if (
            separatedValue > 0 &&
            separatedValue != _separationItem?.qtdesolic
        ) {
            setIsPartialConfirmVisible(true)
        } else {
            deleteAllSeparationsSerialStorage()
            handleSeparateItens({
                qtdeseparado: _separationItem?.qtdesolic,
                nosepara: _separationItem?.nosepara,
                itemnoosmov: _separationItem?.itemnoosmov,
                noosmov: _separationItem.noosmov,
                nopro: _separationItem.nopro,
                gen_noseparamov: _separationItem.gen_noseparamov,
            })
        }
    }, [_separationItem, separatedValue, isLoading])

    const handleSeparateItens = async (
        separationMovItem: ISeparationMovItem
    ) => {
        try {
            await separateItensAsync(separationMovItem)
            if (isErrorSeparateItens) {
                return
            }
            back()
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const removePifPresent = (qrcode: string) => {
        const regex = /^P(\d+)/

        const match = qrcode.match(regex)

        if (match) {
            return match[1]
        }

        return qrcode
    }

    const isPallet = (qrcode: string) => {
        const regex = /^P(\d+)/

        const match = qrcode.match(regex)

        if (match) {
            console.log('isPallet', true)
            return true
        }

        console.log('isPallet', false)

        return false
    }

    const handleStoreSerial = async (code: string | number) => {
        try {
            let idRandom = `${formatDateTimeStamp(new Date(), false).toString().replace(/\D/g, '')}`

            const storeSerial: any = {
                id: parseInt(`${_separationItem.nopro}` + `${idRandom}`),
                code,
                nosepara: _separationItem.nosepara,
                noosmov: _separationItem.noosmov,
                itemnoosmov: _separationItem.itemnoosmov,
                nopro: _separationItem.nopro,
                sent: false,
                error: false,
                noos: _separationItem.noos,
                item: _separationItem.itemnoosmov,
            }

            console.log({ storeSerial })

            const storedSerial =
                await storeSeparationsSerialStorage(storeSerial)

            return storedSerial
        } catch (error) {
            console.log(error)
            return null
        }
    }

    const handleRevertSerial = async (item: ISeparationMovItemSerial) => {
        try {
            deleteSeparationsSerialStorage(item)

            if (!item.noserial) {
                return
            }

            const revertSerialItens = {
                nosepara: _separation.nosepara,
                noosmov: _separationItem?.noosmov,
                itens: [
                    {
                        nopro: item.nopro,
                        noserial: item.noserial,
                        nosepara: _separation.nosepara,
                        noosmov: _separationItem?.noosmov,
                        itemnoosmov: _separationItem?.itemnoosmov,
                        utilizado: 'F',
                    },
                ],
            }

            const revertSerialItensResult =
                await revertSeparationSerialItensAsync(revertSerialItens)

            if (
                isErrorRevertSeparationSerialItens ||
                !revertSerialItensResult
            ) {
                showErrorMessage(
                    'Falha ao reverter serial.',
                    'Por favor tente novamente.'
                )

                return
            }

            setSeparatedValue(separationSerialsItensLength)
        } catch (error) {
            console.log(error.toString())
        }
    }

    const handleRevertAllSerials = async () => {
        try {
            const itens = separationSerialsItens.map((result) => {
                return {
                    nopro: result.nopro,
                    noserial: result.noserial,
                    nosepara: _separation.nosepara,
                    noosmov: _separationItem?.noosmov,
                    itemnoosmov: _separationItem?.itemnoosmov,
                    utilizado: 'F',
                }
            })

            const revertSerialsItens = {
                nosepara: _separation.nosepara,
                noosmov: _separationItem?.noosmov,
                itens,
            }

            const revertSerialItensResult =
                await revertSeparationSerialItensAsync(revertSerialsItens)

            if (
                isErrorRevertSeparationSerialItens ||
                !revertSerialItensResult
            ) {
                showErrorMessage(
                    'Falha ao reverter seriais.',
                    'Por favor tente novamente.'
                )
                return
            }

            deleteAllSeparationsSerialStorage()
            setSeparatedValue(null)
        } catch (error) {
            console.log(error.toString())
        }
    }

    const handleGetSerial = async (
        storedSerial: IGetSeparationMovItemSerial
    ) => {
        try {
            const result: any = await getSeparationMovSerialsAsync(storedSerial)

            if (result[0].nopro != _separationItem.nopro) {
                showErrorMessage(
                    'Falha',
                    'Este código não pertence ao produto solicitado.'
                )
                return null
            }

            return result
        } catch (error) {
            console.log(error.toString())
            return null
        }
    }

    const handleGetAllSerials = async () => {
        try {
            let data = getMMKV_Serials()
            let pendingData = data.filter((item: any) => !item.noserial)
            let sentData = data.filter((item: any) => item.noserial)
            const result = await handleGetSerial({
                ...data[0],
                qtde: pendingData.length,
            })

            console.log({ pendingData })

            console.log({ result })

            if (!result || !result[0].noserial) {
                return
            }
            var updatedData = pendingData.map((item, index) => ({
                ...item,
                noserial: result[index].noserial,
                nosepara: _separation.nosepara,
                noosmov: _separationItem?.noosmov,
                itemnoosmov: _separationItem?.itemnoosmov,
                itemwms: _separationItem?.itemwms,
                utilizado: 'T',
            }))

            const insertSerialsItens = {
                nosepara: _separation.nosepara,
                noosmov: _separationItem?.noosmov,
                itens: updatedData,
            }

            console.log(JSON.stringify(insertSerialsItens, null, 2))

            const updateResult =
                await insertSeparationSerialItensAsync(insertSerialsItens)

            if (!updateResult) {
                // setMMKV_Serials(data)
                return
            }

            updatedData.forEach((item) => sentData.push(item))

            setMMKV_Serials(sentData)
            return { error: false, serials: sentData }
        } catch (error: any) {
            showErrorMessage('Erro na fila de busca', `${error}`)

            return { error: true, message: error.toString() }
        }
    }

    const handleSendSerials = async () => {
        try {
            await handleGetAllSerials()

            queryClient.invalidateQueries({
                queryKey: [
                    '/separacoes/serial/listarItens',
                    {
                        nosepara: _separation,
                        noosmov: _separationItem?.noosmov,
                        itemnoosmov: _separationItem?.noosmov,
                    },
                ],
            })

            setSeparatedValue(separationSerialsItensLength)
        } catch (error) {}
    }

    const handlePalletSerials = async (code: string | number) => {
        try {
            if (code != _separationItem.nopallet) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showErrorMessage(
                    'Falha',
                    'Este código não pertence ao pallet solicitado'
                )
                return
            }

            await playBeepSound()
            showSuccessMessage('Sucesso!', 'Pallet correto.')

            const itensLength = _separationItem.qtdesolic

            let serials = getMMKV_Serials()
            for (let i = 0; i < itensLength; i++) {
                try {
                    let idRandom = `${formatDateTimeStamp(new Date(), false).toString().replace(/\D/g, '')}`

                    serials[i] = {
                        id: parseInt(
                            `${_separationItem.nopro}` + `${idRandom}`
                        ),
                        code,
                        nosepara: _separationItem.nosepara,
                        noosmov: _separationItem.noosmov,
                        itemnoosmov: _separationItem.itemnoosmov,
                        nopro: _separationItem.nopro,
                        sent: false,
                        error: false,
                        noos: _separationItem.noos,
                        item: _separationItem.itemnoosmov,
                    }
                    setMMKV_Serials(serials)
                    // await handleStoreSerial(code)
                    await delay(1000)
                    continue
                } catch (error) {
                    console.log(error.toString())
                }
            }
        } catch (error) {
            console.log(error.toString())
        }
    }

    const handleRegularSerials = async (code: string | number) => {
        try {
            const storedSerial = await handleStoreSerial(code)
        } catch (error) {
            console.log(error.toString())
            return null
        }
    }

    const handleQrCodeRead = async () => {
        try {
            let code = qrCodeRead
            let newCode: string | number = ''
            const isCodePallet = isPallet(code)
            const isCodeEAN = code.length === 13
            const isCodeBox = code.length === 14

            if (isCodePallet) {
                newCode = parseInt(removePifPresent(code))
            } else {
                newCode = code
            }

            if (
                !isCodePallet &&
                newCode &&
                isCodeEAN &&
                newCode !== _separationItem.barpro
            ) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showErrorMessage(
                    'Falha',
                    'Este código EAN não pertence ao produto solicitado.'
                )
                return
            }

            if (
                !isCodePallet &&
                newCode &&
                isCodeBox &&
                newCode !== _separationItem.barprocx
            ) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showErrorMessage(
                    'Falha',
                    'Este código CAIXA não pertence ao produto solicitado.'
                )
                return
            }

            if (
                _separationItem.qtdesolic == separatedValue ||
                _separationItem.qtdesolic == separationsSerialStorage.length
            ) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showWarningMessage('Quantidade total já separada.')
                return
            }

            await playBeepSound()

            if (isCodePallet) {
                await handlePalletSerials(newCode)
                return
            }

            await handleRegularSerials(newCode)
        } catch (error) {
            console.log(error.toString())
        }
    }

    const playBeepSound = async () => {
        try {
            const { sound } = await Audio.Sound.createAsync(
                require('@/assets/sounds/warehouse/separations/beep.mp3')
            )
            // setSound(sound)

            // const { sound: playbackObject } = await Audio.Sound.createAsync(
            //     require('@/assets/sounds/warehouse/separations/beep.mp3')
            // )

            // sound.current = playbackObject

            // console.log('playing sound')

            // const checkLoaded = await sound.current.getStatusAsync()
            // if (checkLoaded.isLoaded === true) {
            //     console.log('Error in Loading mp3')
            // } else {
            //     await sound.current.playAsync()
            // }
            await sound.playAsync()
        } catch (error) {
            console.log('Error playing sound', error)
        }
    }

    // useEffect(() => {
    //     let _sound: Audio.SoundObject = null
    //     const loadSound = async () => {
    //         _sound = await Audio.Sound.createAsync(
    //             require('@/assets/sounds/warehouse/separations/beep.mp3')
    //         )
    //         setSound(_sound.sound)
    //     }
    //     loadSound()

    //     return () => {
    //         _sound?.sound?.unloadAsync()
    //     }
    // }, [])

    // useEffect(() => {
    //     let separationJSON = JSON.stringify(_separation)
    //     let separationItemJSON = JSON.stringify(_separationItem)
    //     replace(
    //         `/(drawer)/warehouse/(separations)/separationItem/${separationJSON}/${separationItemJSON}`
    //     )
    // }, [handleRevertAllSerials, handleRevertSerial])

    useEffect(() => {
        let data = getMMKV_Serials()
        if (
            data.length > 0 &&
            (data[0].nosepara !== _separationItem.nosepara ||
                data[0].noosmov !== _separationItem.noosmov)
        ) {
            deleteAllSeparationsSerialStorage()
        }
    }, [])

    // useEffect(() => {
    //     return sound
    //         ? () => {
    //               sound.current.unloadAsync()
    //           }
    //         : undefined
    // }, [sound])

    useEffect(() => {
        refetchSeparationSerialsItens()

        return () => {
            setActive(false)
            setScanned(false)
        }
    }, [])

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
        setSeparatedValue(separationSerialsItens.length)
    }, [separationSerialsItens])

    useEffect(() => {
        if (scanned) {
            setActive(false)
        }

        if (scanned && separatedValue == _separationItem.qtdesolic) {
            showWarningMessage('Quantidade solicitada já atingida.')
        }
    }, [scanned])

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
            handleQrCodeRead()
        }

        const timer = setTimeout(() => {
            if (scanned) {
                setActive(true)
                setScanned(false)
            }
        }, 2000)

        return () => clearTimeout(timer)
    }, [scanned])

    const renderCodeItem = useCallback(
        ({ item }: { item: IGetSeparationMovItemSerial }) => (
            <TouchableOpacity
                className={clsx('', {
                    'opacity-40':
                        _separationItem.qtdeseparado ==
                            _separationItem.qtdesolic ||
                        _separationItem.qtdeseparado > 0,
                })}
                onPress={async () => {
                    setCurrentSeparationSerialItem(item)
                    setIsRevertSerialModalVisible(true)
                }}
                disabled={
                    isLoading ||
                    _separationItem.qtdesolic == _separationItem.qtdeseparado ||
                    _separationItem.qtdeseparado > 0
                }
            >
                <Card>
                    <View className="flex-row items-center justify-between">
                        <View className="flex-col">
                            {item.nopro && item.nompro ? (
                                <View className="flex-row">
                                    <Card.Subtitle>Produto: </Card.Subtitle>
                                    <Card.Title>
                                        {item.nopro} - {item.nompro}
                                    </Card.Title>
                                </View>
                            ) : item.nopro ? (
                                <View className="flex-row">
                                    <Card.Subtitle>Produto: </Card.Subtitle>
                                    <Card.Title>{item.nopro}</Card.Title>
                                </View>
                            ) : null}
                            {item.noserial ? (
                                <View className="flex-row">
                                    <Card.Subtitle>Serial: </Card.Subtitle>
                                    <Card.Title>{item.noserial}</Card.Title>
                                </View>
                            ) : null}

                            {item.code ? (
                                <View className="flex-row">
                                    <Card.Subtitle>Código: </Card.Subtitle>
                                    <Card.Title>{item.code}</Card.Title>
                                </View>
                            ) : null}

                            {item.id ? (
                                <View className="flex-row">
                                    <Card.Subtitle>ID: </Card.Subtitle>
                                    <Card.Title>{item.id}</Card.Title>
                                </View>
                            ) : null}
                        </View>

                        {item.sent ? (
                            <MaterialCommunityIcons
                                name="check"
                                size={35}
                                color={colors.primary[800]}
                            />
                        ) : item.error ? (
                            <MaterialCommunityIcons
                                name="alert"
                                size={35}
                                color="#FFFF00"
                            />
                        ) : null}

                        {isLoading ? (
                            <Loading size="large" />
                        ) : (
                            <MaterialCommunityIcons
                                name="trash-can"
                                size={35}
                                color={colors.danger}
                            />
                        )}
                    </View>
                </Card>
            </TouchableOpacity>
        ),
        [
            separationSerialsItens,
            separatedValue,
            refetchSeparationSerialsItens,
            separationsSerialStorage,
            storeSeparationsSerialStorage,
        ]
    )

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Separação N.º ${_separation.nosepara}`,
                }}
            />

            <View className="flex-1">
                <CodeScannerScreen
                    device={device}
                    active={active}
                    setActive={setActive}
                    scanned={scanned}
                    setScanned={setScanned}
                    hasPermission={hasPermission}
                    setIsOpenCamera={setIsOpenCamera}
                    codeScanner={codeScanner}
                    handleOnScanned={handleQrCodeRead}
                    isLoading={isPendingGetSeparationMovSerials}
                    disableGoBack
                    // scanButton={
                    //     <View className="m-4">
                    //         {isLoading ? (
                    //             <Button
                    //                 title="Próximo"
                    //                 icon="arrow-right"
                    //                 className="bg-primary-700 opacity-40"
                    //                 onPress={() => undefined}
                    //                 disabled={true}
                    //                 isLoading={true}
                    //             />
                    //         ) : _separationItem.qtdesolic != separatedValue ? (
                    //             <Button
                    //                 title="Próximo"
                    //                 icon="arrow-right"
                    //                 className={clsx('bg-primary-700', {
                    //                     'opacity-40': isLoading,
                    //                 })}
                    //                 onPress={handleQrCodeRead}
                    //                 isLoading={isLoading}
                    //                 disabled={isLoading}
                    //             />
                    //         ) : null}
                    //     </View>
                    // }
                >
                    <></>
                </CodeScannerScreen>

                <View
                    className="flex-col justify-between gap-2 m-4 "
                    style={{ height: (screenHeight * 2) / 3 }}
                >
                    <View className="flex-row items-center justify-center gap-8">
                        <View className="flex-row">
                            <Card.Subtitle>Qtde solicitada: </Card.Subtitle>
                            <Card.Title>{_separationItem.qtdesolic}</Card.Title>
                        </View>

                        <View className="flex-row">
                            <Card.Subtitle>Qtde separada: </Card.Subtitle>
                            <Card.Title>{separatedValue}</Card.Title>
                        </View>
                    </View>

                    <FlatList
                        // data={separationSerialsItens}
                        data={
                            _separationItem.qtdeseparado ===
                                _separationItem.qtdesolic ||
                            separationsSerialStorage.length === 0
                                ? separationSerialsItens
                                : separationsSerialStorage
                        }
                        renderItem={renderCodeItem}
                        scrollEnabled={true}
                        ListEmptyComponent={
                            <View className="items-center justify-center flex-1 min-h-56">
                                <View className="items-center">
                                    <MaterialCommunityIcons
                                        name="playlist-remove"
                                        size={42}
                                        color={colors.white}
                                    />

                                    <Text className="text-xl text-white font-title">
                                        Nenhum serial encontrado
                                    </Text>
                                </View>
                            </View>
                        }
                        onRefresh={refetchSeparationSerialsItens}
                        refreshing={
                            isLoadingSeparationSerialsItens ||
                            isFetchingSeparationSerialsItens ||
                            isPendingGetSeparationMovSerials
                        }
                    />
                </View>

                <View className="absolute bottom-0 left-0 right-0 flex-row justify-between gap-2 m-2 ">
                    <Button
                        title="Reverter todos"
                        icon="backspace"
                        className={clsx('flex-1 flex-col  bg-orange-400', {
                            'opacity-40':
                                separatedValue == 0 ||
                                _separationItem.qtdeseparado ==
                                    _separationItem.qtdesolic ||
                                _separationItem.qtdeseparado > 0,
                        })}
                        textClassName="text-sm text-center"
                        onPress={() => setIsRevertAllSerialsModalVisible(true)}
                        disabled={
                            isPendingUpdateSeparationMovSerial ||
                            separatedValue == 0 ||
                            _separationItem.qtdeseparado ==
                                _separationItem.qtdesolic ||
                            _separationItem.qtdeseparado > 0
                        }
                        isLoading={isLoading}
                    />
                    <Button
                        title="Buscar Seriais"
                        icon="magnify"
                        className={clsx('flex-1 px-2 flex-col bg-yellow-400', {
                            'opacity-40':
                                isLoading ||
                                _separationItem.qtdeseparado ==
                                    _separationItem.qtdesolic ||
                                _separationItem.qtdeseparado > 0,
                        })}
                        textClassName="text-sm text-center"
                        onPress={handleSendSerials}
                        isLoading={isLoading}
                        disabled={
                            isLoading ||
                            _separationItem.qtdeseparado ==
                                _separationItem.qtdesolic ||
                            _separationItem.qtdeseparado > 0
                        }
                    />
                    <Button
                        icon="check-circle"
                        title={getSeparateButtonTitle()}
                        className={getSeparateButtonStyle()}
                        textClassName="text-sm text-center"
                        onPress={handleButtonAction}
                        disabled={getButtonDisable()}
                        isLoading={isLoading}
                    />
                </View>

                <SeparationPartialConfirmModal
                    handlePartialConfirm={() =>
                        handleSeparateItens({
                            qtdeseparado: separatedValue,
                            nosepara: _separationItem.nosepara,
                            itemnoosmov: _separationItem.itemnoosmov,
                            noosmov: _separationItem.noosmov,
                            nopro: _separationItem.nopro,
                            gen_noseparamov: _separationItem.gen_noseparamov,
                        })
                    }
                    handleIsPartialConfirmVisible={setIsPartialConfirmVisible}
                    isPartialConfirmVisible={isPartialConfirmVisible}
                    isLoading={isLoading}
                />

                <SeparationRevertSerialModal
                    separationSerialItem={currentSeparationSerialItem}
                    handleRevert={handleRevertSerial}
                    handleIsRevertVisible={setIsRevertSerialModalVisible}
                    isRevertVisible={isRevertSerialModalVisible}
                    isLoading={isLoading}
                />

                <SeparationRevertSerialModal
                    isRevertAll
                    separationSerialItem={currentSeparationSerialItem}
                    handleRevert={handleRevertAllSerials}
                    handleIsRevertVisible={setIsRevertAllSerialsModalVisible}
                    isRevertVisible={isRevertAllSerialsModalVisible}
                    isLoading={isLoading}
                />
            </View>
        </>
    )
}
