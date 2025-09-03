import { useTaskManager } from '@/contexts/task-context'
import { useState } from 'react'
import * as BackgroundFetch from 'expo-background-fetch'
import * as TaskManager from 'expo-task-manager'
import { TABSYNC } from '@/db/tables/tabsync'
import { AppDataSource } from '@/db/source'
import { useTravels } from '@/hooks/use-travels'

export default function useTabsyncController() {
    const [isRegistered, setIsRegistered] = useState(false)
    const [loadingFetch, setLoadingFetch] = useState(false)
    const [status, setStatus] =
        useState<BackgroundFetch.BackgroundFetchStatus | null>(null)

    const { saveTravel, updateTravel, removeTravel } = useTravels()

    const taskName = 'TASK_TABSYNC'
    const interval = 0.5 * 60 //15 minutos
    const statusLabel = {
        1: 'Permissão negada',
        2: 'Restrito',
        3: 'Disponível',
    }

    // const syncHandler: any = {
    //     TABVIAGEM: {
    //         INSERT: (data: any) => saveTravel(data),
    //         UPDATE: (data: any) => updateTravel(data),
    //         DELETE: (data: any) => removeTravel(data),
    //     },
    // }

    const checkStatusAsync = async () => {
        const status = await BackgroundFetch.getStatusAsync()

        const registered = await TaskManager.isTaskRegisteredAsync(taskName)
        setStatus(status)
        setIsRegistered(registered)

        console.log({ status: statusLabel[status], registered })

        return registered
    }

    // const toggleFetchTask = async () => {
    //     setLoadingFetch(true)
    //     if (isRegistered) {
    //         await unregister()
    //         setLoadingFetch(false)
    //     } else {
    //         try {
    //             await register(interval)
    //         } catch (error) {
    //             console.log(`${taskName}: Falha. ${error.toString()}`)
    //             setLoadingFetch(false)
    //         }
    //         checkStatusAsync()
    //         setLoadingFetch(false)
    //     }
    // }

    async function unregister() {
        try {
            const result = await BackgroundFetch.unregisterTaskAsync(taskName)
            return result
        } catch (error: any) {
            console.log(`${taskName}: Falha. ${error.toString()}`)
            return error
        }
    }

    async function register(intervalSeconds: number) {
        try {
            const registered = await checkStatusAsync()
            const status = await BackgroundFetch.getStatusAsync()

            if (registered) {
                console.log(`${taskName}: Tarefa ja registrada, executando ...`)
                // return
            }

            if (
                status === BackgroundFetch.BackgroundFetchStatus.Restricted ||
                status === BackgroundFetch.BackgroundFetchStatus.Denied
            ) {
                console.log('Background fetch is not available on this device.')
                return
            }

            const isDefined = TaskManager.isTaskDefined(taskName)
            const isRegistered =
                await TaskManager.isTaskRegisteredAsync(taskName)
            const isAvailable = await TaskManager.isAvailableAsync()
            const registeredTasks = await TaskManager.getRegisteredTasksAsync()

            // console.log({ isDefined, taskName, isRegistered, isAvailable })

            // console.log({ registeredTasks })

            if (!isDefined) {
                console.log(`${taskName}: Tarefa nao definida!!!`)
                return
            }

            const result = await BackgroundFetch.registerTaskAsync(taskName, {
                minimumInterval: intervalSeconds, // seconds
                stopOnTerminate: false, // android only,
                startOnBoot: true, // android only
            })
            console.log(
                `${taskName}: iniciando tarefa para executar a cada ${intervalSeconds / 60} minuto(s) ...`
            )
            return result
        } catch (error: any) {
            console.log(`${taskName}: Falha. ${error.toString()}`)
            return error
        }
    }

    const update = async (id, status) => {
        try {
            const syncRepo = AppDataSource.getRepository(TABSYNC)
            await syncRepo.update(id, { status })
            return true
        } catch (error) {
            console.log(error)
            return false
        }
    }

    return {
        // syncHandler,
        taskName,
        interval,
        status,
        statusLabel,
        isRegistered,
        loadingFetch,
        // toggleFetchTask,
        checkStatusAsync,
        register,
        unregister,

        update,
    }
}
