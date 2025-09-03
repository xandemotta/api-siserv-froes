import type { Dispatch, SetStateAction } from 'react'
import { useCallback, useEffect, useState } from 'react'
import type { CodeScanner } from 'react-native-vision-camera'
import { useCameraPermission, useCodeScanner } from 'react-native-vision-camera'

import { useAuth } from '@/hooks/useAuth'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showInfoMessage } from '@/lib/toast/toasts'
import { IUser } from '@/types/entities/user'
import { IVehicles } from '@/types/entities/vehicles'
import { useVehiclesController } from './use-vehicles-controller'
import { router, useLocalSearchParams, useRouter } from 'expo-router'
import { ITravel } from '@/types/entities/travel'
import delay from '@/utils/helpers/delay'

export interface IPlateSubmit {
    qrcode: string | undefined
    vehicleType: string
    success?: boolean | null
    error?: any
}

export interface VehiclesController {
    hasPermission: boolean | null
    requestPermission: Dispatch<SetStateAction<boolean | null>>

    scanned: boolean
    setScanned: Dispatch<SetStateAction<boolean>>

    active: boolean
    setActive: Dispatch<SetStateAction<boolean>>

    isOpenCamera: boolean
    setIsOpenCamera: Dispatch<SetStateAction<boolean>>
    codeScanner: CodeScanner

    vehicleType: string
    setVehicleType: Dispatch<SetStateAction<string>>
    plate: any
    plate1: any
    plate2: any

    plateTruck: IPlateSubmit | null | undefined
    plateTrailer: IPlateSubmit | null | undefined
    plateTrailer2: IPlateSubmit | null | undefined

    unlinkTrailer: boolean
    setUnlinkTrailer: Dispatch<SetStateAction<boolean>>

    unlinkTrailer2: boolean
    setUnlinkTrailer2: Dispatch<SetStateAction<boolean>>

    submitPlates(): void
    resetSubmitPlates(): void

    isPendingUpdateVehicleByQr: boolean
    isErrorUpdateVehicleByQr: boolean
}

export const user_dummy: IUser = {
    id: '123',
    name: 'USER',
    username: 'USERNAME',
    userType: 'USER_TYPE',
    tms: false,
    wms: false,
    erp: false,
    mdo: false,
    depot: false,
    bi: false,
    gate: false,
    driver: true,
    company: {
        id: '123',
        companyName: 'COMPANY_NAME',
        tradeName: 'TRADE_NAME',
        cnpj: '12341251251234',
        apiUrl: 'API_URL',
    },
    vehicles: [
        { id: '123', plate: 'AAA1234', vehicleType: 'TRACAO' },
        { id: '345', plate: 'BBB1234', vehicleType: 'REBOQUE' },
        { id: '567', plate: 'CCC1234', vehicleType: 'REBOQUE2' },
    ],
}

export const useVehiclesQrController = (
    travel?: ITravel,
    validateWarning?: boolean
): VehiclesController => {
    const { replace, push } = useRouter()
    const { hasPermission, requestPermission } = useCameraPermission()
    const [scanned, setScanned] = useState(false)
    const [active, setActive] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)

    const [vehicleType, setVehicleType] = useState('')

    const [plateTruck, setPlateTruck] = useState<IPlateSubmit | null>()
    const [plateTrailer, setPlateTrailer] = useState<IPlateSubmit | null>()
    const [plateTrailer2, setPlateTrailer2] = useState<IPlateSubmit | null>()

    const [unlinkTrailer, setUnlinkTrailer] = useState(false)
    const [unlinkTrailer2, setUnlinkTrailer2] = useState(false)

    const [refresh, setRefresh] = useState(false)
    const [loading, setLoading] = useState(false)

    const { accountInfo, logVehicles } = useAuth()
    const { back } = useRouter()

    const {
        updateVehicleByQrMutateAsync,
        isPendingUpdateVehicleByQr,
        isErrorUpdateVehicleByQr,

        deleteVehiclesByTypeMutateAsync,
    } = useVehiclesController()

    function resetSubmitPlates() {
        setPlateTruck(null)
        setPlateTrailer(null)
        setPlateTrailer2(null)

        setUnlinkTrailer(false)
        setUnlinkTrailer2(false)
    }

    const isPlateDuplicate = useCallback(() => {
        if (
            plateTruck &&
            (plateTruck.qrcode === plateTrailer?.qrcode ||
                plateTruck.qrcode === plateTrailer2?.qrcode)
        ) {
            return true
        }
        if (
            plateTrailer &&
            plateTrailer2 &&
            plateTrailer.qrcode === plateTrailer2.qrcode
        ) {
            return true
        }
        return false
    }, [plateTruck, plateTrailer, plateTrailer2])

    const submitPlates = useCallback(async () => {
        showInfoMessage('Veiculo identificado', 'Enviando validação ...')

        if (!plateTruck) {
            showErrorMessage(
                'Falha no envio.',
                'Precisa atualizar a tração antes.'
            )
            return
        }

        if (isPlateDuplicate()) {
            showErrorMessage(
                'Falha no envio.',
                'As placas não podem ser iguais.'
            )
            return
        }

        let vehicles = []

        if (plateTruck) vehicles.push(plateTruck)
        if (plateTrailer) vehicles.push(plateTrailer)
        if (plateTrailer2) vehicles.push(plateTrailer2)

        try {
            const results = await Promise.all(
                vehicles.map(async (vehicle) => {
                    try {
                        const result =
                            await updateVehicleByQrMutateAsync(vehicle)
                        return {
                            ...vehicle,
                            success: result.vehicle.plate ? true : false,
                        }
                    } catch (error: any) {
                        return {
                            ...vehicle,
                            success: false,
                            error: error.response.data.message
                                ? error.response.data.message
                                : error.toString(),
                        }
                    }
                })
            )

            let tracao = results.find(
                (result) => result.vehicleType === 'TRACAO'
            )
            let reboque = results.find(
                (result) => result.vehicleType === 'REBOQUE'
            )
            let reboque2 = results.find(
                (result) => result.vehicleType === 'REBOQUE2'
            )

            setPlateTruck(tracao)
            setPlateTrailer(reboque)
            setPlateTrailer2(reboque2)
        } catch (error) {
            console.error('Error updating vehicles:', error)
        }

        try {
            let vehicleTypesToUnlink: any = []

            if (unlinkTrailer) {
                vehicleTypesToUnlink.push('REBOQUE')
            }

            if (unlinkTrailer2) {
                vehicleTypesToUnlink.push('REBOQUE2')
            }

            console.log({ vehicleTypesToUnlink })

            if (unlinkTrailer || unlinkTrailer2) {
                const deleteResults =
                    await deleteVehiclesByTypeMutateAsync(vehicleTypesToUnlink)
            }
        } catch (error: any) {
            console.log('ERROR: /deleteByType', error.toString())
        }

        if (
            travel !== null &&
            travel !== undefined &&
            validateWarning === true
        ) {
            await logVehicles()

            let travelJSON = JSON.stringify(travel)
            push(`/(drawer)/driver/(travels)/travel/${travelJSON}`)
            await delay(1000)
            replace(`/(drawer)/driver/(travels)/travel/${travelJSON}`)
        } else {
            replace('/(drawer)/driver/vehicles')
        }
    }, [
        vehicleType,
        setVehicleType,
        plateTruck,
        setPlateTruck,
        plateTrailer,
        setPlateTrailer,
        plateTrailer2,
        setPlateTrailer2,
        unlinkTrailer,
        setUnlinkTrailer,
        unlinkTrailer2,
        setUnlinkTrailer2,
        travel,
        validateWarning,
    ])

    const plate =
        accountInfo?.user && accountInfo?.user?.vehicles
            ? accountInfo?.user?.vehicles.find(
                  (vehicle: any) => vehicle.vehicleType === 'TRACAO'
              ) || null
            : null

    const plate1 =
        accountInfo?.user && accountInfo?.user?.vehicles
            ? accountInfo?.user?.vehicles.find(
                  (vehicle: any) => vehicle.vehicleType === 'REBOQUE'
              ) || null
            : null

    const plate2 =
        accountInfo?.user && accountInfo?.user?.vehicles
            ? accountInfo?.user?.vehicles.find(
                  (vehicle: any) => vehicle.vehicleType === 'REBOQUE2'
              ) || null
            : null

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
        onCodeScanned: async (codes) => {
            if (codes[0] && codes[0].value) {
                const qrcode = codes[0].value

                if (qrcode !== null || qrcode !== undefined) {
                    if (vehicleType === 'Tração') {
                        setPlateTruck({ qrcode, vehicleType: 'TRACAO' })
                    }

                    if (vehicleType === 'Reboque 1') {
                        setPlateTrailer({ qrcode, vehicleType: 'REBOQUE' })
                    }

                    if (vehicleType === 'Reboque 2') {
                        setPlateTrailer2({ qrcode, vehicleType: 'REBOQUE2' })
                    }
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

    useEffect(() => {
        console.log('first screen render')
        resetSubmitPlates()
    }, [])

    useEffect(() => {
        console.log('refreshing')
        resetSubmitPlates()
    }, [refresh])

    return {
        hasPermission,
        requestPermission,

        scanned,
        setScanned,

        active,
        setActive,

        isOpenCamera,
        setIsOpenCamera,

        codeScanner,

        vehicleType,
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

        isPendingUpdateVehicleByQr,
        isErrorUpdateVehicleByQr,
    }
}
