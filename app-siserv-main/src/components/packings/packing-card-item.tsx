import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { useMemo } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@/styles/colors'
import { Card } from '../ui/card'
import { formatDateTimeStringNormal } from '@/utils/formatters/format-date-time'
import {
    IPacking,
    IPackingCheckVolume,
    IPackingItem,
    IPackingVolume,
} from '@/types/entities/packing'
import { usePackingsVolumes } from '@/hooks/packings/use-packings-volumes'
import { Button } from '../ui/button'

type Props = {
    packing?: IPacking
    packingItem: IPackingItem
    onPress: () => void
    isLoading?: boolean
    handleConcludeCheck?: (any?: any) => any
    handleRemakeCheck?: (any?: any) => any
}

export const PackingCardItem = ({
    packing,
    packingItem,
    onPress,
    isLoading,
    handleConcludeCheck,
    handleRemakeCheck,
}: Props) => {
    const itemStatus = useMemo(() => {
        let status = packingItem.status.trim()
        if (status == 'OG') {
            return 'OS Gerada'
        }
        if (status == 'I') {
            return 'Incluindo tarefa'
        }
        if (status == 'P') {
            return 'Pendente de OS'
        }
    }, [packingItem])

    const { packingsVolumes } = usePackingsVolumes(
        packing.noosmovtransp,
        packingItem.noosmov
    )

    const checkedVolumes = useMemo(() => {
        return (
            [...packingsVolumes]
                // .sort((a, b) => b.noserialvolume - a.noserialvolume)
                .filter((volume: any) => volume.conf_datahora != null)
        )
    }, [packingsVolumes])

    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-center w-full gap-1 rounded-lg">
                    <Card.Title>TAREFA</Card.Title>

                    <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                        - {packingItem.noosmov}
                    </Text>
                </View>

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600':
                            packingItem.status == 'P' ||
                            packingItem.status == 'I' ||
                            packingItem.status == null ||
                            packingItem.status == undefined ||
                            packingItem.status != 'OG',
                        'bg-primary-700': packingItem.status == 'OG',
                    })}
                />

                {packingItem.nomtransp ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Transp.:
                        </Card.Subtitle>

                        <Card.Title className="flex-1 text-base text-white font-title">
                            {packingItem.nomtransp}
                        </Card.Title>
                    </View>
                ) : null}

                <View className="flex-row justify-between">
                    {packingItem.status ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Status:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {itemStatus}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>

                {packingItem.nomcli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cliente:
                        </Card.Subtitle>

                        <Card.Title className="flex-1 text-base text-white font-title">
                            {packingItem.nomcli}
                        </Card.Title>
                    </View>
                ) : null}

                {packingItem.nonf ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            NF:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {packingItem.nonf}
                        </Card.Title>
                    </View>
                ) : null}

                {packingItem.pedido ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Pedido:
                        </Card.Subtitle>

                        <Card.Title className="flex-1 text-base text-white font-title">
                            {packingItem.pedido}
                        </Card.Title>
                    </View>
                ) : null}

                {packingItem.refcli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Processo:
                        </Card.Subtitle>

                        <Card.Title className="flex-1 text-base text-white font-title">
                            {packingItem.refcli}
                        </Card.Title>
                    </View>
                ) : null}

                {packingItem.numarm ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Controle:
                        </Card.Subtitle>

                        <Card.Title className="flex-1 text-base text-white font-title">
                            {packingItem.numarm}
                        </Card.Title>
                    </View>
                ) : null}

                {packingItem.lote ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Lote:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {packingItem.lote}
                        </Card.Title>
                    </View>
                ) : null}

                {packingItem.vol ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Volumes:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {packingItem.vol}
                            </Card.Title>
                        </View>

                        {checkedVolumes ? (
                            <View className="flex-row gap-2">
                                <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                    Conferidos:
                                </Card.Subtitle>

                                <Card.Title className="text-base text-white font-title">
                                    {checkedVolumes.length}
                                </Card.Title>
                            </View>
                        ) : null}
                    </View>
                ) : null}

                <View className="flex-row items-center justify-between flex-1 gap-2">
                    <Button
                        title="Refazer"
                        icon="arrow-u-left-top-bold"
                        className={clsx('items-center flex-1 bg-yellow-600', {
                            'opacity-40':
                                isLoading ||
                                packingItem.confvolume_datahora == null ||
                                packing.status == 3,
                        })}
                        onPress={handleRemakeCheck}
                        disabled={
                            isLoading ||
                            packingItem.confvolume_datahora == null ||
                            packing.status == 3
                        }
                        isLoading={isLoading}
                    />
                    <Button
                        title="Concluir"
                        icon="check-circle"
                        className={clsx('items-center flex-1 bg-green-700', {
                            'opacity-40':
                                isLoading ||
                                checkedVolumes.length != packingItem.vol ||
                                packingItem.confvolume_datahora != null,
                        })}
                        onPress={handleConcludeCheck}
                        disabled={
                            isLoading ||
                            checkedVolumes.length != packingItem.vol ||
                            packingItem.confvolume_datahora != null
                        }
                        isLoading={isLoading}
                    />
                </View>
            </Card>
        </TouchableOpacity>
    )
}
