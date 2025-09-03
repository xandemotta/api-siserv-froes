import { MaterialCommunityIcons } from '@expo/vector-icons'
import { ImageZoom } from '@likashefqet/react-native-image-zoom'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'

interface Props {
    isImageModalVisible: boolean
    handleIsImageModalVisible: (value: boolean) => void
    imageUrl: string
    handlePress?: (any?: any) => any
    handleDelete?: () => void
}

export function TaskChecklistImageModal({
    isImageModalVisible,
    handleIsImageModalVisible,
    imageUrl,
    handlePress,
    handleDelete,
}: Props) {
    return (
        <Modal
            animationType="none"
            transparent
            visible={isImageModalVisible}
            onRequestClose={() => {
                handleIsImageModalVisible(!isImageModalVisible)
            }}
        >
            <View className="z-50 items-center justify-center">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <TouchableOpacity
                            onPress={() => {
                                handleDelete ? handleDelete() : ''
                                handleIsImageModalVisible(false)
                            }}
                        >
                            <MaterialCommunityIcons
                                name="close"
                                size={22}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>

                    <View className="h-5/6 bg-slate-200">
                        <ImageZoom
                            uri={imageUrl}
                            minScale={0.5}
                            maxScale={3}
                            resizeMode="contain"
                        />
                    </View>

                    <View className="flex-row items-center justify-between gap-2">
                        <Button
                            icon="chevron-left"
                            title="Voltar"
                            className="flex-1 bg-zinc-700"
                            onPress={() => {
                                handleDelete ? handleDelete() : ''
                                handleIsImageModalVisible(false)
                            }}
                        />

                        {handlePress ? (
                            <Button
                                icon="check"
                                title="Enviar"
                                className="flex-1 bg-primary-700"
                                onPress={() => {
                                    handlePress(imageUrl)
                                    handleIsImageModalVisible(false)
                                }}
                            />
                        ) : null}
                    </View>
                </View>
            </View>
        </Modal>
    )
}
