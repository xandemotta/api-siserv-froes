import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Screen } from '@/components/ui/screen'
import { Alert, Dimensions, StyleSheet, View } from 'react-native'
import { useTaskChecklistImages } from '@/hooks/tasks-checklist/use-task-checklist-images'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import {
    ITask,
    ITaskChecklistImage,
    ITaskChecklistItem,
    ITaskSave,
} from '@/types/entities/tasks'
import { TaskChecklistCardDetails } from '@/components/tasks-checklist/task-checklist-card-details'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { TaskChecklists } from '@/components/tasks-checklist/task-checklists'
import { useTaskChecklistController } from '@/controllers/tasks-checklist/use-task-checklist-controller'
import LoadingOverlay from '@/components/ui/loading-overlay'
import { useTaskChecklistTakePicture } from '@/controllers/tasks-checklist/use-task-checklist-take-picture'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text } from 'react-native'
import { colors } from '@/styles/colors'
import { Button } from '@/components/ui/button'
import { Camera } from 'react-native-vision-camera'
import * as ImagePicker from 'expo-image-picker'
import { TaskChecklistImageModal } from '@/components/tasks-checklist/task-checklist-image-modal'
import { useTaskChecklistItens } from '@/hooks/tasks-checklist/use-task-checklist-itens'

export default function Checklist() {
    const { push, replace } = useRouter()

    const [status, requestPermission] = ImagePicker.useMediaLibraryPermissions()
    const [imageSentModalUrl, setImageSentModalUrl] = useState('')
    const [isImageSentModalVisible, setIsImageSentModalVisible] =
        useState(false)
    const [currentChecklist, setCurrentChecklist] =
        useState<ITaskChecklistItem>({
            nochecklistwms: null,
            nomchecklistwms: '',
            sequencia: null,
        })

    const { checklist }: any = useLocalSearchParams()

    const _task: ITask = JSON.parse(checklist)

    const tempDate = new Date()

    const [dates, setDates] = useState({
        dateStartTask: _task.datainiciotarefa
            ? _task.datainiciotarefa
            : tempDate.toISOString(),
        dateEndTask: _task.dataterminotarefa
            ? _task.dataterminotarefa
            : tempDate.toISOString(),
        dateVehicleArrival: _task.datachegadaveiculo
            ? _task.datachegadaveiculo
            : tempDate.toISOString(),
        dateVehicleDeparture: _task.datasaidaveiculo
            ? _task.datasaidaveiculo
            : tempDate.toISOString(),
    })

    const {
        deleteTaskChecklistImageAsync,
        isPendingDeleteTaskChecklistImage,
        isErrorDeleteTaskChecklistImage,

        // insertTaskChecklistImageAsync,
        isPendingInsertTaskChecklistImage,
        isErrorInsertTaskChecklistImage,
    } = useTaskChecklistController()

    const {
        taskChecklistImages,
        isErrorTaskChecklistImages,
        refetchTaskChecklistImages,
        isLoadingTaskChecklistImages,
        isFetchingTaskChecklistImages,

        // uploadTaskChecklistImageAsync,
        isPendingUploadTaskChecklistImage,
        isErrorUploadTaskChecklistImage,
    } = useTaskChecklistImages(_task.noosmov)

    const {
        taskChecklists,
        refetchTaskChecklists,
        isFetchingTaskChecklists,
        isErrorTaskChecklists,
        isLoadingTaskChecklists,

        saveTaskChecklistAsync,
        isPendingSaveTaskChecklist,
    } = useTaskChecklistItens(_task.noosmov)

    const refetchAll = () => {
        refetchTaskChecklists()
        refetchTaskChecklistImages()
    }

    const deleteImage = async (image: ITaskChecklistImage) => {
        try {
            await deleteTaskChecklistImageAsync(image)
        } catch (error: any) {
            console.log('at deleteImage', JSON.stringify(error, null, 2))
        }
    }

    const insertImage = (checklist: ITaskChecklistItem) => {
        setCurrentChecklist(checklist)

        let checklistJSON = JSON.stringify({
            nochecklistwms: checklist.nochecklistwms,
            sequencia: checklist.sequencia,
            noosmov: _task.noosmov,
            // ..._task,
        })

        console.log({ checklistJSON })
        push(`/(drawer)/warehouse/(checklists)/image/${checklistJSON}`)
    }

    const saveTaskChecklist = async () => {
        try {
            const taskChecklist: ITaskSave = {
                noosmov: _task.noosmov,
                datainiciotarefa: dates.dateStartTask,
                dataterminotarefa: dates.dateEndTask,
                datachegadaveiculo: dates.dateVehicleArrival,
                datasaidaveiculo: dates.dateVehicleDeparture,
            }
            console.log({ taskChecklist })
            await saveTaskChecklistAsync(taskChecklist)
        } catch (error: any) {
            console.log(error)
        }
    }

    const handleIsImageSentModalVisible = (imageUrl: string) => {
        setIsImageSentModalVisible((prevState) => !prevState)
        setImageSentModalUrl(imageUrl)
    }

    useEffect(() => {
        requestPermission()
    }, [])

    // const goToImages = useCallback(() => {
    //     if (currentChecklist.nochecklistwms !== null) {
    //         const checklistJSON = JSON.stringify({
    //             nochecklistwms: currentChecklist.nochecklistwms,
    //             sequencia: currentChecklist.sequencia,
    //             ..._task,
    //         })
    //         console.log({ currentChecklist })
    //         push(`/(drawer)/warehouse/(checklists)/image/${checklistJSON}`)
    //     }
    // }, [currentChecklist])

    useEffect(() => {
        if (isErrorTaskChecklistImages) {
            showErrorMessage(
                'Falha ao listar imagens.',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorTaskChecklistImages])

    useEffect(() => {
        if (isErrorTaskChecklists) {
            showErrorMessage(
                'Falha ao listar sequencia do checklist.',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorTaskChecklists])

    useEffect(() => {
        if (isErrorDeleteTaskChecklistImage) {
            showErrorMessage(
                'Falha ao deletar imagem do checklist.',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorDeleteTaskChecklistImage])

    useEffect(() => {
        if (isErrorUploadTaskChecklistImage) {
            showErrorMessage(
                'Falha ao realizar upload da imagem.',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorUploadTaskChecklistImage])

    useEffect(() => {
        if (isErrorInsertTaskChecklistImage) {
            showErrorMessage(
                'Falha ao inserir imagem no banco de dados.',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorInsertTaskChecklistImage])

    useEffect(() => {
        refetchTaskChecklistImages()
        refetchTaskChecklists()
    }, [])

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Tarefa N.º ${_task.noosmov}`,
                }}
            />

            <Screen>
                <TaskChecklistCardDetails dates={dates} setDates={setDates} />

                <View className="flex-1 gap-4">
                    <View className="flex-1">
                        <TaskChecklists
                            data={taskChecklists}
                            images={taskChecklistImages}
                            task={_task}
                            loading={
                                isFetchingTaskChecklists ||
                                isLoadingTaskChecklists ||
                                isPendingSaveTaskChecklist ||
                                isFetchingTaskChecklistImages ||
                                isLoadingTaskChecklistImages ||
                                isPendingInsertTaskChecklistImage ||
                                isPendingUploadTaskChecklistImage ||
                                isPendingDeleteTaskChecklistImage
                            }
                            loadingImages={
                                isFetchingTaskChecklistImages ||
                                isLoadingTaskChecklistImages ||
                                isPendingInsertTaskChecklistImage ||
                                isPendingUploadTaskChecklistImage ||
                                isPendingDeleteTaskChecklistImage
                            }
                            handleRefresh={refetchAll}
                            handleRefreshImages={refetchTaskChecklistImages}
                            handleIsImageModalVisible={
                                handleIsImageSentModalVisible
                            }
                            deleteImage={deleteImage}
                            insertImage={insertImage}
                        />
                    </View>
                </View>

                <View className="absolute bottom-0 right-0 items-center justify-center w-16 h-16 p-2 m-4 my-8 rounded-full bg-primary-700">
                    <TouchableOpacity onPress={saveTaskChecklist}>
                        <MaterialCommunityIcons
                            name="check"
                            size={35}
                            color={colors.white}
                        />
                    </TouchableOpacity>
                </View>
            </Screen>

            <TaskChecklistImageModal
                isImageModalVisible={isImageSentModalVisible}
                handleIsImageModalVisible={setIsImageSentModalVisible}
                imageUrl={imageSentModalUrl}
            />
        </>
    )
}
