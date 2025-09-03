import { showErrorMessage, showSuccessMessage } from '@/lib/toast/toasts'
import { formatDateISO } from '@/utils/formatters/format-date'
import { useRef, useState } from 'react'
import {
    Camera,
    TakePhotoOptions,
    useCameraDevice,
    useCameraPermission,
} from 'react-native-vision-camera'

import { useTaskChecklistController } from './use-task-checklist-controller'
import { ITaskChecklistImage } from '@/types/entities/tasks'
import { useImages } from '@/hooks/use-images'

export function useTaskChecklistTakePicture() {
    const { hasPermission, requestPermission } = useCameraPermission()
    const camera = useRef<Camera>(null)
    const [isImageModalVisible, setIsImageModalVisible] = useState(false)

    const [isPictureTaken, setIsPictureTaken] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [active, setActive] = useState(false)

    const [disable, setDisable] = useState(false)
    const [isSending, setIsSending] = useState(false)

    const [images, setImages] = useImages()

    const [isPendingSendReceipt, setIsPendingSendReceipt] = useState(false)
    const [isOptionsModalVisible, setIsOptionsModalVisible] = useState(false)
    const [savedPhoto, setSavedPhoto] = useState('')

    const device = useCameraDevice('back')

    const {
        insertTaskChecklistImageAsync,
        isErrorInsertTaskChecklistImage,
        isPendingInsertTaskChecklistImage,
    } = useTaskChecklistController()

    const getMMKV_images = () => {
        let imagesString = images
        let imagesData = JSON.parse(imagesString)
        return imagesData
    }

    const setMMKV_images = (data: any) => {
        let updatedImages = JSON.stringify(data)
        setImages(updatedImages)
    }

    async function takePicture(key?: number) {
        if (camera && camera.current && hasPermission) {
            try {
                const options: TakePhotoOptions = {
                    enableShutterSound: false,
                }
                const photo = await camera.current.takePhoto(options)

                let date = formatDateISO(new Date())
                    .toString()
                    .replace(/\D/g, '')
                let idRandom = (
                    Math.floor(Math.random() * 9000) + 1000
                ).toString()
                let id = `${key}` + idRandom + date
                const savedPhoto = {
                    id,
                    key: key,
                    uri: 'file://' + photo.path,
                    scanning: false,
                    scanned: false,
                    sending: false,
                    sent: false,
                    error: false,
                }

                setIsPictureTaken(true)
                // const existingImages = getMMKV_images()
                // existingImages.push(savedPhoto)
                // setMMKV_images(existingImages)

                // setSavedPhoto(saved)

                // console.log({ saved })

                setIsPictureTaken(true)

                return savedPhoto.uri
            } catch (error) {
                setIsPictureTaken(false)
                // showErrorMessage(
                //     'Falha ao capturar imagem.',
                //     'Por gentileza reinicie o app ou tente novamente.'
                // )
                return
            }
        }
        setIsPictureTaken(false)
        // showErrorMessage(
        //     'Falha ao capturar imagem.',
        //     'Por gentileza reinicie o app ou tente novamente.'
        // )
        return
    }

    const uploadImage = async (fileLocation: string) => {
        try {
            const mimeTypes: { [key: string]: string } = {
                txt: 'text/plain',
                jpg: 'image/jpeg',
                jpeg: 'image/jpeg',
                png: 'image/png',
            }
            const { filename, extension } =
                getFileExtensionAndName(fileLocation)

            const mimeType =
                extension && mimeTypes[extension]
                    ? mimeTypes[extension]
                    : 'application/octet-stream'

            const formData = new FormData()
            formData.append('files', {
                uri: fileLocation,
                name: `${filename}`,
                type: mimeType,
            } as any)

            const response = await fetch(
                'http://mmsoftwares.ddns.net:4324/fileupload',
                {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            )

            if (!response.ok) {
                throw new Error('Image upload failed')
            }

            const responseData = await response.json()
            return { filename: responseData[0].name, url: responseData[0].url }
        } catch (error: any) {
            console.log(error)
            return error
        }
    }

    const getFileExtensionAndName = (
        fileLocation: string
    ): { extension: string; filename: string } => {
        const parts = fileLocation.split('/')
        const filename = parts[parts.length - 1]
        const filenameParts = filename.split('.')
        const extension = filenameParts[filenameParts.length - 1]
        return { extension, filename }
    }

    return {
        device,
        camera,
        takePicture,
        uploadImage,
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

        isPendingInsertTaskChecklistImage,

        savedPhoto,
        setSavedPhoto,
        images,

        getMMKV_images,
        setMMKV_images,
    }
}
