import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { ISeparation } from '@/types/entities/separations'

interface Props {
    handlePartialConfirm: () => void
    isPartialConfirmVisible: boolean
    handleIsPartialConfirmVisible: (value: boolean) => void
    isLoading: boolean
}

export function SeparationPartialConfirmModal({
    handlePartialConfirm,
    isPartialConfirmVisible,
    handleIsPartialConfirmVisible,
    isLoading,
}: Props) {
    const handlePress = () => {
        handlePartialConfirm()
        handleIsPartialConfirmVisible(false)
    }
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isPartialConfirmVisible}
            onRequestClose={() => {
                handleIsPartialConfirmVisible(!isPartialConfirmVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950-40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>
                                Esta prestes a realizar uma separação PARCIAL
                            </Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsPartialConfirmVisible(false)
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
                            Deseja mesmo realizar a operação?
                        </Card.Subtitle>
                    </View>

                    <View className="flex-row items-center justify-between">
                        <Button
                            icon="chevron-left"
                            title="Voltar"
                            className="w-5/12 bg-zinc-700"
                            isLoading={isLoading}
                            onPress={() => {
                                handleIsPartialConfirmVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="check-circle"
                            title="Separação parcial"
                            className="w-5/12 bg-blue-600"
                            isLoading={isLoading}
                            onPress={handlePress}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
