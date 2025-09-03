import { useSeparationsController } from '@/controllers/separations/use-separations-controller'
import { useSeparations } from '@/hooks/separations/use-separations'
import { useSeparationsItens } from '@/hooks/separations/use-separations-itens'
import { showErrorMessage } from '@/lib/toast/toasts'
import { colors } from '@/styles/colors'
import { ISeparation, ISeparationMov } from '@/types/entities/separations'
import { formatDateTimeStringNormal } from '@/utils/formatters/format-date-time'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { useMemo } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { Card } from '../ui/card'
import { SeparationConcludeModal } from './separation-conclude-modal'
import { SeparationOptionsModal } from './separation-options-modal'
import { SeparationRevertModal } from './separation-revert-modal'

type Props = {
    separation: ISeparation
    onPress: () => void
}

export const SeparationCard = ({ separation, onPress }: Props) => {
    const {
        isPendingConcludeSeparation,
        isPendingRevertSeparation,
        revertSeparation,
        concludeSeparation,

        isOptionsModalVisible,
        setIsOptionsModalVisible,

        isConcludeVisible,
        setIsConcludeVisible,
        isRevertVisible,
        setIsRevertVisible,
        isCancelVisible,
        setIsCancelVisible,
    } = useSeparationsController()

    const { separations, refetchSeparations } = useSeparations()

    const { separationsItens, refetchSeparationsItens } = useSeparationsItens(
        separation.nosepara
    )

    const isAllSeparated = useMemo(() => {
        const result = separationsItens.every(
            (separationItem: ISeparationMov) =>
                separationItem.qtdeseparado > 0 ? true : false
        )
        return result
    }, [separationsItens, separation])

    const separateQuantity = useMemo(() => {
        var sum: number = 0
        separationsItens.forEach(
            (separationItem: ISeparationMov) =>
                (sum += separationItem.qtdesolic)
        )
        return sum
    }, [
        separationsItens,
        refetchSeparationsItens,
        refetchSeparations,
        separations,
        separation,
    ])

    const handleConclude = async (nosepara: number) => {
        if (!isAllSeparated) {
            showErrorMessage(
                'Falha ao concluir.',
                'Precisa separar todos os itens da separação'
            )
            return
        }

        await concludeSeparation(nosepara)
    }

    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-end w-full rounded-lg">
                    <View className="flex-row items-center flex-1">
                        <Card.Title>SEPARAÇÃO - </Card.Title>
                        <Card.Title> {separation.nosepara} </Card.Title>

                        {/* <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                                - {item.nomopos}
                            </Text> */}
                    </View>

                    <View className=" flex-2">
                        <View className="flex-row gap-2">
                            <TouchableOpacity
                                onPress={() => {
                                    setIsOptionsModalVisible(true)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="menu"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* <Card.Header>
                    <View
                        className={clsx(
                            'flex-row items-center justify-center gap-1 w-full rounded-lg p-1',
                            {
                                'bg-yellow-600': separation.concluido != 'C',
                            }
                        )}
                    >
                    </View>
                </Card.Header> */}

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600': separation.concluido != 'T',
                    })}
                />

                {/* <View className="flex-row justify-between"> */}
                {separation.refcli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Processo cliente:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {separation.refcli}
                        </Card.Title>
                    </View>
                ) : null}

                {separation.noosmov ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Tarefa:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {separation.noosmov}
                        </Card.Title>
                    </View>
                ) : null}

                {separation.nomtransp ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Transp.:
                        </Card.Subtitle>

                        <Card.Title className="flex-1 text-base text-white font-title">
                            {separation.nomtransp}
                        </Card.Title>
                    </View>
                ) : null}

                {separation.list_nonf ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            NFe(s):
                        </Card.Subtitle>

                        <Card.Title className="flex-1 text-base text-white font-title">
                            {separation.list_nonf.split(',').join(', ')}
                        </Card.Title>
                    </View>
                ) : null}

                <View className="flex-row justify-between">
                    {separation.datareg ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Data registro:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {formatDateTimeStringNormal(separation.datareg)}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>

                {separateQuantity ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Total a separar:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {separateQuantity}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}
            </Card>

            <SeparationOptionsModal
                isSeparationOptionsModalVisible={isOptionsModalVisible}
                handleIsSeparationOptionsModalVisible={setIsOptionsModalVisible}
                isRevertVisible={isConcludeVisible}
                isCancelVisible={isCancelVisible}
                isConcludeVisible={isConcludeVisible}
                setIsRevertVisible={setIsRevertVisible}
                setIsCancelVisible={setIsCancelVisible}
                setIsConcludeVisible={setIsConcludeVisible}
            />

            <SeparationRevertModal
                separation={separation}
                handleRevert={revertSeparation}
                isRevertVisible={isRevertVisible}
                handleIsRevertVisible={setIsRevertVisible}
                isLoading={isPendingRevertSeparation}
            />

            <SeparationConcludeModal
                separation={separation}
                handleConclude={handleConclude}
                isConcludeVisible={isConcludeVisible}
                handleIsConcludeVisible={setIsConcludeVisible}
                isLoading={isPendingConcludeSeparation}
            />
        </TouchableOpacity>
    )
}
