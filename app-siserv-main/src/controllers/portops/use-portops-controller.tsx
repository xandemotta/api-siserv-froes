import { useDB } from '@/contexts/db-context'
import useLocationApp from '@/hooks/location/use-location-app'
import { useRoutes } from '@/hooks/routes/use-routes'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { distanceBetweenPoints } from '@/utils/helpers/location-distance'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useMemo, useState } from 'react'

export function usePortOpsController() {
    const { portop }: any = useLocalSearchParams()
    const _portOp: any = JSON.parse(portop)

    const [justify, setJustify] = useState<string>('')
    const [isDeclineModalVisible, setIsDeclineModalVisible] =
        useState<boolean>(false)
    const [isImagesListModalVisible, setIsImagesListModalVisible] =
        useState<boolean>(false)
    const oriCoord = _portOp?.ori_coord
    const destCoord = _portOp?.dest_coord
    const [route, setRoute] = useState([])
    const [mapCenter, setMapCenter] = useState<any[]>(oriCoord)
    const [currLocation, setCurrLocation] = useState<any[]>([
        -48.67508717311044,
        -26.926374233891764, // Setando uma long, lat inicial pra não quebrar
    ])

    const handleDeclineTravel = async () => {
        // await declineTravelMutateAsync(travel)
        console.log('decline')
    }

    const handleAccept = async () => {
        // await acceptTravelMutateAsync(travel)
        console.log('accept')
    }

    const handleRemove = async () => {}

    const { isOnline } = useDB()

    const {
        getPointsMutateAsync,
        isPendingGetPoints,
        getRouteMutateAsync,
        isPendingGetRoute,
        createRouteMutateAsync,
        isPendingCreateRoute,
    } = useRoutes()

    const { location, isFetchingLocationApp, isErrorLocationApp } =
        useLocationApp()

    const disabled = useMemo(
        () =>
            _portOp.app_situacao === 0 ||
            _portOp.app_situacao === 5 ||
            _portOp.app_situacao === 4 ||
            _portOp.app_situacao === 3,
        [_portOp]
    )

    const isLoading = useMemo(
        () =>
            isFetchingLocationApp ||
            isPendingGetRoute ||
            isPendingGetPoints ||
            isPendingCreateRoute,
        [
            isFetchingLocationApp,
            isPendingGetRoute,
            isPendingGetPoints,
            isPendingCreateRoute,
        ]
    )

    useEffect(() => {}, [route])

    useEffect(() => {
        getRoute()
    }, [])

    useEffect(() => {
        const newLocation: any = location
        const newLocationFormatted = [
            parseFloat(newLocation?.coords?.longitude),
            parseFloat(newLocation?.coords?.latitude),
        ]
        if (newLocationFormatted === currLocation) return
        updateRoutes(route)
    }, [location])

    useEffect(() => {
        if (isErrorLocationApp) {
            showErrorMessage(
                'Falha ao obter localização, verifique se o APP tem permissões'
            )
        }
    }, [isErrorLocationApp])

    const updateRoutes = async (newRoute: any) => {
        if (newRoute.length === 0) {
            return
        }

        let currLocation: any = location
        let newLocation: number[] = [
            parseFloat(currLocation?.coords?.longitude),
            parseFloat(currLocation?.coords?.latitude),
        ]
        if (typeof location?.coords?.longitude === 'string') {
            return
        }

        const vehicleDistFromDest = distanceBetweenPoints(
            destCoord,
            newLocation
        )
        const filteredRoute = newRoute.filter(([lon, lat]) => {
            const pointDistFromDest = distanceBetweenPoints(destCoord, [
                lon,
                lat,
            ])
            return pointDistFromDest <= vehicleDistFromDest
        })
        setRoute(filteredRoute)
    }

    const initLocation = async () => {
        const currLocation: any = location
        let newLocation: number[] = [
            parseFloat(currLocation?.coords?.longitude),
            parseFloat(currLocation?.coords?.latitude),
        ]

        if (typeof currLocation?.coords?.longitude === 'string') {
            return
        }

        setMapCenter(newLocation)
        setCurrLocation(newLocation)
    }

    const getPoints = async () => {
        const currRoute = await getRouteMutateAsync({
            origin: oriCoord,
            destination: destCoord,
        })

        if (currRoute) {
            const savedCoordinates = JSON.parse(currRoute?.data)
            setRoute(savedCoordinates)
            updateRoutes(savedCoordinates)
            return
        }

        console.log('fetching new routes ....')

        if (!isOnline) {
            showWarningMessage(
                'Sem conexão com a internet para obter novas rotas.'
            )
            return
        }

        const newCoordinates = await getPointsMutateAsync({
            origin: oriCoord,
            destination: destCoord,
        })
        setRoute(newCoordinates)
        createRouteMutateAsync({
            origin_long: oriCoord[0],
            origin_lat: oriCoord[1],
            destination_long: destCoord[0],
            destination_lat: destCoord[1],
            data: JSON.stringify(newCoordinates),
        })
        updateRoutes(newCoordinates)
    }

    const getRoute = async () => {
        await initLocation()
        await getPoints()
    }

    return {
        data: _portOp,

        justify,
        setJustify,

        isDeclineModalVisible,
        setIsDeclineModalVisible,

        isImagesListModalVisible,
        setIsImagesListModalVisible,

        mapCenter,
        setMapCenter,

        currLocation,
        setCurrLocation,

        route,
        setRoute,

        oriCoord,
        destCoord,

        location,
        isFetchingLocationApp,
        isErrorLocationApp,

        isOnline,

        handleDeclineTravel,
        handleAccept,
        handleRemove,

        disabled,
        isLoading,

        isPendingGetPoints,
        isPendingGetRoute,
        isPendingCreateRoute,

        getRouteMutateAsync,
        getPointsMutateAsync,
        createRouteMutateAsync,

        getRoute,
        getPoints,
        updateRoutes,
        initLocation,
    }
}
