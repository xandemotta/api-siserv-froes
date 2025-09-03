import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { ISeparation } from '@/types/entities/separations'

interface Props {
    action: string
    iconName: string
    buttonClassName: string
    buttonTitle: string
    handleConfirm: (any?: any) => any
    isConfirmVisible: boolean
    handleIsConfirmVisible: (value: boolean) => void
    isLoading: boolean
}

export default function ConfirmModal({
    action,
    iconName,
    buttonTitle,
    buttonClassName,
    handleConfirm,
    isConfirmVisible,
    handleIsConfirmVisible,
    isLoading,
}: Props) {
    const handlePress = () => {
        handleConfirm()
        handleIsConfirmVisible(false)
    }
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isConfirmVisible}
            onRequestClose={() => {
                handleIsConfirmVisible(!isConfirmVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between ">
                            <Card.Title>{action}</Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsConfirmVisible(false)
                                    //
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
                            Deseja mesmo realizar a operação?
                        </Card.Subtitle>
                    </View>

                    <View className="flex-row items-center justify-between">
                        <Button
                            icon="chevron-left"
                            title="Voltar"
                            className="w-5/12 bg-zinc-700"
                            isLoading={isLoading}
                            onPress={() => {
                                handleIsConfirmVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon={iconName}
                            title={buttonTitle}
                            className={buttonClassName}
                            isLoading={isLoading}
                            onPress={handlePress}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
