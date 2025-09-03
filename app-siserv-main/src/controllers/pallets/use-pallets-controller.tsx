import { router } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
    useCodeScanner,
} from 'react-native-vision-camera'

export function usePalletsController() {
    const { hasPermission, requestPermission } = useCameraPermission()
    const camera = useRef<Camera>(null)

    const [scanned, setScanned] = useState(false)
    const [active, setActive] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [qrCodeRead, setQrCodeRead] = useState('')

    const [palletRead, setPalletRead] = useState<number | null>(null)
    const [isPalletRead, setIsPalletRead] = useState(false)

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

    const removePifPresent = (qrcode: string) => {
        const regex = /^P(\d+)/

        const match = qrcode.match(regex)

        if (match) {
            return match[1]
        }

        return qrcode
    }

    const formatPalletNumberQrCode = (qrcode: string) => {
        const nopallet = removePifPresent(qrcode)
        setPalletRead(parseInt(nopallet))
        setIsPalletRead(true)
        return parseInt(nopallet)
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

    useEffect(() => {
        const getCameraPermissions = async () => {
            await requestPermission()
        }

        getCameraPermissions()
    }, [])

    return {
        camera,
        device,

        hasPermission,
        requestPermission,

        scanned,
        setScanned,

        active,
        setActive,

        isOpenCamera,
        setIsOpenCamera,

        codeScanner,

        qrCodeRead,
        setQrCodeRead,
        formatAddressQrcode,
        formatPalletNumberQrCode,

        palletRead,
        setPalletRead,

        isPalletRead,
        setIsPalletRead,
    }
}
