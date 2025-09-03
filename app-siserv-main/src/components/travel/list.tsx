import { FlatList, View } from 'react-native'

import { useTravelImagesController } from '@/controllers/travel/use-travel-images-controller'

import { EmptyList } from '../ui/empty-list'
import { ImageItem } from './item'

export const ScannedImagesList = ({
    scannedImages,
    deleteImage,
    openImage,
    loading,
}: any) => {
    const renderItem = ({ item }: any) => (
        <ImageItem
            item={item}
            deleteImage={deleteImage}
            onPress={() => openImage(item)}
        />
    )

    const { isRefreshingImages } = useTravelImagesController()

    const keyExtractor = (item: any) => item.id

    return (
        <View className="flex flex-row items-center w-4/5 rounded h-4/5 ">
            <FlatList
                data={scannedImages}
                keyExtractor={keyExtractor}
                showsVerticalScrollIndicator={false}
                numColumns={3}
                renderItem={renderItem}
                ListEmptyComponent={<EmptyList isLoading={loading} />}
                contentContainerClassName="gap-2"
                refreshing={isRefreshingImages}
            />
        </View>
    )
}
