import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'
import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { useTaskChecklistController } from '@/controllers/tasks-checklist/use-task-checklist-controller'

interface Props {
    isTaskOptionsModalVisible: boolean
    handleIsTaskOptionsModalVisible: (value: boolean) => void
    setIsRevertVisible: (value: boolean) => void
    setIsConcludeVisible: (value: boolean) => void
}

export function TaskOptionsModal({
    isTaskOptionsModalVisible,
    handleIsTaskOptionsModalVisible,
    setIsRevertVisible,
    setIsConcludeVisible,
}: Props) {
    const { isRevertVisible, isConcludeVisible } = useTaskChecklistController()

    return (
        <Modal
            animationType="fade"
            transparent
            visible={isTaskOptionsModalVisible}
            onRequestClose={() => {
                handleIsTaskOptionsModalVisible(!isTaskOptionsModalVisible)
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
                                    handleIsTaskOptionsModalVisible(false)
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
                                handleIsTaskOptionsModalVisible(
                                    !isTaskOptionsModalVisible
                                )
                            }}
                        />

                        <Button
                            icon="check"
                            title="Concluir"
                            className="bg-green-600"
                            onPress={() => {
                                setIsConcludeVisible(!isConcludeVisible)
                                handleIsTaskOptionsModalVisible(
                                    !isTaskOptionsModalVisible
                                )
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
