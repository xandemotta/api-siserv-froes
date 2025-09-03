import { FlatList, Text, View } from 'react-native'

import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useCallback, useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Loading } from '../ui/loading'
import { ReceiptImageItem } from './receipt-image-item'

export const ReceiptImageList = ({
    images,
    loading,
    data,
    deleteImage,
    handleRefresh,
}: any) => {
    const [viewWidth, setViewWidth] = useState(null)
    const { bottom } = useSafeAreaInsets()
    const numColumns = 3

    const renderItem = useCallback(
        ({ item }: { item: any }) => {
            if (item?.nosolicmanut === data?.nosolicmanut) {
                return (
                    <ReceiptImageItem
                        item={item}
                        deleteImage={deleteImage}
                        numColumns={numColumns}
                        isLoading={loading}
                    />
                )
            }

            if (!data && !item?.nosolicmanut) {
                return (
                    <ReceiptImageItem
                        item={item}
                        deleteImage={deleteImage}
                        numColumns={numColumns}
                        isLoading={loading}
                    />
                )
            }
            return null
        },
        [images, handleRefresh, data]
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
                    <View className="items-center justify-center flex-1 min-h-56">
                        {!loading ? (
                            <View className="items-center">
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
