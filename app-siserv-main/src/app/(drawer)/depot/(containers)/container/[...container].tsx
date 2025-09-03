import { router, Stack, useLocalSearchParams } from 'expo-router'
import { Screen } from '@/components/ui/screen'
import LoadingOverlay from '@/components/ui/loading-overlay'
import { IContainer, IContainerAddress } from '@/types/entities/containers'
import { useContainers } from '@/hooks/depot/use-containers'
import { Card } from '@/components/ui/card'
import { TextInput, TouchableOpacity, View } from 'react-native'
import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import React from 'react'

export default function Container() {
    const { container }: any = useLocalSearchParams()

    const _container: IContainer = JSON.parse(container)

    const { addressContainerAsync, isPendingAddressContainer } = useContainers()

    const [containerForm, setContainerForm] = useState<IContainerAddress>({
        nocontainer: _container.nocontainer,
        end_rua: _container.end_rua,
        end_bloco: _container.end_bloco,
        end_nivel: _container.end_nivel,
    })

    const handleAddressContainer = async () => {
        try {
            await addressContainerAsync(containerForm)
        } catch (error) {
            console.log(error.toString())
        }
    }

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Endereçar container`,
                    headerLeft: () => (
                        <View className="items-center justify-center m-4">
                            <TouchableOpacity
                                onPress={() => {
                                    router.back()
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="arrow-left"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    ),
                }}
            />

            <Screen>
                {_container.container ? (
                    <View className="flex-row items-center justify-center gap-2">
                        <Card.Subtitle>Container:</Card.Subtitle>

                        <Card.Title>{_container.container}</Card.Title>
                    </View>
                ) : null}
                <Card>
                    <Card.Header>
                        <View className="items-center ">
                            <Card.Title>Endereçamento</Card.Title>
                        </View>
                    </Card.Header>
                    <View className="flex-row justify-between gap-4">
                        <View className="flex-col items-center flex-1">
                            <Card.Title>Rua</Card.Title>
                            <View className="flex-row items-center justify-between w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                <TextInput
                                    className="flex-1 text-base font-normal text-white"
                                    placeholderTextColor={colors.zinc[400]}
                                    cursorColor={colors.primary[600]}
                                    value={containerForm.end_rua}
                                    onChangeText={(value) => {
                                        setContainerForm((prevForm: any) => ({
                                            ...prevForm,
                                            end_rua: value,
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
                                        setContainerForm((prevForm: any) => ({
                                            ...prevForm,
                                            end_rua: '',
                                        }))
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
                            <Card.Title>Bloco</Card.Title>
                            <View className="flex-row items-center justify-between w-full gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                <TextInput
                                    className="flex-1 text-base font-normal text-white"
                                    placeholderTextColor={colors.zinc[400]}
                                    cursorColor={colors.primary[600]}
                                    autoCorrect={false}
                                    value={containerForm.end_bloco}
                                    onChangeText={(value) => {
                                        setContainerForm((prevForm: any) => ({
                                            ...prevForm,
                                            end_bloco: value,
                                        }))
                                    }}
                                    autoCapitalize="characters"
                                    returnKeyType="next"
                                    enablesReturnKeyAutomatically
                                    maxLength={20}
                                />
                                <TouchableOpacity
                                    onPress={() => {
                                        setContainerForm((prevForm: any) => ({
                                            ...prevForm,
                                            end_bloco: '',
                                        }))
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
                            <Card.Title>Nivel</Card.Title>
                            <View className="flex-row items-center justify-between gap-4 p-4 rounded-lg h-14 bg-zinc-800">
                                <TextInput
                                    className="flex-1 text-base font-normal text-white"
                                    placeholderTextColor={colors.zinc[400]}
                                    cursorColor={colors.primary[600]}
                                    value={containerForm.end_nivel}
                                    onChangeText={(value) => {
                                        setContainerForm((prevForm: any) => ({
                                            ...prevForm,
                                            end_nivel: value,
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
                                        onPress={() => {
                                            setContainerForm(
                                                (prevForm: any) => ({
                                                    ...prevForm,
                                                    end_nivel: '',
                                                })
                                            )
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
                        <View className="flex-col items-center flex-1 "></View>
                    </View>

                    <Button
                        icon="check-circle"
                        title="Endereçar"
                        className="bg-primary-700"
                        onPress={handleAddressContainer}
                        isLoading={isPendingAddressContainer}
                        disabled={isPendingAddressContainer}
                    />
                </Card>
            </Screen>

            <LoadingOverlay shouldRender={isPendingAddressContainer} />
        </>
    )
}
