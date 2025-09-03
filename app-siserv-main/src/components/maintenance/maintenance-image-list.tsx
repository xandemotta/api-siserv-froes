import { Dimensions, FlatList, Text, View } from 'react-native'

import { EmptyList } from '../ui/empty-list'
import { MaintenanceImageItem } from './maintenance-image-item'
import { useMaintenanceImagesController } from '@/controllers/maintenances/use-maintenance-images-controller'
import { colors } from '@/styles/colors'
import { Loading } from '../ui/loading'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCallback, useState } from 'react'
import { IMaintenance } from '@/types/entities/maintenance'

export const MaintenanceImagesList = ({
    images,
    loading,
    maintenance,
    deleteImage,
    handleRefresh,
}: any) => {
    const [viewWidth, setViewWidth] = useState(null)
    const { bottom } = useSafeAreaInsets()
    const numColumns = 3

    const renderItem = useCallback(
        ({ item }: { item: IMaintenance }) => {
            if (item?.nosolicmanut === maintenance?.nosolicmanut) {
                return (
                    <MaintenanceImageItem
                        item={item}
                        deleteImage={deleteImage}
                        numColumns={numColumns}
                        isLoading={loading}
                    />
                )
            }

            if (!maintenance && !item?.nosolicmanut) {
                return (
                    <MaintenanceImageItem
                        item={item}
                        deleteImage={deleteImage}
                        numColumns={numColumns}
                        isLoading={loading}
                    />
                )
            }
            return null
        },
        [images, handleRefresh, maintenance]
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
                    <View className="items-center justify-center flex-1">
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
