import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { ISeparation } from '@/types/entities/separations'

interface Props {
    separation: ISeparation
    handleConclude: (nosepara: number) => Promise<void>
    isConcludeVisible: boolean
    handleIsConcludeVisible: (value: boolean) => void
    isLoading: boolean
}

export function SeparationConcludeModal({
    separation,
    handleConclude,
    isConcludeVisible,
    handleIsConcludeVisible,
    isLoading,
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isConcludeVisible}
            onRequestClose={() => {
                handleIsConcludeVisible(!isConcludeVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950-40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>
                                Deseja concluir essa separação?
                            </Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsConcludeVisible(false)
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

                    <View className="flex-row items-center justify-between">
                        <Button
                            icon="chevron-left"
                            title="Voltar"
                            className="w-5/12 bg-zinc-700"
                            isLoading={isLoading}
                            onPress={() => {
                                handleIsConcludeVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="check"
                            title="Concluir"
                            className="w-5/12 bg-green-700"
                            isLoading={isLoading}
                            onPress={async () => {
                                await handleConclude(separation.nosepara)
                                handleIsConcludeVisible(false)
                                //
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
