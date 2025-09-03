import { Button } from '@/components/ui/button'
import { SafeScreen } from '@/components/ui/safe-screen'
import { SafeScreenY } from '@/components/ui/safe-screen-y'
import { colors } from '@/styles/colors'
import { IProduct } from '@/types/entities/product'
import delay from '@/utils/helpers/delay'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Audio } from 'expo-av'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
    useCodeScanner,
} from 'react-native-vision-camera'

export default function CodeScan() {
    const { replace } = useRouter()
    const [stretchFix, setStretchFix] = useState(0)

    const { hasPermission, requestPermission } = useCameraPermission()

    const [scanned, setScanned] = useState(false)
    const [active, setActive] = useState(false)
    const [qrCodeRead, setQrCodeRead] = useState('')

    const { codescan } = useLocalSearchParams()
    const _product: IProduct = JSON.parse(codescan[0])
    const _codescan: any = JSON.parse(codescan[1])

    const device = useCameraDevice('back')
    const codeScanner = useCodeScanner({
        // codeTypes: ['qr', 'ean-13'],
        codeTypes: [
            'code-128',
            'code-39',
            'code-93',
            'codabar',
            'ean-13',
            'ean-8',
            'itf',
            'upc-e',
            'qr',
            'pdf-417',
            'aztec',
            'data-matrix',
        ],
        onCodeScanned: async (codes: any) => {
            if (codes[0] && codes[0].value) {
                const qrcode = codes[0].value

                if (qrcode !== null || qrcode !== undefined) {
                    setQrCodeRead(qrcode)
                    setScanned(true)
                    setActive(false)
                }
            }
        },
    })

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
        let codeObj = {
            codeEAN: _codescan.ean ? qrCodeRead : _codescan.codeEAN,
            codeBoxes: _codescan.boxes ? qrCodeRead : _codescan.codeBoxes,
            ean: _codescan.ean,
            boxes: _codescan.boxes,
        }

        let productJSON = JSON.stringify(_product)
        let codeJSON = JSON.stringify(codeObj)
        console.log('Scanned:', qrCodeRead)

        setStretchFix(0)
        setActive(false)

        await delay(400)

        replace(
            `/(drawer)/warehouse/(products)/product/${productJSON}/${codeJSON}`
        )
    }

    useEffect(() => {
        const getCameraPermissions = async () => {
            await requestPermission()
        }

        getCameraPermissions()
    }, [])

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
            playBeepSound()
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
                <View className="items-center justify-end h-full min-w-full">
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
                        onError={(error) => console.log(error)}
                    />

                    <View className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 m-4 rounded-full bg-slate-100">
                        <TouchableOpacity
                            onPress={async () => {
                                handleScan()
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
