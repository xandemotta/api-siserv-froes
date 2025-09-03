import { Stack } from 'expo-router'

import { colors } from '@/styles/colors'

export default function TiresLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                headerTitleStyle: { color: colors.white, fontWeight: 'bold' },
            }}
            initialRouteName="tire-maintenance-pending"
        >
            <Stack.Screen name="(tabs)" options={{ title: 'Pneus' }} />
        </Stack>
    )
}
