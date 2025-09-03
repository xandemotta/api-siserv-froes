import { useImageCamera } from '@/contexts/image-camera-context'
import { colors } from '@/styles/colors'
import delay from '@/utils/helpers/delay'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'
import { Camera } from 'react-native-vision-camera'
import { Button } from '../ui/button'

export default function ImageCamera() {
    const {
        hasPermission,
        stretchFix,
        setStretchFix,
        active,
        setActive,
        setIsOpenCamera,
        setIsPictureTaken,
        camera,
        device,
        takePicture,
        isPictureTaken,
        saveImage,
        savedImage,
        setSavedImage,
    } = useImageCamera()

    const handleTakePicture = async () => {
        const savedPhoto = await takePicture()
        setActive(false)
        setSavedImage(savedPhoto)
    }

    const handleCloseCamera = async () => {
        setStretchFix(0)
        setActive(false)
        await delay(400)
        setIsOpenCamera(false)
        setIsPictureTaken(false)
    }

    const handleSaveAndCloseCamera = async () => {
        await handleCloseCamera()
        saveImage(savedImage)
    }

    return (
        <View>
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
                        className="absolute top-0 right-0 items-center justify-center w-12 h-12 p-2 rounded-full bg-slate-100"
                        onPress={handleCloseCamera}
                    >
                        <MaterialCommunityIcons name="close" size={20} />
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
                                Dimensions.get('screen').width - 1 + stretchFix,
                        }}
                        onInitialized={() => setStretchFix(1)}
                        onError={(error) => console.log(error)}
                    />
                    <TouchableOpacity
                        className="absolute top-0 right-0 items-center justify-center w-12 h-12 p-2 m-4 rounded-full bg-slate-100"
                        onPress={handleCloseCamera}
                    >
                        <MaterialCommunityIcons name="close" size={20} />
                    </TouchableOpacity>
                    {isPictureTaken ? (
                        <TouchableOpacity
                            className="items-center justify-center w-20 h-20 mb-8 bg-green-600 rounded-full"
                            onPress={handleSaveAndCloseCamera}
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
                            onPress={handleTakePicture}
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
        </View>
    )
}
