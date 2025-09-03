import * as React from 'react'
import Svg, { Path } from 'react-native-svg'
import TruckChassis from './truck-chassis'
import { Dimensions, View } from 'react-native'
import TruckAxle from './truck-axle'
import TruckTire from './truck-tire'
import clsx from 'clsx'
import { TouchableOpacity } from 'react-native-gesture-handler'
import Chassis from './chassis'

interface Props {
    className: string
    size?: number
    setCurrentTire?: (nopneu: number) => void
    currentTire: number
}

export default function Truck({
    className,
    size,
    setCurrentTire,
    currentTire,
}: Props) {
    const { width, height } = Dimensions.get('window')

    // console.log({ screenWidth, screenHeight })

    const multiplier = size ? size : 0.7
    const screenWidth = width * multiplier
    const screenHeight = height * multiplier
    return (
        <View className={className}>
            <View className="absolute left-0 right-0 items-center flex-1 opacity-40">
                {/* <TruckChassis width={screenWidth} height={screenHeight} /> */}
                <Chassis width={screenWidth} height={screenHeight} />
            </View>

            <View
                className="z-30 items-center justify-center "
                style={{ height: screenHeight * 1.12 }}
            >
                <View className="flex-col justify-between w-full">
                    <View
                        className="flex-row items-center justify-center "
                        style={{ height: screenHeight / 20 }}
                    >
                        <TruckTire
                            width={screenWidth / 8}
                            height={screenHeight / 8}
                            onPress={
                                setCurrentTire
                                    ? () => setCurrentTire(1)
                                    : undefined
                            }
                            className={clsx('', {
                                'bg-green-400 rounded-lg': currentTire == 1,
                            })}
                        />

                        <TruckAxle width={screenWidth / 2} />
                        <TruckTire
                            width={screenWidth / 8}
                            height={screenHeight / 8}
                            onPress={
                                setCurrentTire
                                    ? () => setCurrentTire(6)
                                    : undefined
                            }
                            className={clsx('', {
                                'bg-green-400 rounded-lg': currentTire == 6,
                            })}
                        />
                    </View>

                    {/* Dummy Separator Axle */}
                    <View
                        className="flex-row items-center justify-center opacity-0"
                        style={{ height: screenHeight / 4 }}
                    >
                        <TruckTire
                            width={screenWidth / 8}
                            height={screenHeight / 8}
                        />

                        <TruckAxle width={screenWidth / 2} />
                        <TruckTire
                            width={screenWidth / 8}
                            height={screenHeight / 8}
                        />
                    </View>

                    <View
                        className="gap-4"
                        // style={{ height: screenHeight / 4 }}
                    >
                        <View
                            className="flex-row items-center justify-center gap-2"
                            style={{ height: screenHeight / 10 }}
                        >
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(2)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg': currentTire == 2,
                                })}
                            />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(3)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg': currentTire == 3,
                                })}
                            />

                            <TruckAxle width={screenWidth / 2} />

                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(7)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg': currentTire == 7,
                                })}
                            />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(8)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg': currentTire == 8,
                                })}
                            />
                        </View>
                        <View
                            className="flex-row items-center justify-center gap-2"
                            style={{ height: screenHeight / 10 }}
                        >
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(4)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg': currentTire == 4,
                                })}
                            />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(5)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg': currentTire == 5,
                                })}
                            />

                            <TruckAxle width={screenWidth / 2} />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(9)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg': currentTire == 9,
                                })}
                            />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(10)
                                        : undefined
                                }
                                className={clsx('', {
                                    'bg-green-400 rounded-lg':
                                        currentTire == 10,
                                })}
                            />
                        </View>

                        {/* <View
                            className="flex-row items-center justify-center gap-2"
                            style={{ height: screenHeight / 10 }}
                        >
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(6)
                                        : undefined
                                }
                            />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(7)
                                        : undefined
                                }
                            />

                            <TruckAxle width={screenWidth / 2} />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(13)
                                        : undefined
                                }
                            />
                            <TruckTire
                                width={screenWidth / 8}
                                height={screenHeight / 8}
                                onPress={
                                    setCurrentTire
                                        ? () => setCurrentTire(14)
                                        : undefined
                                }
                            />
                        </View> */}
                    </View>
                </View>
            </View>
        </View>
    )
}
