import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { ISeparationMovItemSerial } from '@/types/entities/separations'

interface Props {
    separationSerialItem: ISeparationMovItemSerial
    handleRevert: (
        separationSerialItem: ISeparationMovItemSerial
    ) => Promise<void>
    isRevertAll?: boolean
    isRevertVisible: boolean
    handleIsRevertVisible: (value: boolean) => void
    isLoading: boolean
}

export function SeparationRevertSerialModal({
    separationSerialItem,
    handleRevert,
    isRevertAll,
    isRevertVisible,
    handleIsRevertVisible,
    isLoading,
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isRevertVisible}
            onRequestClose={() => {
                handleIsRevertVisible(!isRevertVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950-40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            {isRevertAll ? (
                                <Card.Title>
                                    Deseja reverter TODOS os seriais?
                                </Card.Title>
                            ) : (
                                <Card.Title>
                                    Deseja reverter esse serial?
                                </Card.Title>
                            )}

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsRevertVisible(false)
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
                                handleIsRevertVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="arrow-left"
                            title="Reverter"
                            className="w-5/12 bg-orange-400"
                            isLoading={isLoading}
                            onPress={async () => {
                                await handleRevert(separationSerialItem)
                                handleIsRevertVisible(false)
                                //
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
