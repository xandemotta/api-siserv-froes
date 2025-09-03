import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Dimensions, Image, TouchableOpacity, View } from 'react-native'

import { useCallback, useState } from 'react'
import { Loading } from '../ui/loading'
import { TravelImageModal } from './travel-image-modal'

export const TravelImageItem = ({ item, numColumns, isLoading }: any) => {
    const [isImageModalVisible, setIsImageModalVisible] = useState(false)
    const screenWidth = Dimensions.get('window').width
    const tileSize = screenWidth / numColumns

    const handleUri = useCallback(() => {
        if (
            item?.imagem?.startsWith('data:image') ||
            item?.imagem?.startsWith('http')
        ) {
            return item?.imagem
        }

        if (item && item?.imagem?.length === 0) return ''

        return `data:image/jpeg;base64,${item?.imagem}`
    }, [item])

    return (
        <TouchableOpacity
            onPress={() => {
                setIsImageModalVisible(!isImageModalVisible)
            }}
            style={{
                flex: 1 / numColumns,
            }}
        >
            <View className="m-2 rounded-md bg-zinc-300 dark:bg-zinc-700">
                {item.compr_entrega === 'T' ? (
                    <View className="absolute top-0 right-0 z-50 p-3 bg-green-600 rounded-full dark:bg-green-700">
                        <MaterialCommunityIcons
                            name="truck-delivery"
                            size={15}
                            color="white"
                        />
                    </View>
                ) : item.compr_ocorren === 'T' ? (
                    <View className="absolute top-0 right-0 z-50 p-3 bg-yellow-400 rounded-full dark:bg-yellow-500">
                        <MaterialCommunityIcons
                            name="alert"
                            size={15}
                            color="white"
                        />
                    </View>
                ) : (
                    <></>
                )}

                {isLoading ? (
                    <Loading size="large" />
                ) : (
                    <Image
                        style={{
                            aspectRatio: 1,
                            borderRadius: 10,
                            margin: 2,
                            resizeMode: 'contain',
                        }}
                        source={{
                            uri: handleUri(),
                        }}
                    />
                )}
            </View>

            <TravelImageModal
                isImageModalVisible={isImageModalVisible}
                handleIsImageModalVisible={setIsImageModalVisible}
                imageUrl={handleUri()}
            />
        </TouchableOpacity>
    )
}
