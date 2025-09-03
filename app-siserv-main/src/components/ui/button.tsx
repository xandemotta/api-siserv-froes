import {
    FontAwesome5,
    Ionicons,
    MaterialCommunityIcons,
    Octicons,
} from '@expo/vector-icons'
import clsx from 'clsx'
import {
    ActivityIndicator,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
} from 'react-native'

import { colors } from '@/styles/colors'

type ButtonProps = TouchableOpacityProps & {
    icon?: keyof typeof MaterialCommunityIcons.glyphMap | boolean | string
    iconOcticons?: keyof typeof Octicons.glyphMap | boolean | string
    iconAwesome5?: keyof typeof FontAwesome5.glyphMap | boolean | string
    iconIonicons?: keyof typeof Ionicons.glyphMap | boolean | string
    isLoading?: boolean
    isDisabled?: boolean
    title: string
    className?: string
    textClassName?: string
}

export function Button({
    icon = false,
    iconOcticons = false,
    iconAwesome5 = false,
    iconIonicons = false,
    isLoading = false,
    isDisabled = false,
    title,
    className,
    textClassName,
    ...rest
}: ButtonProps) {
    return (
        <TouchableOpacity
            className={clsx(
                'px-5 py-3 rounded-lg flex-row gap-1 items-center justify-center',
                className,
                { 'opacity-50': isDisabled || isLoading }
            )}
            activeOpacity={0.7}
            disabled={isDisabled || isLoading}
            {...rest}
        >
            {icon && !isLoading ? (
                <MaterialCommunityIcons
                    name={icon as keyof typeof MaterialCommunityIcons.glyphMap}
                    size={22}
                    color={colors.white}
                />
            ) : iconOcticons && !isLoading ? (
                <Octicons
                    name={icon as keyof typeof Octicons.glyphMap}
                    size={22}
                    color={colors.white}
                />
            ) : iconAwesome5 && !isLoading ? (
                <FontAwesome5
                    name={icon as keyof typeof FontAwesome5.glyphMap}
                    size={22}
                    color={colors.white}
                />
            ) : iconIonicons && !isLoading ? (
                <Ionicons
                    name={icon as keyof typeof Ionicons.glyphMap}
                    size={22}
                    color={colors.white}
                />
            ) : null}

            {isLoading ? (
                <ActivityIndicator size="small" color={colors.white} />
            ) : null}

            <Text className={clsx('text-white font-subtitle', textClassName)}>
                {title}
            </Text>
        </TouchableOpacity>
    )
}
