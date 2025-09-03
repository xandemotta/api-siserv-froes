import clsx from 'clsx'
import React from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'

import { IMaintenance } from '@/types/entities/maintenance'
import { formatDate } from '@/utils/formatters/format-date'
import { Card } from '../ui/card'

type Props = {
    data: IMaintenance
    onPress: () => void
}

export function MaintenanceCard({ data, onPress }: Props) {
    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                {/* <Card.Header> */}
                <View className="flex-row justify-center">
                    <Card.Title>SOLICITAÇÃO {data.nosolicmanut} </Card.Title>

                    <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                        -
                        {data.app_situacao === 0
                            ? ' Pendente'
                            : data.app_situacao === 1
                              ? ' Enviado'
                              : ' A enviar'}
                    </Text>
                </View>
                {/* </Card.Header> */}

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        // 'bg-yellow-300':
                        //     data.app_situacao === null ||
                        //     data.app_situacao === undefined,
                        'bg-yellow-600': data.app_situacao === 0,

                        'bg-blue-600': data.app_situacao === 1,
                        'bg-green-700': data.app_situacao === 2,
                    })}
                />

                <Card.Content>
                    <View className="flex-row justify-between">
                        {data.placa ? (
                            <View>
                                <Card.Subtitle>Placa</Card.Subtitle>

                                <Card.Title>{data.placa}</Card.Title>
                            </View>
                        ) : (
                            <></>
                        )}

                        {data.datareg ? (
                            <View>
                                <Card.Subtitle>Data solicitação</Card.Subtitle>

                                <Card.Title>
                                    {formatDate(data.datareg).toString()}
                                </Card.Title>
                            </View>
                        ) : (
                            <></>
                        )}
                    </View>

                    {data.risco ? (
                        <View className="flex-row justify-between">
                            <View>
                                <Card.Subtitle>Risco</Card.Subtitle>

                                <Card.Title>{data.risco}</Card.Title>
                            </View>
                        </View>
                    ) : null}

                    {data.descricao ? (
                        <Card.Header>
                            <View className="gap-2 p-2">
                                {data.descricao ? (
                                    <View>
                                        <Card.Subtitle>Descrição</Card.Subtitle>

                                        <Card.Title className="text-base text-white font-title line-clamp-4">
                                            {data.descricao}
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
