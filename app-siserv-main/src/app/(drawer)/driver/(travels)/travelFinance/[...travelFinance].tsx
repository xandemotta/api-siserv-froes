import { Screen } from '@/components/ui/screen'
import { ITravel } from '@/types/entities/travel'
import { Stack, useLocalSearchParams } from 'expo-router'
import { Text, View } from 'react-native'
import { PieChart } from 'react-native-gifted-charts'

export default function TravelFinance() {
    const { travelFinance }: any = useLocalSearchParams()
    const _travelFinance: ITravel = JSON.parse(travelFinance)

    const pieData = [
        {
            value: 47,
            color: '#009FFF',
            gradientCenterColor: '#006DFF',
            // focused: true,
        },
        { value: 40, color: '#93FCF8', gradientCenterColor: '#3BE9DE' },
        { value: 16, color: '#BDB2FA', gradientCenterColor: '#8F80F3' },
        { value: 3, color: '#FFA5BA', gradientCenterColor: '#FF7F97' },
    ]
    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Viagem N.º ${_travelFinance.noviagem}`,
                }}
            />

            <Screen>
                <View className="items-center justify-center">
                    <PieChart
                        data={pieData}
                        donut
                        showGradient
                        sectionAutoFocus
                        radius={90}
                        innerRadius={60}
                        innerCircleColor={'#232B5D'}
                        focusOnPress
                        isAnimated
                        animationDuration={500}
                        centerLabelComponent={() => {
                            return (
                                <View
                                    style={{
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 22,
                                            color: 'white',
                                            fontWeight: 'bold',
                                        }}
                                    >
                                        47%
                                    </Text>
                                    <Text
                                        style={{ fontSize: 14, color: 'white' }}
                                    >
                                        Excellent
                                    </Text>
                                </View>
                            )
                        }}
                    />
                </View>
            </Screen>
        </>
    )
}
