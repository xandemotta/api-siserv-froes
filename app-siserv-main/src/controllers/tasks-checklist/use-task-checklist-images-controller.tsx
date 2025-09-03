import * as ImagePicker from 'expo-image-picker'
import { router, useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'
import DocumentScanner from 'react-native-document-scanner-plugin'

import { useImages } from '@/hooks/use-images'
import { httpClient } from '@/lib/axios/http-client'
import {
    showErrorMessage,
    showInfoMessage,
    showSuccessMessage,
    showWarningMessage,
} from '@/lib/toast/toasts'
import delay from '@/utils/helpers/delay'
import { FIVE_SECONDS_IN_MILLISECONDS } from '@/utils/constants/stale-time'
import { IInsertTravelStepListReceipt } from '@/services/travel-step-receipt/create'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
} from 'react-native-vision-camera'
import { formatDateISO } from '@/utils/formatters/format-date'
import { queryClient } from '@/lib/react-query/query-client'
import { allItemsHaveMatch } from '@/utils/helpers/all-items-match'
import { useReceiptImagesController } from '../receipts/use-receipt-images-controller'
import { useReceiptController } from '../receipts/use-receipt-controller'
import { IReceiptInsert } from '@/services/receipts/create'
import { ITravel, ITravelStep, ITravelStepResp } from '@/types/entities/travel'
import { useTaskChecklistImages } from '@/hooks/tasks-checklist/use-task-checklist-images'
import { useTaskChecklistController } from './use-task-checklist-controller'
import { useAuth } from '@/hooks/useAuth'

export const useTaskChecklistImagesController = (taskChecklist: any) => {
    const { accountInfo } = useAuth()
    const { push, back } = useRouter()

    const { hasPermission } = useCameraPermission()
    const camera = useRef<Camera>(null)

    const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions()
    const [images, setImages] = useImages()
    const [isRefreshingImages, setIsRefreshingImages] = useState(false)
    const [scanned, setScanned] = useState(false)
    const [openScan, setOpenScan] = useState(false)
    const [disable, setDisable] = useState(false)
    const [isSendImageVisible, setIsSendImageVisible] = useState(false)
    const [isImageModalVisible, setIsImageModalVisible] = useState(false)
    const [isSending, setIsSending] = useState(false)
    const [isPendingSendReceipt, setIsPendingSendReceipt] = useState(false)

    const [isPictureTaken, setIsPictureTaken] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [active, setActive] = useState(false)

    const device = useCameraDevice('back')

    const { replace } = useRouter()

    const imagesData = JSON.parse(images)

    const {
        insertAllTaskChecklistImageAsync,
        isPendingInsertAllTaskChecklistImage,
        isErrorInsertAllTaskChecklistImage,
    } = useTaskChecklistController()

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
                        uri: url,
                        // base64: await toBase64(url),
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

    const openGallery = async (key?: string) => {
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
                        let id = `${key}` + idRandom + date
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

    const getMMKV_images = () => {
        let imagesString = images
        let imagesData = JSON.parse(imagesString)
        return imagesData
    }

    const setMMKV_images = (data: any) => {
        let updatedImages = JSON.stringify(data)
        setImages(updatedImages)
    }

    const scanImages = async () => {
        try {
            let data = getMMKV_images()

            for (let i = 0; i < data.length; i++) {
                const image = data[i]

                data[i] = {
                    ...image,
                    loading: true,
                }

                setMMKV_images(data)
                try {
                    let result = await httpClient.post('/reconhecerDoc', {
                        imagem_base64: image.base64,
                        tipo_doc: image.doc_type,
                    })

                    result
                        ? (data[i] = {
                              ...image,
                              loading: false,
                              scanned: true,
                              result: result,
                          })
                        : (data[i] = {
                              ...image,
                              loading: false,
                              scanned: true,
                              result: null,
                          })

                    setMMKV_images(data)
                } catch (error) {
                    console.error('Erro ao realizar leitura:', error)

                    data[i] = {
                        ...image,
                        loading: false,
                        scanned: false,
                        error: error,
                    }

                    setMMKV_images(data)
                }
            }
        } catch (error) {
            console.error('Erro na fila de leitura:', error)
        }
    }

    const finishSendReceipt = async () => {
        deleteSentImages()

        // let checklistJSON = JSON.stringify(taskChecklist)

        // replace(`/(drawer)/warehouse/(checklists)/checklist/${checklistJSON}`)

        queryClient.invalidateQueries({
            queryKey: [
                accountInfo?.user?.separatorId
                    ? `/checklist/listaTarefas?noseparador=${accountInfo?.user?.separatorId}`
                    : `/checklist/listaTarefas`,
            ],
        })

        queryClient.invalidateQueries({
            queryKey: ['/tarefas/checklistTarefa'],
        })
        queryClient.invalidateQueries({
            queryKey: ['/checklist/listaImagem'],
        })

        // push(`/(drawer)/warehouse/(checklists)/checklist/${checklistJSON}`)
        back()

        setIsPendingSendReceipt(false)

        return
    }

    async function sendImages() {
        setIsPendingSendReceipt(true)
        try {
            const imagesResponse = await uploadImages()

            if (imagesResponse?.error === true) {
                setIsPendingSendReceipt(false)
                return
            }

            if (!imagesResponse || imagesData.length === 0) {
                showWarningMessage(
                    'Falha no envio.',
                    'Precisa adicionar ao menos 1 imagem.'
                )
                return
            }

            const imagesUploaded = imagesResponse?.images

            console.log({ taskChecklist })

            const imagesToSend: any = {
                noosmov: taskChecklist.noosmov,
                nochecklistwms: taskChecklist.nochecklistwms,
                imagens: imagesUploaded.map((imagem: any) => {
                    return {
                        noosmov: taskChecklist.noosmov,
                        nochecklistwms: taskChecklist.nochecklistwms,
                        link: imagem.imagem,
                    }
                }),
            }

            console.log(JSON.stringify(imagesToSend, null, 2))

            const imagesToSendResponse =
                await insertAllTaskChecklistImageAsync(imagesToSend)

            console.log({ imagesToSendResponse })
            console.log({ isErrorInsertAllTaskChecklistImage })

            if (isErrorInsertAllTaskChecklistImage) {
                setIsPendingSendReceipt(false)
                return
            }

            const allSent = allItemsHaveMatch(
                imagesToSendResponse,
                imagesToSend.imagens,
                'noosmov'
            )

            console.log({ allSent })

            if (!imagesToSendResponse || !allSent) {
                setIsPendingSendReceipt(false)
                return
            }

            await finishSendReceipt()
            return
        } catch (error: any) {
            setIsPendingSendReceipt(false)
            console.log('sendImages', {
                error: JSON.stringify(error.response.data),
            })
            return
        }
    }

    const uploadImages = async () => {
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
            console.log('at file upload', error.toString())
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
        if (!hasPermission) {
            getCameraPermissions()
        }
    }, [])

    return {
        isPendingInsertAllTaskChecklistImage,

        images,

        isRefreshingImages,
        setIsRefreshingImages,

        updateImage,
        deleteImage,

        hasPermission,

        scanImages,
        uploadImages,
        sendImages,

        device,
        camera,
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

        isSendImageVisible,
        setIsSendImageVisible,

        isImageModalVisible,
        setIsImageModalVisible,

        active,
        setActive,

        isOpenCamera,
        setIsOpenCamera,

        takePicture,
        isPictureTaken,
        setIsPictureTaken,

        isPendingSendReceipt,
        setIsPendingSendReceipt,
    }
}
