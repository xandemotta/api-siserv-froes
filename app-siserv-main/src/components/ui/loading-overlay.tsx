import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { Modal } from 'react-native'
import { Loading } from './loading'

type Props = {
    shouldRender: boolean
}

export default function LoadingOverlay({ shouldRender }: Props) {
    const [renderComponent, setRenderComponent] = useState(false)

    useEffect(() => {
        let timeout: any

        if (shouldRender) {
            setRenderComponent(true)
            timeout = setTimeout(() => {
                setRenderComponent(false)
            }, 20000)
        } else {
            setRenderComponent(false)
        }

        return () => clearTimeout(timeout)
    }, [shouldRender])

    if (!renderComponent) {
        return null
    }

    return (
        <Modal
            animationType="none"
            transparent
            visible={renderComponent}
            // onRequestClose={() => {
            //     handleIsImageModalVisible(!isImageModalVisible)
            // }}
        >
            <View className="z-50 items-center justify-center flex-1 h-full bg-gray-900 opacity-40">
                <Loading size="large" />
            </View>
        </Modal>
    )
}
