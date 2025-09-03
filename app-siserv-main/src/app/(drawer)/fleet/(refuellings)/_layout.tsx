import { Stack } from 'expo-router';

import { colors } from '@/styles/colors';

export default function RefuellingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerTitleStyle: { color: colors.white, fontWeight: 'bold' },
      }}
      initialRouteName="index"
    >
      <Stack.Screen name="index" options={{ title: 'Abastecimento' }} />
    </Stack>
  );
}
