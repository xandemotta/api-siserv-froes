import { FlatList, Text, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Loading } from '../ui/loading'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useCallback, useState } from 'react'
import { ITask, ITaskChecklistItem } from '@/types/entities/tasks'
import { TaskChecklistImageItem } from './task-checklist-image-item'
import { TaskChecklistsItem } from './task-checklists-item'

export const TaskChecklists = ({
    data,
    images,
    loading,
    loadingImages,
    task,
    insertImage,
    deleteImage,
    handleRefresh,
    handleRefreshImages,
    handleIsImageModalVisible,
}: any) => {
    const [viewWidth, setViewWidth] = useState(null)
    const { bottom } = useSafeAreaInsets()

    const renderItem = useCallback(
        ({ item }: { item: ITaskChecklistItem }) => {
            return (
                <TaskChecklistsItem
                    item={item}
                    task={task}
                    images={images}
                    isLoading={loadingImages || loading}
                    insertImage={insertImage}
                    deleteImage={deleteImage}
                    handleRefreshImages={handleRefreshImages}
                    handleIsImageModalVisible={handleIsImageModalVisible}
                />
            )
        },
        [data, handleRefresh, task]
    )

    const keyExtractor = (item: any) => item.nochecklistwms

    return (
        <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
            <FlatList
                data={data}
                keyExtractor={keyExtractor}
                showsVerticalScrollIndicator={false}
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

                                <Text className="text-xl text-center text-white font-title">
                                    Nenhuma sequencia do checklist encontrada
                                </Text>
                            </View>
                        ) : (
                            // <Loading size="large" />
                            <></>
                        )}
                    </View>
                }
                contentContainerClassName="gap-2 "
                onRefresh={handleRefresh}
                refreshing={loading}
            />
        </View>
    )
}
