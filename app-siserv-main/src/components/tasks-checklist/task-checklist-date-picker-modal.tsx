import { MaterialCommunityIcons } from '@expo/vector-icons'
import { ImageZoom } from '@likashefqet/react-native-image-zoom'
import { Modal, Pressable, View } from 'react-native'

import { colors } from '@/styles/colors'
import { Button } from '../ui/button'

import DateTimePicker, { DateType } from 'react-native-ui-datepicker'
import { Dispatch, SetStateAction, useState } from 'react'

interface Props {
    date: any
    setDate: Dispatch<SetStateAction<DateType>>
    isModalVisible: boolean
    setDateTimePicker: ({ date, type }: any) => void
    currentSelectedDate: string
    handleIsModalVisible: (value: boolean) => void
}

export function TaskChecklistDatePickerModal({
    date,
    setDate,
    isModalVisible,
    setDateTimePicker,
    currentSelectedDate,
    handleIsModalVisible,
}: Props) {
    const [newDate, setNewDate] = useState<any>({ date: '', type: '' })
    return (
        <Modal
            animationType="none"
            transparent
            visible={isModalVisible}
            onRequestClose={() => {
                handleIsModalVisible(!isModalVisible)
            }}
        >
            <View className="z-50 items-center justify-center p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                <DateTimePicker
                    mode="single"
                    date={date}
                    onChange={(params) => {
                        setDate(params.date)
                        setNewDate({
                            date: params.date,
                            type: currentSelectedDate,
                        })
                    }}
                    timePicker
                    locale="br"
                    calendarTextStyle={{ color: colors.white }}
                    yearContainerStyle={{
                        backgroundColor: colors.zinc[700],
                        borderColor: colors.zinc[700],
                    }}
                    monthContainerStyle={{
                        backgroundColor: colors.zinc[700],
                        borderColor: colors.zinc[700],
                    }}
                    headerTextStyle={{ color: colors.white }}
                    todayTextStyle={{ color: colors.white }}
                    weekDaysTextStyle={{ color: colors.white }}
                    headerButtonColor={colors.primary[400]}
                    selectedItemColor={colors.primary[700]}
                    timePickerTextStyle={{
                        color: colors.primary[400],
                    }}
                    timePickerIndicatorStyle={{
                        backgroundColor: colors.zinc[700],
                    }}
                    // height={10}
                />

                <Button
                    title="OK"
                    onPress={() => setDateTimePicker(newDate)}
                    className="w-full bg-primary-700"
                />
            </View>
        </Modal>
    )
}
