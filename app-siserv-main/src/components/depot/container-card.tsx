import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { Card } from '../ui/card'
import { IContainer } from '@/types/entities/containers'
import { formatDateTimeString } from '@/utils/formatters/format-date-time'
import clsx from 'clsx'

type Props = {
    item: IContainer
    onPress: () => void
}

export const ContainerCard = ({ item, onPress }: Props) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-center w-full gap-1 rounded-lg">
                    {item.end_bloco ? (
                        <Card.Title>Endereçado</Card.Title>
                    ) : (
                        <Card.Title>Pendente de endereçamento</Card.Title>
                    )}

                    {/* <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                            - 'Pendente de endereçamento'
                        </Text> */}
                </View>

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600': !item.end_bloco,
                        'bg-green-700': item.end_bloco,
                    })}
                />

                <View className="flex-row justify-between">
                    {item.container ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Container:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {item.container}
                            </Card.Title>
                        </View>
                    ) : null}

                    {item.nomtipcont ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Tipo:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {item.nomtipcont}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>

                {item.nomcli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cliente:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {item.nomcli}
                        </Card.Title>
                    </View>
                ) : null}

                {item.dataentrada ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cliente:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {formatDateTimeString(item.dataentrada)}
                        </Card.Title>
                    </View>
                ) : null}
                <View className="flex-row justify-between gap-4">
                    <View className="flex-row gap-2">
                        <Card.Subtitle>Rua :</Card.Subtitle>
                        <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                            {item.end_rua}
                        </Card.Title>
                    </View>

                    <View className="flex-row gap-2">
                        <Card.Subtitle>Bloco:</Card.Subtitle>
                        <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                            {item.end_bloco}
                        </Card.Title>
                    </View>

                    <View className="flex-row gap-2">
                        <Card.Subtitle>Nivel:</Card.Subtitle>
                        <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                            {item.end_nivel}
                        </Card.Title>
                    </View>
                </View>
            </Card>
        </TouchableOpacity>
    )
}
