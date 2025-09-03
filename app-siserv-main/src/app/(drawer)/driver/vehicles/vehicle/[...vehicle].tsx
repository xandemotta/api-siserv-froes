import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import {
    Dimensions,
    TouchableOpacity,
    StyleSheet,
    Text,
    View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Camera, useCameraDevice } from 'react-native-vision-camera'

import { Button } from '@/components/ui/button'
import { SafeScreen } from '@/components/ui/safe-screen'
import { VehicleCard } from '@/components/vehicles/vehicle-card'
import { useVehiclesController } from '@/controllers/vehicles/use-vehicles-controller'
import { useVehiclesQrController } from '@/controllers/vehicles/use-vehicles-qr-controller'
import { colors } from '@/styles/colors'
import { MenuHeader } from '@/components/ui/menu-header'
import { useLocalSearchParams } from 'expo-router'
import { ITravel } from '@/types/entities/travel'
import { showErrorMessage } from '@/lib/toast/toasts'
import { SafeScreenY } from '@/components/ui/safe-screen-y'

export default function Vehicle() {
    const [stretchFix, setStretchFix] = useState(0)
    const { vehicle } = useLocalSearchParams()
    const travelData: ITravel = JSON.parse(vehicle[0])
    const validateWarningObj = JSON.parse(vehicle[1])
    const validateWarning = validateWarningObj.validateWarning
    const {
        isOpenCamera,
        setIsOpenCamera,

        scanned,
        setScanned,

        active,
        setActive,

        hasPermission,

        codeScanner,

        setVehicleType,

        plate,
        plate1,
        plate2,

        plateTruck,
        plateTrailer,
        plateTrailer2,

        unlinkTrailer,
        unlinkTrailer2,
        setUnlinkTrailer,
        setUnlinkTrailer2,

        submitPlates,
        resetSubmitPlates,

        isErrorUpdateVehicleByQr,
        isPendingUpdateVehicleByQr,
    } = useVehiclesQrController(travelData, validateWarning)

    // const { isPendingUpdateVehicleByQr } = useVehiclesController()

    const { bottom } = useSafeAreaInsets()

    const device = useCameraDevice('back')

    useEffect(() => {
        if (isErrorUpdateVehicleByQr) {
            showErrorMessage(
                'Falha na comunicação.',
                'Não foi possível atualizar veículo'
            )
        }
    }, [isErrorUpdateVehicleByQr])

    if (hasPermission === null) {
        return <Text>Solicitando permissão da câmera</Text>
    }
    if (hasPermission === false) {
        return <Text>Sem acesso a câmera</Text>
    }

    if (isOpenCamera) {
        return (
            <SafeScreenY>
                {device ? (
                    <View
                        className="items-center justify-end h-full min-w-full"
                        // style={StyleSheet.absoluteFillObject}
                    >
                        <Camera
                            isActive={active}
                            device={device}
                            // codeScanner={scanned ? undefined : codeScanner}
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
            <View className={`mt-2 mb-[${bottom}px] gap-4`}>
                <VehicleCard
                    plate={
                        plateTruck
                            ? plateTruck.qrcode?.split(';')[0]
                            : plate?.plate
                    }
                    success={
                        plateTruck && plateTruck.success === true ? true : false
                    }
                    onPress={() => {
                        setIsOpenCamera(true)
                        setActive(true)
                    }}
                    disabled={false}
                    vehicleType="Tração"
                    isLoading={isPendingUpdateVehicleByQr}
                    isSubmiting={plateTruck && plateTruck.qrcode ? true : false}
                    setVehicleType={setVehicleType}
                />
                <VehicleCard
                    plate={
                        plateTrailer
                            ? plateTrailer.qrcode?.split(';')[0]
                            : plate1?.plate
                    }
                    success={
                        plateTrailer && plateTrailer.success === true
                            ? true
                            : false
                    }
                    onPress={() => {
                        setIsOpenCamera(true)
                        setActive(true)
                    }}
                    disabled={plate || plateTruck ? false : true}
                    setVehicleType={setVehicleType}
                    vehicleType="Reboque 1"
                    isLoading={isPendingUpdateVehicleByQr}
                    isSubmiting={
                        plateTrailer && plateTrailer.qrcode ? true : false
                    }
                    isUnlinking={unlinkTrailer}
                    setUnlinkVehicle={setUnlinkTrailer}
                />
                <VehicleCard
                    plate={
                        plateTrailer2
                            ? plateTrailer2.qrcode?.split(';')[0]
                            : plate2?.plate
                    }
                    success={
                        plateTrailer2 && plateTrailer2.success === true
                            ? true
                            : false
                    }
                    onPress={() => {
                        setIsOpenCamera(true)
                        setActive(true)
                    }}
                    disabled={
                        (plate && plate1) || (plateTruck && plateTrailer)
                            ? false
                            : true
                    }
                    vehicleType="Reboque 2"
                    isLoading={isPendingUpdateVehicleByQr}
                    isSubmiting={
                        plateTrailer2 && plateTrailer2.qrcode ? true : false
                    }
                    setVehicleType={setVehicleType}
                    isUnlinking={unlinkTrailer2}
                    setUnlinkVehicle={setUnlinkTrailer2}
                />
                <View className="flex-row items-center justify-between mx-4 mb-8">
                    <Button
                        icon="update"
                        title="Resetar"
                        className="w-5/12 bg-blue-600 "
                        onPress={resetSubmitPlates}
                    ></Button>

                    <Button
                        icon="send"
                        title="Enviar"
                        className={clsx('w-5/12 bg-green-600', {
                            // 'bg-green-600': plateTruck,
                            // 'bg-slate-600 opacity-50': !plateTruck,
                        })}
                        onPress={submitPlates}
                        // disabled={plateTruck ? false : true}
                        disabled={isPendingUpdateVehicleByQr}
                        isLoading={isPendingUpdateVehicleByQr}
                    ></Button>
                </View>
            </View>
        </SafeScreen>
    )
}
