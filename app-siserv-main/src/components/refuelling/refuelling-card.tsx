import clsx from 'clsx'
import React from 'react'
import { Pressable, Text, View } from 'react-native'

import { IRefuelling } from '@/types/entities/refuelling'
import { formatDate } from '@/utils/formatters/format-date'
import { Card } from '../ui/card'
import { TouchableOpacity } from 'react-native'

type Props = {
    data: IRefuelling
    onPress: () => void
}

export function RefuellingCard({ data, onPress }: Props) {
    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <Card.Header>
                    <View
                        className={clsx(
                            'flex-row items-center justify-center gap-1 w-full rounded-lg',
                            {
                                'bg-yellow-600': data.situacao === 1,
                                'bg-green-600': data.situacao === 2,
                                'bg-red-600': data.situacao === 3,
                            }
                        )}
                    >
                        <Card.Title>{data.noabastaut} -</Card.Title>

                        <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                            {data.situacao === 1
                                ? 'Pendente'
                                : data.situacao === 2
                                  ? 'Abastecido'
                                  : data.situacao === 3
                                    ? 'Cancelado'
                                    : 'Sem status'}
                        </Text>
                    </View>
                </Card.Header>

                <Card.Content>
                    {data.placacav || data.datareg ? (
                        <View className="flex-row justify-between">
                            {data.placacav ? (
                                <View>
                                    <Card.Subtitle>Placa</Card.Subtitle>

                                    <Card.Title>{data.placacav}</Card.Title>
                                </View>
                            ) : null}

                            {data.datareg ? (
                                <View>
                                    <Card.Subtitle>Data</Card.Subtitle>

                                    <Card.Title>
                                        {formatDate(data.datareg)}
                                    </Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {data.nf || data.km ? (
                        <View className="flex-row justify-between">
                            {data.nf ? (
                                <View>
                                    <Card.Subtitle>NF</Card.Subtitle>

                                    <Card.Title>{data.nf}</Card.Title>
                                </View>
                            ) : null}

                            {data.km ? (
                                <View>
                                    <Card.Subtitle>KM</Card.Subtitle>

                                    <Card.Title>{data.km}</Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {data.nomposto ? (
                        <Card.Header>
                            <View className="gap-2 p-2">
                                {data.nomposto ? (
                                    <View>
                                        <Card.Subtitle>Local</Card.Subtitle>

                                        <Card.Title className="text-base text-white font-title line-clamp-4">
                                            {data.nomposto}
                                        </Card.Title>
                                    </View>
                                ) : null}
                            </View>
                        </Card.Header>
                    ) : null}
                </Card.Content>
            </Card>
        </TouchableOpacity>
    )
}
