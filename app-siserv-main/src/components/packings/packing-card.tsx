import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { useMemo } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@/styles/colors'
import { Card } from '../ui/card'
import { formatDateTimeStringNormal } from '@/utils/formatters/format-date-time'
import { IPacking, IPackingItem } from '@/types/entities/packing'
import { Button } from '../ui/button'
import { usePackingsItens } from '@/hooks/packings/use-packings-itens'

type Props = {
    packing: IPacking
    onPress: () => void
    isLoading?: boolean
    handleUpdate: (any?: any) => Promise<any>
}

export const PackingCard = ({
    packing,
    onPress,
    isLoading,
    handleUpdate,
}: Props) => {
    const { packingsItens, refetchPackingsItens } = usePackingsItens(
        packing.noosmovtransp
    )

    const canConclude = useMemo(() => {
        const allDone = packingsItens.every(
            (packingItem: IPackingItem) =>
                packingItem.confvolume_datahora != null
        )
        if (allDone && packing.status != 3) {
            return true
        }

        return false
    }, [packingsItens, refetchPackingsItens])

    const canRevert = useMemo(() => {
        const allDone = packingsItens.every(
            (packingItem: IPackingItem) =>
                packingItem.confvolume_datahora != null
        )
        if (allDone && packing.status == 3) {
            return true
        }
        return false
    }, [packing, packingsItens, refetchPackingsItens])

    const status = useMemo(() => {
        if (packing.status == 0 || packing.status == null) {
            return 'Pendente'
        }

        if (packing.status == 1) {
            return 'Em conferência'
        }

        if (packing.status == 2) {
            return 'Conferência realizada'
        }

        if (packing.status == 3) {
            return 'Concluido'
        }

        if (packing.status == 4) {
            return 'Cancelado'
        }
    }, [packing, packingsItens, refetchPackingsItens])

    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-center w-full gap-1 rounded-lg">
                    <Card.Title>ROMANEIO {packing.noosmovtransp}</Card.Title>

                    <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                        - {status}
                    </Text>
                </View>

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600':
                            packing.status == 0 || packing.status == null,
                        'bg-blue-700': packing.status == 1,
                        'bg-green-600': packing.status == 2,
                        'bg-green-700': packing.status == 3,
                        'bg-red-700': packing.status == 4,
                    })}
                />

                <View className="flex-row justify-between">
                    {packing.nomtransp ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Transportadora:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {packing.nomtransp}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>

                {packing.placacav ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Tração:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {packing.placacav}
                            </Card.Title>
                        </View>
                        {packing.placacar ? (
                            <View className="flex-row gap-2">
                                <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                    Reboque:
                                </Card.Subtitle>

                                <Card.Title className="text-base text-white font-title">
                                    {packing.placacar}
                                </Card.Title>
                            </View>
                        ) : null}
                    </View>
                ) : null}

                {packing.m_motorista ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Motorista:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {packing.m_motorista}
                        </Card.Title>
                    </View>
                ) : null}

                {packing.datacolent ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Data coleta/entrega:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {formatDateTimeStringNormal(packing.datacolent)}
                        </Card.Title>
                    </View>
                ) : null}

                {packing.list_nonf ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            NFe(s):
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {packing.list_nonf.split(',').join(', ')}
                        </Card.Title>
                    </View>
                ) : null}

                <View className="flex-row justify-between">
                    {packing.datareg ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Data registro:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {formatDateTimeStringNormal(packing.datareg)}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>

                <View className="flex-row items-center justify-between flex-1 gap-1">
                    <Button
                        title="Reverter"
                        icon="check-circle"
                        className={clsx('flex-1 bg-yellow-600', {
                            'opacity-40': !canRevert || isLoading,
                        })}
                        onPress={() =>
                            handleUpdate({
                                noosmovtransp: packing.noosmovtransp,
                                status: 1,
                                appwms: 'T',
                            })
                        }
                        disabled={!canRevert || isLoading}
                        isLoading={isLoading}
                    />
                    <Button
                        title="Concluir"
                        icon="check-circle"
                        className={clsx('flex-1 bg-primary-700', {
                            'opacity-40': !canConclude || isLoading,
                        })}
                        onPress={() =>
                            handleUpdate({
                                noosmovtransp: packing.noosmovtransp,
                                status: 3,
                                appwms: 'F',
                            })
                        }
                        disabled={!canConclude || isLoading}
                        isLoading={isLoading}
                    />
                </View>
            </Card>
        </TouchableOpacity>
    )
}
