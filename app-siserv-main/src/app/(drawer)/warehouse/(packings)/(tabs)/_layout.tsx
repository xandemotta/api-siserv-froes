import { Tabs } from 'expo-router'
import React from 'react'

import { colors } from '@/styles/colors'
import { IS_ANDROID } from '@/utils/constants/system'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text, View } from 'react-native'

export default function PackingsTabsLayout() {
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
        >
            <Tabs.Screen
                name="packings-pending"
                options={{
                    title: 'Pendentes',
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="clock-alert"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Pendentes
                            </Text>
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="packings-check"
                options={{
                    title: 'Conferência',
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="format-list-checks"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Conferência
                            </Text>
                        </View>
                    ),
                }}
            />
            {/* <Tabs.Screen
                name="packings-concluded"
                options={{
                    title: 'Concluídos',
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="check-circle"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Concluídos
                            </Text>
                        </View>
                    ),
                }}
            /> */}
        </Tabs>
    )
}
