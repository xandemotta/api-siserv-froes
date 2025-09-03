import clsx from 'clsx'
import { View } from 'react-native'

import { Card } from '../ui/card'
import { IMaintenance } from '@/types/entities/maintenance'
import { formatDateTime } from '@/utils/formatters/format-date-time'

interface Props {
    maintenance: IMaintenance
    // isDeclineModalVisible: boolean
    isLoading?: boolean
}

export function MaintenanceCardDetails({ maintenance, isLoading }: Props) {
    return (
        <View
            className={clsx('mb-4', {
                // 'opacity-40': isDeclineModalVisible,
            })}
        >
            <View>
                <View className="mb-4">
                    <Card.Subtitle>
                        Confira os detalhes da solicitação abaixo:
                    </Card.Subtitle>
                </View>

                <View className="gap-4 p-4 bg-zinc-900 rounded-xl">
                    {maintenance.placa ? (
                        <View>
                            <Card.Subtitle>Placa:</Card.Subtitle>

                            <Card.Title>{maintenance.placa}</Card.Title>
                        </View>
                    ) : null}

                    {maintenance.datareg ? (
                        <View>
                            <Card.Subtitle>Data solicitação:</Card.Subtitle>

                            <Card.Title>
                                {formatDateTime(maintenance.datareg)}
                            </Card.Title>
                        </View>
                    ) : null}

                    {maintenance.descricao ? (
                        <View>
                            <Card.Subtitle>Descrição:</Card.Subtitle>

                            <Card.Title>{maintenance.descricao}</Card.Title>
                        </View>
                    ) : null}

                    {maintenance.risco ? (
                        <View>
                            <Card.Subtitle>Risco:</Card.Subtitle>

                            <Card.Title>{maintenance.risco}</Card.Title>
                        </View>
                    ) : null}
                </View>
            </View>
        </View>
    )
}
