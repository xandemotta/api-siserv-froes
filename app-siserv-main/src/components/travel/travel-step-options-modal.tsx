import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Modal, Pressable, TouchableOpacity, View } from 'react-native'

import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { colors } from '@/styles/colors'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import clsx from 'clsx'

interface Props {
    isTravelStepOptionsModalVisible: boolean
    handleIsTravelStepOptionsModalVisible: (value: boolean) => void
    handleStepActive: boolean
    setIsCancelStepVisible: (value: boolean) => void
    setIsRedeliveryStepVisible: (value: boolean) => void
    setIsOccurrenceStepVisible: (value: boolean) => void
    // setIsReceiptStepVisible: (value: boolean) => void
    // sendReceipt: () => void
}

export function TravelStepOptionsModal({
    isTravelStepOptionsModalVisible,
    handleIsTravelStepOptionsModalVisible,
    handleStepActive,
    setIsCancelStepVisible,
    setIsRedeliveryStepVisible,
    setIsOccurrenceStepVisible,
    // setIsReceiptStepVisible,
    // sendReceipt,
}: Props) {
    const {
        isCancelStepVisible,
        isRedeliveryStepVisible,
        isOccurrenceStepVisible,
        isReceiptStepVisible,
    } = useTravelController()

    return (
        <Modal
            animationType="fade"
            transparent
            visible={isTravelStepOptionsModalVisible}
            onRequestClose={() => {
                handleIsTravelStepOptionsModalVisible(
                    !isTravelStepOptionsModalVisible
                )
                // //
            }}
        >
            <View className="items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View>
                        <View className="flex-row items-center justify-between">
                            <Card.Title>Opções extras da etapa</Card.Title>

                            <TouchableOpacity
                                onPress={() => {
                                    handleIsTravelStepOptionsModalVisible(false)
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
                            Visualize abaixo algumas opções sobre a etapa
                        </Card.Subtitle>
                    </View>

                    <View className="justify-between gap-4">
                        <Button
                            icon="cancel"
                            title="Cancelar etapa"
                            className={clsx({
                                'bg-red-700 ': handleStepActive,
                                'bg-red-700 opacity-50': !handleStepActive,
                            })}
                            disabled={!handleStepActive}
                            onPress={() => {
                                setIsCancelStepVisible(!isCancelStepVisible)
                                handleIsTravelStepOptionsModalVisible(
                                    !isTravelStepOptionsModalVisible
                                )
                                // //
                            }}
                        />

                        <Button
                            icon="horizontal-rotate-counterclockwise"
                            title="Enviar para reentrega"
                            className={clsx({
                                'bg-blue-700 ': handleStepActive,
                                'bg-blue-700 opacity-50': !handleStepActive,
                            })}
                            disabled={!handleStepActive}
                            onPress={
                                handleStepActive
                                    ? () => {
                                          setIsRedeliveryStepVisible(
                                              !isRedeliveryStepVisible
                                          )
                                          handleIsTravelStepOptionsModalVisible(
                                              !isTravelStepOptionsModalVisible
                                          )
                                          //   //
                                      }
                                    : undefined
                            }
                        />

                        <Button
                            icon="bullhorn-outline"
                            title="Informar ocorrência"
                            className={clsx({
                                'bg-orange-600 ': handleStepActive,
                                'bg-orange-600 opacity-50': !handleStepActive,
                            })}
                            disabled={!handleStepActive}
                            onPress={
                                handleStepActive
                                    ? () => {
                                          setIsOccurrenceStepVisible(
                                              !isOccurrenceStepVisible
                                          )
                                          handleIsTravelStepOptionsModalVisible(
                                              !isTravelStepOptionsModalVisible
                                          )
                                          //   //
                                      }
                                    : undefined
                            }
                        />

                        {/* <Button
                            icon="cash-refund"
                            title="Informar despesa"
                            className="bg-green-700 "
                        /> */}

                        {/* <Button
                            icon="camera"
                            title="Enviar imagens"
                            className={clsx({
                                'bg-zinc-700 ': handleStepActive,
                                'bg-zinc-700 opacity-50': !handleStepActive,
                            })}
                            disabled={!handleStepActive}
                            onPress={
                                handleStepActive
                                    ? () => {
                                          console.log(handleStepActive)
                                          sendReceipt()
                                          handleIsTravelStepOptionsModalVisible(
                                              !isTravelStepOptionsModalVisible
                                          )
                                      }
                                    : undefined
                            }
                        /> */}
                    </View>
                </View>
            </View>
        </Modal>
    )
}
