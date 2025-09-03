import { ScrollView, View } from 'react-native'

import { Button } from '../ui/button'
import PortOpButtons from './portop-buttons'
import PortOpDetails from './portop-details'
import PortOpMap from './portop-map'
import PortOpRoute from './portop-route'

export function PortOpLayout() {
    return (
        <View className="flex-1 gap-4 ">
            <ScrollView>
                <View className="gap-4 p-2 bg-zinc-900 rounded-xl">
                    <View className="items-center">
                        <PortOpMap />
                        <PortOpRoute />
                    </View>
                </View>
                <View></View>
                <PortOpButtons />
                <PortOpDetails />
            </ScrollView>
            <View className="absolute bottom-0 w-full rounded-lg bg-zinc-800">
                <Button title="Iniciar Viagem" className="bg-green-800" />
            </View>
        </View>
    )
}
