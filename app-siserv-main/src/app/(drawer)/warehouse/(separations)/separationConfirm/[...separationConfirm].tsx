import { Button } from '@/components/ui/button'
import { SafeScreenY } from '@/components/ui/safe-screen-y'
import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { colors } from '@/styles/colors'
import { ISeparation, ISeparationMov } from '@/types/entities/separations'
import delay from '@/utils/helpers/delay'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Audio } from 'expo-av'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useState } from 'react'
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

export default function SeparationConfirm() {
    const { replace } = useRouter()
    const [stretchFix, setStretchFix] = useState(0)

    const { hasPermission, requestPermission } = useCameraPermission()

    const [scanned, setScanned] = useState(false)
    const [active, setActive] = useState(false)
    const [qrCodeRead, setQrCodeRead] = useState('')
    const [currentItem, setCurrentItem] = useState(0)
    const [isPalletCorrect, setIsPalletCorrect] = useState(false)
    const [isAddressCorrect, setIsAddressCorrect] = useState(false)

    const { separationConfirm } = useLocalSearchParams()
    const _separation: ISeparation = JSON.parse(separationConfirm[0])
    const _separationItem: ISeparationMov = JSON.parse(separationConfirm[1])
    const _code: any = JSON.parse(separationConfirm[2])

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

    const handleConfirmAddress = async (code: string) => {
        const formattedAddressCode = formatAddressQrcode(code)
        const separationItemAddress = {
            noarm: _separationItem.noarm,
            linha: _separationItem.linha,
            bloco: _separationItem.bloco,
            nivel: _separationItem.nivel,
            apto: _separationItem.apto,
        }

        console.log(JSON.stringify(separationItemAddress, null, 2))

        console.log(JSON.stringify(formattedAddressCode, null, 2))

        if (
            JSON.stringify(formattedAddressCode) !==
            JSON.stringify(separationItemAddress)
        ) {
            showErrorMessage('Falha', 'Endereço diferente do item solicitado')
            await playBeepSound()
            await delay(100)
            await playBeepSound()
            return {
                code: code,
                isPallet: false,
                isAddress: true,
                error: true,
            }
        }
        await playBeepSound()
        showSuccessMessage('Sucesso!', 'Endereço correto')
        return {
            code: code,
            isPallet: false,
            isAddress: true,
            error: false,
        }
    }

    const handleConfirmPallet = async (code: string) => {
        const isCodePallet = isPallet(code)

        if (isCodePallet) {
            let newCode = removePifPresent(code)
            if (newCode != _separationItem.nopallet) {
                await playBeepSound()
                await delay(100)
                await playBeepSound()
                showErrorMessage(
                    'Falha',
                    'Este código não pertence ao pallet solicitado'
                )
                return {
                    code: code,
                    isPallet: true,
                    isAddress: false,
                    error: true,
                }
            }

            await playBeepSound()
            showSuccessMessage('Sucesso!', 'Pallet correto.')
            return {
                code: code,
                isPallet: true,
                isAddress: false,
                error: false,
            }
        }

        await playBeepSound()
        await delay(100)
        await playBeepSound()
        showErrorMessage('Falha', 'Código de pallet inválido')
        return {
            code: code,
            isPallet: true,
            isAddress: false,
            error: true,
        }
    }

    const formatAddressQrcode = (qrcode: string) => {
        // 1;F;10;3;1;3;0;
        const parts = qrcode.split(';')
        const noarm = parts[0]
        const linha = parts[1]
        const bloco = parts[2]
        const nivel = parts[3]
        const apto = parts[4]

        return {
            noarm: parseInt(noarm),
            linha,
            bloco,
            nivel,
            apto,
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
            // console.log('isPallet', true)
            return true
        }

        // console.log('isPallet', false)

        return false
    }

    const handleReturn = async () => {
        let separationJSON = JSON.stringify(_separation)
        let separationItemJSON = JSON.stringify(_separationItem)
        let codeJSON = JSON.stringify({
            code: qrCodeRead,
            isPallet: false,
            isAddress: false,
            error: true,
        })
        console.log('Scanned:', qrCodeRead)

        setStretchFix(0)
        setActive(false)

        await delay(400)

        replace(
            `/(drawer)/warehouse/(separations)/separation/${separationJSON}/${separationItemJSON}/${codeJSON}`
        )
    }

    const handleScan = async () => {
        if (!isAddressCorrect && !isPalletCorrect) {
            const addressResult = await handleConfirmAddress(qrCodeRead)

            if (addressResult.error || addressResult.isAddress === false) {
                return
            }

            setIsAddressCorrect(true)

            if (_separationItem.nopallet) {
                return
            }
        }

        if (isAddressCorrect && !isPalletCorrect && _separationItem.nopallet) {
            const palletResult = await handleConfirmPallet(qrCodeRead)

            if (palletResult.error || palletResult.isPallet === false) {
                return
            }
            setIsPalletCorrect(true)
        }

        const result = {
            code: qrCodeRead,
            isAddressCorrect: true,
            isPalletCorrect: true,
            separationItem: _separationItem,
        }
        console.log(JSON.stringify(result, null, 2))

        let separationJSON = JSON.stringify(_separation)
        let separationItemJSON = JSON.stringify(_separationItem)
        let codeJSON = JSON.stringify(result)

        setStretchFix(0)
        setActive(false)

        await delay(400)

        replace(
            `/(drawer)/warehouse/(separations)/separation/${separationJSON}/${separationItemJSON}/${codeJSON}`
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
        setIsAddressCorrect(false)
        setIsPalletCorrect(false)

        return () => {
            setActive(false)
            setScanned(false)
            setIsAddressCorrect(false)
            setIsPalletCorrect(false)
        }
    }, [])

    useEffect(() => {
        if (scanned) {
            setCurrentItem(_separationItem.itemnoosmov)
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

                    {!isAddressCorrect && !isPalletCorrect ? (
                        <View className="absolute top-0 left-0 items-center justify-center w-full py-8 bg-zinc-800/40">
                            <Text className="text-base text-white opacity-100 font-title">
                                Ler endereço
                            </Text>
                        </View>
                    ) : isAddressCorrect && !isPalletCorrect ? (
                        <View className="absolute top-0 left-0 items-center justify-center w-full py-8 bg-zinc-800/40">
                            <Text className="text-base text-white opacity-100 font-title">
                                Ler pallet
                            </Text>
                        </View>
                    ) : null}

                    <View className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 m-4 rounded-full bg-slate-100">
                        <TouchableOpacity
                            onPress={async () => {
                                handleReturn()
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
