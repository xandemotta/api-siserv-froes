import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { Text } from 'react-native'
import { Card } from '@/components/ui/card'
import { formatDateTimeString } from '@/utils/formatters/format-date-time'
import { ILocation } from '@/services/location/create'
import clsx from 'clsx'

export default function LocationItem({ item }: any) {
    const [visible, setVisible] = useState(false)
    const lat = parseFloat(item.latitude)
    const long = parseFloat(item.longitude)

    useEffect(() => {
        setVisible(true)
    }, [])

    return (
        <View
            className={clsx('transition-transform duration-500', {
                'opacity-100 translate-x-0': visible,
                'opacity-0 translate-x-64': !visible,
            })}
        >
            <Card.Header>
                <View className="p-2">
                    <Text className="text-sm text-primary-400 font-title">
                        {'['}
                        {formatDateTimeString(item.datareg)}
                        {']: '}
                    </Text>
                    <Text className="text-sm text-white font-title">
                        {/* Latitude: {lat.toFixed(2)} Longitude: {long.toFixed(2)} */}
                        {item.rua + ', ' + item.cidade + ' - ' + item.uf}
                    </Text>
                </View>
            </Card.Header>
        </View>
    )
}
