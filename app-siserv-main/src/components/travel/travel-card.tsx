import clsx from 'clsx'
import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { useThirdParty } from '@/contexts/third-party-context'
import { colors } from '@/styles/colors'
import { ITravel } from '@/types/entities/travel'
import { formatDateTime } from '@/utils/formatters/format-date-time'
import { formatDecimal } from '@/utils/formatters/format-decimal'
import { FontAwesome6, MaterialCommunityIcons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { DeleteModal } from './delete-modal'

type Props = {
    data: ITravel
    onPress: () => void
    onDelete?: (travel: ITravel) => void
}

export function TravelCard({ data, onPress, onDelete }: Props) {
    const { push } = useRouter()
    const { isThirdParty } = useThirdParty()

    const [isAgendVisible, setIsAgendVisible] = useState(false)
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

    // const [contentHeight, setContentHeight] = useState(0)
    // const [currContentHeight, setCurrContentHeight] = useState(0)

    // const animationValue = useRef(new Animated.Value(0)).current

    const handlePress = () => {
        if (data.app_situacao === 4 || data.app_situacao === 5) {
            return
        }
        onPress()
    }

    const toggleAgend = () => {
        if (isAgendVisible) {
            setIsAgendVisible(false)
            // Fechar animação
            // Animated.timing(animationValue, {
            //     toValue: 0,
            //     duration: 300,
            //     useNativeDriver: false,
            // }).start(() => setIsAgendVisible(false))
        } else {
            setIsAgendVisible(true)
            // Abrir animação
            // Animated.timing(animationValue, {
            //     toValue: 1,
            //     duration: 300,
            //     useNativeDriver: false,
            // }).start(() => setIsAgendVisible(true))
        }
    }
    // useEffect(() => {
    //     if (isAgendVisible) {
    //         setCurrContentHeight(contentHeight)
    //     }
    // }, [isAgendVisible])

    // const animatedHeight = animationValue.interpolate({
    //     inputRange: [0, 1],
    //     outputRange: [0, currContentHeight || 0],
    // })

    return (
        <TouchableOpacity onPress={handlePress}>
            <Card>
                <View className="flex-row items-center justify-end w-full rounded-lg">
                    <View className="flex-row items-center flex-1">
                        {data.id ? (
                            <Card.Title>ID {data.id} - </Card.Title>
                        ) : null}
                        <Card.Title>VIAGEM {data.noviagem} </Card.Title>

                        <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                            -
                            {data.app_situacao === 0
                                ? ' Pendente'
                                : data.app_situacao === 1
                                  ? ' Aceito'
                                  : data.app_situacao === 2
                                    ? ' Em viagem'
                                    : data.app_situacao === 3
                                      ? ' Concluído'
                                      : data.app_situacao === 4
                                        ? ' Recusado'
                                        : data.app_situacao === 5
                                          ? ' Cancelado'
                                          : ' Sem status'}
                        </Text>
                    </View>

                    <View className=" flex-2">
                        <View className="flex-row gap-2">
                            {data.app_situacao !== 0 ? (
                                <TouchableOpacity
                                    onPress={() => {
                                        let travelJSON = JSON.stringify(data)
                                        push(
                                            `/(drawer)/driver/(travels)/travelFinance/${travelJSON}`
                                        )
                                    }}
                                >
                                    <FontAwesome6
                                        name="circle-dollar-to-slot"
                                        size={25}
                                        color={colors.white}
                                    />
                                </TouchableOpacity>
                            ) : null}

                            {data?.app_situacao === 0 ? (
                                <TouchableOpacity
                                    onPress={() =>
                                        setIsDeleteModalVisible(
                                            !isDeleteModalVisible
                                        )
                                    }
                                >
                                    <FontAwesome6
                                        name="trash-can"
                                        size={20}
                                        color={colors.white}
                                    />
                                </TouchableOpacity>
                            ) : null}
                        </View>
                    </View>
                </View>

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600': data.app_situacao == 0,
                        'bg-blue-700': data.app_situacao == 1,
                        'bg-blue-600': data.app_situacao == 2,
                        'bg-primary-700': data.app_situacao == 3,
                        'bg-red-600': data.app_situacao == 4,
                        'bg-red-700': data.app_situacao == 5,
                    })}
                ></View>

                <Card.Content>
                    {data.nomcli_contr ? (
                        <View>
                            <Card.Subtitle>Contratante</Card.Subtitle>
                            <Card.Title>{data.nomcli_contr}</Card.Title>
                        </View>
                    ) : null}

                    {data.nomcli_tom ? (
                        <View>
                            <Card.Subtitle>Cliente</Card.Subtitle>
                            <Card.Title numberOfLines={1} ellipsizeMode="tail">
                                {data.nomcli_tom}
                            </Card.Title>
                        </View>
                    ) : null}

                    {data.especie || data.peso_carga ? (
                        <View className="flex-row justify-between">
                            {data.especie ? (
                                <View>
                                    <Card.Subtitle>Espécie</Card.Subtitle>

                                    <Card.Title>{data.especie}</Card.Title>
                                </View>
                            ) : null}

                            {data.peso_carga ? (
                                <View>
                                    <Card.Subtitle>Peso</Card.Subtitle>

                                    <Card.Title>{`${formatDecimal(data.peso_carga)} kg`}</Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {data.controle_cntr ? (
                        <View>
                            {/* <Animated.View
                                style={{
                                    height: animatedHeight,
                                    overflow: 'hidden',
                                }}
                                onLayout={(event) => {
                                    const height =
                                        event.nativeEvent.layout.height
                                    setContentHeight(height) // Define apenas uma vez
                                    // console.log(height)
                                }}
                            > */}
                            {isAgendVisible ? (
                                <>
                                    <View className="flex-row justify-between">
                                        {data.local_agend ? (
                                            <View
                                            // onLayout={(event) => {
                                            //     const height =
                                            //         event.nativeEvent
                                            //             .layout.height
                                            //     console.log({ height })
                                            //     setContentHeight(height)
                                            // }}
                                            >
                                                <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                                    Local agend.
                                                </Card.Subtitle>

                                                <Card.Title
                                                    className="text-base text-white font-title"
                                                    numberOfLines={1}
                                                    ellipsizeMode="tail"
                                                >
                                                    {data.local_agend}
                                                </Card.Title>
                                            </View>
                                        ) : null}
                                    </View>

                                    <View className="flex-row justify-between">
                                        {data.dataagend ? (
                                            <View>
                                                <Card.Subtitle>
                                                    Data agend.
                                                </Card.Subtitle>

                                                <Card.Title>
                                                    {formatDateTime(
                                                        data.dataagend
                                                    )}
                                                    {/* {data.dataagend} */}
                                                </Card.Title>
                                            </View>
                                        ) : null}

                                        {data.horaagend ? (
                                            <View>
                                                <Card.Subtitle>
                                                    Hora
                                                </Card.Subtitle>

                                                <Card.Title>
                                                    {data.horaagend}
                                                </Card.Title>
                                            </View>
                                        ) : null}
                                    </View>

                                    <View className="flex-row justify-between">
                                        {data.local_vazio ? (
                                            <View>
                                                <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                                    Local vazio
                                                </Card.Subtitle>

                                                <Card.Title
                                                    className="text-base text-white font-title"
                                                    numberOfLines={1}
                                                    ellipsizeMode="tail"
                                                >
                                                    {data.local_vazio}
                                                </Card.Title>
                                            </View>
                                        ) : null}
                                    </View>

                                    <View className="flex-row justify-between">
                                        {data.datavazio ? (
                                            <View>
                                                <Card.Subtitle>
                                                    Data vazio
                                                </Card.Subtitle>

                                                <Card.Title>
                                                    {formatDateTime(
                                                        data.datavazio
                                                    )}
                                                    {/* {data.dataagend} */}
                                                </Card.Title>
                                            </View>
                                        ) : null}

                                        {data.datacoletavazio ? (
                                            <View>
                                                <Card.Subtitle>
                                                    Data coleta vazio
                                                </Card.Subtitle>

                                                <Card.Title>
                                                    {formatDateTime(
                                                        data.datavazio
                                                    )}
                                                </Card.Title>
                                            </View>
                                        ) : null}
                                    </View>
                                </>
                            ) : null}
                            {/* </Animated.View> */}
                            {/* <Animated.View> */}
                            <Button
                                title={isAgendVisible ? '' : 'Agendamentos'}
                                icon={
                                    isAgendVisible
                                        ? 'chevron-up'
                                        : 'chevron-down'
                                }
                                textClassName="text-red-500"
                                onPress={toggleAgend}
                            />
                            {/* </Animated.View> */}
                        </View>
                    ) : null}

                    {(data.nomcid_ori && data.ufcid_ori) ||
                    (data.nomcid_dest && data.ufcid_dest) ? (
                        <Card.Header>
                            <View className="flex-row justify-between">
                                <View className="gap-2 p-2">
                                    {data.nomcid_ori ? (
                                        <View>
                                            <Card.Subtitle>
                                                Origem
                                            </Card.Subtitle>

                                            <Card.Title>{`${data.nomcid_ori}/${data.ufcid_ori}`}</Card.Title>
                                        </View>
                                    ) : null}

                                    {data.nomcid_dest ? (
                                        <View>
                                            <Card.Subtitle>
                                                Destino
                                            </Card.Subtitle>

                                            <Card.Title>{`${data.nomcid_dest}/${data.ufcid_dest}`}</Card.Title>
                                        </View>
                                    ) : null}
                                </View>

                                <View className="gap-1 p-2">
                                    {/* Dummy */}
                                    {data.vlr_mot ? (
                                        <View className="flex-row items-center gap-2 opacity-0">
                                            <MaterialCommunityIcons
                                                name="cash-multiple"
                                                size={35}
                                                color="green"
                                            />
                                            <View className="flex-col">
                                                <Card.Subtitle>
                                                    Valor Frete
                                                </Card.Subtitle>

                                                <Card.Title>{`R$ ${data.vlr_mot}`}</Card.Title>
                                            </View>
                                        </View>
                                    ) : null}
                                    {data.vlr_mot ? (
                                        <View className="flex-row items-center gap-2">
                                            <MaterialCommunityIcons
                                                name="cash-multiple"
                                                size={35}
                                                color="green"
                                            />
                                            <View className="flex-col">
                                                <Card.Subtitle>
                                                    Valor Frete
                                                </Card.Subtitle>

                                                <Card.Title>{`R$ ${data.vlr_mot}`}</Card.Title>
                                            </View>
                                        </View>
                                    ) : null}
                                </View>
                            </View>
                        </Card.Header>
                    ) : null}
                </Card.Content>
            </Card>

            <DeleteModal
                handleDeleteTravel={async () => {
                    onDelete(data)
                    setIsDeleteModalVisible(false)
                }}
                isDeleteModalVisible={isDeleteModalVisible}
                handleIsDeleteModalVisible={setIsDeleteModalVisible}
                isLoading={false}
            />
        </TouchableOpacity>
    )
}
