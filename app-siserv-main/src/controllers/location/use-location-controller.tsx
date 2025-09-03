import * as Location from 'expo-location'
import { useState } from 'react'

import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { locationService } from '@/services/location'
import { ILocation } from '@/services/location/create'
import { useMutation } from '@tanstack/react-query'

export function useLocationController() {
    const [isPendingLocation, setIsPendingLocation] = useState(false)
    const [location, setLocation] = useState<
        | Location.LocationObject
        | {
              coords: {
                  latitude: string
                  longitude: string
              }
          }
    >()

    const getLocation = async () => {
        setIsPendingLocation(true)
        const { status } = await Location.requestForegroundPermissionsAsync()

        if (status === 'granted') {
            const { status } =
                await Location.requestBackgroundPermissionsAsync()

            if (status !== 'granted') {
                showErrorMessage(
                    'Não foi possível obter a localização.',
                    'Permissão pra acessar em segundo plano foi negada.'
                )

                setIsPendingLocation(false)

                return {
                    coords: {
                        latitude:
                            'Permissao pra acessar em segundo plano foi negada.',
                        longitude:
                            'Permissao pra acessar em segundo plano foi negada.',
                    },
                }
            }
        }

        if (status !== 'granted') {
            showErrorMessage(
                'Não foi possível obter a localização.',
                'Permissão pra acessar foi negada.'
            )

            setIsPendingLocation(false)

            return {
                coords: {
                    latitude: 'Permissao pra acessar localizacao foi negada.',
                    longitude: 'Permissao pra acessar localizacao foi negada.',
                },
            }
        }

        try {
            let currentLocation = await Location.getLastKnownPositionAsync()

            if (!currentLocation) {
                currentLocation = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.Balanced,
                    mayShowUserSettingsDialog: true,
                    timeInterval: 5000,
                    distanceInterval: 1,
                })
            }

            if (!currentLocation) {
                showErrorMessage(
                    'Não foi possível obter localização.',
                    'Por favor tente novamente mais tarde.'
                )

                setIsPendingLocation(false)

                return {
                    coords: {
                        latitude:
                            'Localizacao desativada ou indisponivel no dispositivo.',
                        longitude:
                            'Localizacao desativada ou indisponivel no dispositivo.',
                    },
                }
            }

            setLocation(currentLocation)
            setIsPendingLocation(false)
            return currentLocation
        } catch (error: any) {
            console.log(error?.response?.data?.data?.message ?? error)
            showWarningMessage(
                'Falha ao obter localização',
                'Seu dispositivo pode não estar apto ou com as permissões necessárias.'
            )
            setIsPendingLocation(false)
            return {
                coords: {
                    latitude:
                        'Localizacao desativada ou indisponivel no dispositivo.',
                    longitude:
                        'Localizacao desativada ou indisponivel no dispositivo.',
                },
            }
        }
    }

    const {
        mutateAsync: insertLocationAsync,
        isPending: isPendingInsertLocation,
        isError: isErrorInsertLocation,
        isSuccess: isSuccessInsertLocation,
    } = useMutation({
        mutationFn: async (location: ILocation) => {
            return locationService.create(location)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['/frota/localizacao/listar'],
            })
            console.log('Sucesso ao inserir localização na TABFRO_GPS.', data)
        },
        onError: (error: any) => {
            console.log(
                'Falha ao inserir localização na TABFRO_GPS.',
                error?.response?.data?.data?.message ?? error
            )
            // showErrorMessage(
            //     'Falha na comunicação',
            //     `Motivo: ${error?.response?.data?.data?.message ?? error}`
            // )
        },
    })

    return {
        location,
        getLocation,
        isPendingLocation,

        insertLocationAsync,
        isPendingInsertLocation,
        isErrorInsertLocation,
        isSuccessInsertLocation,
    }
}
