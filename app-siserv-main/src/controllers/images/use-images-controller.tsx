import * as ImagePicker from 'expo-image-picker'
import { useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'

import { useImages } from '@/hooks/use-images'
import { httpClient } from '@/lib/axios/http-client'
import { showErrorMessage } from '@/lib/toast/toasts'
import { formatDateISO } from '@/utils/formatters/format-date'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
} from 'react-native-vision-camera'

export const useImagesController = () => {
    const { hasPermission } = useCameraPermission()
    const camera = useRef<Camera>(null)
    const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions()

    const [images, setImages] = useImages()
    const [stretchFix, setStretchFix] = useState(0)
    const [isRefreshingImages, setIsRefreshingImages] = useState(false)
    const [isImageModalVisible, setIsImageModalVisible] = useState(false)

    const [isPictureTaken, setIsPictureTaken] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [active, setActive] = useState(false)
    const [isSending, setIsSending] = useState(false)

    const imagesData = JSON.parse(images)

    const device = useCameraDevice('back')

    // async function sendReceipt() {
    //     setIsPendingSendReceipt(true)
    //     try {
    //         const receiptImagesResponse = await sendImages()

    //         if (receiptImagesResponse?.error === true) {
    //             setIsPendingSendReceipt(false)
    //             return
    //         }

    //         if (!receiptImagesResponse || imagesData.length === 0) {
    //             showWarningMessage(
    //                 'Falha no envio.',
    //                 'Precisa adicionar ao menos 1 imagem.'
    //             )
    //             return
    //         }

    //         const imagesUploaded = receiptImagesResponse?.images

    //         const receipt: IReceiptInsert = {
    //             key: docData?.key ? docData?.key : parseInt(docData?.docNumber),
    //             nominuta: docData?.nominuta ?? null,
    //             documentType: docData?.docType,
    //             imagens: imagesUploaded.map((imagem: any) => {
    //                 return {
    //                     localcompleto: imagem.imagem,
    //                     nomearquivo: docData?.receiver,
    //                 }
    //             }),
    //         }

    //         console.log(receipt.toString())

    //         const insertReceiptResponse =
    //             await insertReceiptMutateAsync(receipt)

    //         if (isErrorInsertReceipt) {
    //             setIsPendingSendReceipt(false)
    //             return
    //         }

    //         const allSent = allItemsHaveMatch(
    //             insertReceiptResponse,
    //             receipt.imagens,
    //             'nomearquivo'
    //         )

    //         if (!insertReceiptResponse || !allSent) {
    //             setIsPendingSendReceipt(false)
    //             return
    //         }

    //         resetForm()

    //         return
    //     } catch (error: any) {
    //         console.log(error?.response?.data)
    //         setIsPendingSendReceipt(false)
    //         console.log('sendReceipt', { error: error.toString() })
    //         return
    //     }
    // }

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

    async function takePicture(key: string) {
        try {
            if (camera && camera.current && isOpenCamera && hasPermission) {
                const photo = await camera.current.takePhoto()

                let date = formatDateISO(new Date())
                    .toString()
                    .replace(/\D/g, '')
                let idRandom = (
                    Math.floor(Math.random() * 9000) + 1000
                ).toString()
                let id = idRandom + `${key}` + date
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
            return
        } catch (error) {
            console.log(error)
            setIsPictureTaken(false)
            showErrorMessage(
                'Falha ao capturar imagem.',
                'Por gentileza reinicie o app ou tente novamente.'
            )
            return
        }
    }

    const openGallery = async (key: string) => {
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
                    result.assets.map(async (image) => {
                        let date = formatDateISO(new Date())
                            .toString()
                            .replace(/\D/g, '')
                        let idRandom = (
                            Math.floor(Math.random() * 9000) + 1000
                        ).toString()
                        let id = idRandom + `${key}` + date
                        return {
                            id,
                            key: key,
                            uri: image.uri,
                            scanning: false,
                            scanned: false,
                            sending: false,
                            sent: false,
                            error: false,
                        }
                    })
                )

                const existingImages = getMMKV_images()
                existingImages.push(...newScannedImages)

                setMMKV_images(existingImages)
                // setOpenScan(true)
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
                    let { url } = await uploadImage(data[i].uri)

                    let firebase_url = url
                    let id = data[i].id
                    const urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i
                    const isUrlValid = urlRegex.test(firebase_url)

                    data[i] = {
                        ...image,
                        imagem: isUrlValid ? firebase_url : '',
                        filename: id,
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

    useEffect(() => {
        const getCameraPermissions = async () => {
            await requestPermission()
        }

        getCameraPermissions()
    }, [])

    useEffect(() => {
        // console.log(images)
    }, [images])

    return {
        device,
        camera,
        hasPermission,

        images,
        imagesData,

        stretchFix,
        setStretchFix,

        isRefreshingImages,
        setIsRefreshingImages,

        updateImage,
        deleteImage,
        deleteSentImages,

        sendImages,

        // openCamera,
        openGallery,

        getMMKV_images,
        setMMKV_images,

        active,
        setActive,

        isOpenCamera,
        setIsOpenCamera,

        takePicture,
        isPictureTaken,
        setIsPictureTaken,

        isSending,
        setIsSending,

        isImageModalVisible,
        setIsImageModalVisible,
    }
}
