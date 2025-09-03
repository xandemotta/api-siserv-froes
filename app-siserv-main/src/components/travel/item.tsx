import { Feather, MaterialCommunityIcons } from '@expo/vector-icons'
import { ActivityIndicator, Image, TouchableOpacity, View } from 'react-native'

import { useTravelImagesController } from '@/controllers/travel/use-travel-images-controller'
import { colors } from '@/styles/colors'
import { ImageModal } from '../images/image-modal'

// const options: Option[] = [
//     { value: 'CTE', label: 'CT-e' },
//     { value: 'NFE', label: 'NF-e' },
//     { value: 'Outro', label: 'Outro' },
// ]

export const ImageItem = ({ item }: any) => {
    const {
        chooseDocType,
        deleteImage,
        isImageModalVisible,
        setIsImageModalVisible,
    } = useTravelImagesController()

    return (
        <TouchableOpacity
            className="w-full h-full rounded-md bg-zinc-300 dark:bg-zinc-700"
            onPress={() => {
                setIsImageModalVisible(!isImageModalVisible)
            }}
        >
            <View>
                <TouchableOpacity
                    onPress={() => deleteImage(item.id)}
                    className="absolute top-0 right-0 z-50 p-3 bg-red-600 rounded-full dark:bg-red-700"
                >
                    <Feather name="trash" size={15} color="white" />
                </TouchableOpacity>

                <Image
                    style={{
                        aspectRatio: 1,
                        borderRadius: 10,
                        margin: 2,
                        resizeMode: 'contain',
                    }}
                    source={{ uri: item.uri }}
                />

                {item.loading ? (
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

            <ImageModal
                isImageModalVisible={isImageModalVisible}
                handleIsImageModalVisible={setIsImageModalVisible}
                imageUrl={item.uri}
            />
        </TouchableOpacity>
    )
}
