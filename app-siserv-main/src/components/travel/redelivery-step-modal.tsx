import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'

interface Props {
    justify: string
    onChangeJustify: (value: string) => void
    redeliveryStep: () => void
    isRedeliveryStepVisible: boolean
    handleIsRedeliveryStepVisible: (value: boolean) => void
    //
    isLoading: boolean
}

export function RedeliveryStepModal({
    justify,
    onChangeJustify,
    redeliveryStep,
    //
    isRedeliveryStepVisible,
    handleIsRedeliveryStepVisible,
    isLoading,
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isRedeliveryStepVisible}
            onRequestClose={() => {
                handleIsRedeliveryStepVisible(!isRedeliveryStepVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>Deseja enviar reentrega?</Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsRedeliveryStepVisible(false)
                                    //
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="close"
                                    size={22}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="gap-1">
                        <Card.Subtitle>
                            Para reentrega é necessário uma justificativa:
                        </Card.Subtitle>

                        <Input>
                            <Input.Field
                                onChangeText={(value) => onChangeJustify(value)}
                                placeholder="Digite sua justificativa aqui..."
                            />
                        </Input>
                    </View>

                    <View className="flex-row items-center justify-between">
                        <Button
                            icon="chevron-left"
                            title="Voltar"
                            className="w-5/12 bg-zinc-700"
                            isLoading={isLoading}
                            onPress={() => {
                                handleIsRedeliveryStepVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="horizontal-rotate-counterclockwise"
                            title="Enviar"
                            className="w-5/12 bg-blue-700"
                            isDisabled={justify.length < 6}
                            isLoading={isLoading}
                            onPress={() => {
                                redeliveryStep()
                                handleIsRedeliveryStepVisible(false)
                                //
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
