import { ThemeProvider } from '@react-navigation/native'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { StatusBar } from 'expo-status-bar'
import FlashMessage from 'react-native-flash-message'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { AuthProvider } from '@/contexts/auth-context'
import { clientPersister } from '@/lib/mmkv/client-persister'
import { queryClient } from '@/lib/react-query/query-client'
import DarkTheme from '@/styles/navigation-theme'
import { styles } from '@/styles/toast'
import { TaskManagerProvider } from '@/contexts/task-context'
import { Dimensions } from 'react-native'
import { ThirdPartyProvider } from '@/contexts/third-party-context'
import { DBProvider } from '@/contexts/db-context'
import { PermissionsProvider } from '@/contexts/permissions-context'
import { NotificationProvider } from '@/contexts/notifications-context'

export function Providers({ children }: { children: React.ReactNode }) {
    const screenWidth = Dimensions.get('window').width
    const toastPosition = screenWidth >= 800 ? 'center' : 'top'

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <ThemeProvider value={DarkTheme}>
                    <PersistQueryClientProvider
                        client={queryClient}
                        persistOptions={{ persister: clientPersister }}
                    >
                        <NotificationProvider>
                            <ThirdPartyProvider>
                                <DBProvider>
                                    <AuthProvider>
                                        <PermissionsProvider>
                                            <TaskManagerProvider>
                                                {children}
                                            </TaskManagerProvider>
                                        </PermissionsProvider>
                                    </AuthProvider>
                                </DBProvider>
                            </ThirdPartyProvider>
                        </NotificationProvider>

                        <FlashMessage position="top" style={styles.toast} />

                        <StatusBar style="light" />
                    </PersistQueryClientProvider>
                </ThemeProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    )
}
