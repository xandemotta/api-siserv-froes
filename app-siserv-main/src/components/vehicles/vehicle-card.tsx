import clsx from 'clsx'
import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

import { colors } from '@/styles/colors'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { Card } from '../ui/card'

type Props = {
    plate: string | undefined | null

    onPress: () => void

    disabled: boolean
    isLoading: boolean
    isSubmiting: boolean
    success: boolean | null
    isUnlinking?: boolean

    vehicleType: string
    setVehicleType: Dispatch<SetStateAction<string>>
    setUnlinkVehicle?: Dispatch<SetStateAction<boolean>>
}

export function VehicleCard({
    plate,

    onPress,

    success,
    disabled,
    isLoading,
    isSubmiting,
    isUnlinking,

    vehicleType,
    setVehicleType,
    setUnlinkVehicle,
}: Props) {
    return (
        <TouchableOpacity>
            <Card
                className={clsx('flex-row items-center justify-between', {
                    'opacity-50': disabled,
                })}
            >
                <MaterialCommunityIcons
                    name={
                        vehicleType === 'Tração'
                            ? 'truck-flatbed'
                            : vehicleType === 'Reboque 1'
                              ? 'truck-trailer'
                              : 'truck-trailer'
                    }
                    size={30}
                    color={colors.white}
                />
                <View>
                    <View className="flex-row items-center gap-2 justify between">
                        <Card.Subtitle>Placa:</Card.Subtitle>
                        <Text className="text-white font-title">{plate}</Text>

                        {isUnlinking ? (
                            <MaterialCommunityIcons
                                name="close-circle"
                                size={20}
                                color={colors.danger}
                            />
                        ) : isSubmiting ? (
                            <MaterialCommunityIcons
                                name="check-circle"
                                size={20}
                                color={colors.primary[500]}
                            />
                        ) : (
                            <MaterialCommunityIcons
                                name="close-circle"
                                size={20}
                                className="opacity-0"
                            />
                        )}
                    </View>

                    <View className="flex-row">
                        <Card.Subtitle>Tipo: </Card.Subtitle>
                        <Card.Title>{vehicleType}</Card.Title>
                    </View>
                </View>
                <View
                    className={clsx(
                        'items-center justify-center rounded-xl p-1',
                        {
                            'opacity-50': disabled,
                        }
                    )}
                >
                    {isLoading ? (
                        <ActivityIndicator size="small" color={colors.white} />
                    ) : (
                        <View className="flex-row gap-4">
                            {plate && vehicleType !== 'Tração' ? (
                                <View className="flex-row">
                                    <TouchableOpacity
                                        onPress={
                                            disabled ||
                                            isLoading ||
                                            !setUnlinkVehicle
                                                ? undefined
                                                : () => {
                                                      setUnlinkVehicle(
                                                          !isUnlinking
                                                      )

                                                      console.log(isUnlinking)

                                                      setVehicleType(
                                                          vehicleType
                                                      )
                                                  }
                                        }
                                    >
                                        <MaterialCommunityIcons
                                            name="close-thick"
                                            size={45}
                                            color={colors.white}
                                        />
                                    </TouchableOpacity>
                                </View>
                            ) : (
                                <View className="flex-row opacity-10">
                                    <TouchableOpacity onPress={undefined}>
                                        <MaterialCommunityIcons
                                            name="close-thick"
                                            size={45}
                                            color={colors.white}
                                        />
                                    </TouchableOpacity>
                                </View>
                            )}
                            <View className="flex-row">
                                <TouchableOpacity
                                    onPress={
                                        disabled || isLoading
                                            ? undefined
                                            : () => {
                                                  onPress()
                                                  setVehicleType(vehicleType)
                                              }
                                    }
                                >
                                    <MaterialCommunityIcons
                                        name="qrcode"
                                        size={45}
                                        color={colors.white}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                </View>
            </Card>
        </TouchableOpacity>
    )
}
