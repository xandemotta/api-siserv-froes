import { Tabs } from 'expo-router'
import React from 'react'

import { colors } from '@/styles/colors'
import { IS_ANDROID } from '@/utils/constants/system'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text, View } from 'react-native'

export default function PortOpsTabsLayout() {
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
                name="portops-pending"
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
                name="portops-accepted"
                options={{
                    title: 'Aceitas',
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="thumb-up"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Aceitas
                            </Text>
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="portops-concluded"
                options={{
                    title: 'Concluídas',
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="check-circle"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Concluídas
                            </Text>
                        </View>
                    ),
                }}
            />
        </Tabs>
    )
}
