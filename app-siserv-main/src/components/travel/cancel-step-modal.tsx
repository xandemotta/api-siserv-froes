import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'

interface Props {
    justify: string
    onChangeJustify: (value: string) => void
    cancelStep: () => void
    isCancelStepVisible: boolean
    handleIsCancelStepVisible: (value: boolean) => void
    //
    isLoading: boolean
}

export function CancelStepModal({
    justify,
    onChangeJustify,
    cancelStep,
    isCancelStepVisible,
    handleIsCancelStepVisible,
    isLoading,
    //
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isCancelStepVisible}
            onRequestClose={() => {
                handleIsCancelStepVisible(!isCancelStepVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950-40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>Deseja cancelar essa etapa?</Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsCancelStepVisible(false)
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

                        <Card.Subtitle>
                            Lembre-se, ao cancelar você não terá mais acesso a
                            ela.
                        </Card.Subtitle>
                    </View>

                    <View className="gap-1">
                        <Card.Subtitle>
                            Para cancelar é necessário uma justificativa:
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
                                handleIsCancelStepVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="cancel"
                            title="Cancelar"
                            className="w-5/12 bg-red-700"
                            isDisabled={justify.length < 6}
                            isLoading={isLoading}
                            onPress={() => {
                                cancelStep()
                                handleIsCancelStepVisible(false)
                                //
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
