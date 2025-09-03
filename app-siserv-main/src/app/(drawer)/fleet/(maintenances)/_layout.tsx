import { Stack } from 'expo-router'

import { colors } from '@/styles/colors'

export default function ImagesLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                headerTitleStyle: { color: colors.white, fontWeight: 'bold' },
            }}
            initialRouteName="maintenance-pending"
        >
            <Stack.Screen name="(tabs)" options={{ title: 'Manutenções' }} />
        </Stack>
    )
}
