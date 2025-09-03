import { ReactNode } from 'react'
import { TextInput, TextInputProps, View } from 'react-native'

import { colors } from '@/styles/colors'
import clsx from 'clsx'

type InputProps = {
    children: ReactNode
    className?: string
}

function Input({ children, className }: InputProps) {
    return (
        <View
            className={clsx(
                'flex-row items-center w-full gap-4 p-4 rounded-lg h-14 bg-zinc-900',
                className
            )}
        >
            {children}
        </View>
    )
}

function InputField({ ...rest }: TextInputProps) {
    return (
        <TextInput
            className="flex-1 text-base font-normal text-white"
            placeholderTextColor={colors.zinc[400]}
            cursorColor={colors.primary[600]}
            {...rest}
        />
    )
}

Input.Field = InputField

export { Input }
