import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Stack, router, useLocalSearchParams } from 'expo-router'
import React, { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

import { ScannedImagesList } from '@/components/travel/list'
import { ReceiptStepModal } from '@/components/travel/receipt-step-modal'
import { Button } from '@/components/ui/button'
import { SafeScreen } from '@/components/ui/safe-screen'
import { useTravelImagesController } from '@/controllers/travel/use-travel-images-controller'
import { colors } from '@/styles/colors'
import clsx from 'clsx'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { ReceiptImageList } from '@/components/receipts/receipt-image-list'
import { MenuHeader } from '@/components/ui/menu-header'
import { useTravelDetailController } from '@/controllers/travel/use-travel-detail-controller'
import { Camera } from 'react-native-vision-camera'
import { Dimensions } from 'react-native'
import { useTaskChecklistImagesController } from '@/controllers/tasks-checklist/use-task-checklist-images-controller'
import { Screen } from '@/components/ui/screen'
import { SafeScreenY } from '@/components/ui/safe-screen-y'

// const options: Option[] = [{ value: '', label: '' }]

export default function Images() {
    const [stretchFix, setStretchFix] = useState(0)
    const { image }: any = useLocalSearchParams()
    const taskChecklist = JSON.parse(image)

    const {
        images,
        hasPermission,
        device,
        camera,
        openGallery,
        takePicture,
        isPictureTaken,
        setIsPictureTaken,
        active,
        setActive,
        sendImages,
        isOpenCamera,
        setIsOpenCamera,
        isPendingSendReceipt,
        isPendingInsertAllTaskChecklistImage,
    } = useTaskChecklistImagesController(taskChecklist)

    const imagesData = JSON.parse(images)

    if (isOpenCamera) {
        return (
            <SafeScreenY>
                {!hasPermission ? (
                    <View className="items-center justify-center h-full gap-8 m-4">
                        <MaterialCommunityIcons
                            name="camera-off"
                            size={42}
                            color={colors.white}
                        />

                        <Text className="text-xl text-white font-title">
                            Não foi permitido o uso da câmera, por gentileza
                            tente novamente
                        </Text>

                        <TouchableOpacity
                            className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 rounded-full bg-slate-100"
                            onPress={() => {
                                setStretchFix(0)
                                setActive(false)
                                setIsOpenCamera(false)
                                setIsPictureTaken(false)
                            }}
                        >
                            <MaterialCommunityIcons
                                name="arrow-left"
                                size={20}
                            />
                        </TouchableOpacity>

                        <Button
                            title="Permitir o uso da câmera"
                            className="bg-green-600"
                            onPress={async () => {
                                await Camera.requestCameraPermission()
                            }}
                        />
                    </View>
                ) : device && hasPermission ? (
                    <View
                        className="items-center justify-end h-full min-w-full"
                        // style={StyleSheet.absoluteFillObject}
                    >
                        <Camera
                            ref={camera}
                            photo={true}
                            isActive={active}
                            device={device}
                            style={{
                                ...StyleSheet.absoluteFillObject,
                                width:
                                    Dimensions.get('screen').width -
                                    1 +
                                    stretchFix,
                            }}
                            onInitialized={() => setStretchFix(1)}
                        />
                        {isPictureTaken ? (
                            <TouchableOpacity
                                className="p-4"
                                onPress={() => {
                                    setStretchFix(0)
                                    setActive(false)
                                    setIsOpenCamera(false)
                                    setIsPictureTaken(false)
                                }}
                            >
                                <View className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full opacity-80">
                                    <MaterialCommunityIcons
                                        name="check"
                                        size={30}
                                        color={colors.white}
                                    />
                                </View>
                            </TouchableOpacity>
                        ) : !isPictureTaken ? (
                            <TouchableOpacity
                                onPress={() => {
                                    setActive(false)
                                    takePicture(
                                        taskChecklist.noosmov.toString()
                                    )
                                }}
                            >
                                <View className="items-center justify-center w-20 h-20 mb-8 bg-red-600 rounded-full opacity-80">
                                    <MaterialCommunityIcons
                                        name="camera"
                                        size={30}
                                        color={colors.white}
                                    />
                                </View>
                            </TouchableOpacity>
                        ) : null}
                    </View>
                ) : (
                    <View className="items-center justify-center">
                        <Text className="font-bold text-white">
                            Não foi possível encontrar a Câmera, tente novamente
                        </Text>
                    </View>
                )}
            </SafeScreenY>
        )
    }

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Checklist N.º ${taskChecklist.sequencia}`,
                }}
            />

            <Screen>
                <View className="justify-end flex-1 gap-4">
                    <View className="flex-1">
                        <ReceiptImageList
                            images={imagesData}
                            // receipt={_receipt}
                        />
                    </View>

                    <View className="flex-row items-end justify-between flex-1 gap-2 ">
                        <Button
                            title="Câmera"
                            icon="camera-outline"
                            className={clsx(
                                'bg-blue-700 flex-col flex-1 h-24',
                                {
                                    'opacity-40':
                                        isPendingInsertAllTaskChecklistImage ||
                                        isPendingSendReceipt,
                                }
                            )}
                            onPress={
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                                    ? undefined
                                    : () => {
                                          setIsOpenCamera(true)
                                          setActive(true)
                                          //   console.log('setIsOpenCamera')
                                      }
                            }
                            isLoading={
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                            }
                            disabled={
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                            }
                        />

                        <Button
                            title="Galeria"
                            icon="image-outline"
                            className={clsx(
                                'bg-orange-600 flex-col flex-1 h-24',
                                {
                                    'opacity-40':
                                        isPendingInsertAllTaskChecklistImage ||
                                        isPendingSendReceipt,
                                }
                            )}
                            onPress={
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                                    ? undefined
                                    : () => {
                                          openGallery(
                                              taskChecklist.noosmov.toString()
                                          )
                                          console.log('openGallery')
                                      }
                            }
                            isLoading={
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                            }
                            disabled={
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                            }
                        />

                        <Button
                            title="Enviar"
                            icon="send-outline"
                            isLoading={
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                            }
                            className={clsx(
                                'bg-green-600 flex-col flex-1 h-24',
                                {
                                    'opacity-40':
                                        imagesData.length === 0 ||
                                        isPendingInsertAllTaskChecklistImage ||
                                        isPendingSendReceipt,
                                }
                            )}
                            onPress={
                                imagesData.length === 0 ||
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                                    ? undefined
                                    : () => {
                                          sendImages()
                                      }
                            }
                            disabled={
                                imagesData.length === 0 ||
                                isPendingInsertAllTaskChecklistImage ||
                                isPendingSendReceipt
                            }
                        />
                    </View>
                </View>

                {/* <ReceiptStepModal
                receiver={receiver}
                onChangeReceiver={(value) => setReceiver(value)}
                sendReceipt={sendReceipts}
                isReceiptStepVisible={isSendImageVisible}
                handleIsReceiptStepVisible={setIsSendImageVisible}
            /> */}
            </Screen>
        </>
    )
}
