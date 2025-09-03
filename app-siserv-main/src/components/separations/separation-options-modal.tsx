import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, TouchableOpacity, View } from 'react-native'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

interface Props {
    isSeparationOptionsModalVisible: boolean
    handleIsSeparationOptionsModalVisible: (value: boolean) => void
    isRevertVisible: boolean
    isCancelVisible: boolean
    isConcludeVisible: boolean
    setIsRevertVisible: (value: boolean) => void
    setIsCancelVisible: (value: boolean) => void
    setIsConcludeVisible: (value: boolean) => void
}

export function SeparationOptionsModal({
    isSeparationOptionsModalVisible,
    handleIsSeparationOptionsModalVisible,
    isRevertVisible,
    isCancelVisible,
    isConcludeVisible,
    setIsRevertVisible,
    setIsConcludeVisible,
    setIsCancelVisible,
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isSeparationOptionsModalVisible}
            onRequestClose={() => {
                handleIsSeparationOptionsModalVisible(
                    !isSeparationOptionsModalVisible
                )
                // //
            }}
        >
            <View className="items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>Opções extras da tarefa</Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsSeparationOptionsModalVisible(false)
                                    // //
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
                            Visualize abaixo algumas opções da tarefa
                        </Card.Subtitle>
                    </View>

                    <View className="justify-between gap-4">
                        <Button
                            icon="arrow-left"
                            title="Reverter"
                            className="bg-orange-400"
                            onPress={() => {
                                setIsRevertVisible(!isRevertVisible)
                                handleIsSeparationOptionsModalVisible(
                                    !isSeparationOptionsModalVisible
                                )
                            }}
                        />

                        <Button
                            icon="close"
                            title="Cancelar"
                            className="bg-red-600"
                            onPress={() => {
                                setIsCancelVisible(!isCancelVisible)
                                handleIsSeparationOptionsModalVisible(
                                    !isSeparationOptionsModalVisible
                                )
                            }}
                        />

                        <Button
                            icon="check"
                            title="Concluir"
                            className="bg-green-600"
                            onPress={() => {
                                setIsConcludeVisible(!isConcludeVisible)
                                handleIsSeparationOptionsModalVisible(
                                    !isSeparationOptionsModalVisible
                                )
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
