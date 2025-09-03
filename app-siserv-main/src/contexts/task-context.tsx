import React, {
    createContext,
    Dispatch,
    SetStateAction,
    useContext,
    useEffect,
    useState,
} from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useLocationController } from '@/controllers/location/use-location-controller'

import * as TaskManager from 'expo-task-manager'
import { TASKS } from '@/tasks'
import { useThirdParty } from './third-party-context'
import { usePathname } from 'expo-router'
import { AppState } from 'react-native'

export interface TaskMessage {
    type: 'error' | 'success' | 'info'
    message: string
    error_message?: string
}

interface TaskManagerContextType {
    taskMessages: TaskMessage | null
    setTaskMessages: Dispatch<SetStateAction<TaskMessage | null>>
    clearTaskMessages: () => void
}

const TaskManagerContext = createContext<TaskManagerContextType | undefined>(
    undefined
)

export const useTaskManager = () => {
    const context = useContext(TaskManagerContext)
    if (!context) {
        throw new Error(
            'useTaskManager must be used within a TaskManagerProvider'
        )
    }
    return context
}

export function TaskManagerProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const { accountInfo } = useAuth()
    const { isThirdParty } = useThirdParty()
    const { insertLocationAsync, isErrorInsertLocation } =
        useLocationController()

    const [taskMessages, setTaskMessages] = useState<TaskMessage | null>(null)

    const [appState, setAppState] = useState(AppState.currentState)
    const [isForeground, setIsForeground] = useState(false)
    const [isRunning, setIsRunning] = useState(false)
    const [isRunningTask, setIsRunningTask] = useState(false)

    const dependencies = {
        accountInfo,
        isThirdParty,
        insertLocationAsync,
        isErrorInsertLocation,
        setTaskMessages,
    }

    const handleDefineTasks = async () => {
        try {
            TASKS.forEach((task) => {
                const newTask: any = task(dependencies)
                const isDefined = TaskManager.isTaskDefined(newTask.name)
                if (!isDefined) {
                    console.log(`${newTask.name} task not defined. Defining it`)

                    try {
                        TaskManager.defineTask(newTask.name, newTask.execute)
                    } catch (error) {
                        console.log(
                            `${newTask.name} Error defining task: ${error}`
                        )
                    }
                }
            })
        } catch (error) {
            console.log(`Error defining tasks: ${error}`)
        }
    }

    const handleAppStateChange = async (nextAppState) => {
        console.log('AppState changed to:', nextAppState)

        setAppState(nextAppState)
        setIsForeground(nextAppState === 'active')

        if (nextAppState === 'active') {
            setIsRunning(true)
        } else {
            setIsRunning(false)
        }
    }

    const runTasks = async () => {
        let interval: NodeJS.Timeout | null = null

        if (isRunning && !isRunningTask) {
            setIsRunningTask(true)

            interval = setInterval(async () => {
                try {
                    for (const task of TASKS) {
                        const { name, execute } = await task(dependencies)

                        console.log(`${name} Executing in the foreground...`)

                        try {
                            await execute(dependencies)
                        } catch (taskError) {
                            console.error(
                                `Error executing task ${name}:`,
                                taskError
                            )
                            await new Promise((resolve) =>
                                setTimeout(resolve, 10000)
                            )
                            continue
                        }

                        await new Promise((resolve) =>
                            setTimeout(resolve, 10000)
                        )
                    }
                } catch (error) {
                    console.log(`Error in the task loop: ${error}`)
                }
            }, 10000)
        } else if (!isRunning) {
            if (interval) {
                clearInterval(interval)
            }
            setIsRunningTask(false)
        }

        return () => {
            if (interval) {
                clearInterval(interval)
            }
        }
    }

    useEffect(() => {
        const subscription = AppState.addEventListener(
            'change',
            handleAppStateChange
        )

        return () => {
            subscription.remove()
        }
    }, [])

    useEffect(() => {
        if (isRunning) {
            runTasks()
        }
    }, [isRunning])

    useEffect(() => {
        handleDefineTasks()
    }, [pathname])

    const clearTaskMessages = () => {
        setTaskMessages(null)
    }

    const contextValue: TaskManagerContextType = {
        taskMessages,
        clearTaskMessages,
        setTaskMessages,
    }

    return (
        <TaskManagerContext.Provider value={contextValue}>
            {children}
        </TaskManagerContext.Provider>
    )
}

// import React, {
//     createContext,
//     Dispatch,
//     SetStateAction,
//     useContext,
//     useEffect,
//     useState,
// } from 'react'
// import { useAuth } from '@/hooks/useAuth'
// import { useLocationController } from '@/controllers/location/use-location-controller'

// import * as TaskManager from 'expo-task-manager'
// import { TASKS } from '@/tasks'
// import { useThirdParty } from './third-party-context'
// import { usePathname } from 'expo-router'
// import { AppState } from 'react-native'
// import TabSync from '@/tasks/tabsync'

// export interface TaskMessage {
//     type: 'error' | 'success' | 'info'
//     message: string
//     error_message?: string
// }

// interface TaskManagerContextType {
//     taskMessages: TaskMessage | null
//     setTaskMessages: Dispatch<SetStateAction<TaskMessage | null>>
//     clearTaskMessages: () => void
// }

// const TaskManagerContext = createContext<TaskManagerContextType | undefined>(
//     undefined
// )

// export const useTaskManager = () => {
//     const context = useContext(TaskManagerContext)
//     if (!context) {
//         throw new Error(
//             'useTaskManager must be used within a TaskManagerProvider'
//         )
//     }
//     return context
// }

// export function TaskManagerProvider({
//     children,
// }: {
//     children: React.ReactNode
// }) {
//     const pathname = usePathname()
//     const { accountInfo } = useAuth()
//     const { isThirdParty } = useThirdParty()
//     const { insertLocationAsync, isErrorInsertLocation } =
//         useLocationController()

//     const [taskMessages, setTaskMessages] = useState<TaskMessage | null>(null)

//     const [appState, setAppState] = useState(AppState.currentState)
//     const [isForeground, setIsForeground] = useState(false)
//     const [isRunning, setIsRunning] = useState(false)

//     const dependencies = {
//         accountInfo,
//         isThirdParty,
//         insertLocationAsync,
//         isErrorInsertLocation,
//         setTaskMessages,
//     }

//     const handleDefineTasks = async () => {
//         try {
//             TASKS.forEach((task) => {
//                 const newTask: any = task(dependencies)
//                 const isDefined = TaskManager.isTaskDefined(newTask.name)
//                 if (!isDefined) {
//                     console.log(`${newTask.name} task not defined. Defining it`)

//                     try {
//                         TaskManager.defineTask(newTask.name, newTask.execute)
//                     } catch (error) {
//                         console.log(
//                             `${newTask.name} Error defining task: ${error}`
//                         )
//                     }
//                 }
//             })
//         } catch (error) {
//             console.log(`Error defining tasks: ${error}`)
//         }
//     }

//     const handleAppStateChange = async (nextAppState) => {
//         console.log('AppState changed to:', nextAppState)

//         setAppState(nextAppState)
//         setIsForeground(nextAppState === 'active')

//         if (nextAppState === 'active') {
//             setIsRunning(true) // Ativa o loop das tarefas
//         } else {
//             setIsRunning(false) // Para o loop das tarefas
//         }
//     }

//     const runTasks = async () => {
//         while (isRunning) {
//             try {
//                 for (const task of TASKS) {
//                     const { name, execute } = await task(dependencies)

//                     console.log(`${name} Executing in the foreground...`)

//                     try {
//                         await execute(dependencies)
//                     } catch (taskError) {
//                         console.error(
//                             `Error executing task ${name}:`,
//                             taskError
//                         )
//                         await new Promise((resolve) =>
//                             setTimeout(resolve, 10000)
//                         )
//                         continue
//                     }

//                     await new Promise((resolve) => setTimeout(resolve, 10000))
//                 }
//             } catch (error) {
//                 console.log(`Error in the task loop: ${error}`)
//             }
//         }
//     }

//     useEffect(() => {
//         const subscription = AppState.addEventListener(
//             'change',
//             handleAppStateChange
//         )

//         return () => {
//             subscription.remove() // Cleanup listener on unmount
//         }
//     }, [])

//     useEffect(() => {
//         if (isRunning) {
//             runTasks() // Inicia o ciclo das tarefas
//         }
//     }, [isRunning])

//     useEffect(() => {
//         handleDefineTasks()
//     }, [pathname])

//     const clearTaskMessages = () => {
//         setTaskMessages(null)
//     }

//     const contextValue: TaskManagerContextType = {
//         taskMessages,
//         clearTaskMessages,
//         setTaskMessages,
//     }

//     return (
//         <TaskManagerContext.Provider value={contextValue}>
//             {children}
//         </TaskManagerContext.Provider>
//     )
// }
