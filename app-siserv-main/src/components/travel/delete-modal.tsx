import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'

interface Props {
    handleDeleteTravel: (any: any) => Promise<void>
    isDeleteModalVisible: boolean
    handleIsDeleteModalVisible: (value: boolean) => void
    isLoading: boolean
}

export function DeleteModal({
    handleDeleteTravel,
    isDeleteModalVisible,
    handleIsDeleteModalVisible,
    isLoading,
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isDeleteModalVisible}
            onRequestClose={() => {
                handleIsDeleteModalVisible(!isDeleteModalVisible)
            }}
        >
            <View className="items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>Deseja deletar a viagem?</Card.Title>

                            <TouchableOpacity
                                onPress={() =>
                                    handleIsDeleteModalVisible(false)
                                }
                            >
                                <MaterialCommunityIcons
                                    name="close"
                                    size={22}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>

                        <Card.Subtitle>
                            Lembre-se, ao deletar você não terá mais acesso a
                            ela.
                        </Card.Subtitle>
                    </View>

                    <View className="flex-row items-center justify-between">
                        <Button
                            icon="chevron-left"
                            title="Voltar"
                            className="w-5/12 bg-zinc-700"
                            isLoading={isLoading}
                            onPress={() => handleIsDeleteModalVisible(false)}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="close"
                            title="Deletar"
                            className="w-5/12 bg-red-700"
                            isLoading={isLoading}
                            onPress={handleDeleteTravel}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
