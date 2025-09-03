import { usePortOpsController } from '@/controllers/portops/use-portops-controller'
import { colors } from '@/styles/colors'
import { mapStyle } from '@/styles/map'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
    Camera,
    LineLayer,
    MapView,
    PointAnnotation,
    ShapeSource,
} from '@maplibre/maplibre-react-native'
import { Text, View } from 'react-native'
import { Loading } from '../ui/loading'

export default function PortOpMap() {
    const {
        isLoading,
        mapCenter,
        oriCoord,
        destCoord,
        currLocation,
        route,
        isErrorLocationApp,
    } = usePortOpsController()
    return (
        <View style={{ width: '100%', height: 200 }}>
            {isErrorLocationApp ? (
                <View className="items-center justify-center flex-1 rounded-lg bg-zinc-700">
                    <MaterialCommunityIcons
                        name="map-marker-off"
                        size={42}
                        color={colors.white}
                    />

                    <Text className="text-white text-md font-title">
                        Localização indisponível ou desativada
                    </Text>
                </View>
            ) : isLoading ? (
                <Loading size="large" />
            ) : (
                <MapView
                    style={{ flex: 1, borderRadius: 10 }}
                    mapStyle={mapStyle}
                >
                    <Camera
                        zoomLevel={14}
                        centerCoordinate={mapCenter}
                        animationMode="flyTo"
                        animationDuration={2000}
                    />

                    <PointAnnotation id="vehicle" coordinate={currLocation}>
                        <View style={{ zIndex: 100 }}>
                            <MaterialCommunityIcons
                                name="truck-fast"
                                size={30}
                                color="black"
                            />
                        </View>
                    </PointAnnotation>

                    <PointAnnotation id="origin" coordinate={oriCoord}>
                        <View style={{ zIndex: 10 }}>
                            <MaterialCommunityIcons
                                name="map-marker"
                                size={30}
                                color="green"
                            />
                        </View>
                    </PointAnnotation>

                    <PointAnnotation id="destination" coordinate={destCoord}>
                        <View style={{ zIndex: 10 }}>
                            <MaterialCommunityIcons
                                name="map-marker"
                                size={30}
                                color="orange"
                            />
                        </View>
                    </PointAnnotation>
                    {route && route.length > 1 ? (
                        <ShapeSource
                            id="routeSource"
                            shape={{
                                type: 'LineString',
                                coordinates: route,
                            }}
                        >
                            <LineLayer
                                id="routeLayer"
                                style={{
                                    lineColor: 'blue',
                                    lineWidth: 5,
                                }}
                            />
                        </ShapeSource>
                    ) : null}
                </MapView>
            )}
        </View>
    )
}
