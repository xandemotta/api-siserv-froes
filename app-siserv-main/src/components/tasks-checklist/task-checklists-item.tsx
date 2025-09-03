import { Feather, MaterialCommunityIcons } from '@expo/vector-icons'
import {
    ActivityIndicator,
    Image,
    TouchableOpacity,
    View,
    Dimensions,
} from 'react-native'

import { colors } from '@/styles/colors'
import { TaskChecklistImageModal } from './task-checklist-image-modal'
import { Dispatch, SetStateAction, useState } from 'react'
import { Text } from 'react-native'
import {
    ITask,
    ITaskChecklistImage,
    ITaskChecklistItem,
} from '@/types/entities/tasks'
import { Card } from '../ui/card'
import { TaskChecklistImagesList } from './task-checklist-images-list'
import TaskCheckListTakePicture from './task-checklist-take-picture'
import { router } from 'expo-router'

type Props = {
    item: ITaskChecklistItem
    task: ITask
    images: ITaskChecklistImage[]
    isLoading: boolean
    insertImage: (item: ITaskChecklistItem, gallery?: boolean) => void
    deleteImage: () => void
    handleRefreshImages: () => void
    handleIsImageModalVisible: Dispatch<SetStateAction<boolean>>
}

export const TaskChecklistsItem = ({
    item,
    task,
    images,
    isLoading,
    insertImage,
    deleteImage,
    handleRefreshImages,
    handleIsImageModalVisible,
}: Props) => {
    const [isImageModalVisible, setIsImageModalVisible] = useState(false)

    return (
        <View className="mb-8">
            <TouchableOpacity
                onPress={() => {
                    insertImage(item)
                }}
            >
                <Card>
                    <View className="flex-row items-center justify-between">
                        <Text className="text-base text-white font-title">
                            Ação: {item.sequencia} - {item.nomchecklistwms}
                        </Text>

                        <View className="flex-row gap-4">
                            {/* <TouchableOpacity
                            onPress={() => {
                                const gallery = true
                                insertImage(item.nochecklistwms, gallery)
                            }}
                        >
                            <MaterialCommunityIcons
                                name="image"
                                size={25}
                                color={colors.white}
                            />
                        </TouchableOpacity> */}

                            <View>
                                <MaterialCommunityIcons
                                    name="camera"
                                    size={25}
                                    color={colors.white}
                                />
                            </View>
                        </View>
                    </View>
                </Card>
            </TouchableOpacity>

            <View className="flex-1">
                <TaskChecklistImagesList
                    images={images}
                    checklist={item}
                    task={task}
                    loading={isLoading}
                    handleRefresh={handleRefreshImages}
                    deleteImage={deleteImage}
                    handleIsImageModalVisible={handleIsImageModalVisible}
                />
            </View>
        </View>
    )
}
