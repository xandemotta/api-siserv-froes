import { usePortOpsController } from '@/controllers/portops/use-portops-controller'
import { formatDecimal } from '@/utils/formatters/format-decimal'
import { View } from 'react-native'
import { Card } from '../ui/card'

export default function PortOpDetails() {
    const { data } = usePortOpsController()
    return (
        <>
            {data.nomcli_tom ? (
                <View>
                    <Card.Subtitle>Cliente</Card.Subtitle>
                    <Card.Title numberOfLines={1} ellipsizeMode="tail">
                        {data.nomcli_tom}
                    </Card.Title>
                </View>
            ) : null}

            {data.especie || data.peso_carga ? (
                <View className="flex-row justify-between">
                    {data.especie ? (
                        <View>
                            <Card.Subtitle>Espécie</Card.Subtitle>

                            <Card.Title>{data.especie}</Card.Title>
                        </View>
                    ) : null}

                    {data.peso_carga ? (
                        <View>
                            <Card.Subtitle>Peso</Card.Subtitle>

                            <Card.Title>{`${formatDecimal(data.peso_carga)} kg`}</Card.Title>
                        </View>
                    ) : null}
                </View>
            ) : null}
        </>
    )
}
