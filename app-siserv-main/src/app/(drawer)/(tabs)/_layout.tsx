import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'

import { colors } from '@/styles/colors'
import { IS_ANDROID } from '@/utils/constants/system'
import { Text, View } from 'react-native'

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary[600],
                tabBarInactiveTintColor: colors.zinc[400],
                tabBarStyle: {
                    borderTopWidth: 0,
                    minHeight: 70,
                },
                tabBarItemStyle: {
                    paddingBottom: IS_ANDROID ? 20 : 0,
                    paddingTop: 14,
                },
                tabBarShowLabel: false,
            }}
            initialRouteName="index"
        >
            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="menu"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Menus
                            </Text>
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="news"
                options={{
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="newspaper"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Novidades
                            </Text>
                        </View>
                    ),
                }}
            />

            {/* <Tabs.Screen
        name="chat"
        options={{
          tabBarIcon: ({ size, color }) => (
            <MaterialCommunityIcons name="chat" size={size} color={color} />
          ),
        }}
      /> */}
        </Tabs>
    )
}
