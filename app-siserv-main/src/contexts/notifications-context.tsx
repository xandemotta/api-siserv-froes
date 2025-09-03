import React, { createContext, useContext, ReactNode, useEffect } from 'react'
import * as Notifications from 'expo-notifications'
import * as Device from 'expo-device'
import { showWarningMessage } from '@/lib/toast/toasts'

interface NotificationContextType {
    showNotification: (title: string, body: string, seconds?: number) => void
    requestPermissions: () => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(
    undefined
)

export const useNotification = () => {
    const context = useContext(NotificationContext)
    if (!context) {
        throw new Error(
            'useNotification deve ser usado dentro de um NotificationProvider'
        )
    }
    return context
}

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
    useEffect(() => {
        requestPermissions()
    }, [])

    const requestPermissions = async () => {
        if (Device.isDevice) {
            const { status } = await Notifications.requestPermissionsAsync()
            if (status !== 'granted') {
                showWarningMessage('Permissão para notificações negada!')
            }
        }
    }

    const showNotification = async (
        title: string,
        body: string,
        seconds = 5
    ) => {
        await Notifications.scheduleNotificationAsync({
            content: {
                title,
                body,
            },
            trigger: { seconds },
        })
    }

    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowAlert: true,
            shouldPlaySound: true,
            shouldSetBadge: false,
        }),
    })

    return (
        <NotificationContext.Provider
            value={{ showNotification, requestPermissions }}
        >
            {children}
        </NotificationContext.Provider>
    )
}

// import React, { createContext, useContext, ReactNode } from 'react'
// import { Platform } from 'react-native'
// import PushNotification from 'react-native-push-notification'

// const NotificationContext = createContext({
//     showNotification: (title: string, message: string) => {},
// })

// PushNotification.createChannel(
//     {
//         channelId: 'default-channel',
//         channelName: 'Default Channel',
//         channelDescription: 'Canal padrão para notificações',
//         importance: 4,
//         vibrate: true,
//     },
//     (created) => console.log(`Canal criado: ${created}`)
// )

// PushNotification.configure({
//     onNotification: function (notification) {
//         console.log('NOTIFICAÇÃO RECEBIDA:', notification)
//     },
//     requestPermissions: Platform.OS === 'ios', // Aqui tem que ser assim pois se simplesmente colocar true quebra todo o APP, forçando usar firebase
// })

// export const NotificationProvider = ({ children }: { children: ReactNode }) => {
//     const showNotification = (title: string, message: string) => {
//         PushNotification.localNotification({
//             channelId: 'default-channel', // Adicionar o canal criado aqui!
//             title,
//             message,
//             playSound: true,
//             soundName: 'default',
//             importance: 'high',
//         })
//     }

//     return (
//         <NotificationContext.Provider value={{ showNotification }}>
//             {children}
//         </NotificationContext.Provider>
//     )
// }

// export const useNotification = () => {
//     return useContext(NotificationContext)
// }
