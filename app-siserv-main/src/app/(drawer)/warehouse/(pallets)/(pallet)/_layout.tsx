import { Stack, useLocalSearchParams } from 'expo-router'

import { colors } from '@/styles/colors'

export default function PalletsLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                headerTitleStyle: { color: colors.white, fontWeight: 'bold' },
            }}
            initialRouteName="pallet-pending"
        >
            {/* <Stack.Screen name="index" options={{ title: 'Viagens' }} /> */}
            <Stack.Screen name="(tabs)" options={{ title: 'Pallets' }} />
        </Stack>
    )
}
