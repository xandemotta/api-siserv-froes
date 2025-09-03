import { Stack, useLocalSearchParams, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'

import { AnswerTravel } from '@/components/travel/answer-travel'
import { DeclineModal } from '@/components/travel/decline-modal'
import { DeleteModal } from '@/components/travel/delete-modal'
import { StepCard } from '@/components/travel/step-card'
import TravelCancel from '@/components/travel/travel-cancel'
import { VehicleWarningModal } from '@/components/travel/vehicle-warning-modal'
import { EmptyList } from '@/components/ui/empty-list'
import { Screen } from '@/components/ui/screen'
import { useThirdParty } from '@/contexts/third-party-context'
import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { useTravelDetailController } from '@/controllers/travel/use-travel-detail-controller'
import { AppDataSource } from '@/db/source'
import { TABVIAGEM } from '@/db/tables/tabviagem'
import { useRegistrationEmails } from '@/hooks/registrations/use-registration-emails'
import { useTravelStep } from '@/hooks/use-travel-step'
import { useTravelStepNames } from '@/hooks/use-travel-step-names'
import { useTravelStepReceipt } from '@/hooks/use-travel-step-receipt'
import { useTravelStepResponse } from '@/hooks/use-travel-step-response'
import { useTravels } from '@/hooks/use-travels'
import { useAuth } from '@/hooks/useAuth'
import { showErrorMessage } from '@/lib/toast/toasts'
import { ITravel, ITravelStep } from '@/types/entities/travel'
import clsx from 'clsx'

export default function Travel() {
    const { isThirdParty } = useThirdParty()
    const { push, replace } = useRouter()
    const { travel }: any = useLocalSearchParams()
    const _travel: ITravel = JSON.parse(travel)

    const { accountInfo } = useAuth()

    const [isValidateVehicleModalVisible, setIsValidateVehicleModalVisible] =
        useState(false)
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

    const [userVehicles, setUserVehicles] = useState<
        ({ plate: string | null; vehicleType: string } | undefined)[]
    >([])

    const [travelVehicles, setTravelVehicles] = useState<
        ({ plate: string | null; vehicleType: string } | undefined)[]
    >([])

    const { travels, saveTravel, isErrorTravels } = useTravels()

    const { steps, isFetchingSteps, isErrorSteps, isLoadingSteps, saveStep } =
        useTravelStep(_travel)

    const { saveStepName } = useTravelStepNames(_travel?.id_company)

    // console.log(JSON.stringify(_travel, null, 2))

    const {
        stepResps,
        isFetchingStepItensResp,
        isErrorStepItensResp,
        isLoadingStepItensResp,
    } = useTravelStepResponse(_travel)

    const {
        justify,
        setJustify,

        createTravelMutateAsync,
        isPendingCreateTravel,
        isErrorCreateTravel,

        isDeclineModalVisible,
        setIsDeclineModalVisible,

        declineTravelMutateAsync,
        isPendingDeclineTravel,

        acceptTravelMutateAsync,
        isPendingAcceptTravel,

        removeTravelMutateAsync,
        isPendingRemoveTravel,
        isErrorRemoveTravel,

        isCancelStepVisible,
        isRedeliveryStepVisible,
        isOccurrenceStepVisible,
        isReceiptStepVisible,
    } = useTravelController()

    const {
        handleRefresh,
        handleRefreshAsync,

        createStepMutateAsync,
        isPendingCreateStep,
        isErrorCreateStep,
    } = useTravelDetailController(_travel)

    const { stepReceipts, isErrorStepReceipts, isFetchingStepReceipts } =
        useTravelStepReceipt(_travel?.noviagem)

    const { saveEmails } = useRegistrationEmails({
        nocli: _travel?.nocli_tom,
        id_company: _travel?.id_company,
        isThirdParty,
    })

    const handleRemove = async () => {
        try {
            await removeTravelMutateAsync(_travel)
            await goToTravelsAccepted()
            setIsDeleteModalVisible(false)
        } catch (error) {
            console.log(error)
        }
    }

    const handleDeclineTravel = async (travel: ITravel) => {
        await declineTravelMutateAsync(travel)
    }

    useEffect(() => {
        if (isThirdParty) {
            return
        }
        if (
            isErrorTravels ||
            isErrorSteps ||
            isErrorStepItensResp ||
            isErrorStepReceipts ||
            isErrorRemoveTravel
        ) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [
        isErrorTravels,
        isErrorSteps,
        isErrorStepItensResp,
        isErrorStepReceipts,
        isErrorRemoveTravel,
    ])

    const handleAccept = async () => {
        try {
            console.log(_travel)
            await acceptTravelMutateAsync(_travel)
            await goToTravelsAccepted()
        } catch (error) {
            console.log(error?.response?.data)
        }
    }

    async function goToTravelsAccepted() {
        push('/(drawer)/driver/(travels)/(tabs)/travel-accepted')
    }

    function goToValidateVehicle() {
        let validateWarning = { validateWarning: true }
        let validateWarningJSON = JSON.stringify(validateWarning)
        let travelJSON = JSON.stringify(_travel)
        push(
            `/(drawer)/driver/vehicles/vehicle/${travelJSON}/${validateWarningJSON}`
        )
    }

    function isPlatesDifferent() {
        const plate = accountInfo?.user?.vehicles?.find(
            (vehicle: any) => vehicle.vehicleType === 'TRACAO'
        ) || { plate: null, vehicleType: 'TRACAO' }

        const plate1 = accountInfo?.user?.vehicles?.find(
            (vehicle: any) => vehicle.vehicleType === 'REBOQUE'
        ) || { plate: null, vehicleType: 'REBOQUE' }

        const plate2 = accountInfo?.user?.vehicles?.find(
            (vehicle: any) => vehicle.vehicleType === 'REBOQUE2'
        ) || { plate: null, vehicleType: 'REBOQUE2' }

        const userPlates = [
            {
                plate: plate.plate,
                vehicleType: 'TRACAO',
            },
            {
                plate: plate1.plate,
                vehicleType: 'REBOQUE',
            },
            {
                plate: plate2.plate,
                vehicleType: 'REBOQUE2',
            },
        ]

        const otherPlates = [
            {
                plate: _travel.placacav,
                vehicleType: 'TRACAO',
            },
            {
                plate: _travel.placacar,
                vehicleType: 'REBOQUE',
            },
            {
                plate: _travel.placacar2,
                vehicleType: 'REBOQUE2',
            },
        ]

        setTravelVehicles(otherPlates)
        setUserVehicles(userPlates)

        const differentPlates = userPlates.map((userPlate: any) => {
            const correspondingPlate = otherPlates.find(
                (plate) => plate.vehicleType === userPlate.vehicleType
            )
            if (correspondingPlate?.plate !== userPlate.plate) {
                return correspondingPlate
            }
        })

        const filteredDifferentPlates = differentPlates.filter(Boolean)

        if (filteredDifferentPlates.length > 0) {
            return true
        }

        return false
    }

    async function handleNewTravels() {
        console.log('handleNewTravels: executing...')
        try {
            const newSteps = _travel?.etapas ?? []
            const newStepsNames = _travel?.etapas_nomes ?? {}
            const newStepsEmails = _travel?.emails ?? []

            let travelToSave = _travel
            delete travelToSave['route']
            delete travelToSave['emails']
            delete travelToSave['etapas_nomes']
            delete travelToSave['etapas']

            if (_travel?.cancelar) {
                setIsDeleteModalVisible(true)
                return
            }

            console.log('handleNewTravels: searching travel...')

            const travelsRepository = AppDataSource.getRepository(TABVIAGEM)
            const travelExists = await travelsRepository.findOneBy({
                noviagem: _travel.noviagem,
                id_company: _travel.id_company,
            })

            if (travelExists) {
                console.log('Viagem ja cadastrada.')
                return
            }

            console.log('handleNewTravels: travel not found!')

            console.log('handleNewTravels: creating travel...')

            await createTravelMutateAsync(travelToSave)

            console.log('handleNewTravels: travel created!')

            console.log('handleNewTravels: creating steps...')

            await Promise.all(
                newSteps.map(async (step) => {
                    await createStepMutateAsync(step)
                })
            )

            console.log('handleNewTravels: steps created!')

            console.log('handleNewTravels: creating step names...')

            await saveStepName(newStepsNames)

            console.log('handleNewTravels: step names created!')

            console.log('handleNewTravels: creating emails...')

            await Promise.all(
                newStepsEmails.map(async (email) => {
                    await saveEmails(email)
                })
            )

            console.log('handleNewTravels: emails created!')
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        console.log('useEffect: executing...')
        handleNewTravels()
        handleRefresh()
    }, [])

    const sortedSteps = useMemo(() => {
        return [...steps].sort((a, b) => a.sequencia - b.sequencia)
    }, [steps])

    const renderItem = useCallback(
        ({ item }: { item: ITravelStep | any }) => {
            return (
                <StepCard
                    step={item}
                    steps={steps}
                    stepResps={stepResps}
                    stepReceipts={stepReceipts}
                    travel={_travel}
                    loading={
                        isFetchingStepReceipts ||
                        isLoadingStepItensResp ||
                        isLoadingSteps ||
                        isFetchingStepItensResp ||
                        isFetchingSteps
                    }
                    handleRefresh={handleRefresh}
                />
            )
        },
        [travels, _travel.noviagem, stepResps, steps, stepReceipts]
    )

    return (
        <>
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: `Viagem N.º ${_travel.noviagem}`,
                }}
            />

            <Screen>
                {_travel.app_situacao === 0 ? (
                    <AnswerTravel
                        travel={_travel}
                        isDeclineModalVisible={isDeclineModalVisible}
                        handleIsDeclineModalVisible={setIsDeclineModalVisible}
                        handleAcceptTravel={async () => {
                            await handleAccept()
                        }}
                        isLoading={
                            isPendingAcceptTravel ||
                            isPendingDeclineTravel ||
                            isPendingCreateStep ||
                            isPendingCreateTravel
                        }
                    />
                ) : _travel.app_situacao === 4 ? (
                    <TravelCancel
                        message="Viagem recusada"
                        redirect="/(drawer)/driver/(travels)/(tabs)/travel-pending"
                    />
                ) : _travel.app_situacao === 5 ? (
                    <TravelCancel
                        message="Viagem cancelada"
                        redirect="/(drawer)/driver/(travels)/(tabs)/travel-pending"
                    />
                ) : (
                    <View className="flex-1">
                        <View className="flex-2">
                            <FlatList
                                data={sortedSteps}
                                // data={TRAVEL_STEPS}
                                keyExtractor={(item) => `${item.sequencia}`}
                                showsVerticalScrollIndicator={false}
                                renderItem={renderItem}
                                contentContainerClassName={clsx('gap-4', {
                                    'opacity-10':
                                        isCancelStepVisible ||
                                        isRedeliveryStepVisible ||
                                        isOccurrenceStepVisible ||
                                        isReceiptStepVisible,
                                })}
                                onRefresh={handleRefresh}
                                refreshing={
                                    isFetchingSteps ||
                                    isLoadingSteps ||
                                    isFetchingStepItensResp ||
                                    isLoadingStepItensResp
                                }
                                ListEmptyComponent={
                                    <EmptyList
                                        isLoading={
                                            isFetchingSteps ||
                                            isLoadingSteps ||
                                            isFetchingStepItensResp ||
                                            isLoadingStepItensResp
                                        }
                                    />
                                }
                            />
                        </View>
                    </View>
                )}
            </Screen>

            <DeclineModal
                justify={justify}
                onChangeJustify={(value) => setJustify(value)}
                handleDeclineTravel={() => handleDeclineTravel(_travel)}
                isDeclineModalVisible={isDeclineModalVisible}
                handleIsDeclineModalVisible={setIsDeclineModalVisible}
                isLoading={isPendingDeclineTravel}
            />

            <VehicleWarningModal
                goToValidateVehicle={goToValidateVehicle}
                isValidateVehicleModalVisible={isValidateVehicleModalVisible}
                handleIsValidateVehicleModalVisible={
                    setIsValidateVehicleModalVisible
                }
                userVehicles={userVehicles}
                travelVehicles={travelVehicles}
            />

            <DeleteModal
                handleDeleteTravel={async () => {
                    handleRemove()
                }}
                isDeleteModalVisible={isDeleteModalVisible}
                handleIsDeleteModalVisible={setIsDeleteModalVisible}
                isLoading={isPendingRemoveTravel}
            />
        </>
    )
}
