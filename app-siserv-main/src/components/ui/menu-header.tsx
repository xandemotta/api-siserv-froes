import { Animated, Dimensions, Image, View } from 'react-native'
import { MenuButton } from './menu-button'
import { useAuth } from '@/hooks/useAuth'
import { HomeButton } from './home-button'
import { useNavigation } from 'expo-router'
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react'
import { SearchButton } from './search-button'
import clsx from 'clsx'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { Input } from './input'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'

interface Props {
    menuToSearch?: string
    setMenuToSearch?: Dispatch<SetStateAction<string>>
}

export function MenuHeader({ menuToSearch, setMenuToSearch }: Props) {
    const [isHome, setIsHome] = useState(true)
    const [isExpanded, setIsExpanded] = useState(false)
    // const [menuToSearch, setMenuToSearch] = useState('')

    const { accountInfo } = useAuth()
    const screenWidth = Dimensions.get('window').width
    const state = useNavigation()
    const currentRoutes: any = state.getState().routeNames

    // Animated values
    const widthAnim = useRef(new Animated.Value(screenWidth / 15)).current
    const buttonSlideAnim = useRef(new Animated.Value(0)).current // Slide
    const buttonFadeAnim = useRef(new Animated.Value(1)).current // Fade

    const toggleWidth = () => {
        Animated.timing(widthAnim, {
            toValue: isExpanded ? screenWidth / 10 : screenWidth / 3,
            duration: 300,
            useNativeDriver: false,
        }).start(() => {
            setIsExpanded(!isExpanded)
        })

        // Animate slide and fade
        Animated.parallel([
            Animated.timing(buttonSlideAnim, {
                toValue: isExpanded ? 0 : -50, // Slide left (negative value)
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(buttonFadeAnim, {
                toValue: isExpanded ? 1 : 0, // Fade out
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start()
    }

    useEffect(() => {
        if (currentRoutes.includes('news')) {
            setIsHome(false)
        }
    }, [currentRoutes])

    return (
        <View>
            <View className="flex-row items-center justify-between w-full py-2">
                <View className="flex-row items-center gap-2 ">
                    {!isExpanded ? (
                        <Animated.View
                            style={{
                                transform: [{ translateX: buttonSlideAnim }],
                                opacity: buttonFadeAnim,
                            }}
                        >
                            <MenuButton />
                        </Animated.View>
                    ) : null}

                    {!isExpanded ? (
                        <Animated.View
                            style={{
                                transform: [{ translateX: buttonSlideAnim }],
                                opacity: buttonFadeAnim,
                            }}
                        >
                            <HomeButton disabled={!isHome} />
                        </Animated.View>
                    ) : null}

                    {!isHome ? (
                        <Animated.View
                            style={{
                                width: widthAnim,
                            }}
                        >
                            <View className="flex-row ">
                                {isExpanded ? (
                                    <View className="flex-row items-center gap-2">
                                        <View className="flex-row items-center w-full gap-4 p-4 rounded-lg h-14 bg-zinc-900">
                                            <Input.Field
                                                onBlur={toggleWidth}
                                                onChangeText={(value) => {
                                                    setMenuToSearch(value)
                                                }}
                                                value={menuToSearch}
                                            />
                                        </View>
                                        <SearchButton
                                            onPress={toggleWidth}
                                            isExpanded={isExpanded}
                                        />
                                    </View>
                                ) : (
                                    <SearchButton
                                        onPress={toggleWidth}
                                        isExpanded={isExpanded}
                                    />
                                )}
                            </View>
                        </Animated.View>
                    ) : null}
                </View>

                {accountInfo?.user.company.logoUrl ? (
                    <Image
                        style={{
                            width: 50,
                            height: 50,
                            borderRadius: 10,
                            margin: 2,
                            resizeMode: 'contain',
                        }}
                        source={{ uri: accountInfo?.user.company.logoUrl }}
                    />
                ) : (
                    <MaterialCommunityIcons
                        name="account-group"
                        size={30}
                        color={colors.zinc[400]}
                    />
                )}

                {/* <Image
                    style={{
                        width: 50,
                        height: 50,
                        borderRadius: 10,
                        margin: 2,
                        resizeMode: 'contain',
                    }}
                    source={{ uri: accountInfo?.user.company.logoUrl }}
                /> */}
            </View>
        </View>
    )
}
