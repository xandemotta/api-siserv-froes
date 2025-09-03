import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Link, Route } from 'expo-router'
import { Text, View } from 'react-native'
import { Card } from '../ui/card'

type Props = {
    message: string
    redirect: Route<string>
}

export default function TravelCancel({ message, redirect }: Props) {
    return (
        <View className="items-center justify-center flex-1">
            <View className="items-center gap-2">
                <MaterialCommunityIcons
                    name="cancel"
                    size={42}
                    color={colors.danger}
                />

                <Text className="text-xl text-white font-title">{message}</Text>

                <Card.Subtitle>
                    Você não tem mais acesso a essa viagem.
                </Card.Subtitle>

                <Link href={redirect}>
                    <Text className="text-subtitle text-[#2e78b7]">
                        Voltar ao tela de viagens
                    </Text>
                </Link>
            </View>
        </View>
    )
}
