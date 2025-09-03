import clsx from 'clsx'
import { ReactNode } from 'react'
import { Text, TextProps, View } from 'react-native'

type Props = {
    children: ReactNode
    className?: string
}

function Card({ children, className }: Props) {
    return (
        <View
            className={clsx(
                'gap-4 overflow-hidden rounded-xl p-3 bg-zinc-900 mb-4 ',
                className
            )}
        >
            {children}
        </View>
    )
}

function Header({ children }: Props) {
    return <View className="w-full rounded-lg bg-zinc-800">{children}</View>
}

function Content({ children }: Props) {
    return <View className="gap-2">{children}</View>
}

function Footer({ children }: Props) {
    return (
        <View className="flex-row items-center justify-between flex-1">
            {children}
        </View>
    )
}

function Title({ ...rest }: TextProps) {
    return <Text className="text-base text-white font-title" {...rest} />
}

function Subtitle({ ...rest }: TextProps) {
    return (
        <Text
            className="text-[13px] leading-[20px] font-subtitle text-zinc-400"
            numberOfLines={2}
            {...rest}
        />
    )
}

Card.Header = Header
Card.Content = Content
Card.Footer = Footer

Card.Title = Title
Card.Subtitle = Subtitle

export { Card }
