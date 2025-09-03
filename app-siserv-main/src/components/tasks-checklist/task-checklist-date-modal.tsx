import { Modal } from 'react-native'

import DateTimePicker from '@react-native-community/datetimepicker'
import { useEffect, useState } from 'react'
import { showErrorMessage } from '@/lib/toast/toasts'

interface Props {
    date: Date
    mode: any
    onChange: (
        event: any,
        selectedDate: Date,
        currentSelectedDate: string
    ) => void
    isModalVisible: boolean
    currentSelectedDate: string
    // setCurrentSelectedDate: Dispatch<SetStateAction<boolean>>
    handleIsModalVisible: (value: boolean) => void
}

export function TaskChecklistDateModal({
    date,
    mode,
    onChange,
    isModalVisible,
    currentSelectedDate,
    // setCurrentSelectedDate,
    handleIsModalVisible,
}: Props) {
    const [newDate, setNewDate] = useState<any>({ date: '', type: '' })

    useEffect(() => {
        console.log('updating')
    }, [])

    return (
        <Modal
            animationType="none"
            transparent
            visible={isModalVisible}
            onRequestClose={() => {
                handleIsModalVisible(!isModalVisible)
            }}
        >
            {/* <View className="z-50 items-center justify-center p-4 m-4 shadow-lg bg-zinc-800 rounded-xl"> */}
            <DateTimePicker
                testID="dateTimePicker"
                timeZoneOffsetInMinutes={0}
                value={date}
                mode={mode}
                is24Hour={true}
                display="default"
                onChange={(event: any, selectedValue: any) => {
                    console.log('aa')
                    onChange(event, selectedValue, currentSelectedDate)
                }}
                onError={() => {
                    showErrorMessage(
                        'Falha ao selecionar data.',
                        'Por favor tente novamente'
                    )
                    handleIsModalVisible(!isModalVisible)
                }}
            />
            {/* </View> */}
        </Modal>
    )
}
