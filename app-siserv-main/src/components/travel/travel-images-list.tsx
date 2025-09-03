import { FlatList, Text, View } from 'react-native'

import { colors } from '@/styles/colors'
import { ITravelReceipt } from '@/types/entities/travel'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useCallback, useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Loading } from '../ui/loading'
import { TravelImageItem } from './travel-image-item'

export const TravelImagesList = ({
    step,
    images,
    loading,
    travel,
    deleteImage,
    handleRefresh,
}: any) => {
    const [viewWidth, setViewWidth] = useState(null)
    const { bottom } = useSafeAreaInsets()
    const numColumns = 3

    const renderItem = useCallback(
        ({ item }: { item: ITravelReceipt }) => {
            if (item?.imagem.length === 0) {
                return
            }
            if (
                item?.noviagem === travel?.noviagem &&
                item.itemetapa === step.item
            ) {
                return (
                    <TravelImageItem
                        item={item}
                        deleteImage={deleteImage}
                        numColumns={numColumns}
                        isLoading={loading}
                    />
                )
            }
            return null
        },
        [step, images, handleRefresh, travel]
    )

    const keyExtractor = (item: any) => item.id

    return (
        <View
            className={`items-center mt-2 mb-[${bottom}px] `}
            onLayout={(event: any) => {
                const { width } = event.nativeEvent.layout
                setViewWidth(width)
            }}
        >
            <FlatList
                data={images}
                keyExtractor={keyExtractor}
                showsVerticalScrollIndicator={false}
                numColumns={numColumns}
                renderItem={renderItem}
                ListEmptyComponent={
                    <View className="min-h-[400px] flex-1 items-center justify-center">
                        {!loading ? (
                            <View className="items-center flex-1">
                                <MaterialCommunityIcons
                                    name="playlist-remove"
                                    size={42}
                                    color={colors.white}
                                />

                                <Text className="text-xl text-white font-title">
                                    Nenhuma imagem encontrada
                                </Text>
                            </View>
                        ) : (
                            <Loading size="large" />
                        )}
                    </View>
                }
                contentContainerClassName="gap-2 "
                contentContainerStyle={{
                    width: viewWidth,
                }}
                onRefresh={handleRefresh}
                refreshing={loading}
            />
        </View>
    )
}
