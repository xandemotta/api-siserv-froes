import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Dimensions, TouchableOpacity } from 'react-native'

import { colors } from '@/styles/colors'
import { router, useRouter } from 'expo-router'
import clsx from 'clsx'

interface Props {
    disabled?: boolean
}

export function HomeButton({ disabled }: Props) {
    const { push, canGoBack } = useRouter()
    const screenWidth = Dimensions.get('window').width

    const goToHome = () => {
        canGoBack() ? push('/(drawer)/(tabs)') : undefined
    }

    return (
        <TouchableOpacity
            className={clsx('', { 'opacity-40': disabled })}
            onPress={goToHome}
            disabled={disabled}
        >
            <MaterialCommunityIcons
                name="home"
                size={screenWidth / 15}
                color={colors.white}
            />
        </TouchableOpacity>
    )
}
