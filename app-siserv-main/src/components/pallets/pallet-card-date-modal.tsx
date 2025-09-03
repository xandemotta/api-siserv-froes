import { Modal } from 'react-native'

import DateTimePicker from '@react-native-community/datetimepicker'
import { showErrorMessage } from '@/lib/toast/toasts'

interface Props {
    date: any
    mode: any
    onChange: (event: any, selectedDate: any) => void
    isModalVisible: boolean
    handleIsModalVisible: (value: boolean) => void
}

export function PalletCardDateModal({
    date,
    mode,
    onChange,
    isModalVisible,
    handleIsModalVisible,
}: Props) {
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
                    onChange(event, selectedValue)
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
