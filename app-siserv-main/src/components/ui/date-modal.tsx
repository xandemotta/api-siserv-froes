import React, { useState } from 'react'
import { Modal, View, Text, TextInput, TouchableOpacity } from 'react-native'
import { OptionsModal } from './options-modal'
import { Card } from './card'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { colors } from '@/styles/colors'
import { Button } from './button'

interface Props {
    visible: boolean
    onClose: () => void
    onSave: (dateType, selectedDate) => any
    dateType?: string
    currentDate: Date
}

const DateModal = ({
    visible,
    onClose,
    onSave,
    dateType,
    currentDate,
}: Props) => {
    const padToTwoDigits = (num) => num.toString().padStart(2, '0')

    const [day, setDay] = useState(currentDate.getDate())
    const [month, setMonth] = useState(currentDate.getMonth() + 1)
    const [year, setYear] = useState(currentDate.getFullYear())
    const [hours, setHours] = useState(currentDate.getHours())
    const [minutes, setMinutes] = useState(currentDate.getMinutes())
    const [seconds, setSeconds] = useState(currentDate.getSeconds())

    const [isDayModalVisible, setIsDayModalVisible] = useState(false)
    const [isMonthModalVisible, setIsMonthModalVisible] = useState(false)
    const [isYearModalVisible, setIsYearModalVisible] = useState(false)

    const [isHoursModalVisible, setIsHoursModalVisible] = useState(false)
    const [isMinutesModalVisible, setIsMinutesModalVisible] = useState(false)
    const [isSecondsModalVisible, setIsSecondsModalVisible] = useState(false)

    const handleSave = () => {
        const selectedDate = new Date(
            year,
            month - 1,
            day,
            hours - 3,
            minutes,
            seconds
        )
        console.log(selectedDate)
        onSave(dateType, selectedDate)
    }

    const handleModalOpen = (type) => {
        if (type === 'day') setIsDayModalVisible(true)
        if (type === 'month') setIsMonthModalVisible(true)
        if (type === 'year') setIsYearModalVisible(true)
        if (type === 'hours') setIsHoursModalVisible(true)
        if (type === 'minutes') setIsMinutesModalVisible(true)
        if (type === 'seconds') setIsSecondsModalVisible(true)
    }

    const handleModalClose = (type) => {
        if (type === 'day') setIsDayModalVisible(false)
        if (type === 'month') setIsMonthModalVisible(false)
        if (type === 'year') setIsYearModalVisible(false)
        if (type === 'hours') setIsHoursModalVisible(false)
        if (type === 'minutes') setIsMinutesModalVisible(false)
        if (type === 'seconds') setIsSecondsModalVisible(false)
    }

    const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString())
    const months = [
        'Jan',
        'Fev',
        'Mar',
        'Abr',
        'Mai',
        'Jun',
        'Jul',
        'Ago',
        'Set',
        'Out',
        'Nov',
        'Dez',
    ]
    const years = Array.from({ length: 25 }, (_, i) => (2000 + i).toString())

    const handleHoursChange = (text) => {
        const value = Math.min(Math.max(parseInt(text) || 0, 0), 23)
        setHours(value)
    }

    const handleMinutesChange = (text) => {
        const value = Math.min(Math.max(parseInt(text) || 0, 0), 59)
        setMinutes(value)
    }

    const handleSecondsChange = (text) => {
        const value = Math.min(Math.max(parseInt(text) || 0, 0), 59)
        setSeconds(value)
    }

    const hoursOptions = Array.from({ length: 24 }, (_, i) => padToTwoDigits(i))
    const minutesAndSecondsOptions = Array.from({ length: 60 }, (_, i) =>
        padToTwoDigits(i)
    )

    return (
        <Modal
            animationType="fade"
            transparent
            visible={visible}
            onRequestClose={onClose}
        >
            <View className="items-center justify-center flex-1 bg-zinc-950/40">
                <View className="w-full gap-6 p-4 m-4 shadow-lg bg-zinc-800 rounded-xl">
                    <View className="flex-row items-center justify-between">
                        <Card.Title>Escolha uma data</Card.Title>

                        <TouchableOpacity onPress={onClose}>
                            <MaterialCommunityIcons
                                name="close"
                                size={22}
                                color={colors.white}
                            />
                        </TouchableOpacity>
                    </View>

                    <View className="flex-row justify-between gap-1">
                        <View className="flex-row items-center text-center rounded-lg h-14 bg-zinc-700">
                            <TouchableOpacity
                                className="items-center gap-4 p-4 "
                                onPress={() => handleModalOpen('day')}
                            >
                                <Text className="text-white ">
                                    {padToTwoDigits(day)}
                                </Text>
                            </TouchableOpacity>

                            <Text className="font-bold text-white text-md">
                                /
                            </Text>

                            <TouchableOpacity
                                className="items-center gap-4 p-4 rounded-lg h-14 "
                                onPress={() => handleModalOpen('month')}
                            >
                                <Text className="text-white ">
                                    {months[month - 1]}
                                </Text>
                            </TouchableOpacity>

                            <Text className="font-bold text-white text-md">
                                /
                            </Text>

                            <TouchableOpacity
                                className="items-center gap-4 p-4 rounded-lg h-14 "
                                onPress={() => handleModalOpen('year')}
                            >
                                <Text className="text-white">{year}</Text>
                            </TouchableOpacity>
                        </View>

                        <View className="flex-row items-center text-center rounded-lg h-14 bg-zinc-700">
                            <TouchableOpacity
                                className="items-center gap-4 p-4 "
                                onPress={() => handleModalOpen('hours')}
                            >
                                <Text className="text-white ">
                                    {padToTwoDigits(hours)}
                                </Text>
                            </TouchableOpacity>

                            <Text className="font-bold text-white text-md">
                                :
                            </Text>

                            <TouchableOpacity
                                className="items-center gap-4 p-4 "
                                onPress={() => handleModalOpen('minutes')}
                            >
                                <Text className="text-white ">
                                    {padToTwoDigits(minutes)}
                                </Text>
                            </TouchableOpacity>

                            <Text className="font-bold text-white text-md">
                                :
                            </Text>

                            <TouchableOpacity
                                className="items-center gap-4 p-4 "
                                onPress={() => handleModalOpen('seconds')}
                            >
                                <Text className="text-white ">
                                    {padToTwoDigits(seconds)}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="flex-row justify-between gap-2">
                        <Button
                            title="Cancelar"
                            className="flex-1 bg-red-800"
                            onPress={onClose}
                        />
                        <Button
                            title="OK"
                            onPress={handleSave}
                            className="flex-1 bg-primary-700"
                        />
                    </View>
                </View>

                {/* Day Options Modal */}
                <OptionsModal
                    options={() => days}
                    numColumns={7}
                    maxHeight
                    setSelectedOption={(option) => setDay(parseInt(option))}
                    isOptionsModalVisible={isDayModalVisible}
                    handleOptionsModalVisible={() => handleModalClose('day')}
                />

                {/* Month Options Modal */}
                <OptionsModal
                    options={() => months}
                    setSelectedOption={(option) =>
                        setMonth(months.indexOf(option) + 1)
                    }
                    isOptionsModalVisible={isMonthModalVisible}
                    handleOptionsModalVisible={() => handleModalClose('month')}
                />

                {/* Year Options Modal */}
                <OptionsModal
                    options={() => years}
                    setSelectedOption={(option) => setYear(parseInt(option))}
                    isOptionsModalVisible={isYearModalVisible}
                    handleOptionsModalVisible={() => handleModalClose('year')}
                />

                {/* Hours Options Modal */}
                <OptionsModal
                    options={() => hoursOptions}
                    setSelectedOption={(option) => setHours(parseInt(option))}
                    isOptionsModalVisible={isHoursModalVisible}
                    handleOptionsModalVisible={() => handleModalClose('hours')}
                />

                {/* Minutes Options Modal */}
                <OptionsModal
                    options={() => minutesAndSecondsOptions}
                    setSelectedOption={(option) => setMinutes(parseInt(option))}
                    isOptionsModalVisible={isMinutesModalVisible}
                    handleOptionsModalVisible={() =>
                        handleModalClose('minutes')
                    }
                />

                {/* Seconds Options Modal */}
                <OptionsModal
                    options={() => minutesAndSecondsOptions}
                    setSelectedOption={(option) => setSeconds(parseInt(option))}
                    isOptionsModalVisible={isSecondsModalVisible}
                    handleOptionsModalVisible={() =>
                        handleModalClose('seconds')
                    }
                />
            </View>
        </Modal>
    )
}

export default DateModal
