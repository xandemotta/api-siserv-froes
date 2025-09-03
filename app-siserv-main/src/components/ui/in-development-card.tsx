import { View } from 'react-native'
import { Card } from './card'

export default function InDevelopmentCard() {
    return (
        <Card>
            <View className="items-center justify-center bg-blue-600 rounded-md opacity-50">
                <Card.Title>Em desenvolvimento</Card.Title>
            </View>
        </Card>
    )
}
