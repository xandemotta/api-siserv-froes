import React, { Dispatch, SetStateAction, useState, useCallback } from 'react'
import { View, TouchableOpacity } from 'react-native'
import { Card } from '../ui/card'
import { getDateTimeStringFields } from '@/utils/formatters/format-date-time'
import { ITask } from '@/types/entities/tasks'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import DateModal from '../ui/date-modal'

interface Props {
    dates: any
    setDates: Dispatch<SetStateAction<any>>
}

export function TaskChecklistCardDetails({ dates, setDates }: Props) {
    const [currentSelectedDate, setCurrentSelectedDate] = useState<
        string | null
    >(null)
    const [tempDate, setTempDate] = useState(new Date())
    const [isDateModalVisible, setIsDateModalVisible] = useState(false)

    const handleDateModalSave = useCallback(
        (dateType: string, selectedDate: Date) => {
            setDates((prevDates) => ({
                ...prevDates,
                [dateType]: selectedDate.toISOString(),
            }))
            setIsDateModalVisible(false)
        },
        [setDates]
    )

    const handleDateModalOpen = useCallback(
        (dateType: string) => {
            setCurrentSelectedDate(dateType)
            setTempDate(
                dates[dateType] ? new Date(dates[dateType]) : new Date()
            )
            setIsDateModalVisible(true)
        },
        [dates]
    )

    return (
        <View>
            <View>
                <Card.Subtitle>
                    Confira os detalhes da tarefa abaixo:
                </Card.Subtitle>

                <View className="flex-col gap-4 p-4 bg-zinc-900 rounded-xl">
                    {[
                        {
                            label: 'Data chegada\nveiculo:',
                            dateType: 'dateVehicleArrival',
                            icon: 'truck-check',
                            iconColor: colors.primary[400],
                        },
                        {
                            label: 'Data inicio\ntarefa:',
                            dateType: 'dateStartTask',
                            icon: 'calendar-remove',
                            iconColor: colors.danger,
                        },
                        {
                            label: 'Data fim\ntarefa:',
                            dateType: 'dateEndTask',
                            icon: 'calendar-check',
                            iconColor: colors.primary[400],
                        },
                        {
                            label: 'Data saida\nveiculo:',
                            dateType: 'dateVehicleDeparture',
                            icon: 'truck-fast',
                            iconColor: colors.danger,
                        },
                    ].map(({ label, dateType, icon, iconColor }: any) => (
                        <TouchableOpacity
                            key={dateType}
                            onPress={() => handleDateModalOpen(dateType)}
                        >
                            <View className="flex-row gap-2">
                                <View className="flex-1">
                                    <Card.Subtitle>{label}</Card.Subtitle>
                                </View>
                                <View className="flex-2">
                                    <View className="flex-row items-center gap-4">
                                        <Card.Title>
                                            {
                                                getDateTimeStringFields(
                                                    dates[dateType]
                                                ).date
                                            }
                                        </Card.Title>
                                        <Card.Title>
                                            {
                                                getDateTimeStringFields(
                                                    dates[dateType]
                                                ).time
                                            }
                                        </Card.Title>
                                        <MaterialCommunityIcons
                                            name={icon}
                                            size={25}
                                            color={iconColor}
                                        />
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <DateModal
                visible={isDateModalVisible}
                onClose={() => setIsDateModalVisible(false)}
                onSave={handleDateModalSave}
                dateType={currentSelectedDate}
                currentDate={tempDate}
            />
        </View>
    )
}
