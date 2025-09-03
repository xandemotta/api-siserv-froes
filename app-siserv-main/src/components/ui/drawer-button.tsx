import {
    FontAwesome5,
    MaterialCommunityIcons,
    Octicons,
} from '@expo/vector-icons'
import clsx from 'clsx'
import {
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
    View,
} from 'react-native'

import { colors } from '@/styles/colors'

export type IconNameType = keyof typeof MaterialCommunityIcons.glyphMap
export type IconNameOcticonsType = keyof typeof Octicons.glyphMap
export type IconNameAwesome5Type = keyof typeof FontAwesome5.glyphMap

interface TabBarButtonProps extends TouchableOpacityProps {
    title?: string
    isFocused?: boolean
    isDivider?: boolean
    iconName?: IconNameType
    iconNameOcticons?: IconNameOcticonsType
    iconNameAwesome5?: IconNameAwesome5Type
    notifications?: number
}

export function DrawerButton({
    title = '',
    iconName,
    iconNameOcticons,
    iconNameAwesome5,
    isDivider = false,
    isFocused = true,
    notifications,
    ...rest
}: TabBarButtonProps) {
    return (
        <TouchableOpacity
            activeOpacity={0.7}
            className={clsx('py-2 w-full', {
                'border-b mr-2 border-zinc-800': isDivider,
            })}
            {...rest}
        >
            <View
                className={clsx(
                    'flex-row items-center gap-4 w-full h-14 px-6 -ml-2',
                    {
                        'bg-primary-950 rounded-r-full': isFocused,
                    }
                )}
            >
                {iconName ? (
                    <MaterialCommunityIcons
                        name={iconName}
                        size={20}
                        color={
                            isFocused ? colors.primary[300] : colors.zinc[400]
                        }
                    />
                ) : iconNameOcticons ? (
                    <Octicons
                        name={iconNameOcticons}
                        size={20}
                        color={
                            isFocused ? colors.primary[300] : colors.zinc[400]
                        }
                    />
                ) : iconNameAwesome5 ? (
                    <FontAwesome5
                        name={iconNameAwesome5}
                        size={20}
                        color={
                            isFocused ? colors.primary[300] : colors.zinc[400]
                        }
                    />
                ) : null}

                <Text
                    className={clsx(
                        'text-white font-subtitle text-base flex-1',
                        {
                            'text-primary-300': isFocused,
                        }
                    )}
                >
                    {title}
                </Text>

                {notifications !== undefined && notifications > 0 ? (
                    <Text
                        className={clsx('text-primary-400 text-sm font-body', {
                            'text-white': isFocused,
                        })}
                    >
                        {notifications}
                    </Text>
                ) : null}
            </View>
        </TouchableOpacity>
    )
}
