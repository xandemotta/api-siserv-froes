import { Text, View } from 'react-native'

import { formatDateTimeString } from '@/utils/formatters/format-date-time'
import { Avatar } from './ui/avatar'

type Props = {
    data: any
}

export function Notifications({ data }: Props) {
    return (
        <View className="flex-row items-start w-full gap-2">
            <Avatar label={'MM'} />

            <View className="flex-col justify-between flex-1 gap-1">
                <View className="flex-1 ">
                    <Text className="text-lg font-subtitle text-zinc-400">
                        {data.name}
                    </Text>
                </View>

                <Text className="text-sm font-body text-zinc-400">
                    {/* {formatDateTimeStringNormal(data.published_at)} */}
                    {formatDateTimeString(data.published_at)}
                </Text>

                <Text
                    className="text-base font-body text-zinc-200"
                    // numberOfLines={1}
                    // lineBreakMode="tail"
                >
                    {data.subject}
                </Text>

                <View className="flex-row items-center gap-4">
                    <Text
                        className="flex-1 text-base font-body text-zinc-400"
                        // numberOfLines={2}
                        // lineBreakMode="tail"
                    >
                        {data.body}
                    </Text>
                </View>
            </View>
        </View>
    )
}
