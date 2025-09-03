import { ITravel, ITravelStep } from '@/types/entities/travel'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, TouchableOpacity, View } from 'react-native'
import { TravelImagesList } from './travel-images-list'
import { Card } from '../ui/card'
import { Pressable } from 'react-native'
import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import clsx from 'clsx'

interface Props {
    step: ITravelStep
    travel: ITravel
    images: any[]
    loading: boolean
    disabled: boolean
    sendReceipts: () => any
    handleRefresh: () => any
    isTravelReceiptsModalVisible: boolean
    handleIsTravelReceiptsModalVisible: (value: boolean) => void
}

export function TravelReceiptsModal({
    step,
    travel,
    images,
    loading,
    disabled,
    sendReceipts,
    handleRefresh,
    isTravelReceiptsModalVisible,
    handleIsTravelReceiptsModalVisible,
}: Props) {
    const sortedImages = images.filter(
        (image: any) => image.itemetapa === step.item
    )
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isTravelReceiptsModalVisible}
            onRequestClose={() => {
                handleIsTravelReceiptsModalVisible(
                    !isTravelReceiptsModalVisible
                )
            }}
        >
            <View className="items-center justify-center flex-1 bg-zinc-950/40 ">
                <View className="w-full gap-6 p-4 m-4 shadow-lg h-1/2 bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>Imagens da etapa</Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsTravelReceiptsModalVisible(false)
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

                        <Card.Subtitle>
                            Visualize abaixo as imagens dessa etapa
                        </Card.Subtitle>
                    </View>
                    <View className="flex-1 ">
                        <TravelImagesList
                            step={step}
                            images={sortedImages}
                            travel={travel}
                            loading={loading}
                            handleRefresh={handleRefresh}
                        />
                    </View>
                    <Button
                        icon="camera"
                        title="Enviar imagens"
                        className={clsx('bg-green-700 ', {
                            'opacity-40': disabled,
                        })}
                        disabled={disabled}
                        isLoading={loading}
                        onPress={sendReceipts}
                    />
                </View>
            </View>
        </Modal>
    )
}
