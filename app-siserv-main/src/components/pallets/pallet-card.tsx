import clsx from 'clsx'
import React from 'react'
import { Image, Pressable, Text, TouchableOpacity, View } from 'react-native'
import { Card } from '../ui/card'
import { IPallet } from '@/types/entities/pallets'
import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'

type Props = {
    item: IPallet
    onPress: () => void
}

export const PalletCard = ({ item, onPress }: Props) => {
    // const {
    //     isRevertVisible,
    //     setIsRevertVisible,

    //     isConcludeVisible,
    //     setIsConcludeVisible,

    //     isTaskOptionsModalVisible,
    //     setIsTaskOptionsModalVisible,

    //     handleConclude,
    //     handleRevert,

    //     isPendingConcludeTask,
    //     isPendingRevertTask,
    // } = useTaskChecklistController()

    const palletStatus =
        item.status == 'P'
            ? 'Pendente de endereçamento'
            : item.status == 'E'
              ? 'Endereçado'
              : item.status == 'T'
                ? 'Transferência'
                : 'Sem status'

    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-center w-full gap-1 rounded-lg">
                    <Card.Title>PALLET {item.nopallet}</Card.Title>

                    <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                        - {palletStatus}
                    </Text>
                </View>

                <View
                    className={clsx('flex-1 rounded-lg p-1', {
                        'bg-yellow-600': item.status == 'P',
                        'bg-green-600': item.status == 'E',
                        'bg-blue-500': item.status == 'T',
                    })}
                />

                {item.noarm && item.nomarm ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Local:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {item.noarm} - {item.nomarm}
                        </Card.Title>
                    </View>
                ) : null}

                <View className="flex-row justify-between">
                    {item.linha ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Rua:
                            </Card.Subtitle>

                            {/* <View className="px-2 rounded-lg bg-zinc-800"> */}
                            <Card.Title className="px-2 text-base text-white rounded-lg font-title bg-zinc-800">
                                {item.linha}
                            </Card.Title>
                            {/* </View> */}
                        </View>
                    ) : null}

                    {item.bloco ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Bloco:
                            </Card.Subtitle>

                            <Card.Title className="px-2 text-base text-white rounded-lg font-title bg-zinc-800">
                                {item.bloco}
                            </Card.Title>
                        </View>
                    ) : null}

                    {item.nivel ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Nivel:
                            </Card.Subtitle>

                            <Card.Title className="px-2 text-base text-white rounded-lg font-title bg-zinc-800">
                                {item.nivel}
                            </Card.Title>
                        </View>
                    ) : null}

                    {item.apto ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Apto:
                            </Card.Subtitle>

                            <Card.Title className="px-2 text-base text-white rounded-lg font-title bg-zinc-800">
                                {item.apto}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>

                {item.pesoliquidoatual ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Peso liquido:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {item.pesoliquidoatual}
                            </Card.Title>
                        </View>
                        {item.pesobrutoatual ? (
                            <View className="flex-row gap-2">
                                <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                    Peso bruto:
                                </Card.Subtitle>

                                <Card.Title className="text-base text-white font-title">
                                    {item.pesobrutoatual}
                                </Card.Title>
                            </View>
                        ) : null}
                    </View>
                ) : null}

                {item.skupallet ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                SKU Pallet:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {item.skupallet}
                            </Card.Title>
                        </View>

                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Qtde atual:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {item.qtdeatual}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}

                {item.nompro ? (
                    <View className="gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Produto:
                        </Card.Subtitle>
                        <Card.Header>
                            <Card.Title className="p-2 text-base text-white font-title">
                                {item.nompro.substring(0, 70)}
                            </Card.Title>
                        </Card.Header>
                    </View>
                ) : null}

                <>
                    {item.status === 'E' ? (
                        <>
                            <View className="items-center opacity-50">
                                <MaterialCommunityIcons
                                    name="forklift"
                                    size={42}
                                    color={colors.white}
                                />

                                <Text className="text-base text-white font-title">
                                    Este pallet está endereçado, disponível
                                    apenas para transferência
                                </Text>
                            </View>
                            <Image
                                source={require('../../../assets/pallets/pallet_green.png')}
                                alt="Pallet verde"
                                style={{
                                    height: 200,
                                    width: 200,
                                    alignSelf: 'center',
                                }}
                            />
                        </>
                    ) : item.status === 'P' ? (
                        <Image
                            source={require('../../../assets/pallets/pallet_yellow.png')}
                            alt="Pallet amarelo"
                            style={{
                                height: 200,
                                width: 200,
                                alignSelf: 'center',
                            }}
                        />
                    ) : item.status === 'T' ? (
                        <Image
                            source={require('../../../assets/pallets/pallet_red.png')}
                            alt="Pallet azul"
                            style={{
                                height: 200,
                                width: 200,
                                alignSelf: 'center',
                            }}
                        />
                    ) : null}
                </>

                {/* <TaskOptionsModal
                isTaskOptionsModalVisible={isTaskOptionsModalVisible}
                handleIsTaskOptionsModalVisible={setIsTaskOptionsModalVisible}
                setIsRevertVisible={setIsRevertVisible}
                setIsConcludeVisible={setIsConcludeVisible}
            />

            <TaskRevertModal
                task={item}
                handleRevert={handleRevert}
                isRevertVisible={isRevertVisible}
                handleIsRevertVisible={setIsRevertVisible}
                isLoading={isPendingRevertTask}
            />

            <TaskConcludeModal
                task={item}
                handleConclude={handleConclude}
                isConcludeVisible={isConcludeVisible}
                handleIsConcludeVisible={setIsConcludeVisible}
                isLoading={isPendingConcludeTask}
            /> */}
            </Card>
        </TouchableOpacity>
    )
}
