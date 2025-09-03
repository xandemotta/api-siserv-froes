import clsx from 'clsx'
import { SafeAreaView, View } from 'react-native'

import { IS_ANDROID } from '@/utils/constants/system'

type Props = {
    children: React.ReactNode
    className?: string
}

export function SafeScreen({ children, className }: Props) {
    return (
        <SafeAreaView className={clsx('flex-1', IS_ANDROID && `pt-12`)}>
            <View className={clsx('flex-1 p-4', className)}>{children}</View>
        </SafeAreaView>
    )
}
