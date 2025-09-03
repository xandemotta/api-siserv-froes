import { router, Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Screen } from '@/components/ui/screen'
import {
    ActivityIndicator,
    Animated,
    Dimensions,
    Easing,
    FlatList,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native'
import { IPallet } from '@/types/entities/pallets'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text } from 'react-native'
import { colors } from '@/styles/colors'
import { Button } from '@/components/ui/button'
import { Camera } from 'react-native-vision-camera'
import { usePalletsController } from '@/controllers/pallets/use-pallets-controller'
import { PalletCardDetails } from '@/components/pallets/pallet-card-details'
import { useAddress } from '@/hooks/address/use-address'
import { usePallets } from '@/hooks/pallets/use-pallets'
import LoadingOverlay from '@/components/ui/loading-overlay'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { useWarehouses } from '@/hooks/address/use-warehouses'
import { IWarehouse } from '@/types/entities/address'
import { Loading } from '@/components/ui/loading'
import { isAnyFieldNull } from '@/utils/helpers/is-any-field-null'
import {
    dateLocaleToISOString,
    formatDateTimeString,
    formatDateToSQL,
} from '@/utils/formatters/format-date-time'
import clsx from 'clsx'
import { dateInFirebird } from '@/utils/formatters/date-in-firebird'
import ConfirmModal from '@/components/ui/confirm-modal'
import { queryClient } from '@/lib/react-query/query-client'
import { Card } from '@/components/ui/card'
import { usePalletsProducts } from '@/hooks/pallets/use-pallets-products'
import { EmptyList } from '@/components/ui/empty-list'
import { SafeScreen } from '@/components/ui/safe-screen'
import { SafeScreenY } from '@/components/ui/safe-screen-y'

export default function Pallet() {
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

    const [stretchFix, setStretchFix] = useState(0)

    const tempDate = dateLocaleToISOString(new Date())

    const { pallet }: any = useLocalSearchParams()
    const _pallet: IPallet = JSON.parse(pallet)

    const [date, setDate] = useState(
        _pallet.datavalidade ? _pallet.datavalidade : tempDate
    )
    const [isLoading, setIsLoading] = useState(false)
    const [addressType, setAddressType] = useState('')
    const [addressModalVisible, setAddressModalVisible] = useState(false)
    const [warehousesModalVisible, setWarehousesModalVisible] = useState(false)
    const [addressPalletModalVisible, setAddressPalletModalVisible] =
        useState(false)
    const [palletProductsModalVisible, setPalletProductsModalVisible] =
        useState(false)

    const {
        addresses,
        refetchAddress,
        isLoadingAddress,
        isErrorAddress,

        validateAddressAsync,
        isPendingValidateAddress,
    } = useAddress()

    const {
        warehouses,
        refetchWarehouses,
        isFetchingWarehouses,
        isErrorWarehouses,
        isLoadingWarehouses,
    } = useWarehouses()

    const {
        addressPalletAsync,
        isPendingAddressPallet,
        transferPalletAsync,
        isPendingTransferPallet,
        isErrorAddressPallet,
        isErrorTransferPallet,
    } = usePallets()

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
        formatAddressQrcode,
    } = usePalletsController()

    const [warehouse, setWarehouse] = useState<IWarehouse>({
        noarm: _pallet.noarm ? _pallet.noarm : 1,
        nomarm: _pallet.noarm
            ? _pallet.nomarm
            : warehouses.length > 0
              ? warehouses[0].nomarm
              : 'NÃO FOI POSSIVEL OBTER ARMAZÉNS',
    })

    const [additionalForm, setAdditionalForm] = useState({
        skupallet: _pallet.skupallet,
        lote: _pallet.lote,
        container: _pallet.container,
    })

    const [addressForm, setAddressForm] = useState({
        // noarm: _pallet.noarm ? _pallet.noarm : warehouse.noarm,
        rua: _pallet.linha,
        bloco: _pallet.bloco,
        nivel: _pallet.nivel,
        apto: _pallet.apto,
    })

    const [currentAddresses, setCurrentAddresses] = useState([])

    const validateAddress = async () => {
        try {
            const address: any = {
                noarm: warehouse.noarm,
                rua: addressForm.rua,
                bloco: addressForm.bloco,
                nivel: addressForm.nivel,
                apto: addressForm.apto,
            }

            const result = await validateAddressAsync(address)
            return result
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    const handleAddressPallet = () => {
        const isAdditionalFormNull = isAnyFieldNull(additionalForm)
        if (isAdditionalFormNull) {
            setAddressPalletModalVisible(!addressPalletModalVisible)
            closeQrCodeButton()
            return
        }

        addressPallet()
    }

    const addressPallet = async () => {
        try {
            const validateResult: any = await validateAddress()
            if (!validateResult[0].noarm || validateResult[0].inativo === 'T') {
                showErrorMessage(
                    'Falha ao endereçar.',
                    'Endereço inválido ou não cadastrado, escolha ou escaneie outro.'
                )
                return
            }

            console.log({ warehouse, additionalForm, addressForm })

            const isWarehouseNull = isAnyFieldNull(warehouse)
            const isAddressFormNull = isAnyFieldNull(addressForm)

            if (isWarehouseNull || isAddressFormNull) {
                showErrorMessage(
                    'Falha ao endereçar.',
                    'Precisa preencher os campos de endereçamento.'
                )
                return
            }

            const pallet: IPallet = {
                nopallet: _pallet.nopallet,
                noarm: warehouse.noarm,
                linha: addressForm.rua,
                bloco: addressForm.bloco,
                nivel: addressForm.nivel,
                apto: addressForm.apto,
                skupallet: additionalForm.skupallet,
                lote: additionalForm.lote,
                container: additionalForm.container,
                datavalidade: formatDateToSQL(new Date(date)),
                status: 'E',
            }
            console.log({ pallet })
            await addressPalletAsync(pallet)

            if (isErrorAddressPallet) {
                return
            }

            queryClient.invalidateQueries({
                queryKey: [`/pallets/lista`],
            })

            push('/(drawer)/warehouse/(pallets)')
        } catch (error: any) {
            console.log(error)
        }
    }

    const transferPallet = async () => {
        try {
            await transferPalletAsync(_pallet.nopallet)

            if (isErrorTransferPallet) {
                return
            }

            queryClient.invalidateQueries({
                queryKey: [`/pallets/listaTransferencias`],
            })

            push('/(drawer)/warehouse/(transfers)/(tabs)/transfered')
        } catch (error: any) {
            console.log(error.toString())
        }
    }

    useEffect(() => {
        if (isErrorAddress) {
            showErrorMessage(
                'Falha ao buscar endereços.',
                'Tente novamente mais tarde.'
            )
        }
    }, [isErrorAddress])

    useEffect(() => {
        if (isErrorWarehouses) {
            showErrorMessage(
                'Falha ao buscar armazéns.',
                'Tente novamente mais tarde.'
            )
        }
    }, [isErrorWarehouses])

    useEffect(() => {
        if (scanned) {
            const { noarm, linha, bloco, nivel, apto } =
                formatAddressQrcode(qrCodeRead)
            setWarehouse({
                noarm,
                nomarm: warehouses.find((w) => w.noarm == noarm)?.nomarm,
            })
            setAddressForm({
                rua: linha,
                bloco,
                nivel,
                apto,
            })
        }
    }, [scanned, qrCodeRead])

    useEffect(() => {
        if (
            isPendingValidateAddress ||
            isPendingAddressPallet ||
            isLoadingAddress ||
            isPendingTransferPallet ||
            isFetchingWarehouses ||
            isLoadingWarehouses
        ) {
            setIsLoading(true)
        } else {
            setIsLoading(false)
        }

        return () => setIsLoading(false)
    }, [
        isPendingValidateAddress ||
            isPendingAddressPallet ||
            isLoadingAddress ||
            isPendingTransferPallet ||
            isFetchingWarehouses ||
            isLoadingWarehouses,
    ])

    useEffect(() => {
        setCurrentAddresses(
            addresses.filter((address: any) => address.noarm == warehouse.noarm)
        )
    }, [warehouse])

    const renderItem = ({ item }: { item: any }) => {
        return (
            <View className="p-2 my-2 rounded-lg bg-zinc-800">
                {/* <View className="flex-row items-center justify-between"> */}
                <View className="flex-col gap-2">
                    {item.nompro ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle>Produto:</Card.Subtitle>
                            <Card.Title>
                                {item.nopro} -{' '}
                                {item.nompro.split(' ').slice(0, 4).join(' ')}
                            </Card.Title>
                        </View>
                    ) : null}

                    {item.codcli || item.nomun ? (
                        <View className="flex-row justify-between gap-2">
                            {item.codcli ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>Cod. Cliente:</Card.Subtitle>
                                    <Card.Title>{item.codcli}</Card.Title>
                                </View>
                            ) : null}

                            {item.nomun ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>UN:</Card.Subtitle>
                                    <Card.Title>{item.nomun}</Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {item.noserial || item.datavalidade ? (
                        <View className="flex-row justify-between gap-2">
                            {item.noserial ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>Serial:</Card.Subtitle>
                                    <Card.Title>{item.noserial}</Card.Title>
                                </View>
                            ) : null}

                            {item.datavalidade ? (
                                <View className="flex-row gap-2">
                                    <Card.Subtitle>Validade:</Card.Subtitle>
                                    <Card.Title>
                                        {formatDateTimeString(
                                            item.datavalidade
                                        ).substring(0, 10)}
                                    </Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}
                </View>
                {/* </View> */}
            </View>
        )
    }

    // const sortedAddresses = useCallback(() => {
    //     const filteredAddresses = addresses.filter(
    //         (address: any) => address.noarm == warehouse.noarm
    //     )
    //     const newAddresses: any[] = filteredAddresses.map((address: any) =>
    //         addressType ? address[addressType] : address['linha']
    //     )
    //     return Array.from(new Set(newAddresses))
    // }, [warehouse])

    // console.log({ currentAddresses })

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
                                onPress={() => {
                                    closeQrCodeButton()
                                    setStretchFix(0)
                                    setActive(false)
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
                                        closeQrCodeButton()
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
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Pallet N.º ${_pallet.nopallet}`,
                }}
            />

            <Screen>
                <ScrollView>
                    <PalletCardDetails
                        pallet={_pallet}
                        date={date}
                        setDate={setDate}
                        refetchAddress={refetchAddress}
                        warehouses={warehouses}
                        warehouse={warehouse}
                        setWarehouse={setWarehouse}
                        addressForm={addressForm}
                        sortedAddresses={currentAddresses}
                        setAddressForm={setAddressForm}
                        addressType={addressType}
                        setAddressType={setAddressType}
                        additionalForm={additionalForm}
                        setAdditionalForm={setAdditionalForm}
                        warehousesModalVisible={warehousesModalVisible}
                        setWarehousesModalVisible={setWarehousesModalVisible}
                        addressModalVisible={addressModalVisible}
                        setAddressModalVisible={setAddressModalVisible}
                        palletProductsModalVisible={palletProductsModalVisible}
                        setPalletProductsModalVisible={
                            setPalletProductsModalVisible
                        }
                    />
                </ScrollView>

                {isExpanded ? (
                    <TouchableOpacity
                        className="absolute z-40 w-full h-full p-8 "
                        onPress={closeQrCodeButton}
                    ></TouchableOpacity>
                ) : null}

                <View className="absolute bottom-0 right-0 z-50 items-center justify-center pb-4">
                    <View className="flex-col gap-2">
                        <TouchableOpacity
                            onPress={() => {
                                if (isExpanded) {
                                    openQrCodeCamera()
                                } else {
                                    handlePress()
                                }
                            }}
                            disabled={isLoading || _pallet.status == 'E'}
                        >
                            <Animated.View
                                className={clsx(
                                    'items-center justify-center w-16 h-16 p-2 m-4 bg-blue-500 rounded-full',
                                    { 'opacity-40': _pallet.status == 'E' }
                                )}
                                style={{
                                    width: animatedWidth,
                                }}
                            >
                                <View className="flex-row items-center justify-start gap-2 px-2">
                                    {isLoading ? (
                                        <ActivityIndicator
                                            size="large"
                                            color={colors.white}
                                        />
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
                                                Ler endereçamento
                                            </Text>
                                        </Animated.View>
                                    )}
                                </View>
                            </Animated.View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                                if (isExpanded) {
                                    if (_pallet.status != 'E') {
                                        showWarningMessage(
                                            'Pallet não está endereçado ou já em transferência.'
                                        )
                                        return
                                    }
                                    transferPallet()
                                } else {
                                    handlePress()
                                }
                            }}
                            disabled={isLoading}
                        >
                            <Animated.View
                                className="justify-center h-16 p-2 m-4 bg-yellow-400 rounded-full"
                                style={{
                                    width: animatedWidth,
                                }}
                            >
                                <View className="flex-row items-center justify-start gap-2 px-2">
                                    {isLoading ? (
                                        <ActivityIndicator
                                            size="large"
                                            color={colors.white}
                                        />
                                    ) : (
                                        <MaterialCommunityIcons
                                            name="transfer"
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
                                                Transferência
                                            </Text>
                                        </Animated.View>
                                    )}
                                </View>
                            </Animated.View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                                if (isExpanded) {
                                    handleAddressPallet()
                                } else {
                                    handlePress()
                                }
                            }}
                            disabled={isLoading}
                        >
                            <Animated.View
                                className={clsx(
                                    'justify-center h-16 p-2 m-4 bg-green-600 rounded-full',
                                    {
                                        'opacity-40': isLoading,
                                    }
                                )}
                                style={{
                                    width: animatedWidth,
                                }}
                            >
                                <View className="flex-row items-center justify-start gap-2 px-2">
                                    {isLoading ? (
                                        <ActivityIndicator
                                            size="large"
                                            color={colors.white}
                                        />
                                    ) : (
                                        <MaterialCommunityIcons
                                            name="check"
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
                                                Salvar
                                            </Text>
                                        </Animated.View>
                                    )}
                                </View>
                            </Animated.View>
                        </TouchableOpacity>
                    </View>
                </View>
            </Screen>

            {/* <LoadingOverlay shouldRender={isLoading} /> */}

            <ConfirmModal
                action="Há campos em branco, podendo apagar dados anteriores."
                iconName="arrow-u-left-bottom-bold"
                buttonClassName="w-5/12 bg-green-700"
                buttonTitle="Confirmar"
                handleConfirm={addressPallet}
                handleIsConfirmVisible={setAddressPalletModalVisible}
                isConfirmVisible={addressPalletModalVisible}
                isLoading={isLoading}
            />
        </>
    )
}
