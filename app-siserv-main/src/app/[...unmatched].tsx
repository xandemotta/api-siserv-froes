import { Link } from 'expo-router'
import { Text, View } from 'react-native'

import { Screen } from '@/components/ui/screen'

export default function NotFoundScreen() {
    return (
        <Screen className="justify-center gap-4 bg-black">
            <View className="items-center justify-center flex-1">
                <Text className="text-xl text-white font-title">
                    Essa tela não existe
                </Text>

                <Link href="/" className="mt-2">
                    <Text className="text-subtitle text-[#2e78b7]">
                        Voltar ao início!
                    </Text>
                </Link>
            </View>
        </Screen>
    )
}
