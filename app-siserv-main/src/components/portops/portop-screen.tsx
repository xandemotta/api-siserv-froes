import { PortOpLayout } from '@/components/portops/portop-layout'
import { AnswerTravel } from '@/components/travel/answer-travel'
import { DeclineModal } from '@/components/travel/decline-modal'
import TravelCancel from '@/components/travel/travel-cancel'
import { Screen } from '@/components/ui/screen'
import { useImageCamera } from '@/contexts/image-camera-context'
import { usePortOpsController } from '@/controllers/portops/use-portops-controller'
import { Stack } from 'expo-router'
import ImageCamera from '../images/image-camera'

export default function PortOpScreen() {
    const {
        data,
        isDeclineModalVisible,
        setIsDeclineModalVisible,
        handleAccept,
        handleDeclineTravel,
        justify,
        setJustify,
    } = usePortOpsController()

    const { isOpenCamera } = useImageCamera()

    if (isOpenCamera) {
        return <ImageCamera />
    } else {
        return (
            <>
                <Stack.Screen
                    options={{
                        headerShown: true,
                        headerTitle: `Viagem N.º ${data.noviagem}`,
                    }}
                />

                <Screen>
                    {data.app_situacao === 0 ? (
                        <AnswerTravel
                            travel={data}
                            isDeclineModalVisible={isDeclineModalVisible}
                            handleIsDeclineModalVisible={
                                setIsDeclineModalVisible
                            }
                            handleAcceptTravel={async () => {
                                await handleAccept()
                            }}
                            isLoading={false}
                        />
                    ) : data.app_situacao === 4 ? (
                        <TravelCancel
                            message="Viagem recusada"
                            redirect="/(drawer)/driver/portops/(tabs)/portops-pending"
                        />
                    ) : data.app_situacao === 5 ? (
                        <TravelCancel
                            message="Viagem cancelada"
                            redirect="/(drawer)/driver/portops/(tabs)/portops-pending"
                        />
                    ) : (
                        <PortOpLayout />
                    )}
                </Screen>

                <DeclineModal
                    justify={justify}
                    onChangeJustify={(value) => setJustify(value)}
                    handleDeclineTravel={() => handleDeclineTravel()}
                    isDeclineModalVisible={isDeclineModalVisible}
                    handleIsDeclineModalVisible={setIsDeclineModalVisible}
                    isLoading={false}
                />
            </>
        )
    }
}
