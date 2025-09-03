import { usePortOpsController } from '@/controllers/portops/use-portops-controller'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { View } from 'react-native'
import { Card } from '../ui/card'

export default function PortOpRoute() {
    const { data } = usePortOpsController()
    return (
        <View className="items-center w-11/12 -mt-6">
            <Card.Header>
                <View className="flex-row justify-between">
                    <View className="gap-2 p-2">
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons
                                name="map-marker"
                                size={30}
                                color="green"
                            />
                            {data.nomcid_ori ? (
                                <View className="flex-col">
                                    <Card.Subtitle>Origem</Card.Subtitle>

                                    <Card.Title>{`${data.nomcid_ori}/${data.ufcid_ori}`}</Card.Title>
                                </View>
                            ) : null}
                        </View>

                        <View className="flex-row items-center">
                            <MaterialCommunityIcons
                                name="map-marker"
                                size={30}
                                color="orange"
                            />
                            {data.nomcid_dest ? (
                                <View className="flex-col">
                                    <Card.Subtitle>Destino</Card.Subtitle>

                                    <Card.Title>{`${data.nomcid_dest}/${data.ufcid_dest}`}</Card.Title>
                                </View>
                            ) : null}
                        </View>
                    </View>

                    <View className="gap-1 p-2">
                        {/* Dummy */}
                        {data.vlr_mot ? (
                            <View className="flex-row items-center gap-2 opacity-0">
                                <MaterialCommunityIcons
                                    name="cash-multiple"
                                    size={35}
                                    color="green"
                                />
                                <View className="flex-col">
                                    <Card.Subtitle>Valor Frete</Card.Subtitle>

                                    <Card.Title>{`R$ ${data.vlr_mot}`}</Card.Title>
                                </View>
                            </View>
                        ) : null}
                        {data.vlr_mot ? (
                            <View className="flex-row items-center gap-2">
                                <MaterialCommunityIcons
                                    name="cash-multiple"
                                    size={35}
                                    color="green"
                                />
                                <View className="flex-col">
                                    <Card.Subtitle>Valor Frete</Card.Subtitle>

                                    <Card.Title>{`R$ ${data.vlr_mot}`}</Card.Title>
                                </View>
                            </View>
                        ) : null}
                    </View>
                </View>
            </Card.Header>
        </View>
    )
}
