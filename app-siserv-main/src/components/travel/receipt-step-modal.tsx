import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { Input } from '../ui/input'

interface Props {
    receiver: string
    sendReceipt: () => void
    onChangeReceiver: (value: string) => void

    //
    isReceiptStepVisible: boolean
    handleIsReceiptStepVisible: (value: boolean) => void
}

export function ReceiptStepModal({
    receiver,
    sendReceipt,
    onChangeReceiver,
    //
    isReceiptStepVisible,
    handleIsReceiptStepVisible,
}: Props) {
    return (
        <Modal
            animationType="fade"
            transparent
            visible={isReceiptStepVisible}
            onRequestClose={() => {
                handleIsReceiptStepVisible(!isReceiptStepVisible)
                //
            }}
        >
            <View className="z-50 items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>
                                Deseja enviar um comprovante?
                            </Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsReceiptStepVisible(false)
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
                    </View>

                    <View className="gap-1">
                        <Card.Subtitle>
                            Para enviar o comprovante é necessário um recebedor:
                        </Card.Subtitle>

                        <Input>
                            <Input.Field
                                onChangeText={(value) =>
                                    onChangeReceiver(value)
                                }
                                placeholder="Digite o recebedor aqui..."
                            />
                        </Input>
                    </View>

                    <View className="flex-row items-center justify-between">
                        <Button
                            icon="chevron-left"
                            title="Voltar"
                            className="w-5/12 bg-zinc-700"
                            onPress={() => {
                                handleIsReceiptStepVisible(false)
                                //
                            }}
                        />

                        <Card.Subtitle>ou</Card.Subtitle>

                        <Button
                            icon="send-outline"
                            title="OK"
                            className="w-5/12 bg-green-600"
                            isDisabled={receiver.length < 4}
                            onPress={() => {
                                sendReceipt()
                                handleIsReceiptStepVisible(false)
                                //
                            }}
                        />
                    </View>
                </View>
            </View>
        </Modal>
    )
}
