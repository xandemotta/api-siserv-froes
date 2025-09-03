import { showErrorMessage } from '@/lib/toast/toasts'
import { formatDateISO } from '@/utils/formatters/format-date'
import delay from '@/utils/helpers/delay'
import * as ImagePicker from 'expo-image-picker'
import React, {
    createContext,
    Dispatch,
    SetStateAction,
    useContext,
    useRef,
    useState,
} from 'react'
import { Alert } from 'react-native'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
} from 'react-native-vision-camera'

interface ImageCameraContextType {
    isOpenCamera: boolean
    setIsOpenCamera: Dispatch<SetStateAction<boolean>>

    hasPermission: boolean

    isPictureTaken: boolean
    setIsPictureTaken: Dispatch<SetStateAction<boolean>>

    active: boolean
    setActive: Dispatch<SetStateAction<boolean>>

    isSending: boolean
    setIsSending: Dispatch<SetStateAction<boolean>>

    stretchFix: number
    setStretchFix: Dispatch<SetStateAction<number>>

    isRefreshingImages: boolean
    setIsRefreshingImages: Dispatch<SetStateAction<boolean>>

    isImageModalVisible: boolean
    setIsImageModalVisible: Dispatch<SetStateAction<boolean>>

    camera: React.RefObject<Camera>
    device: any
    requestPermission: () => Promise<ImagePicker.MediaLibraryPermissionResponse>
    status: ImagePicker.MediaLibraryPermissionResponse

    takePicture: (key?: string) => Promise<any>
    openCamera: () => Promise<any>
    openGallery: () => Promise<any>

    saveImage: (image: any) => void
    savedImage: any
    setSavedImage: Dispatch<SetStateAction<any>>
}

const ImageCamera = createContext<ImageCameraContextType | undefined>(undefined)

const useImageCamera = () => {
    const context = useContext(ImageCamera)
    if (!context)
        throw new Error(
            'useImageCamera deve ser usado dentro de um ImageCameraProvider'
        )
    return context
}

const ImageCameraProvider = ({ children }: { children: React.ReactNode }) => {
    const { hasPermission } = useCameraPermission()
    const camera = useRef<Camera>(null)
    const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions()

    const [stretchFix, setStretchFix] = useState(0)
    const [isRefreshingImages, setIsRefreshingImages] = useState(false)
    const [isImageModalVisible, setIsImageModalVisible] = useState(false)

    const [isPictureTaken, setIsPictureTaken] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [active, setActive] = useState(false)
    const [isSending, setIsSending] = useState(false)
    const [savedImage, setSavedImage] = useState(null)

    const device = useCameraDevice('back')

    const saveImage = async (image: any) => {
        console.log(image)
    }

    const takePicture = async () => {
        try {
            if (camera && camera.current && isOpenCamera && hasPermission) {
                const photo = await camera.current.takePhoto()

                let date = formatDateISO(new Date())
                    .toString()
                    .replace(/\D/g, '')
                let idRandom = (
                    Math.floor(Math.random() * 9000) + 1000
                ).toString()
                let id = idRandom + date
                const savedPhoto = {
                    id,
                    // key: key,
                    uri: 'file://' + photo.path,
                    scanning: false,
                    scanned: false,
                    sending: false,
                    sent: false,
                    error: false,
                }

                setIsPictureTaken(true)
                return savedPhoto
            }
            console.log({
                camera: camera,
                current: camera.current,
                isOpenCamera,
                hasPermission,
            })
            setIsPictureTaken(false)
            showErrorMessage(
                'Falha ao capturar imagem.',
                'Por gentileza reinicie o app ou tente novamente.'
            )
            return null
        } catch (error) {
            console.log(error)
            setIsPictureTaken(false)
            showErrorMessage(
                'Falha ao capturar imagem.',
                'Por gentileza reinicie o app ou tente novamente.'
            )
            return null
        }
    }

    const openCamera = async () => {
        setIsOpenCamera(true)
        await delay(400)
        setActive(true)
    }

    const openGallery = async () => {
        try {
            if (status?.granted !== true) {
                await requestPermission()
            }

            let result

            try {
                result = await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: ImagePicker.MediaTypeOptions.Images,
                    allowsEditing: true,
                    allowsMultipleSelection: false,
                    aspect: [4, 3],
                    quality: 1,
                })
            } catch (error: any) {
                Alert.alert(
                    'Erro',
                    `Falha ao selecionar imagem, por gentileza tente novamente ou reinicie ao aplicativo.`
                )
                return
            }

            if (
                result &&
                !result.canceled &&
                result.assets &&
                result.assets.length > 0
            ) {
                const galleryImages = await Promise.all(
                    result.assets.map(async (image) => {
                        let date = formatDateISO(new Date())
                            .toString()
                            .replace(/\D/g, '')
                        let idRandom = (
                            Math.floor(Math.random() * 9000) + 1000
                        ).toString()
                        let id = idRandom + date
                        return {
                            id,
                            // key: key,
                            uri: image.uri,
                            scanning: false,
                            scanned: false,
                            sending: false,
                            sent: false,
                            error: false,
                        }
                    })
                )

                setSavedImage(galleryImages[0])
                saveImage(galleryImages[0])
                return galleryImages[0]
            }
        } catch (error) {
            Alert.alert('Erro', `Erro ao escolher uma imagem. ${error}`)
        }
    }

    return (
        <ImageCamera.Provider
            value={{
                isOpenCamera,
                setIsOpenCamera,
                hasPermission,
                isPictureTaken,
                setIsPictureTaken,
                active,
                setActive,
                isSending,
                setIsSending,
                stretchFix,
                setStretchFix,
                isRefreshingImages,
                setIsRefreshingImages,
                isImageModalVisible,
                setIsImageModalVisible,
                camera,
                device,
                requestPermission,
                status,
                takePicture,
                openGallery,
                openCamera,
                saveImage,
                savedImage,
                setSavedImage,
            }}
        >
            {children}
        </ImageCamera.Provider>
    )
}

export { ImageCameraProvider, useImageCamera }
