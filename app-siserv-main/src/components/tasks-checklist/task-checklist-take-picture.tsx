import { MaterialCommunityIcons } from '@expo/vector-icons'
import { SafeScreen } from '../ui/safe-screen'
import { colors } from '@/styles/colors'
import { Dimensions, View } from 'react-native'
import { Text } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { Button } from '../ui/button'
import { Camera } from 'react-native-vision-camera'
import { StyleSheet } from 'react-native'
import { useTaskChecklistTakePicture } from '@/controllers/tasks-checklist/use-task-checklist-take-picture'
import { useState } from 'react'
import { SafeScreenY } from '../ui/safe-screen-y'

export default function TaskCheckListTakePicture(
    noosmov: number,
    nochecklistwms: number
) {
    const [stretchFix, setStretchFix] = useState(0)
    const {
        device,
        camera,
        takePicture,
        hasPermission,

        isImageModalVisible,
        setIsImageModalVisible,
        isPictureTaken,
        setIsPictureTaken,
        isOpenCamera,
        setIsOpenCamera,
        active,
        setActive,
        disable,
        setDisable,
        isSending,
        setIsSending,
        isPendingSendReceipt,
        setIsPendingSendReceipt,
        isOptionsModalVisible,
        setIsOptionsModalVisible,
    } = useTaskChecklistTakePicture()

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
                        Não foi permitido o uso da câmera, por gentileza tente
                        novamente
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
                        <MaterialCommunityIcons name="arrow-left" size={20} />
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
                        // codeScanner={scanned ? undefined : codeScanner}
                        // codeScanner={codeScanner}
                        style={{
                            ...StyleSheet.absoluteFillObject,
                            width:
                                Dimensions.get('screen').width - 1 + stretchFix,
                        }}
                        onInitialized={() => setStretchFix(1)}
                    />
                    <TouchableOpacity
                        className="absolute top-0 left-0 items-center justify-center w-12 h-12 p-2 m-4 rounded-full bg-slate-100"
                        onPress={() => {
                            setStretchFix(0)
                            setActive(false)
                            setIsOpenCamera(false)
                        }}
                    >
                        <MaterialCommunityIcons name="arrow-left" size={20} />
                    </TouchableOpacity>
                    {isPictureTaken ? (
                        <TouchableOpacity
                            className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full"
                            onPress={() => {
                                setStretchFix(0)
                                setActive(false)
                                setIsOpenCamera(false)
                                setIsPictureTaken(false)
                            }}
                        >
                            <MaterialCommunityIcons
                                name="check"
                                size={30}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            className="items-center justify-center w-20 h-20 mb-8 bg-red-600 rounded-full"
                            onPress={() => {
                                setActive(false)
                                takePicture()
                            }}
                        >
                            <MaterialCommunityIcons
                                name="camera"
                                size={30}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    )}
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
