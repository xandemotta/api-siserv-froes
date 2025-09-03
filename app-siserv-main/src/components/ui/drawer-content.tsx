import { DrawerContentComponentProps } from '@react-navigation/drawer'
import clsx from 'clsx'
import { ScrollView, Text, View } from 'react-native'

import { DrawerButton } from '@/components/ui/drawer-button'
import { useAuth } from '@/hooks/useAuth'
import { CustomOptions } from '@/types/navigation'
import { Card } from './card'
import React from 'react'
import { useRouter } from 'expo-router'

export function DrawerContent(drawerProps: DrawerContentComponentProps) {
    const { accountInfo, signOut } = useAuth()
    const { push } = useRouter()

    const truckPlate =
        (accountInfo &&
            accountInfo?.user?.vehicles &&
            accountInfo?.user?.vehicles.find(
                (vehicle) => vehicle?.vehicleType === 'TRACAO'
            )?.plate) ??
        'Sem placa'

    const trailerPlate =
        (accountInfo &&
            accountInfo?.user?.vehicles &&
            accountInfo?.user?.vehicles.find(
                (vehicle) => vehicle?.vehicleType === 'REBOQUE'
            )?.plate) ??
        'Sem placa'

    const trailerPlate2 =
        (accountInfo &&
            accountInfo?.user?.vehicles &&
            accountInfo?.user?.vehicles.find(
                (vehicle) => vehicle?.vehicleType === 'REBOQUE2'
            )?.plate) ??
        'Sem placa'

    return (
        <View className="flex-1 overflow-hidden">
            <View
                className={clsx(
                    'flex-row gap-2 pb-4 w-full border-b border-zinc-800 items-center mt-16'
                )}
            >
                <View className="items-center justify-center ml-4 rounded-full h-14 w-14 bg-zinc-800">
                    <Text className="text-lg text-white font-subtitle">
                        {accountInfo?.user.name
                            .substring(0, 2)
                            .toLocaleUpperCase() ?? 'MM'}
                    </Text>
                </View>

                <View>
                    <Text
                        className="overflow-hidden text-lg text-white font-title"
                        numberOfLines={1}
                    >
                        {accountInfo?.user.name ?? 'Usuário'}
                    </Text>

                    {accountInfo?.user.userType == 'DRIVER' ? (
                        <>
                            <View className="flex-row items-center">
                                <Card.Subtitle>Tração: </Card.Subtitle>

                                <Text className="text-[13px] leading-[20px] text-white font-title">
                                    {truckPlate ?? 'Sem tração informada'}
                                </Text>
                            </View>

                            <View className="flex-row items-center">
                                <Card.Subtitle>Reboque: </Card.Subtitle>

                                <Text className="text-[13px] leading-[20px] text-white font-title">
                                    {trailerPlate ?? 'Sem reboque informado'}
                                </Text>
                            </View>

                            {trailerPlate ? (
                                <View className="flex-row items-center">
                                    <Card.Subtitle>Reboque 2: </Card.Subtitle>

                                    <Text className="text-[13px] leading-[20px] text-white font-title">
                                        {trailerPlate2 ??
                                            'Sem reboque informado'}
                                    </Text>
                                </View>
                            ) : null}
                        </>
                    ) : null}
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 42 }}
            >
                <View>
                    {drawerProps.state.routes.map((route, index) => {
                        const isFocused = drawerProps.state.index === index
                        const options = drawerProps.descriptors[route.key]
                            .options as CustomOptions

                        if (options.title === undefined) {
                            return
                        }

                        const onPress = () => {
                            const event = drawerProps.navigation.emit({
                                type: 'drawerItemPress',
                                canPreventDefault: true,
                                target: route.key,
                            })

                            if (!isFocused && !event.defaultPrevented) {
                                drawerProps.navigation.navigate(
                                    route.name,
                                    route.params
                                )
                            }
                        }

                        return (
                            <View key={route.key} className="w-full">
                                {options.sectionTitle && (
                                    <Text className="mt-6 ml-4 text-sm uppercase text-zinc-400 font-title">
                                        {options.sectionTitle}
                                    </Text>
                                )}

                                <DrawerButton
                                    title={options.title}
                                    isFocused={isFocused}
                                    iconName={options.iconName}
                                    iconNameOcticons={options.iconNameOcticons}
                                    iconNameAwesome5={options.iconNameAwesome5}
                                    isDivider={options.isDivider}
                                    notifications={options.notifications}
                                    onPress={onPress}
                                />
                            </View>
                        )
                    })}
                </View>

                <View>
                    <Text className="mt-6 ml-4 text-sm uppercase text-zinc-400 font-title">
                        Outras opções
                    </Text>

                    <DrawerButton
                        title="Sincronização"
                        isFocused={false}
                        iconName="database"
                        onPress={() => push('/(drawer)/sync')}
                    />
                    <DrawerButton
                        title="Sair da conta"
                        isFocused={false}
                        iconName="logout"
                        onPress={signOut}
                    />
                </View>
            </ScrollView>
        </View>
    )
}
