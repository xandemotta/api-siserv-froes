import { FlatList, Text, View } from 'react-native'
import { colors } from '@/styles/colors'
import { Loading } from '../ui/loading'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCallback, useState } from 'react'
import { ITask, ITaskChecklistImage } from '@/types/entities/tasks'
import { TaskChecklistImageItem } from './task-checklist-image-item'

export const TaskChecklistImagesList = ({
    images,
    checklist,
    loading,
    task,
    deleteImage,
    handleRefresh,
    handleIsImageModalVisible,
}: any) => {
    const [viewWidth, setViewWidth] = useState(null)
    const { bottom } = useSafeAreaInsets()
    const numColumns = 3

    const renderItem = useCallback(
        ({ item }: { item: ITaskChecklistImage }) => {
            if (item?.nochecklistwms === checklist?.nochecklistwms) {
                return (
                    <TaskChecklistImageItem
                        item={item}
                        deleteImage={deleteImage}
                        numColumns={numColumns}
                        isLoading={loading}
                        handleIsImageModalVisible={handleIsImageModalVisible}
                    />
                )
            }

            return null
        },
        [images, handleRefresh, task]
    )

    const keyExtractor = (item: any) => item.item

    return (
        <View
            className={`flex-1 items-center mb-[${bottom}px] `}
            onLayout={(event: any) => {
                const { width } = event.nativeEvent.layout
                setViewWidth(width)
            }}
        >
            <FlatList
                data={images}
                keyExtractor={keyExtractor}
                showsVerticalScrollIndicator={false}
                // numColumns={numColumns}
                horizontal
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
                            // <Loading size="large" />
                            <></>
                        )}
                    </View>
                }
                // contentContainerClassName="gap-2 "
                contentContainerStyle={{
                    minWidth: '100%',
                    // width: viewWidth,
                }}
                // onRefresh={handleRefresh}
                // refreshing={loading}
            />
        </View>
    )
}
