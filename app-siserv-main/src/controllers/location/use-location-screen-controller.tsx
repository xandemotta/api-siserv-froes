import { Card } from '@/components/ui/card'
import * as BackgroundFetch from 'expo-background-fetch'
import * as TaskManager from 'expo-task-manager'
import * as ExpoLocation from 'expo-location'
import { useCallback, useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import {
    formatDateTimeString,
    formatDateToSQL,
} from '@/utils/formatters/format-date-time'
import { showErrorMessage } from '@/lib/toast/toasts'
import { useLocation } from '@/hooks/location/use-location'
import { useAuth } from '@/hooks/useAuth'
import { ILocation } from '@/services/location/create'
import LocationItem from '@/components/location/location-item'
import { useTaskManager } from '@/contexts/task-context'

export function useLocationScreenController() {
    const { setTaskMessages } = useTaskManager()
    const [loadingFetch, setLoadingFetch] = useState(false)
    const { accountInfo } = useAuth()

    const vehicles = accountInfo?.user.vehicles
    const vehicle = vehicles?.find(
        (vehicle: any) => vehicle.vehicleType === 'TRACAO'
    )
    const plate = vehicle?.plate

    const [isRegistered, setIsRegistered] = useState(false)
    const { locations } = useLocation(plate)

    const [status, setStatus] =
        useState<BackgroundFetch.BackgroundFetchStatus | null>(null)
    const interval = 1 * 60 //15 minutos

    const statusLabel = {
        1: 'Permissão negada',
        2: 'Restrito',
        3: 'Disponível',
    }

    const checkStatusAsync = async () => {
        const status = await BackgroundFetch.getStatusAsync()
        const isRegistered =
            await TaskManager.isTaskRegisteredAsync('TASK_LOCATION')
        setStatus(status)
        setIsRegistered(isRegistered)
    }

    const toggleFetchTask = async () => {
        setLoadingFetch(true)
        if (isRegistered) {
            if (
                await ExpoLocation.hasStartedLocationUpdatesAsync(
                    'TASK_LOCATION'
                )
            ) {
                await ExpoLocation.stopLocationUpdatesAsync('TASK_LOCATION')
            }
            await unregister()
            setLoadingFetch(false)
        } else {
            const result =
                await ExpoLocation.isBackgroundLocationAvailableAsync()

            const { status: foregroundPermission } =
                await ExpoLocation.requestForegroundPermissionsAsync()

            if (foregroundPermission !== 'granted') {
                const date = formatDateToSQL(new Date())
                showErrorMessage(
                    'Falha ao obter localizacão.',
                    'É necessário permitir acesso à localização em primeiro plano. '
                )
                setTaskMessages({
                    type: 'error',
                    message:
                        'Falha, é preciso liberar permissões em primeiro plano.',
                })
                setLoadingFetch(false)
                return
            }

            const { status: backgroundPermission } =
                await ExpoLocation.requestBackgroundPermissionsAsync()

            if (backgroundPermission !== 'granted') {
                const date = formatDateToSQL(new Date())
                showErrorMessage(
                    'Falha ao obter localizacão.',
                    'É necessário permitir acesso à localização em segundo plano. '
                )
                setTaskMessages({
                    type: 'error',
                    message:
                        'Falha, é preciso liberar permissões em segundo plano.',
                })
                setLoadingFetch(false)
                return
            }

            await register(interval)

            if (
                !(await ExpoLocation.hasStartedLocationUpdatesAsync(
                    'TASK_LOCATION'
                ))
            ) {
                try {
                    await ExpoLocation.startLocationUpdatesAsync(
                        'TASK_LOCATION',
                        {
                            accuracy: ExpoLocation.Accuracy.BestForNavigation,
                            deferredUpdatesInterval: interval * 1000, //milisegundos
                            timeInterval: interval * 1000,
                            // distanceInterval: 500,
                            showsBackgroundLocationIndicator: true,
                            foregroundService: {
                                notificationTitle: 'Obtendo localização',
                                notificationBody:
                                    'Sua localização está sendo monitorada',
                                notificationColor: '#fff',
                            },
                        }
                    )
                    setTaskMessages({
                        type: 'info',
                        message: `Executando tarefa a cada ${interval / 60} minutos...`,
                    })
                    setLoadingFetch(false)
                } catch (error: any) {
                    const date = formatDateToSQL(new Date())
                    console.log({ error })
                    setTaskMessages({
                        type: 'error',
                        message:
                            'Falha, não foi possivel iniciar o serviço de localização.',
                    })
                    setLoadingFetch(false)
                }
            }
        }

        checkStatusAsync()
        setLoadingFetch(false)
    }

    async function unregister() {
        try {
            const result =
                await BackgroundFetch.unregisterTaskAsync('TASK_LOCATION')
            return result
        } catch (error: any) {
            console.log(error.toString())
            return error
        }
    }

    async function register(intervalSeconds: number) {
        try {
            const result = await BackgroundFetch.registerTaskAsync(
                'TASK_LOCATION',
                {
                    minimumInterval: intervalSeconds, // seconds
                    stopOnTerminate: false, // android only,
                    startOnBoot: true, // android only
                }
            )
            console.log(
                `TASK_LOCATION: iniciando tarefa para executar a cada ${intervalSeconds / 60} minuto(s) ...`
            )
            return result
        } catch (error: any) {
            console.log(error.toString())
            return error
        }
    }

    const renderItem = useCallback(
        ({ item }: { item: ILocation }) => {
            return <LocationItem item={item} />
        },
        [locations]
    )

    const keyExtractor = (item: any) => item.nogps

    return {
        isRegistered,
        setIsRegistered,
        status,
        setStatus,
        interval,
        statusLabel,

        checkStatusAsync,
        toggleFetchTask,

        register,
        unregister,

        renderItem,
        keyExtractor,

        loadingFetch,
        setLoadingFetch,
    }
}
