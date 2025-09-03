import * as ImagePicker from 'expo-image-picker'
import { useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'
import DocumentScanner from 'react-native-document-scanner-plugin'

import { useImages } from '@/hooks/use-images'
import { showErrorMessage } from '@/lib/toast/toasts'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
} from 'react-native-vision-camera'
import { formatDateISO } from '@/utils/formatters/format-date'
import { httpClient } from '@/lib/axios/http-client'

export const useMaintenanceImagesController = () => {
    const { hasPermission } = useCameraPermission()
    const camera = useRef<Camera>(null)

    const [isPictureTaken, setIsPictureTaken] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [active, setActive] = useState(false)

    const device = useCameraDevice('back')

    const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions()
    const [images, setImages] = useImages()
    const [isRefreshingImages, setIsRefreshingImages] = useState(false)
    const [scanned, setScanned] = useState(false)
    const [openScan, setOpenScan] = useState(false)
    const [disable, setDisable] = useState(false)
    const [isSending, setIsSending] = useState(false)
    const [receiver, setReceiver] = useState('')
    const [isImageModalVisible, setIsImageModalVisible] = useState(false)

    const getMMKV_images = () => {
        let imagesString = images
        let imagesData = JSON.parse(imagesString)
        return imagesData
    }

    const setMMKV_images = (data: any) => {
        let updatedImages = JSON.stringify(data)
        setImages(updatedImages)
    }

    const deleteSentImages = () => {
        try {
            const existingData = getMMKV_images()
            const updatedData = existingData.filter(
                (item: any) => item.uploaded === false
            )
            setMMKV_images(updatedData)
        } catch (error) {
            Alert.alert(
                'Error',
                'Falha ao excluir imagens, por favor tente novamente.'
            )

            return
        }
    }

    const deleteImage = (id: any) => {
        try {
            const existingData = getMMKV_images()
            const updatedData = existingData.filter(
                (item: any) => item.id !== id
            )
            setMMKV_images(updatedData)
        } catch (error) {
            Alert.alert(
                'Error',
                'Falha ao excluir imagem, por favor tente novamente.'
            )

            return
        }
    }

    const updateImage = async (field: any, value: any, id: any) => {
        try {
            let data = getMMKV_images()

            const index = data.findIndex((image: any) => image.id === id)

            if (index !== -1) {
                data[index] = {
                    ...data[index],
                    [field]: value,
                }
                setMMKV_images(data)
            } else {
                Alert.alert('Erro', 'Não foi possível encontrar a imagem.')
            }
        } catch (error) {
            Alert.alert('Erro', 'Falha ao atualizar imagem, tente novamente.')
        }
    }

    async function takePicture(key?: string) {
        if (camera && camera.current && isOpenCamera && hasPermission) {
            const photo = await camera.current.takePhoto()

            let date = formatDateISO(new Date()).toString().replace(/\D/g, '')
            let idRandom = (Math.floor(Math.random() * 9000) + 1000).toString()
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
            const existingImages = getMMKV_images()
            existingImages.push(savedPhoto)
            setMMKV_images(existingImages)
            return
        }
        setIsPictureTaken(false)
        showErrorMessage(
            'Falha ao capturar imagem.',
            'Por gentileza reinicie o app ou tente novamente.'
        )
        return
    }

    const openCamera = async () => {
        try {
            const { status } = await ImagePicker.requestCameraPermissionsAsync()
            if (status !== 'granted') {
                Alert.alert(
                    'Erro',
                    'Precisa permitir o uso da câmera para realizar o escaneamento.'
                )

                return
            }

            const result = await DocumentScanner.scanDocument()
            if (
                result &&
                result.scannedImages &&
                result.scannedImages.length > 0
            ) {
                const newScannedImages = await Promise.all(
                    result.scannedImages.map(async (url: any) => ({
                        id: Math.floor(Math.random() * Date.now()),
                        // nosolicmanut: _maintenance.nosolicmanut,
                        uri: url,
                        scanning: false,
                        scanned: false,
                        sending: false,
                        sent: false,
                        error: false,
                    }))
                )

                const existingImages = getMMKV_images()
                existingImages.push(...newScannedImages)

                setMMKV_images(existingImages)
            }
        } catch (error) {
            Alert.alert('Erro', `Erro durante o escaneamento. ${error}`)
        }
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
                const newScannedImages = await Promise.all(
                    result.assets.map(async (image) => ({
                        id: Math.floor(Math.random() * Date.now()),
                        // nosolicmanut: _maintenance.nosolicmanut,
                        uri: image.uri,
                        scanning: false,
                        scanned: false,
                        sending: false,
                        sent: false,
                        error: false,
                    }))
                )

                const existingImages = getMMKV_images()
                existingImages.push(...newScannedImages)

                setMMKV_images(existingImages)
                setOpenScan(true)
            }
        } catch (error) {
            Alert.alert('Erro', `Erro ao escolher uma imagem. ${error}`)
        }
    }

    const sendImages = async () => {
        try {
            setIsSending(true)
            let data = getMMKV_images()

            for (let i = 0; i < data.length; i++) {
                const image = data[i]

                data[i] = {
                    ...image,
                    loading: true,
                }

                if (data[i] && data[i].uploaded && data[i].uploaded === true) {
                    data[i] = {
                        ...image,
                        loading: false,
                    }
                    continue
                }

                setMMKV_images(data)
                try {
                    let firebase_url = await uploadImage(data[i].uri)
                    const urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i
                    const isUrlValid = urlRegex.test(firebase_url)

                    data[i] = {
                        ...image,
                        imagem: isUrlValid ? firebase_url : '',
                        loading: false,
                        uploaded: isUrlValid,
                        error: !isUrlValid,
                    }

                    if (!isUrlValid) {
                        setMMKV_images(data)
                        continue
                    }
                    setMMKV_images(data)
                    continue
                } catch (error: any) {
                    showErrorMessage('Erro ao enviar imagem', `${error}`)
                    setMMKV_images(data)
                    continue
                }
            }

            const isAllUploaded = data.every(
                (image: any) => image.image !== '' && image.uploaded === true
            )

            if (!isAllUploaded) {
                showErrorMessage(
                    'Erro. Falha ao realizar upload das imagens em fila. Por favor tente novamente!'
                )
                return {
                    error: true,
                    message: 'Erro. Tente enviar novamente.',
                }
            }

            return { error: false, images: data }
        } catch (error: any) {
            showErrorMessage('Erro na fila de upload', `${error}`)

            return { error: true, message: error.toString() }
        }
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
                httpClient.defaults.baseURL + '/fileupload',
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
            return responseData[0].url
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

    useEffect(() => {
        //
    }, [])

    useEffect(() => {
        //
    }, [images])

    return {
        images,

        receiver,
        setReceiver,

        isRefreshingImages,
        setIsRefreshingImages,

        updateImage,
        deleteImage,
        deleteSentImages,

        sendImages,

        camera,
        device,
        active,
        setActive,
        takePicture,
        isOpenCamera,
        setIsOpenCamera,
        isPictureTaken,
        setIsPictureTaken,
        hasPermission,

        openCamera,
        openGallery,

        getMMKV_images,
        setMMKV_images,

        scanned,
        setScanned,

        openScan,
        setOpenScan,

        disable,

        isSending,
        setIsSending,

        isImageModalVisible,
        setIsImageModalVisible,
    }
}
