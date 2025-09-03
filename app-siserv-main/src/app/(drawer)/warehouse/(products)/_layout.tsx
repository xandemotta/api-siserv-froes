import { Stack, useLocalSearchParams } from 'expo-router'

import { colors } from '@/styles/colors'

export default function ProductsLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                headerTitleStyle: { color: colors.white, fontWeight: 'bold' },
            }}
            initialRouteName="pending"
        >
            {/* <Stack.Screen name="index" options={{ title: 'Viagens' }} /> */}
            <Stack.Screen name="(tabs)" options={{ title: 'Products' }} />
        </Stack>
    )
}
