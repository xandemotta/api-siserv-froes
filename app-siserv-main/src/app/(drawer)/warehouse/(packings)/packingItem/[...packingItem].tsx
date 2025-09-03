import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import ConfirmModal from '@/components/ui/confirm-modal'
import { Loading } from '@/components/ui/loading'
import { SafeScreen } from '@/components/ui/safe-screen'
import { Screen } from '@/components/ui/screen'
import CodeScannerScreen from '@/components/utils/code-scanner'
import useCodeScannerController from '@/controllers/utils/use-code-scanner-controller'
import { usePackings } from '@/hooks/packings/use-packings'
import { usePackingsVolumes } from '@/hooks/packings/use-packings-volumes'
import { useAuth } from '@/hooks/useAuth'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { colors } from '@/styles/colors'
import {
    IPacking,
    IPackingCheckVolume,
    IPackingItem,
    IPackingUpdate,
    IPackingVolume,
} from '@/types/entities/packing'
import {
    dateAndTime,
    formatDateTimeStamp,
    formatDateToSQL,
} from '@/utils/formatters/format-date-time'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import { router, Stack, useLocalSearchParams, useRouter } from 'expo-router'
import { useCallback, useEffect, useMemo, useState } from 'react'
import {
    Dimensions,
    FlatList,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

import { Audio } from 'expo-av'
import delay from '@/utils/helpers/delay'

export default function PackingItem() {
    const [sound, setSound] = useState<Audio.Sound | null>(null)
    const { replace, back } = useRouter()
    const [isRevertSerialModalVisible, setIsRevertSerialModalVisible] =
        useState(false)
    const [isRevertAllSerialModalVisible, setIsRevertAllSerialModalVisible] =
        useState(false)
    const [currentSerial, setCurrentSerial] = useState<number | null>(null)
    const { accountInfo } = useAuth()
    const { packingItem }: any = useLocalSearchParams()
    const _packing: IPacking = JSON.parse(packingItem[0])
    const _packingItem: IPackingItem = JSON.parse(packingItem[1])

    const screenHeight = Dimensions.get('screen').height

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

    const { updatePackingAsync, isPendingUpdatePacking } = usePackings()

    const {
        packingVolumesStorage,
        storeVolumeInStorage,
        deletePackingVolumesInStorage,
        deleteAllPackingVolumesInStorage,

        getMMKV_PackingVolumes,
        setMMKV_PackingVolumes,

        packingsVolumes,
        packingsVolumesLength,
        isErrorPackingsVolumes,
        isFetchingPackingsVolumes,
        isLoadingPackingsVolumes,
        refetchPackingsVolumes,

        checkVolumeAsync,
        isPendingCheckVolume,
        isErrorCheckVolume,
        isSuccessCheckVolume,
    } = usePackingsVolumes(_packing.noosmovtransp, _packingItem.noosmov)

    const handleRevertAllVolume = async () => {
        try {
            if (
                accountInfo?.user?.userType === 'ADMINISTRATOR' &&
                accountInfo?.user?.separatorId === null
            ) {
                showErrorMessage(
                    'Falha',
                    'Usuário ADMIN sem separador vinculado ao sistema. Realize por um usuário separador ou contate o suporte!'
                )
                return
            }

            const date = new Date()
            const itens: IPackingVolume[] = sortedVolumes.map(
                (volume: IPackingVolume) => {
                    return {
                        noserialvolume: volume.noserialvolume,
                        noosmovtransp: _packing.noosmovtransp,
                        conf_datahora: formatDateToSQL(date),
                        conf_noseparador: accountInfo?.user?.separatorId,
                    }
                }
            )

            const checkVolume: IPackingCheckVolume = {
                noosmovtransp: _packing.noosmovtransp,
                noosmov: _packingItem.noosmov,
                itens: itens,
                conferir: 'F',
            }

            // console.log(JSON.stringify(checkVolume, null, 2))

            await checkVolumeAsync(checkVolume)

            deleteAllPackingVolumesInStorage()
        } catch (error) {
            console.log(error.toString())
        }
    }

    const handleRevertVolume = async (noserialvolume: number) => {
        try {
            if (
                accountInfo?.user?.userType === 'ADMINISTRATOR' &&
                accountInfo?.user?.separatorId === null
            ) {
                showErrorMessage(
                    'Falha',
                    'Usuário ADMIN sem separador vinculado ao sistema. Realize por um usuário separador ou contate o suporte!'
                )
                return
            }

            deletePackingVolumesInStorage(noserialvolume)

            const findVolume = packingVolumesStorage.find(
                (volume) => volume.noserialvolume === noserialvolume
            )

            console.log({ findVolume })

            if (findVolume && findVolume.conf_datahora === null) {
                return
            }

            const date = new Date()
            const itens: IPackingVolume[] = [
                {
                    noserialvolume: noserialvolume,
                    noosmovtransp: _packing.noosmovtransp,
                    conf_datahora: formatDateToSQL(date),
                    conf_noseparador: accountInfo?.user?.separatorId,
                },
            ]

            const checkVolume: IPackingCheckVolume = {
                noosmovtransp: _packing.noosmovtransp,
                noosmov: _packingItem.noosmov,
                itens: itens,
                conferir: 'F',
            }

            // console.log(JSON.stringify(checkVolume, null, 2))

            await checkVolumeAsync(checkVolume)
        } catch (error) {
            console.log(error.toString())
        }
    }

    const handleStorePackingVolume = async (code: string | number) => {
        try {
            let idGen = `${formatDateTimeStamp(new Date(), false).toString().replace(/\D/g, '')}`

            const storeVolume: IPackingVolume = {
                id: parseInt(`${_packingItem.noosmov}` + `${idGen}`),
                code,
                noserialvolume:
                    typeof code === 'string' ? parseInt(code) : code,
                noosmovtransp: _packing.noosmovtransp,
                noosmov: _packingItem.noosmov,
                conf_datahora: null,
                conf_noseparador: accountInfo?.user?.separatorId,
                sent: false,
                error: false,
            }

            console.log(storeVolume.id)

            const stored = await storeVolumeInStorage(storeVolume)

            return stored
        } catch (error) {
            console.log(error)
            return null
        }
    }

    const handleSendVolumes = async () => {
        try {
            let data = getMMKV_PackingVolumes()
            let pendingData = data.filter((item: any) => !item.conf_datahora)
            let sentData = data.filter((item: any) => item.conf_datahora)

            const date = new Date()
            // console.log('aaaaaaaaaaaa', formatDateToSQL(date))

            if (
                accountInfo?.user?.userType === 'ADMINISTRATOR' &&
                accountInfo?.user?.separatorId === null
            ) {
                showErrorMessage(
                    'Falha',
                    'Usuário ADMIN sem separador vinculado ao sistema. Realize por um usuário separador ou contate o suporte!'
                )
                return
            }

            var updatedData = pendingData.map((item, index) => ({
                ...item,
                conf_datahora: formatDateToSQL(date),
                conf_noseparador: accountInfo?.user?.separatorId,
            }))

            const checkVolume: IPackingCheckVolume = {
                noosmovtransp: _packing.noosmovtransp,
                noosmov: _packingItem.noosmov,
                itens: updatedData,
                conferir: 'T',
            }

            console.log(JSON.stringify(checkVolume, null, 2))

            const checkResult = await checkVolumeAsync(checkVolume)

            if (!checkResult) {
                // setMMKV_Serials(data)
                return
            }

            updatedData.forEach((item) => sentData.push(item))

            setMMKV_PackingVolumes(sentData)

            const updatePacking: IPackingUpdate = {
                noosmovtransp: _packing.noosmovtransp,
                status: 1,
                appwms: 'T',
            }

            await updatePackingAsync(updatePacking)

            return { error: false, serials: sentData }
        } catch (error: any) {
            showErrorMessage('Erro na fila de busca', `${error}`)

            return { error: true, message: error.toString() }
        }
    }

    // const handleSendVolumes = async () => {
    //     try {
    //         let data = getMMKV_PackingVolumes()
    //         for (let i = 0; i < data.length; i++) {
    //             const item = data[i]

    //             data[i] = {
    //                 ...item,
    //                 loading: true,
    //             }

    //             if (data[i] && data[i].sent && data[i].sent === true) {
    //                 data[i] = {
    //                     ...item,
    //                     loading: false,
    //                 }
    //                 continue
    //             }

    //             setMMKV_PackingVolumes(data)
    //             try {
    //                 const date = new Date()

    //                 data[i] = {
    //                     ...item,
    //                     conf_datahora: formatDateToSQL(date),
    //                     conf_noseparador: accountInfo?.user?.separatorId,
    //                 }

    //                 let currentItem = data[i]

    //                 const checkVolume: IPackingCheckVolume = {
    //                     noosmovtransp: _packing.noosmovtransp,
    //                     noosmov: _packingItem.noosmov,
    //                     itens: [{ ...currentItem }],
    //                     conferir: 'T',
    //                 }

    //                 const checkResult = await checkVolumeAsync(checkVolume)

    //                 if (!checkResult || checkResult[0].conf_datahora === null) {
    //                     data[i] = {
    //                         ...item,
    //                         error: true,
    //                         sent: false,
    //                     }
    //                     setMMKV_PackingVolumes(data)
    //                     continue
    //                 }

    //                 data[i] = {
    //                     ...item,
    //                     conf_datahora: formatDateToSQL(date),
    //                     conf_noseparador: accountInfo?.user?.separatorId,
    //                     error: false,
    //                     sent: true,
    //                 }

    //                 const updatePacking: IPackingUpdate = {
    //                     noosmovtransp: _packing.noosmovtransp,
    //                     status: 1,
    //                 }

    //                 await updatePackingAsync(updatePacking)

    //                 setMMKV_PackingVolumes(data)
    //                 continue
    //             } catch (error) {
    //                 setMMKV_PackingVolumes(data)
    //                 continue
    //             }
    //         }

    //         const isAllSent = data.every((item: any) => item.sent === true)

    //         if (!isAllSent) {
    //             // showErrorMessage(
    //             //     'Erro. Falha ao buscar todos seriais em fila. Por favor tente novamente!'
    //             // )
    //             return {
    //                 error: true,
    //                 message: 'Erro. Tente enviar novamente.',
    //             }
    //         }

    //         return { error: false, volumes: data }
    //     } catch (error) {
    //         console.log(error.toString())
    //     }
    // }

    const handleCodeScan = async () => {
        try {
            const alreadyAllRead =
                packingVolumesStorage.length === _packingItem.vol ? true : false

            if (alreadyAllRead) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showWarningMessage(
                    'Já atingido a quantidade solicitada de volumes.'
                )
                return
            }

            const serialAlreadyRead = packingVolumesStorage.find(
                (volume) => volume.noserialvolume == parseInt(qrCodeRead)
            )

            if (serialAlreadyRead) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showWarningMessage('Serial já lido.')
                return
            }

            const isSerialFromPacking = packingsVolumes.find(
                (volume) => volume.noserialvolume == parseInt(qrCodeRead)
            )

            if (!isSerialFromPacking) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showErrorMessage('Serial não é desta tarefa ou romaneio.')
                return
            }

            await playBeepSound()

            await handleStorePackingVolume(qrCodeRead)
        } catch (error) {
            console.log(error.toString())
        }
    }

    const playBeepSound = async () => {
        try {
            const { sound } = await Audio.Sound.createAsync(
                require('@/assets/sounds/warehouse/separations/beep.mp3')
            )
            setSound(sound)
            await sound.playAsync()
        } catch (error) {
            console.error('Error playing sound', error)
        }
    }

    const sortedVolumes = useMemo(() => {
        return (
            [...packingsVolumes]
                // .sort((a, b) => b.noserialvolume - a.noserialvolume)
                .filter((volume: any) => volume.conf_datahora != null)
        )
    }, [packingsVolumes, packingVolumesStorage])

    useEffect(() => {
        let data = getMMKV_PackingVolumes()
        if (
            data.length > 0 &&
            (data[0].noosmovtransp !== _packing.noosmovtransp ||
                data[0].noosmov !== _packingItem.noosmov)
        ) {
            deleteAllPackingVolumesInStorage()
        }
    }, [])

    useEffect(() => {
        if (scanned) {
            setActive(false)
        }

        // if (scanned && sortedVolumes.length == _packingItem.vol) {
        //     showWarningMessage('Quantidade solicitada já atingida.')
        // }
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
            handleCodeScan()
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
        ({ item }: { item: IPackingVolume }) => (
            <TouchableOpacity
                className={clsx('', {
                    'opacity-40':
                        _packing.status == 3 ||
                        _packingItem.confvolume_datahora != null,
                })}
                onPress={() => {
                    setIsRevertSerialModalVisible(true)
                    setCurrentSerial(item.noserialvolume)
                }}
                disabled={
                    isLoadingPackingsVolumes ||
                    isFetchingPackingsVolumes ||
                    isPendingCheckVolume ||
                    _packing.status == 3 ||
                    _packingItem.confvolume_datahora != null
                }
            >
                <Card>
                    <View className="flex-row items-center justify-between">
                        <View className="flex-col">
                            {item.noserialvolume ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>
                                        Serial volume:
                                    </Card.Subtitle>
                                    <Card.Title>
                                        {item.noserialvolume}
                                    </Card.Title>
                                </View>
                            ) : null}

                            {item.id ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>ID:</Card.Subtitle>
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

                        {isLoadingPackingsVolumes ||
                        isFetchingPackingsVolumes ? (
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
            _packing,
            packingsVolumes,
            packingVolumesStorage,
            refetchPackingsVolumes,
            isLoadingPackingsVolumes,
            isFetchingPackingsVolumes,
        ]
    )

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Tarefa N.º  ${_packingItem.noosmov}`,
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
                    // handleOnScanned={handleCodeScan}
                    isLoading={
                        isLoadingPackingsVolumes ||
                        isFetchingPackingsVolumes ||
                        isPendingCheckVolume
                    }
                    disableGoBack
                    // scanButton={
                    //     <View className="m-4">
                    //         <Button
                    //             title="Próximo"
                    //             icon="arrow-right"
                    //             className="bg-primary-700"
                    //             onPress={handleCodeScan}
                    //             disabled={
                    //                 isLoadingPackingsVolumes ||
                    //                 isFetchingPackingsVolumes ||
                    //                 isPendingCheckVolume
                    //             }
                    //             isLoading={
                    //                 isLoadingPackingsVolumes ||
                    //                 isFetchingPackingsVolumes ||
                    //                 isPendingCheckVolume
                    //             }
                    //         />
                    //     </View>
                    // }
                >
                    <></>
                </CodeScannerScreen>

                <View className="flex-col justify-between flex-1 gap-2 m-4 ">
                    <View className="flex-row items-center justify-center gap-8">
                        <View className="flex-row">
                            <Card.Subtitle>Total volumes: </Card.Subtitle>
                            <Card.Title>{_packingItem.vol}</Card.Title>
                        </View>

                        <View className="flex-row">
                            <Card.Subtitle>Qtde conferida: </Card.Subtitle>
                            <Card.Title>{sortedVolumes.length}</Card.Title>
                        </View>
                    </View>

                    <View className="flex-1">
                        <FlatList
                            // data={sortedVolumes}
                            data={
                                packingVolumesStorage.every(
                                    (volume) =>
                                        volume.conf_datahora !== null &&
                                        volume.conf_noseparador !== null
                                ) || packingVolumesStorage.length === 0
                                    ? sortedVolumes
                                    : packingVolumesStorage
                            }
                            renderItem={renderItem}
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
                            onRefresh={refetchPackingsVolumes}
                            refreshing={
                                isLoadingPackingsVolumes ||
                                isFetchingPackingsVolumes ||
                                isPendingCheckVolume
                            }
                        />
                    </View>

                    <View className="flex-row justify-between gap-2 m-2 ">
                        <Button
                            title="Reverter todos"
                            icon="backspace"
                            className={clsx('flex-1 flex-col bg-orange-400', {
                                'opacity-40':
                                    sortedVolumes.length == 0 ||
                                    _packing.status == 3 ||
                                    _packingItem.confvolume_datahora != null,
                            })}
                            textClassName="text-sm text-center"
                            onPress={() => {
                                setIsRevertAllSerialModalVisible(true)
                            }}
                            disabled={
                                isLoadingPackingsVolumes ||
                                isFetchingPackingsVolumes ||
                                isPendingCheckVolume ||
                                sortedVolumes.length == 0 ||
                                _packing.status == 3 ||
                                _packingItem.confvolume_datahora != null
                            }
                            isLoading={
                                isLoadingPackingsVolumes ||
                                isFetchingPackingsVolumes ||
                                isPendingCheckVolume
                            }
                        />
                        <Button
                            title="Buscar Seriais"
                            icon="magnify"
                            className={clsx(
                                'flex-1 px-2 flex-col bg-yellow-400',
                                {
                                    'opacity-40':
                                        packingVolumesStorage.length == 0 ||
                                        _packing.status == 3 ||
                                        _packingItem.confvolume_datahora !=
                                            null ||
                                        isLoadingPackingsVolumes ||
                                        isFetchingPackingsVolumes ||
                                        isPendingCheckVolume,
                                }
                            )}
                            textClassName="text-sm text-center"
                            onPress={handleSendVolumes}
                            isLoading={
                                isLoadingPackingsVolumes ||
                                isFetchingPackingsVolumes ||
                                isPendingCheckVolume
                            }
                            disabled={
                                packingVolumesStorage.length == 0 ||
                                _packing.status == 3 ||
                                _packingItem.confvolume_datahora != null ||
                                isLoadingPackingsVolumes ||
                                isFetchingPackingsVolumes ||
                                isPendingCheckVolume
                            }
                        />
                        <Button
                            icon="check-circle"
                            title="Confirmar"
                            className={clsx('flex-1 flex-col bg-primary-700', {
                                'opacity-40':
                                    isLoadingPackingsVolumes ||
                                    isFetchingPackingsVolumes ||
                                    isPendingCheckVolume ||
                                    sortedVolumes.length != _packingItem.vol ||
                                    _packing.status == 3 ||
                                    _packingItem.confvolume_datahora != null,
                            })}
                            textClassName="text-sm text-center"
                            onPress={() => {
                                // let packingJSON = JSON.stringify(_packing)
                                // replace(
                                //     `/(drawer)/warehouse/(packings)/packing/${packingJSON}`
                                // )
                                back()
                            }}
                            disabled={
                                isLoadingPackingsVolumes ||
                                isFetchingPackingsVolumes ||
                                isPendingCheckVolume ||
                                sortedVolumes.length != _packingItem.vol ||
                                _packing.status == 3 ||
                                _packingItem.confvolume_datahora != null
                            }
                            isLoading={
                                isLoadingPackingsVolumes ||
                                isFetchingPackingsVolumes ||
                                isPendingCheckVolume
                            }
                        />
                    </View>
                </View>

                <ConfirmModal
                    action="Está prestes a reverter todos os seriais"
                    iconName="arrow-u-left-bottom-bold"
                    buttonClassName="w-5/12 bg-red-800"
                    buttonTitle="Reverter todos"
                    handleConfirm={handleRevertAllVolume}
                    handleIsConfirmVisible={setIsRevertAllSerialModalVisible}
                    isConfirmVisible={isRevertAllSerialModalVisible}
                    isLoading={
                        isLoadingPackingsVolumes ||
                        isFetchingPackingsVolumes ||
                        isPendingCheckVolume
                    }
                />

                <ConfirmModal
                    action="Está prestes a reverter o serial"
                    iconName="arrow-u-left-bottom-bold"
                    buttonClassName="w-5/12 bg-red-800"
                    buttonTitle="Reverter"
                    handleConfirm={() => handleRevertVolume(currentSerial)}
                    handleIsConfirmVisible={setIsRevertSerialModalVisible}
                    isConfirmVisible={isRevertSerialModalVisible}
                    isLoading={
                        isLoadingPackingsVolumes ||
                        isFetchingPackingsVolumes ||
                        isPendingCheckVolume
                    }
                />
            </View>
        </>
    )
}
