import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, Text, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'
import { Route } from 'expo-router'
import { ITravel } from '@/types/entities/travel'
import { useAuth } from '@/hooks/useAuth'

interface Props {
    userVehicles: ({ plate: string | null; vehicleType: string } | undefined)[]
    travelVehicles: (
        | { plate: string | null; vehicleType: string }
        | undefined
    )[]
    goToValidateVehicle: () => any
    isValidateVehicleModalVisible: boolean
    handleIsValidateVehicleModalVisible: (value: boolean) => void
}

export function VehicleWarningModal({
    userVehicles,
    travelVehicles,
    goToValidateVehicle,
    isValidateVehicleModalVisible,
    handleIsValidateVehicleModalVisible,
}: Props) {
    const { accountInfo } = useAuth()

    function getTravelVehicleByType(
        travelVehicles: any[],
        vehicleType: string
    ) {
        const vehicle = travelVehicles.find(
            (vehicle: any) => vehicle.vehicleType === vehicleType
        )
        return vehicle ? vehicle.plate : null
    }

    function getUserVehicleByType(userVehicles: any[], vehicleType: string) {
        const vehicle = userVehicles.find(
            (vehicle: any) => vehicle.vehicleType === vehicleType
        )
        return vehicle ? vehicle.plate : null
    }

    return (
        <Modal
            animationType="fade"
            transparent
            visible={isValidateVehicleModalVisible}
            onRequestClose={() => {
                handleIsValidateVehicleModalVisible(
                    !isValidateVehicleModalVisible
                )
            }}
        >
            <View className="items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="items-center justify-center gap-4">
                        <Card.Title>
                            Aviso: Placa(s) da viagem diferente da validada!
                        </Card.Title>

                        {/* <Pressable
                                onPress={() =>
                                    handleIsValidateVehicleModalVisible(false)
                                }
                            >
                                <MaterialCommunityIcons
                                    name="close"
                                    size={22}
                                    color={colors.white}
                                />
                            </Pressable> */}

                        <Card.Subtitle>
                            Por gentileza, valide as placas novamente.
                        </Card.Subtitle>
                    </View>

                    <Card.Content>
                        <View className="flex-col items-center gap-2 p-3 mb-4 rounded-xl bg-zinc-700">
                            <View className="flex-col w-full">
                                <Text className="self-center text-xl text-yellow-500 font-subtitle">
                                    Validado:
                                </Text>
                                <View className="flex-row justify-between">
                                    <Text className="text-xl font-subtitle text-zinc-400">
                                        {'Tração '}
                                    </Text>
                                    {getUserVehicleByType(
                                        userVehicles,
                                        'TRACAO'
                                    ) ? (
                                        <Text className="text-xl font-title text-zinc-200">
                                            {getUserVehicleByType(
                                                userVehicles,
                                                'TRACAO'
                                            )}
                                        </Text>
                                    ) : (
                                        <Text className="text-xl text-red-800 font-title">
                                            Nenhuma
                                        </Text>
                                    )}
                                </View>

                                <View className="flex-row justify-between">
                                    <Text className="text-xl font-subtitle text-zinc-400">
                                        {'Reboque '}
                                    </Text>
                                    {getUserVehicleByType(
                                        userVehicles,
                                        'REBOQUE'
                                    ) ? (
                                        <Text className="text-xl font-title text-zinc-200">
                                            {getUserVehicleByType(
                                                userVehicles,
                                                'REBOQUE'
                                            )}
                                        </Text>
                                    ) : (
                                        <Text className="text-xl text-red-800 font-title">
                                            Nenhuma
                                        </Text>
                                    )}
                                </View>

                                <View className="flex-row justify-between">
                                    <Text className="text-xl font-subtitle text-zinc-400">
                                        {'Reboque 2 '}
                                    </Text>
                                    {getUserVehicleByType(
                                        userVehicles,
                                        'REBOQUE2'
                                    ) ? (
                                        <Text className="text-xl font-title text-zinc-200">
                                            {getUserVehicleByType(
                                                userVehicles,
                                                'REBOQUE2'
                                            )}
                                        </Text>
                                    ) : (
                                        <Text className="text-xl text-red-800 font-title">
                                            Nenhuma
                                        </Text>
                                    )}
                                </View>
                            </View>

                            <View className="w-full p-1 rounded-md bg-zinc-800"></View>

                            <View className="flex-col w-full">
                                <Text className="self-center text-xl font-title text-primary-600 ">
                                    Viagem:
                                </Text>
                                <View className="flex-row justify-between ">
                                    <Text className="text-xl font-subtitle text-zinc-400">
                                        {'Tração '}
                                    </Text>
                                    {getTravelVehicleByType(
                                        travelVehicles,
                                        'TRACAO'
                                    ) ? (
                                        <Text className="text-xl font-title text-zinc-200">
                                            {getTravelVehicleByType(
                                                travelVehicles,
                                                'TRACAO'
                                            )}
                                        </Text>
                                    ) : (
                                        <Text className="text-xl text-red-800 font-title">
                                            Nenhuma
                                        </Text>
                                    )}
                                </View>
                                <View className="flex-row justify-between ">
                                    <Text className="text-xl font-subtitle text-zinc-400">
                                        {'Reboque '}
                                    </Text>
                                    {getTravelVehicleByType(
                                        travelVehicles,
                                        'REBOQUE'
                                    ) ? (
                                        <Text className="text-xl font-title text-zinc-200">
                                            {getTravelVehicleByType(
                                                travelVehicles,
                                                'REBOQUE'
                                            )}
                                        </Text>
                                    ) : (
                                        <Text className="text-xl text-red-800 font-title">
                                            Nenhuma
                                        </Text>
                                    )}
                                </View>

                                <View className="flex-row justify-between ">
                                    <Text className="text-xl font-subtitle text-zinc-400">
                                        {'Reboque 2 '}
                                    </Text>
                                    {getTravelVehicleByType(
                                        travelVehicles,
                                        'REBOQUE2'
                                    ) ? (
                                        <Text className="text-xl font-title text-zinc-200">
                                            {getTravelVehicleByType(
                                                travelVehicles,
                                                'REBOQUE2'
                                            )}
                                        </Text>
                                    ) : (
                                        <Text className="text-xl text-red-800 font-title">
                                            Nenhuma
                                        </Text>
                                    )}
                                </View>
                            </View>
                        </View>
                    </Card.Content>
                    <View className="flex-row items-center justify-center">
                        <Button
                            icon="check"
                            title="Ok"
                            className="w-5/12 bg-green-700"
                            onPress={() => {
                                goToValidateVehicle()
                                handleIsValidateVehicleModalVisible(false)
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
