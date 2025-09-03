import '@/styles/global.css'

import {
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    useFonts,
} from '@expo-google-fonts/poppins'
import { Slot } from 'expo-router'

import { Providers } from '@/components/providers'
import { Loading } from '@/components/ui/loading'
import { Screen } from '@/components/ui/screen'

export default function RootLayout() {
    const [isFontsLoaded] = useFonts({
        Poppins_400Regular,
        Poppins_500Medium,
        Poppins_600SemiBold,
    })

    if (!isFontsLoaded) {
        return (
            <Screen className="bg-black">
                <Loading size="large" />
            </Screen>
        )
    }

    return (
        <Providers>
            <Slot />
        </Providers>
    )
}
