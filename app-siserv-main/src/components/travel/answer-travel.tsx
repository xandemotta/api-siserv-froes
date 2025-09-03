import clsx from 'clsx'
import { View } from 'react-native'

import { ITravel } from '@/types/entities/travel'
import { formatDateTime } from '@/utils/formatters/format-date-time'
import { formatDecimal } from '@/utils/formatters/format-decimal'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

interface Props {
    travel: ITravel
    // nomcli_tom: string
    // end_coleta: string
    // datacoleta: string
    // horacoleta: string
    // end_entrega: string
    // dataagend: string
    // horaagend: string
    isDeclineModalVisible: boolean
    handleIsDeclineModalVisible: (value: boolean) => void
    handleAcceptTravel: () => Promise<void>
    isLoading: boolean
}

export function AnswerTravel({
    travel,
    isDeclineModalVisible,
    // nomcli_tom,
    // end_coleta,
    // datacoleta,
    // horacoleta,
    // end_entrega,
    // dataagend,
    // horaagend,
    handleIsDeclineModalVisible,
    handleAcceptTravel,
    isLoading,
}: Props) {
    return (
        <View
            className={clsx('flex-1 gap-8', {
                'opacity-40': isDeclineModalVisible,
            })}
        >
            <View>
                <View className="mb-4">
                    <Card.Subtitle>
                        Confira os detalhes da viagem abaixo:
                    </Card.Subtitle>
                </View>

                <View className="gap-4 p-2 bg-zinc-900 rounded-xl">
                    {travel.nomcli_contr ? (
                        <View>
                            <Card.Subtitle>Contratante</Card.Subtitle>
                            <Card.Title numberOfLines={1} ellipsizeMode="tail">
                                {travel.nomcli_contr}
                            </Card.Title>
                        </View>
                    ) : null}

                    {travel.nomcli_tom ? (
                        <View>
                            <Card.Subtitle>Cliente</Card.Subtitle>
                            <Card.Title numberOfLines={1} ellipsizeMode="tail">
                                {travel.nomcli_tom}
                            </Card.Title>
                        </View>
                    ) : null}

                    {travel.especie || travel.peso_carga ? (
                        <View className="flex-row justify-between">
                            {travel.especie ? (
                                <View>
                                    <Card.Subtitle>Espécie</Card.Subtitle>

                                    <Card.Title>{travel.especie}</Card.Title>
                                </View>
                            ) : null}

                            {travel.peso_carga ? (
                                <View>
                                    <Card.Subtitle>Peso</Card.Subtitle>

                                    <Card.Title>{`${formatDecimal(travel.peso_carga)} kg`}</Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {travel.controle_cntr ? (
                        <View className="flex-row justify-between">
                            {travel.local_agend ? (
                                <View>
                                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                        Local agend.
                                    </Card.Subtitle>

                                    <Card.Title
                                        className="text-base text-white font-title"
                                        numberOfLines={1}
                                        ellipsizeMode="tail"
                                    >
                                        {travel.local_agend}
                                    </Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {travel.controle_cntr ? (
                        <View className="flex-row justify-between">
                            {travel.dataagend ? (
                                <View>
                                    <Card.Subtitle>Data agend.</Card.Subtitle>

                                    <Card.Title>
                                        {formatDateTime(travel.dataagend)}
                                        {/* {travel.dataagend} */}
                                    </Card.Title>
                                </View>
                            ) : null}

                            {travel.horaagend ? (
                                <View>
                                    <Card.Subtitle>Hora</Card.Subtitle>

                                    <Card.Title>{travel.horaagend}</Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {travel.controle_cntr ? (
                        <View className="flex-row justify-between">
                            {travel.local_vazio ? (
                                <View>
                                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                        Local vazio
                                    </Card.Subtitle>

                                    <Card.Title
                                        className="text-base text-white font-title"
                                        numberOfLines={1}
                                        ellipsizeMode="tail"
                                    >
                                        {travel.local_vazio}
                                    </Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {travel.controle_cntr ? (
                        <View className="flex-row justify-between">
                            {travel.datavazio ? (
                                <View>
                                    <Card.Subtitle>Data vazio</Card.Subtitle>

                                    <Card.Title>
                                        {formatDateTime(travel.datavazio)}
                                        {/* {travel.dataagend} */}
                                    </Card.Title>
                                </View>
                            ) : null}

                            {travel.datacoletavazio ? (
                                <View>
                                    <Card.Subtitle>
                                        Data coleta vazio
                                    </Card.Subtitle>

                                    <Card.Title>
                                        {formatDateTime(travel.datavazio)}
                                    </Card.Title>
                                </View>
                            ) : null}
                        </View>
                    ) : null}

                    {(travel.nomcid_ori && travel.ufcid_ori) ||
                    (travel.nomcid_dest && travel.ufcid_dest) ? (
                        <Card.Header>
                            <View className="flex-row justify-between">
                                <View className="gap-2 p-2">
                                    {travel.nomcid_ori ? (
                                        <View>
                                            <Card.Subtitle>
                                                Origem
                                            </Card.Subtitle>

                                            <Card.Title>{`${travel.nomcid_ori}/${travel.ufcid_ori}`}</Card.Title>
                                        </View>
                                    ) : null}

                                    {travel.nomcid_dest ? (
                                        <View>
                                            <Card.Subtitle>
                                                Destino
                                            </Card.Subtitle>

                                            <Card.Title>{`${travel.nomcid_dest}/${travel.ufcid_dest}`}</Card.Title>
                                        </View>
                                    ) : null}
                                </View>

                                <View className="gap-1 p-2">
                                    {/* Dummy */}
                                    {travel.vlr_mot ? (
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

                                                <Card.Title>{`R$ ${travel.vlr_mot}`}</Card.Title>
                                            </View>
                                        </View>
                                    ) : null}
                                    {travel.vlr_mot ? (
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

                                                <Card.Title>{`R$ ${travel.vlr_mot}`}</Card.Title>
                                            </View>
                                        </View>
                                    ) : null}
                                </View>
                            </View>
                        </Card.Header>
                    ) : null}
                </View>
            </View>

            <View className="flex-row items-center justify-between">
                <Button
                    icon="cancel"
                    title="Recusar"
                    className="w-5/12 bg-red-700"
                    onPress={() => handleIsDeclineModalVisible(true)}
                    isLoading={isLoading}
                />

                <Card.Subtitle>ou</Card.Subtitle>

                <Button
                    icon="check"
                    title="Aceitar"
                    className="w-5/12 bg-primary-700"
                    onPress={() => handleAcceptTravel()}
                    isLoading={isLoading}
                />
            </View>
        </View>
    )
}
