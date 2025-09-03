import { Stack } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Screen } from '@/components/ui/screen'
import Truck from '@/components/tires/truck'
import { Pressable, Text, View, Alert } from 'react-native'
import { Input } from '@/components/ui/input'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import clsx from 'clsx'

export default function NewTireMaintenance() {
    const [currentTire, setCurrentTire] = useState(1)

    const [tireForm, setTireForm] = useState(
        Array(10).fill({
            calibragem: '',
            sulco_externo: '',
            sulco_central: '',
            sulco_central2: '',
            sulco_interno: '',
        })
    )

    const handleInputChange = (field: string, value: any) => {
        setTireForm((prevForm) => {
            const updatedForm = [...prevForm]
            updatedForm[currentTire - 1] = {
                ...updatedForm[currentTire - 1],
                [field]: value,
            }
            return updatedForm
        })
    }

    const handleAllFilled = () => {
        const allFilled = tireForm.every(
            (item: any) =>
                item.calibragem &&
                item.sulco_externo &&
                item.sulco_central &&
                item.sulco_central2 &&
                item.sulco_interno
        )
        return allFilled
    }

    const handleNext = () => {
        const currentFormData = tireForm[currentTire - 1]
        if (
            currentFormData.calibragem &&
            currentFormData.sulco_externo &&
            currentFormData.sulco_central &&
            currentFormData.sulco_central2 &&
            currentFormData.sulco_interno
        ) {
            // Proceed to the next tire
            setCurrentTire((prevTire) => (prevTire < 10 ? prevTire + 1 : 1))
        } else {
            Alert.alert('Alerta', 'Por favor preencha todos os campos.')
        }
    }

    const handlePrevious = () => {
        setCurrentTire((prevTire) => (prevTire > 1 ? prevTire - 1 : 10))
    }

    const handleSubmit = () => {
        console.log(tireForm)
    }

    useEffect(() => {
        setCurrentTire(1)
    }, [])

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: 'Nova Manutenção Pneu',
                }}
            />

            <Screen className="bg-white">
                <View className="flex-1 ">
                    <Truck
                        className="flex-1"
                        size={0.58}
                        setCurrentTire={setCurrentTire}
                        currentTire={currentTire}
                    />
                </View>

                <View className="z-50 ">
                    <Card>
                        <Card.Content>
                            <View className="flex-row gap-2">
                                <View className="flex-row items-center justify-center flex-1 gap-2">
                                    <MaterialCommunityIcons
                                        name="tire"
                                        size={35}
                                        color={colors.white}
                                    />
                                    <Card.Subtitle>Nº Pneu: </Card.Subtitle>
                                    <Card.Title>
                                        {tireForm[currentTire - 1].nopneu}
                                    </Card.Title>
                                </View>

                                <View className="flex-1">
                                    <Card.Subtitle>Calibragem</Card.Subtitle>

                                    <View className="flex-row items-center w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                        <Input.Field
                                            onChangeText={(text) =>
                                                handleInputChange(
                                                    'calibragem',
                                                    text
                                                )
                                            }
                                            value={
                                                tireForm[currentTire - 1]
                                                    .calibragem
                                            }
                                        />
                                    </View>
                                </View>
                            </View>

                            <Card.Title>Sulco</Card.Title>

                            <View className="flex-row gap-2">
                                <View className="flex-1">
                                    <Card.Subtitle>Externo</Card.Subtitle>
                                    <View className="flex-row items-center w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                        <Input.Field
                                            onChangeText={(text) =>
                                                handleInputChange(
                                                    'sulco_externo',
                                                    text
                                                )
                                            }
                                            value={
                                                tireForm[currentTire - 1]
                                                    .sulco_externo
                                            }
                                        />
                                    </View>
                                </View>

                                <View className="flex-1">
                                    <Card.Subtitle>Central</Card.Subtitle>
                                    <View className="flex-row items-center w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                        <Input.Field
                                            onChangeText={(text) =>
                                                handleInputChange(
                                                    'sulco_central',
                                                    text
                                                )
                                            }
                                            value={
                                                tireForm[currentTire - 1]
                                                    .sulco_central
                                            }
                                        />
                                    </View>
                                </View>

                                <View className="flex-1">
                                    <Card.Subtitle>Central</Card.Subtitle>
                                    <View className="flex-row items-center w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                        <Input.Field
                                            onChangeText={(text) =>
                                                handleInputChange(
                                                    'sulco_central2',
                                                    text
                                                )
                                            }
                                            value={
                                                tireForm[currentTire - 1]
                                                    .sulco_central2
                                            }
                                        />
                                    </View>
                                </View>

                                <View className="flex-1">
                                    <Card.Subtitle>Interno</Card.Subtitle>
                                    <View className="flex-row items-center w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                        <Input.Field
                                            onChangeText={(text) =>
                                                handleInputChange(
                                                    'sulco_interno',
                                                    text
                                                )
                                            }
                                            value={
                                                tireForm[currentTire - 1]
                                                    .sulco_interno
                                            }
                                        />
                                    </View>
                                </View>
                            </View>

                            <View className="flex-row justify-between gap-2">
                                <Button
                                    title="Retroceder"
                                    onPress={handlePrevious}
                                    className="flex-1 bg-yellow-600"
                                />
                                <Button
                                    title={
                                        currentTire === 10 && handleAllFilled()
                                            ? 'Enviar'
                                            : 'Avançar'
                                    }
                                    onPress={() => {
                                        currentTire === 10 && handleAllFilled()
                                            ? handleSubmit()
                                            : handleNext()
                                    }}
                                    className={clsx('flex-1 bg-blue-600', {
                                        'bg-green-600':
                                            currentTire === 10 &&
                                            handleAllFilled(),
                                    })}
                                />
                            </View>
                        </Card.Content>
                    </Card>
                </View>
            </Screen>
        </>
    )
}
