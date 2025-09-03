import { useImageCamera } from '@/contexts/image-camera-context'
import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import { Modal, TouchableOpacity, View } from 'react-native'
import { Button } from '../ui/button'
import { ImageList } from './image-list'

interface Props {
    images: any[]
    isLoading: boolean
    disabled: boolean
    sendImages: () => any
    handleRefresh: () => any
    isImagesModalVisible: boolean
    handleIsImagesModalVisible: (value: boolean) => void
}

export function ImageListModal({
    images,
    isLoading,
    disabled,
    handleRefresh,
    isImagesModalVisible,
    handleIsImagesModalVisible,
}: Props) {
    const { openGallery, openCamera } = useImageCamera()

    return (
        <Modal
            animationType="fade"
            transparent
            visible={isImagesModalVisible}
            onRequestClose={() => {
                handleIsImagesModalVisible(!isImagesModalVisible)
            }}
        >
            <View className="items-center justify-center flex-1 bg-zinc-950/40 ">
                <View className="w-full gap-6 p-4 m-4 shadow-lg h-1/2 bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            {/* Dummy View */}
                            <View className="px-1"></View>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsImagesModalVisible(false)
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
                    </View>

                    <View className="h-1 rounded-lg bg-zinc-700"></View>
                    <View className="flex-1 ">
                        <ImageList
                            images={images}
                            isLoading={isLoading}
                            handleRefresh={handleRefresh}
                        />
                    </View>
                    <View className="flex-row justify-between gap-2">
                        <Button
                            icon="camera"
                            title="Câmera"
                            className={clsx('bg-blue-700 flex-1 ', {
                                'opacity-40': disabled,
                            })}
                            disabled={disabled}
                            isLoading={isLoading}
                            onPress={openCamera}
                        />
                        <Button
                            icon="image"
                            title="Galeria"
                            className={clsx('bg-yellow-500 flex-1', {
                                'opacity-40': disabled,
                            })}
                            disabled={disabled}
                            isLoading={isLoading}
                            onPress={openGallery}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
