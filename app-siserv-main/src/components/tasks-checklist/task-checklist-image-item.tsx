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
import { useState } from 'react'
import clsx from 'clsx'

export const TaskChecklistImageItem = ({
    item,
    deleteImage,
    numColumns,
    isLoading,
    handleIsImageModalVisible,
}: any) => {
    // const [isImageModalVisible, setIsImageModalVisible] = useState(false)

    const screenWidth = Dimensions.get('window').width
    const tileSize = screenWidth / numColumns

    return (
        <TouchableOpacity
            // className="rounded-md bg-zinc-300 dark:bg-zinc-700"
            onPress={() =>
                handleIsImageModalVisible(
                    item.link ? item.link : item.imagem ? item.imagem : ''
                )
            }
            // style={{
            //     flex: 1 / numColumns,
            // }}
        >
            <View className="m-2 rounded-md bg-zinc-300 dark:bg-zinc-700">
                <TouchableOpacity
                    onPress={() => {
                        deleteImage(item)
                    }}
                    className={clsx(
                        'absolute top-0 right-0 z-50 p-3 bg-red-600 rounded-full dark:bg-red-700',
                        { 'opacity-40': item.loading || isLoading }
                    )}
                    disabled={item.loading || isLoading}
                >
                    <Feather name="trash" size={15} color="white" />
                </TouchableOpacity>

                <Image
                    style={{
                        aspectRatio: 1,
                        borderRadius: 10,
                        margin: 2,
                        resizeMode: 'contain',
                        height: tileSize,
                        width: tileSize,
                    }}
                    source={{
                        uri: item.link
                            ? item.link
                            : item.imagem
                              ? item.imagem
                              : '',
                    }}
                />

                {item.loading || isLoading ? (
                    <View className="absolute bottom-0 right-0 z-10 p-2 bg-blue-600 rounded-full dark:bg-blue-700">
                        <ActivityIndicator size="small" />
                    </View>
                ) : item.scanned ? (
                    <View className="absolute bottom-0 right-0 z-10 p-2 bg-green-600 rounded-full dark:bg-green-700">
                        <MaterialCommunityIcons
                            name="search-web"
                            size={15}
                            color={colors.white}
                        />
                    </View>
                ) : item.sent ? (
                    <View className="absolute bottom-0 right-0 z-10 p-2 bg-green-600 rounded-full dark:bg-green-700">
                        <MaterialCommunityIcons
                            name="check"
                            size={15}
                            color={colors.white}
                        />
                    </View>
                ) : item.uploaded ? (
                    <View className="absolute bottom-0 right-0 z-10 p-2 bg-green-600 rounded-full dark:bg-green-700">
                        <MaterialCommunityIcons
                            name="check"
                            size={15}
                            color={colors.white}
                        />
                    </View>
                ) : item.error ? (
                    <View className="absolute bottom-0 right-0 z-10 p-2 bg-yellow-600 rounded-full">
                        <MaterialCommunityIcons
                            name="alert-circle"
                            size={15}
                            color={colors.white}
                        />
                    </View>
                ) : null}
            </View>

            {/* <TaskChecklistImageModal
                isImageModalVisible={isImageModalVisible}
                handleIsImageModalVisible={setIsImageModalVisible}
                imageUrl={
                    item.link ? item.link : item.imagem ? item.imagem : ''
                }
            /> */}
        </TouchableOpacity>
    )
}
