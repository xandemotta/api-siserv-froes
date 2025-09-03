import clsx from 'clsx'
import {
    FlatList,
    Image,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native'

import { Card } from '../ui/card'
import { IPallet } from '@/types/entities/pallets'
import { colors } from '@/styles/colors'
import { Text } from 'react-native'
import { Dispatch, SetStateAction, useCallback, useState } from 'react'
import { formatDateTimeString } from '@/utils/formatters/format-date-time'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { IAddress, IWarehouse } from '@/types/entities/address'
import { PalletCardAddressModal } from './pallet-card-address-modal'
import { PalletCardWarehousesModal } from './pallet-card-warehouses-modal'
import DateModal from '../ui/date-modal'
import { useProducts } from '@/hooks/products/use-products'
import { usePalletsProducts } from '@/hooks/pallets/use-pallets-products'
import { EmptyList } from '../ui/empty-list'
import { PalletCardProducts } from './pallet-card-products'
import { Button } from '../ui/button'
import { useRouter } from 'expo-router'

interface Props {
    date: string
    setDate: Dispatch<SetStateAction<string>>
    pallet: IPallet
    refetchAddress: () => void
    warehouse: IWarehouse
    warehouses: IWarehouse[]
    setWarehouse: Dispatch<SetStateAction<any>>
    addressForm: any
    sortedAddresses: IAddress[]
    setAddressForm: Dispatch<SetStateAction<any>>
    addressType: string
    setAddressType: Dispatch<SetStateAction<string>>
    additionalForm: any
    setAdditionalForm: Dispatch<SetStateAction<any>>
    warehousesModalVisible: any
    setWarehousesModalVisible: Dispatch<SetStateAction<boolean>>
    addressModalVisible: any
    setAddressModalVisible: Dispatch<SetStateAction<boolean>>
    palletProductsModalVisible: any
    setPalletProductsModalVisible: Dispatch<SetStateAction<boolean>>
}

export function PalletCardDetails({
    date,
    setDate,
    pallet,
    refetchAddress,
    warehouse,
    warehouses,
    setWarehouse,
    addressForm,
    sortedAddresses,
    setAddressForm,
    addressType,
    setAddressType,
    additionalForm,
    setAdditionalForm,
    warehousesModalVisible,
    setWarehousesModalVisible,
    addressModalVisible,
    setAddressModalVisible,
    palletProductsModalVisible,
    setPalletProductsModalVisible,
}: Props) {
    const { push } = useRouter()
    const [tempDate, setTempDate] = useState(new Date())
    const [isDateModalVisible, setIsDateModalVisible] = useState(false)

    const {
        palletsProducts,
        palletsProductsLength,
        refetchPalletsProducts,
        isFetchingPalletsProducts,
        isErrorPalletsProducts,
        isLoadingPalletsProducts,
    } = usePalletsProducts(pallet.nopallet)

    const handleDateModalSave = useCallback(
        (dateType: string, selectedDate: Date) => {
            setDate((prevDates) => selectedDate.toISOString())
            setIsDateModalVisible(false)
        },
        [setDate]
    )

    const handleDateModalOpen = useCallback(() => {
        setTempDate(date ? new Date(date) : new Date())
        setIsDateModalVisible(true)
    }, [date])

    return (
        <View
            className={clsx('mb-4', {
                // 'opacity-40': isDeclineModalVisible,
            })}
        >
            <View>
                <View className="flex-col items-center mb-4 ">
                    {addressForm.nopallet ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle>Pallet:</Card.Subtitle>

                            <Card.Title>{addressForm.nopallet}</Card.Title>
                        </View>
                    ) : null}

                    <View className="flex-row gap-4">
                        <View className="flex-row gap-2">
                            <Card.Subtitle>R:</Card.Subtitle>
                            <Card.Title>{addressForm.rua}</Card.Title>
                        </View>

                        <View className="flex-row gap-2">
                            <Card.Subtitle>B:</Card.Subtitle>
                            <Card.Title>{addressForm.bloco}</Card.Title>
                        </View>

                        <View className="flex-row gap-2">
                            <Card.Subtitle>N:</Card.Subtitle>
                            <Card.Title>{addressForm.nivel}</Card.Title>
                        </View>

                        <View className="flex-row gap-2">
                            <Card.Subtitle>A:</Card.Subtitle>
                            <Card.Title>{addressForm.apto}</Card.Title>
                        </View>
                    </View>
                </View>
            </View>

            <Card>
                <Card.Header>
                    <View
                        className={clsx(
                            'flex-row items-center justify-center gap-1 w-full rounded-lg',
                            {
                                'bg-yellow-600': pallet.status == 'P',
                                'bg-green-600': pallet.status == 'E',
                                'bg-blue-500': pallet.status == 'T',
                            }
                        )}
                    >
                        {pallet.status == 'P' ? (
                            <Card.Title>Pendente de Endereçamento</Card.Title>
                        ) : pallet.status == 'T' ? (
                            <Card.Title>Transferência</Card.Title>
                        ) : pallet.status == 'E' ? (
                            <Card.Title>Endereçado</Card.Title>
                        ) : (
                            <Card.Title>Sem status</Card.Title>
                        )}
                        {/* <Card.Title>Endereçamento</Card.Title> */}
                    </View>
                </Card.Header>

                <View className="flex-row gap-2">
                    <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                        Local:
                    </Card.Subtitle>

                    <TouchableOpacity
                        className={clsx('items-center justify-center', {
                            'opacity-40': pallet.status == 'E',
                        })}
                        disabled={pallet.status == 'E' ? true : false}
                        onPress={() => {
                            setWarehousesModalVisible(!warehousesModalVisible)
                            console.log(warehouses)
                        }}
                    >
                        <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                            {warehouse.noarm} - {warehouse.nomarm}
                        </Card.Title>
                    </TouchableOpacity>
                </View>

                <View className="flex-col gap-4">
                    <View className="flex-row justify-between ">
                        <View className="flex-col gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Rua:
                            </Card.Subtitle>

                            <TouchableOpacity
                                className={clsx('items-center justify-center', {
                                    'opacity-40': pallet.status == 'E',
                                })}
                                disabled={pallet.status == 'E' ? true : false}
                                onPress={() => {
                                    setAddressType('linha')
                                    setAddressModalVisible(!addressModalVisible)
                                }}
                            >
                                <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                                    {addressForm.rua}
                                </Card.Title>
                            </TouchableOpacity>
                        </View>

                        <View className="flex-col gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] text-center font-subtitle text-zinc-400">
                                Bloco:
                            </Card.Subtitle>

                            <TouchableOpacity
                                className={clsx('items-center justify-center', {
                                    'opacity-40': pallet.status == 'E',
                                })}
                                disabled={pallet.status == 'E' ? true : false}
                                onPress={() => {
                                    setAddressType('bloco')
                                    setAddressModalVisible(!addressModalVisible)
                                }}
                            >
                                <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                                    {addressForm.bloco}
                                </Card.Title>
                            </TouchableOpacity>
                        </View>

                        <View className="flex-col gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] text-center font-subtitle text-zinc-400">
                                Nivel:
                            </Card.Subtitle>

                            <TouchableOpacity
                                className={clsx('items-center justify-center', {
                                    'opacity-40': pallet.status == 'E',
                                })}
                                disabled={pallet.status == 'E' ? true : false}
                                onPress={() => {
                                    setAddressType('nivel')
                                    setAddressModalVisible(!addressModalVisible)
                                }}
                            >
                                <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                                    {addressForm.nivel}
                                </Card.Title>
                            </TouchableOpacity>
                        </View>

                        <View className="flex-col gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Apto:
                            </Card.Subtitle>

                            <TouchableOpacity
                                className={clsx('items-center justify-center', {
                                    'opacity-40': pallet.status == 'E',
                                })}
                                disabled={pallet.status == 'E' ? true : false}
                                onPress={() => {
                                    setAddressType('apto')
                                    setAddressModalVisible(!addressModalVisible)
                                }}
                            >
                                <Card.Title className="px-4 text-base text-center text-white rounded-lg font-title bg-zinc-800">
                                    {addressForm.apto}
                                </Card.Title>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Card>

            <Card>
                <Card.Header>
                    <View className="items-center ">
                        <Card.Title>Dados adicionais do pallet</Card.Title>
                    </View>
                </Card.Header>

                {pallet.pesoliquidoatual ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Peso liquido:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {pallet.pesoliquidoatual}
                            </Card.Title>
                        </View>
                        {pallet.pesobrutoatual ? (
                            <View className="flex-row gap-2">
                                <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                    Peso bruto:
                                </Card.Subtitle>

                                <Card.Title className="text-base text-white font-title">
                                    {pallet.pesobrutoatual}
                                </Card.Title>
                            </View>
                        ) : null}
                    </View>
                ) : null}

                {pallet.skupallet ? (
                    <View className="flex-row justify-between">
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                SKU Pallet:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {pallet.skupallet}
                            </Card.Title>
                        </View>

                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Qtde atual:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {pallet.qtdeatual}
                            </Card.Title>
                        </View>
                    </View>
                ) : null}

                <View className="flex-row justify-between gap-4">
                    <View className="flex-col items-center flex-1">
                        <Card.Title>SKU Pallet</Card.Title>
                        <View className="flex-row items-center justify-between w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                            <TextInput
                                className={clsx(
                                    'flex-1 text-base font-normal text-white',
                                    {}
                                )}
                                placeholderTextColor={colors.zinc[400]}
                                cursorColor={colors.primary[600]}
                                value={additionalForm.skupallet ?? ''}
                                onChangeText={(value) => {
                                    setAdditionalForm((prevForm: any) => ({
                                        ...prevForm,
                                        skupallet: value,
                                    }))
                                }}
                                autoCorrect={false}
                                autoCapitalize="characters"
                                returnKeyType="next"
                                enablesReturnKeyAutomatically
                                maxLength={20}
                            />
                            <TouchableOpacity
                                onPress={() => {
                                    setAdditionalForm((prevForm: any) => {
                                        return {
                                            ...prevForm,
                                            skupallet: '',
                                        }
                                    })
                                }}
                            >
                                <View className="items-center flex-1">
                                    <MaterialCommunityIcons
                                        name="trash-can"
                                        size={25}
                                        color={colors.white}
                                    />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="flex-col items-center flex-1 ">
                        <Card.Title>Lote</Card.Title>
                        <View className="flex-row items-center justify-between w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                            <TextInput
                                className={clsx(
                                    'flex-1 text-base font-normal text-white',
                                    {
                                        // 'opacity-40':
                                        //     pallet.status == 'E' ||
                                        //     pallet.status == 'T',
                                    }
                                )}
                                // editable={
                                //     pallet.status == 'E' || pallet.status == 'T'
                                //         ? false
                                //         : true
                                // }
                                placeholderTextColor={colors.zinc[400]}
                                cursorColor={colors.primary[600]}
                                value={additionalForm.lote ?? ''}
                                onChangeText={(value) => {
                                    setAdditionalForm((prevForm: any) => ({
                                        ...prevForm,
                                        lote: value,
                                    }))
                                }}
                                autoCorrect={false}
                                autoCapitalize="characters"
                                returnKeyType="next"
                                enablesReturnKeyAutomatically
                                maxLength={20}
                            />
                            <TouchableOpacity
                                onPress={() => {
                                    setAdditionalForm((prevForm: any) => {
                                        return { ...prevForm, lote: '' }
                                    })
                                }}
                            >
                                <View className="items-center flex-1">
                                    <MaterialCommunityIcons
                                        name="trash-can"
                                        size={25}
                                        color={colors.white}
                                    />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <View className="flex-row justify-between gap-4">
                    <View className="flex-col items-center flex-1 ">
                        <Card.Title>Container</Card.Title>
                        <View className="flex-row items-center justify-between gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                            <TextInput
                                className={clsx(
                                    'flex-1 text-base font-normal text-center text-white',
                                    { 'opacity-40': pallet.status == 'E' }
                                )}
                                editable={pallet.status == 'E' ? false : true}
                                placeholderTextColor={colors.zinc[400]}
                                cursorColor={colors.primary[600]}
                                value={additionalForm.container ?? ''}
                                onChangeText={(value) => {
                                    setAdditionalForm((prevForm: any) => ({
                                        ...prevForm,
                                        container: value,
                                    }))
                                }}
                                autoCorrect={false}
                                autoCapitalize="characters"
                                returnKeyType="next"
                                enablesReturnKeyAutomatically
                                maxLength={20}
                            />

                            <View className="justify-center">
                                <TouchableOpacity
                                    className={clsx('', {
                                        'opacity-40': pallet.status == 'E',
                                    })}
                                    disabled={
                                        pallet.status == 'E' ? true : false
                                    }
                                    onPress={() => {
                                        setAdditionalForm((prevForm: any) => {
                                            return {
                                                ...prevForm,
                                                container: '',
                                            }
                                        })
                                    }}
                                >
                                    <View className="items-center ">
                                        <MaterialCommunityIcons
                                            name="trash-can"
                                            size={25}
                                            color={colors.white}
                                        />
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                    <View className="flex-col items-center flex-1">
                        <Card.Title>Data validade</Card.Title>
                        <TouchableOpacity
                            className={clsx('flex-col items-center ', {
                                'opacity-40': pallet.status == 'E',
                            })}
                            disabled={pallet.status == 'E' ? true : false}
                            onPress={handleDateModalOpen}
                        >
                            <View className="flex-row items-center gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                <TextInput
                                    className="flex-1 text-base font-normal text-center text-white"
                                    placeholderTextColor={colors.zinc[400]}
                                    cursorColor={colors.primary[600]}
                                    placeholder="01/01/2000 00:00"
                                    editable={false}
                                    value={formatDateTimeString(date)}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </Card>

            <Card>
                <View>
                    <Button
                        title="Produtos"
                        className="bg-zinc-800"
                        onPress={() => {
                            let palletJSON = JSON.stringify(pallet)
                            push(
                                `/(drawer)/warehouse/(pallets)/(pallet)/products/${palletJSON}`
                            )
                        }}
                    />
                </View>
            </Card>

            {/* <Card>
                <Card.Header>
                    <View className="items-center ">
                        <Card.Title>Produtos</Card.Title>
                    </View>
                </Card.Header>

                <View className="flex-row">
                    <Card.Subtitle>Qtde: </Card.Subtitle>
                    <Card.Title>
                        {palletsProductsLength} {palletsProducts[0].nomun}
                    </Card.Title>
                </View>

                <View className="max-h-36 ">
                    <FlatList
                        data={palletsProducts}
                        renderItem={renderItem}
                        keyExtractor={(_, index) => `item-${index}`}
                        showsVerticalScrollIndicator={false}
                        nestedScrollEnabled
                        ListEmptyComponent={
                            <EmptyList
                                isLoading={
                                    isFetchingPalletsProducts ||
                                    isLoadingPalletsProducts
                                }
                            />
                        }
                        // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                        refreshing={
                            isFetchingPalletsProducts ||
                            isLoadingPalletsProducts
                        }
                        onRefresh={refetchPalletsProducts}
                    />
                </View>
            </Card> */}

            {/* <>
                {pallet.status === 'E' ? (
                    <>
                        <View className="items-center opacity-50">
                            <MaterialCommunityIcons
                                name="forklift"
                                size={42}
                                color={colors.white}
                            />

                            <Text className="text-base text-white font-title">
                                Este pallet está endereçado, disponível apenas
                                para transferência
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
                ) : pallet.status === 'P' ? (
                    <Image
                        source={require('../../../assets/pallets/pallet_yellow.png')}
                        alt="Pallet amarelo"
                        style={{
                            height: 200,
                            width: 200,
                            alignSelf: 'center',
                        }}
                    />
                ) : pallet.status === 'T' ? (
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
            </> */}

            <DateModal
                visible={isDateModalVisible}
                onClose={() => setIsDateModalVisible(false)}
                onSave={handleDateModalSave}
                // dateType={currentSelectedDate}
                currentDate={tempDate}
            />

            <PalletCardProducts
                pallet={pallet}
                palletProducts={palletsProducts}
                refetchPalletProducts={refetchPalletsProducts}
                isLoadingPalletProducts={
                    isFetchingPalletsProducts || isLoadingPalletsProducts
                }
                palletProductsModalVisible={palletProductsModalVisible}
                setPalletProductsModalVisible={setPalletProductsModalVisible}
            />

            <PalletCardAddressModal
                pallet={pallet}
                addresses={sortedAddresses}
                refetchAddress={refetchAddress}
                warehouses={warehouses}
                addressType={addressType}
                addressForm={addressForm}
                setAddressForm={setAddressForm}
                addressModalVisible={addressModalVisible}
                setAddressModalVisible={setAddressModalVisible}
            />

            <PalletCardWarehousesModal
                warehouses={warehouses}
                setWarehouse={setWarehouse}
                warehousesModalVisible={warehousesModalVisible}
                setWarehousesModalVisible={setWarehousesModalVisible}
            />
        </View>
    )
}
