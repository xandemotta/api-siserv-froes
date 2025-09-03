import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { useCallback, useEffect, useMemo } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@/styles/colors'
import { Card } from '../ui/card'
import { formatDateTimeStringNormal } from '@/utils/formatters/format-date-time'
import { ISeparation, ISeparationMov } from '@/types/entities/separations'
import { useSeparationsController } from '@/controllers/separations/use-separations-controller'
import { useSeparationsItens } from '@/hooks/separations/use-separations-itens'
import { showErrorMessage } from '@/lib/toast/toasts'
import { useSeparations } from '@/hooks/separations/use-separations'
import { IProduct } from '@/types/entities/product'

type Props = {
    item: IProduct
    onPress: () => void
}

export const ProductCard = ({ item, onPress }: Props) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-end w-full rounded-lg">
                    <View className="flex-row items-center flex-1">
                        <Card.Title>PRODUTO - </Card.Title>
                        <Card.Title> {item.nopro} </Card.Title>

                        {/* <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                                - {item.nomopos}
                            </Text> */}
                    </View>
                </View>

                {/* <Card.Header>
                    <View
                        className={clsx(
                            'flex-row items-center justify-center gap-1 w-full rounded-lg p-1',
                            {
                                'bg-yellow-600': item.concluido != 'C',
                            }
                        )}
                    >
                    </View>
                </Card.Header> */}

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600':
                            (item.barpro == 'SEM GTIN' ||
                                item.barpro == null) &&
                            item.barprocx == null,
                        'bg-green-600':
                            (item.barpro != 'SEM GTIN' &&
                                item.barpro != null) ||
                            item.barprocx != null,
                    })}
                />

                {/* <View className="flex-row justify-between"> */}
                {item.nompro ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Nome:
                        </Card.Subtitle>
                        <View className="flex-1 rounded-lg bg-zinc-900">
                            <Card.Title className="text-base text-white font-title">
                                {item.nompro.split(' ').slice(0, 4).join(' ')}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}

                {item.codcli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cod. cli:
                        </Card.Subtitle>
                        <View className="flex-1 rounded-lg bg-zinc-900">
                            <Card.Title className="text-base text-white font-title">
                                {item.codcli}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}

                {item.nocli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cliente:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {item.nocli} - {item.nomcli}
                        </Card.Title>
                    </View>
                ) : null}

                <View className="flex-row gap-2">
                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                        Código EAN:
                    </Card.Subtitle>

                    <Card.Title className="text-base text-white font-title">
                        {item.barpro ?? 'SEM CODIGO'}
                    </Card.Title>
                </View>

                <View className="flex-row gap-2">
                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                        Código caixas:
                    </Card.Subtitle>

                    <Card.Title className="text-base text-white font-title">
                        {item.barprocx ?? 'SEM CODIGO'}
                    </Card.Title>
                </View>

                {item.descricao ? (
                    <View className="gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Descrição:
                        </Card.Subtitle>
                        <Card.Header>
                            <Card.Title className="p-2 text-base text-white font-title">
                                {item.descricao.substring(0, 150)}
                            </Card.Title>
                        </Card.Header>
                    </View>
                ) : null}
            </Card>
        </TouchableOpacity>
    )
}
