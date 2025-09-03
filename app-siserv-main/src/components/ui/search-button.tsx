import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Dimensions, TouchableOpacity, Animated, View } from 'react-native'

import { colors } from '@/styles/colors'
import { router } from 'expo-router'
import clsx from 'clsx'
import { useRef, useState } from 'react'
import { Input } from './input'

interface Props {
    disabled?: boolean
    onPress?: () => void
    isExpanded?: boolean
    inputValue?: string
    setInputValue?: (any?: any) => any
}

export function SearchButton({
    disabled,
    onPress,
    isExpanded,
    inputValue,
    setInputValue,
}: Props) {
    const screenWidth = Dimensions.get('window').width

    return (
        <TouchableOpacity
            className={clsx('', { 'opacity-40': disabled })}
            onPress={onPress}
            disabled={disabled}
        >
            <MaterialCommunityIcons
                name="magnify"
                size={screenWidth / 15}
                color={colors.white}
            />
        </TouchableOpacity>
    )
}
