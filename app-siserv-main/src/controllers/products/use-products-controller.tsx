import { useProducts } from '@/hooks/products/use-products'
import { useProductsPaginated } from '@/hooks/products/use-products-paginated'
import { useEffect, useRef, useState } from 'react'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
    useCodeScanner,
} from 'react-native-vision-camera'

export function useProductsController() {
    const { hasPermission, requestPermission } = useCameraPermission()
    const camera = useRef<Camera>(null)

    const [scanned, setScanned] = useState(false)
    const [active, setActive] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [qrCodeRead, setQrCodeRead] = useState('')

    // const [productRead, setProductRead] = useState<number | null>(null)
    // const [isProductRead, setIsProductRead] = useState(false)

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
    }
}
