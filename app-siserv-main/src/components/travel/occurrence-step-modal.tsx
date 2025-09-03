import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'

interface Props {
    justify: string
    isLoading: boolean
    occurrenceStep: () => void
    onChangeJustify: (value: string) => void
    //
    isOccurrenceStepVisible: boolean
    handleIsOccurrenceStepVisible: (value: boolean) => void
}

export function OccurrenceStepModal({
    justify,
    isLoading,
    occurrenceStep,
    onChangeJustify,
    //
    isOccurrenceStepVisible,
    handleIsOccurrenceStepVisible,
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isOccurrenceStepVisible}
            onRequestClose={() => {
                handleIsOccurrenceStepVisible(!isOccurrenceStepVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>
                                Deseja enviar uma ocorrência?
                            </Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsOccurrenceStepVisible(false)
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
                            Para enviar a ocorrência é necessário uma descrição:
                        </Card.Subtitle>

                        <Input>
                            <Input.Field
                                onChangeText={(value) => onChangeJustify(value)}
                                placeholder="Digite sua descrição aqui..."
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
                                handleIsOccurrenceStepVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="bullhorn-outline"
                            title="Enviar"
                            className="w-5/12 bg-orange-600"
                            isDisabled={justify.length < 6}
                            isLoading={isLoading}
                            onPress={() => {
                                occurrenceStep()
                                handleIsOccurrenceStepVisible(false)
                                //
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
