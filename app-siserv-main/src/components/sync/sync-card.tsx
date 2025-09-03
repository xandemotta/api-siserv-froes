import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { useCallback, useEffect, useMemo } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@/styles/colors'
import { Card } from '../ui/card'

type Props = {
    data: any
    onPress: () => void
}

export const SyncCard = ({ data, onPress }: Props) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-end w-full rounded-lg">
                    <View className="flex-row items-center flex-1">
                        <Card.Title>Sincronização - </Card.Title>
                        <Card.Title> {data?.id} </Card.Title>
                    </View>
                </View>

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600': data?.status == 'PENDING',
                        'bg-red-600': data?.status == 'ERROR',
                    })}
                />

                <View className="flex-row justify-between">
                    {data.table_name ? (
                        <View>
                            <Card.Subtitle>Tabela</Card.Subtitle>

                            <Card.Title>{data.table_name}</Card.Title>
                        </View>
                    ) : null}

                    {data.operation ? (
                        <View>
                            <Card.Subtitle>Operação</Card.Subtitle>

                            <Card.Title>{data.operation}</Card.Title>
                        </View>
                    ) : null}
                </View>

                {data.status ? (
                    <View>
                        <View>
                            <Card.Subtitle>Status</Card.Subtitle>

                            <Card.Title>
                                {data.status == 'PENDING'
                                    ? 'Pendente'
                                    : data.status == 'ERROR'
                                      ? 'Erro'
                                      : data.status}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}
            </Card>
        </TouchableOpacity>
    )
}
