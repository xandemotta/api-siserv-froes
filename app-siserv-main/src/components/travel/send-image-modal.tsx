import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'

interface Props {
    sendImages: () => void
    isSendImageVisible: boolean
    handleIsSendImageVisible: (value: boolean) => void
}

export function SendImageModal({
    sendImages,
    isSendImageVisible,
    handleIsSendImageVisible,
}: Props) {
    return (
        <Modal
            animationType="none"
            transparent
            visible={isSendImageVisible}
            onRequestClose={() => {
                handleIsSendImageVisible(!isSendImageVisible)
            }}
        >
            <View className="z-50 items-center justify-center flex-1">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>Deseja enviar a imagem?</Card.Title>

                            <TouchableOpacity
                                onPress={() => handleIsSendImageVisible(false)}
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
                            isLoading={false}
                            onPress={() => handleIsSendImageVisible(false)}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="send"
                            title="Enviar"
                            className="w-5/12 bg-green-600"
                            isLoading={false}
                            onPress={() => {
                                sendImages()
                                handleIsSendImageVisible(false)
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
