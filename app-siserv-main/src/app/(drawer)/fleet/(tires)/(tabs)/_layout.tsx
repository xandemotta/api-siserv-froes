import { Tabs } from 'expo-router'
import React from 'react'

import { colors } from '@/styles/colors'
import { IS_ANDROID } from '@/utils/constants/system'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Text, View } from 'react-native'

export default function TiresTabsLayout() {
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
                name="tire-maintenance-pending"
                options={{
                    title: 'Enviar',
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="timer-cog"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Enviar
                            </Text>
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="tire-maintenance-accepted"
                options={{
                    title: 'Em andamento',
                    tabBarIcon: ({ size, color }) => (
                        <View className="items-center w-32">
                            <MaterialCommunityIcons
                                name="cog-sync"
                                size={size}
                                color={color}
                            />
                            <Text className="font-bold text-zinc-300">
                                Em andamento
                            </Text>
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="tire-maintenance-concluded"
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
