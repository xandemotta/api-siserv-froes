import * as ImagePicker from 'expo-image-picker'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'
import DocumentScanner from 'react-native-document-scanner-plugin'
import RNFS, { readFile } from 'react-native-fs'

import { useThirdParty } from '@/contexts/third-party-context'
import { useImages } from '@/hooks/use-images'
import { httpClient } from '@/lib/axios/http-client'
import { queryClient } from '@/lib/react-query/query-client'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { IReceiptInsert } from '@/services/receipts/create'
import { travelsStepService } from '@/services/travel-step'
import { travelsStepReceiptService } from '@/services/travel-step-receipt'
import { IInsertTravelStepListReceipt } from '@/services/travel-step-receipt/create'
import { travelsStepResponseService } from '@/services/travel-step-response'
import {
    ITravelReceipt,
    ITravelStep,
    ITravelStepResp,
} from '@/types/entities/travel'
import { formatDateISO } from '@/utils/formatters/format-date'
import { allItemsHaveMatch } from '@/utils/helpers/all-items-match'
import delay from '@/utils/helpers/delay'
import {
    Camera,
    useCameraDevice,
    useCameraPermission,
} from 'react-native-vision-camera'
import { useReceiptController } from '../receipts/use-receipt-controller'
import { useTravelController } from './use-travel-controller'
import { useTravelDetailController } from './use-travel-detail-controller'

const mimeTypes: { [key: string]: string } = {
    txt: 'text/plain',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
}

export const useTravelImagesController = () => {
    const { isThirdParty } = useThirdParty()
    const { push } = useRouter()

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
    const [receiver, setReceiver] = useState('')

    const [isPendingSendReceipt, setIsPendingSendReceipt] = useState(false)
    const [isOptionsModalVisible, setIsOptionsModalVisible] = useState(false)

    const [isPictureTaken, setIsPictureTaken] = useState(false)
    const [isOpenCamera, setIsOpenCamera] = useState(false)
    const [active, setActive] = useState(false)

    const device = useCameraDevice('back')

    const { image }: any = useLocalSearchParams()
    const { replace } = useRouter()

    const step = JSON.parse(image[0])
    const travel = JSON.parse(image[1])
    const deliveryReceipt = JSON.parse(image[2])

    const imagesData = JSON.parse(images)

    const { insertReceiptMutateAsync, isErrorInsertReceipt } =
        useReceiptController()

    const { finishTravelMutateAsync, isPendingFinishTravel } =
        useTravelController()

    const {
        insertTravelStepListReceiptMutateAsync,
        isErrorInsertTravelStepListReceipt,
    } = useTravelDetailController(travel)

    const finishSendReceipt = async () => {
        deleteSentImages()

        let travelJSON = JSON.stringify(travel)

        replace(`/(drawer)/driver/(travels)/travel/${travelJSON}`)

        queryClient.invalidateQueries({
            queryKey: ['/viagem/comprovante/listar', step?.noviagem],
        })

        queryClient.invalidateQueries({
            queryKey: ['/viagem/listarViagens', step?.noviagem],
        })

        queryClient.invalidateQueries({
            queryKey: ['/viagem/listarItensEtapa', step?.noviagem],
        })

        queryClient.invalidateQueries({
            queryKey: ['/viagem/listarItensEtapaResp', step?.noviagem],
        })

        push(`/(drawer)/driver/(travels)/travel/${travelJSON}`)

        await delay(2000)

        replace(`/(drawer)/driver/(travels)/travel/${travelJSON}`)

        setIsPendingSendReceipt(false)

        await handleFinish()

        return
    }

    const isStepComplete = (
        currStep: ITravelStep,
        currStepResps: ITravelStepResp[],
        currStepReceipts: ITravelReceipt[]
    ) => {
        const isCurrentStepRespsCompleted = currStepResps?.every(
            (resp) => resp?.concluido === 'T'
        )

        const isReceiptDeliverySent =
            currStepReceipts?.length > 0
                ? currStepReceipts.find(
                      (receipt) =>
                          receipt?.compr_entrega === 'T' &&
                          receipt?.itemetapa === currStep?.item &&
                          currStep?.padraocoleta !== 'T'
                  )
                : false

        console.log(
            'step: ',
            currStep.sequencia,
            ' isCurrentStepRespsCompleted: ',
            isCurrentStepRespsCompleted,
            ' isReceiptDeliverySent: ',
            isReceiptDeliverySent
        )

        if (!isCurrentStepRespsCompleted) {
            return false
        }

        if (currStep?.padraocoleta === 'T') {
            return true
        }

        if (currStepReceipts?.length <= 0) {
            return false
        }

        if (isReceiptDeliverySent) {
            return true
        }

        return false
    }

    const isAllStepsCompleted = (
        currSteps: ITravelStep[] | any,
        stepResps: ITravelStepResp[] | any,
        stepReceipts: ITravelReceipt[]
    ) => {
        var isAllComplete = []
        currSteps?.forEach((currStep) => {
            const currStepResps = stepResps?.filter(
                (resp) => resp?.item === currStep?.sequencia
            )
            const currStepReceipts = stepReceipts?.filter(
                (resp) => resp?.itemetapa === currStep?.item
            )
            // console.log({ currStep, currStepResps, currStepReceipts })
            isAllComplete.push(
                isStepComplete(currStep, currStepResps, currStepReceipts)
            )
        })

        console.log({ isAllComplete })
        if (
            isAllComplete.every((isComplete) => isComplete == true) &&
            isAllComplete.length > 0
        ) {
            return true
        }
        return false
    }

    const handleFinish = async () => {
        const currSteps = await travelsStepService.getAll(
            travel?.noviagem,
            travel?.id_company,
            isThirdParty
        )
        const currStepResps = await travelsStepResponseService.getAll(
            travel?.noviagem,
            travel?.id_company,
            isThirdParty
        )
        const currStepReceipts = await travelsStepReceiptService.getAll(
            travel?.noviagem,
            travel?.id_company,
            isThirdParty
        )
        if (travel?.app_situacao === 3) {
            return
        }

        console.log(
            'isAllStepsCompleted: ',
            isAllStepsCompleted(currSteps, currStepResps, currStepReceipts)
        )

        if (!isAllStepsCompleted(currSteps, currStepResps, currStepReceipts)) {
            return
        }

        if (isPendingFinishTravel) {
            return
        }

        if (currStepResps?.length === 0) {
            return
        }

        try {
            await finishTravelMutateAsync(travel)

            replace('/(drawer)/driver/(travels)/(tabs)/travel-concluded')
        } catch (error) {
            console.log(error)
        }
    }

    const chooseDocType = (value: any, id: any) => {
        let field = 'doc_type'
        updateImage(field, value, id)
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

    async function sendReceipts() {
        setIsPendingSendReceipt(true)
        try {
            const receiptImagesResponse = await sendImages()

            if (receiptImagesResponse?.error === true) {
                setIsPendingSendReceipt(false)
                return
            }

            if (!receiptImagesResponse || imagesData.length === 0) {
                showWarningMessage(
                    'Falha no envio.',
                    'Precisa adicionar ao menos 1 imagem.'
                )
                return
            }

            const imagesUploaded = receiptImagesResponse?.images

            const receipt: IInsertTravelStepListReceipt = {
                noviagem: step?.noviagem,
                id_company: travel?.id_company,
                itemetapa: step?.item,
                recebedor: receiver,
                compr_entrega: deliveryReceipt.compr_entrega,
                imagens: imagesUploaded.map((imagem: any) => {
                    return {
                        imagem: imagem.imagem,
                        filename: receiver,
                        noviagem: step?.noviagem,
                    }
                }),
                isThirdParty,
            }

            const isDelivery = step?.padraoentrega == 'T'
            const isReturnContainer = step?.padraoretorno == 'T'
            const isDeliveryReceipt = deliveryReceipt?.compr_entrega == 'T'

            const key = isDelivery
                ? step?.nomovtra
                : isReturnContainer
                  ? step?.nocontainner
                  : step?.nomovtra

            const documentType = isDelivery
                ? 'Pedido'
                : isReturnContainer
                  ? 'Container'
                  : 'Pedido'

            const deliveryFreightReceipt: IReceiptInsert = {
                key,
                id_company: travel?.id_company,
                noviagem: step?.noviagem,
                nominuta: step?.nominuta,
                documentType,
                imagens: imagesUploaded.map((imagem: any) => {
                    return {
                        localcompleto: imagem.imagem,
                        nomearquivo: receiver,
                    }
                }),
                isThirdParty,
            }

            console.log({ deliveryFreightReceipt })

            console.log({ isDeliveryReceipt, isDelivery, isReturnContainer })

            if (isDeliveryReceipt && (isDelivery || isReturnContainer)) {
                console.log('Inserting Receipt!!')
                await insertReceiptMutateAsync(deliveryFreightReceipt)
            }

            const insertReceiptResponse =
                await insertTravelStepListReceiptMutateAsync(receipt)

            if (isErrorInsertTravelStepListReceipt || isErrorInsertReceipt) {
                setIsPendingSendReceipt(false)
                return
            }

            // if (isErrorInsertTravelStepListReceipt) {
            //     setIsPendingSendReceipt(false)
            //     return
            // }

            const allSent = allItemsHaveMatch(
                insertReceiptResponse,
                receipt.imagens,
                'noviagem'
            )

            if (!insertReceiptResponse || !allSent) {
                setIsPendingSendReceipt(false)
                return
            }

            if (!allSent) {
                setIsPendingSendReceipt(false)
                return
            }

            await finishSendReceipt()
            return
        } catch (error: any) {
            setIsPendingSendReceipt(false)
            console.log('sendReceipts', {
                error: JSON.stringify(error.response.data),
            })
            return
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
                    // if (isThirdParty) {
                    const base64Image = await convertImageToBase64(data[i].uri)
                    data[i] = {
                        ...image,
                        imagem: base64Image,
                        filename: data[i].id,
                        loading: false,
                        uploaded: true,
                    }
                    // } else {
                    //     let { url } = await uploadImage(data[i].uri)
                    //     let firebase_url = url
                    //     let urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i
                    //     let isUrlValid = urlRegex.test(firebase_url)

                    //     data[i] = {
                    //         ...image,
                    //         imagem: isUrlValid ? firebase_url : '',
                    //         filename: data[i].id,
                    //         loading: false,
                    //         uploaded: isUrlValid,
                    //         error: !isUrlValid,
                    //     }
                    // }
                    setMMKV_images(data)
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

    const convertImageToBase64 = async (uri: string) => {
        try {
            const { extension } = getFileExtensionAndName(uri)
            const mimeType =
                extension && mimeTypes[extension]
                    ? mimeTypes[extension]
                    : 'application/octet-stream'

            const base64 = await RNFS.readFile(uri, 'base64')
            if (base64.length > 10) {
                console.log('convertImageToBase64: ', 'Success!')
            }
            return `data:${mimeType};base64,${base64}`
        } catch (error) {
            console.error('Erro ao converter imagem para Base64:', error)
            return null
        }
    }

    const convertImageToBinary = async (uri: string) => {
        const base64 = await readFile(uri, 'base64') // Lê a imagem como Base64
        const binary = Buffer.from(base64, 'base64') // Converte para binário
        return binary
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

    useEffect(() => {
        //
    }, [])

    // useEffect(() => {
    //     console.log(images)
    // }, [images])

    return {
        step,
        images,

        receiver,
        setReceiver,

        isRefreshingImages,
        setIsRefreshingImages,

        updateImage,
        deleteImage,

        hasPermission,

        scanImages,
        sendImages,
        sendReceipts,

        chooseDocType,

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
