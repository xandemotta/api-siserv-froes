import clsx from 'clsx'
import { Text, TouchableOpacity, View } from 'react-native'

import { Card } from '../ui/card'
import { IProduct } from '@/types/entities/product'
import { Input } from '../ui/input'
import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'

interface Props {
    product: IProduct
}

export function ProductCardDetails({ product }: Props) {
    return (
        <View
            className={clsx('mb-4', {
                // 'opacity-40': isDeclineModalVisible,
            })}
        >
            <Card>
                <Card.Header>
                    <View
                        className={clsx(
                            'flex-row items-center justify-center gap-1 w-full rounded-lg',
                            {
                                'bg-yellow-600':
                                    (product.barpro == 'SEM GTIN' ||
                                        product.barpro == null) &&
                                    product.barprocx == null,
                                'bg-green-600':
                                    (product.barpro != 'SEM GTIN' &&
                                        product.barpro != null) ||
                                    product.barprocx != null,
                            }
                        )}
                    >
                        {(product.barpro == 'SEM GTIN' ||
                            product.barpro == null) &&
                        product.barprocx == null ? (
                            <Card.Title>
                                Pendente de Código de barras
                            </Card.Title>
                        ) : (product.barpro != 'SEM GTIN' &&
                              product.barpro != null) ||
                          product.barprocx != null ? (
                            <Card.Title>Cadastrado</Card.Title>
                        ) : (
                            <Card.Title>Sem status</Card.Title>
                        )}
                        {/* <Card.Title>Endereçamento</Card.Title> */}
                    </View>
                </Card.Header>

                {product.nompro ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Nome:
                        </Card.Subtitle>
                        <View className="flex-1 rounded-lg bg-zinc-900">
                            <Card.Title className="text-base text-white font-title">
                                {product.nompro
                                    .split(' ')
                                    .slice(0, 4)
                                    .join(' ')}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}

                {product.codcli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cod. cli:
                        </Card.Subtitle>
                        <View className="flex-1 rounded-lg bg-zinc-900">
                            <Card.Title className="text-base text-white font-title">
                                {product.codcli}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}

                {product.nocli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cliente:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {product.nocli} - {product.nomcli}
                        </Card.Title>
                    </View>
                ) : null}

                {product.barpro ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Código EAN:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {product.barpro}
                        </Card.Title>
                    </View>
                ) : null}

                <View className="flex-row gap-2">
                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                        Código caixas:
                    </Card.Subtitle>

                    <Card.Title className="text-base text-white font-title">
                        {product.barprocx ?? 'SEM CODIGO'}
                    </Card.Title>
                </View>
                {/* </View> */}

                {product.descricao ? (
                    <View className="gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Descrição:
                        </Card.Subtitle>
                        <Card.Header>
                            <Card.Title className="p-2 text-base text-white font-title">
                                {product.descricao.substring(0, 150)}
                            </Card.Title>
                        </Card.Header>
                    </View>
                ) : null}
            </Card>

            <Card>
                <Card.Header>
                    <View className="items-center ">
                        <Card.Title>Dados adicionais do produto</Card.Title>
                    </View>
                </Card.Header>

                {product.fconv_qtde ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Fator Conversão:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {product.fconv_qtde}
                            </Card.Title>
                        </View>
                        {product.nomun ? (
                            <View className="flex-row gap-2">
                                <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                    UN:
                                </Card.Subtitle>

                                <Card.Title className="text-base text-white font-title">
                                    {product.nomun}
                                </Card.Title>
                            </View>
                        ) : null}
                    </View>
                ) : null}

                {product.noncm ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Tabela NCM:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {product.noncm}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}
            </Card>
        </View>
    )
}
