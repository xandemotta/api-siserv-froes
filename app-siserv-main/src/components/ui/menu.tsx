import { Dimensions, Pressable, Text, TouchableOpacity } from 'react-native'
import { Card } from './card'
import { View } from 'react-native'
import {
    FontAwesome5,
    MaterialCommunityIcons,
    Octicons,
} from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { router, useRouter } from 'expo-router'
import clsx from 'clsx'

const screenWidth = Dimensions.get('window').width
const screenHeight = Dimensions.get('window').height

const buttonsPerRow = 4
const buttonsPerColumn = 4

const buttonWidth = screenWidth / buttonsPerRow - 16
const buttonHeight = screenHeight / buttonsPerColumn - 16

const buttonSize =
    Math.min(screenWidth / buttonsPerRow, screenHeight / buttonsPerColumn) - 16

const getTextSize = () => {
    if (screenWidth >= 1280) return 24 // xl
    if (screenWidth >= 1024) return 18 // lg
    if (screenWidth >= 768) return 16 // md
    if (screenWidth >= 640) return 14 // sm
    return 12 // xs
}

interface Props {
    item: any
    customFunction?: () => void
    size?: number
}

export function Menu({ item, customFunction, size }: Props) {
    const { push } = useRouter()

    return (
        <>
            {item.notifications > 0 ? (
                <View
                    className="absolute top-0 right-0 z-50 items-center justify-center mx-4 rounded-full bg-primary-700"
                    style={{
                        width: (buttonSize * (size ? size : 1)) / 4,
                        height: (buttonSize * (size ? size : 1)) / 4,
                    }}
                >
                    <Card.Title
                        className={clsx(
                            'relative font-bold text-center text-white',
                            {
                                'text-xs': item.notifications > 99,
                            }
                        )}
                    >
                        {item.notifications > 99 ? '+99' : item.notifications}
                    </Card.Title>
                </View>
            ) : null}

            {item.inDevelopment > 0 ? (
                <View
                    className="absolute top-0 right-0 z-50 items-center justify-center mx-4 bg-blue-700 rounded-full"
                    style={{
                        width: (buttonSize * (size ? size : 1)) / 4,
                        height: (buttonSize * (size ? size : 1)) / 4,
                    }}
                >
                    <MaterialCommunityIcons
                        name="code-tags"
                        size={(buttonSize * (size ? size : 1)) / 6}
                        color={colors.white}
                    />
                </View>
            ) : null}

            <TouchableOpacity
                onPress={
                    item.enabled === true
                        ? () => {
                              item?.redirect?.length > 0
                                  ? push(item.redirect)
                                  : null
                              customFunction ? customFunction() : null
                          }
                        : undefined
                }
                className={clsx('relative', {
                    'opacity-50': !item.enabled || item.inDevelopment,
                })}
            >
                <View className="flex-col items-center justify-center ">
                    <View
                        style={{
                            width: buttonSize * (size ? size : 1),
                            height: buttonSize * (size ? size : 1),
                        }}
                        className="items-center justify-center rounded-full bg-zinc-900"
                    >
                        {item.iconName ? (
                            <MaterialCommunityIcons
                                name={item.iconName}
                                size={(buttonSize * (size ? size : 1)) / 2}
                                color={colors.zinc[400]}
                            />
                        ) : item.iconNameOcticons ? (
                            <Octicons
                                name={item.iconNameOcticons}
                                size={(buttonSize * (size ? size : 1)) / 2}
                                color={colors.zinc[400]}
                            />
                        ) : (
                            <FontAwesome5
                                name={item.iconNameAwesome5}
                                size={(buttonSize * (size ? size : 1)) / 2}
                                color={colors.zinc[400]}
                            />
                        )}
                        {/* <MaterialCommunityIcons
                        name={item.iconName}
                        size={buttonSize * (size ? size : 1) / 2}
                        color={colors.zinc[400]}
                    /> */}

                        {/* <View className="flex-col items-center">
                            <Text className="text-lg font-title text-zinc-300">
                                {item.title}
                            </Text>
                        </View> */}

                        {/* <View className="flex-row items-center justify-end gap-2">
                            <Text className="font-subtitle text-primary-400">
                                {item.notifications}
                            </Text>

                            <MaterialCommunityIcons
                                name="chevron-right"
                                size={35}
                                color={colors.zinc[400]}
                            />
                        </View> */}
                        {/* </TouchableOpacity> */}
                    </View>
                    <View className="items-center justify-center">
                        <Text
                            style={{ fontSize: getTextSize() }}
                            className="text-center font-title text-zinc-300"
                        >
                            {item.title}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </>
    )
}
