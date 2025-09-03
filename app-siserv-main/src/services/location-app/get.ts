import * as Location from 'expo-location'
export async function get() {
    const { status } = await Location.requestForegroundPermissionsAsync()

    if (status === 'granted') {
        const { status } = await Location.requestBackgroundPermissionsAsync()

        if (status !== 'granted') {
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
        return {
            coords: {
                latitude: 'Permissao pra acessar localizacao foi negada.',
                longitude: 'Permissao pra acessar localizacao foi negada.',
            },
        }
    }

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
        return {
            coords: {
                latitude:
                    'Localizacao desativada ou indisponivel no dispositivo.',
                longitude:
                    'Localizacao desativada ou indisponivel no dispositivo.',
            },
        }
    }
    return currentLocation
}
