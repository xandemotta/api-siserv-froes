import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { SafeScreen } from '../ui/safe-screen'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import {
    Camera,
    CameraDevice,
    CodeScanner,
    useCameraDevice,
    useCameraPermission,
    useCodeScanner,
} from 'react-native-vision-camera'
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import { Loading } from '../ui/loading'
import delay from '@/utils/helpers/delay'

export interface CodeScannerProps {
    children: React.ReactNode
    scanButton?: React.ReactNode
    camera?: any
    device: any
    scanned: boolean
    setScanned: Dispatch<SetStateAction<boolean>>
    isLoading: boolean
    active: boolean
    setActive: Dispatch<SetStateAction<boolean>>
    hasPermission: boolean
    requestPermission?: () => Promise<boolean>
    isOpenCamera?: boolean
    setIsOpenCamera: Dispatch<SetStateAction<boolean>>
    qrCodeRead?: string
    setQrCodeRead?: Dispatch<SetStateAction<string>>
    codeScanner: CodeScanner
    handleOnScanned?: (any?: any) => any
    goBack?: (any?: any) => any
    disableGoBack?: boolean
}

export default function CodeScannerScreen({
    children,
    scanButton,

    hasPermission,
    requestPermission,

    camera,
    device,

    scanned,
    setScanned,
    active,
    setActive,

    isLoading,

    isOpenCamera,
    setIsOpenCamera,

    qrCodeRead,
    setQrCodeRead,
    codeScanner,

    handleOnScanned,
    goBack,
    disableGoBack,
}: CodeScannerProps) {
    const screenWidth = Dimensions.get('screen').width
    const screenHeight = Dimensions.get('screen').height

    const [stretchFix, setStretchFix] = useState(0)

    const handleInactivateCamera = async () => {
        setStretchFix(0)
        setActive(false)
        await delay(400)
        setIsOpenCamera(false)
        setScanned(false)
    }

    return (
        <View className="mb-8">
            {!hasPermission ? (
                <View className="items-center justify-center h-full gap-8 m-4">
                    <MaterialCommunityIcons
                        name="camera-off"
                        size={42}
                        color={colors.white}
                    />

                    <Text className="text-xl text-white font-title">
                        Não foi permitido o uso da câmera, por gentileza tente
                        novamente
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
                <View
                    className="items-center justify-end "
                    style={{ height: screenHeight / 3 }}
                >
                    <Camera
                        isActive={active}
                        device={device}
                        codeScanner={codeScanner}
                        style={{
                            ...StyleSheet.absoluteFillObject,
                            width:
                                Dimensions.get('screen').width - 1 + stretchFix,
                        }}
                        onInitialized={() => setStretchFix(1)}
                    />

                    {disableGoBack ? (
                        <></>
                    ) : (
                        <View className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 m-4 rounded-full bg-slate-100">
                            <TouchableOpacity
                                onPress={() => {
                                    goBack
                                        ? () => {
                                              setStretchFix(0)
                                              goBack()
                                          }
                                        : handleInactivateCamera()
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="arrow-left"
                                    size={20}
                                />
                            </TouchableOpacity>
                        </View>
                    )}

                    {scanned && scanButton ? (
                        scanButton
                    ) : scanned ? (
                        <View className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full">
                            <TouchableOpacity
                                onPress={
                                    handleOnScanned
                                        ? () => {
                                              setStretchFix(0)
                                              handleOnScanned()
                                          }
                                        : async () => {
                                              setStretchFix(0)
                                              setActive(false)
                                              await delay(400)
                                              setIsOpenCamera(false)
                                              setScanned(false)
                                          }
                                }
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <Loading size="large" />
                                ) : (
                                    <MaterialCommunityIcons
                                        name="check"
                                        size={30}
                                        color={colors.white}
                                    />
                                )}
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

            {children}
        </View>
    )
}
