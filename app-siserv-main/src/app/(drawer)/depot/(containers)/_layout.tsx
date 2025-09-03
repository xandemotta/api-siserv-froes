import { Stack } from 'expo-router'

import { colors } from '@/styles/colors'

export default function PalletsLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                headerTitleStyle: { color: colors.white, fontWeight: 'bold' },
            }}
            initialRouteName="container-pending"
        >
            {/* <Stack.Screen name="index" options={{ title: 'Viagens' }} /> */}
            <Stack.Screen name="(tabs)" options={{ title: 'Containers' }} />
        </Stack>
    )
}
