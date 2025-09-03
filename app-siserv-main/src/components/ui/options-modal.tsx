import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
    FlatList,
    Modal,
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { colors } from '@/styles/colors'
import { Button } from './button'
import { Card } from './card'
import clsx from 'clsx'
import { Dispatch, SetStateAction, useState } from 'react'
import { Input } from './input'
import { EmptyList } from './empty-list'

interface Props {
    options: () => string[]
    numColumns?: number
    maxHeight?: boolean
    setOptions?: (option: string) => string | undefined
    deleteOption?: (option: string) => string | undefined
    setSelectedOption: (option: string) => void
    isOptionsModalVisible: boolean
    handleOptionsModalVisible: (value: boolean) => void
}

export function OptionsModal({
    options,
    numColumns,
    maxHeight,
    setOptions,
    deleteOption,
    setSelectedOption,
    isOptionsModalVisible,
    handleOptionsModalVisible,
}: Props) {
    const [viewWidth, setViewWidth] = useState(null)
    const numberOfColumns = numColumns > 0 ? numColumns : 1

    const renderItem = ({ item }: any) => {
        return (
            <TouchableOpacity
                className="items-center py-2 rounded-md bg-zinc-700"
                style={{
                    flex: 1 / numberOfColumns,
                }}
                onPress={() => {
                    setSelectedOption(item)
                    if (setOptions) {
                        setOptions(item)
                    }
                    handleOptionsModalVisible(false)
                    console.log(item)
                }}
            >
                <Text className="text-base text-white font-title">{item}</Text>

                {deleteOption ? (
                    <TouchableOpacity
                        onPress={() => {
                            deleteOption(item)
                        }}
                    >
                        <MaterialCommunityIcons
                            name="trash-can"
                            size={22}
                            color={colors.danger}
                        />
                    </TouchableOpacity>
                ) : (
                    <></>
                )}
            </TouchableOpacity>
        )
    }
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isOptionsModalVisible}
            onRequestClose={() => {
                handleOptionsModalVisible(!isOptionsModalVisible)
                // //
            }}
        >
            <View className="items-center justify-center flex-1 m-4 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Escolha uma opção</Card.Title>

                        <TouchableOpacity
                            onPress={() => {
                                handleOptionsModalVisible(false)
                                // //
                            }}
                        >
                            <MaterialCommunityIcons
                                name="close"
                                size={22}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>
                    <View
                        className={clsx('', { 'max-h-36': !maxHeight })}
                        onLayout={(event: any) => {
                            const { width } = event.nativeEvent.layout
                            setViewWidth(width)
                        }}
                    >
                        <FlatList
                            data={options()}
                            renderItem={renderItem}
                            contentContainerClassName="gap-2"
                            ListEmptyComponent={() => (
                                <View className="items-center opacity-50">
                                    <MaterialCommunityIcons
                                        name="playlist-remove"
                                        size={42}
                                        color={colors.white}
                                    />

                                    <Text className="text-base text-white font-title">
                                        Nenhuma opção encontrada
                                    </Text>
                                </View>
                            )}
                            numColumns={numberOfColumns}
                            contentContainerStyle={{
                                width: viewWidth,
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
