import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import { useRouter } from 'expo-router'
import React, { useMemo, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { useThirdParty } from '@/contexts/third-party-context'
import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { useTravelStepController } from '@/controllers/travel/use-travel-step-controller'
import { useTravelStepNames } from '@/hooks/use-travel-step-names'
import { showWarningMessage } from '@/lib/toast/toasts'
import { colors } from '@/styles/colors'
import {
    ITravel,
    ITravelReceipt,
    ITravelStep,
    ITravelStepResp,
} from '@/types/entities/travel'
import { Button } from '../ui/button'
import { Card } from '../ui/card'
import { CancelStepModal } from './cancel-step-modal'
import { OccurrenceStepModal } from './occurrence-step-modal'
import { RedeliveryStepModal } from './redelivery-step-modal'
import { TravelReceiptsModal } from './travel-receipts-modal'
import { TravelStepOptionsModal } from './travel-step-options-modal'

// type Props = ITravelStep

export const StepCard = ({
    step,
    steps,
    stepResps,
    stepReceipts,
    travel,
    loading,
    handleRefresh,
}: {
    step: ITravelStep
    steps: ITravelStep[]
    stepResps: ITravelStepResp[]
    stepReceipts: ITravelReceipt[]
    travel: ITravel
    loading: boolean
    handleRefresh: () => any
}) => {
    const { isThirdParty } = useThirdParty()
    const { replace } = useRouter()
    const { stepRespsNames } = useTravelStepNames(travel?.id_company)
    const {
        isCancelStepVisible,
        setIsCancelStepVisible,

        isRedeliveryStepVisible,
        setIsRedeliveryStepVisible,

        isOccurrenceStepVisible,
        setIsOccurrenceStepVisible,
    } = useTravelController()

    const [canPress, setCanPress] = useState(true)

    const hasPreviousStepResps = step?.sequencia > 1

    const previousStepResps = hasPreviousStepResps
        ? stepResps?.filter((resp) => resp?.item === step?.sequencia - 1)
        : []

    const currentStepResps = useMemo(
        () => stepResps?.filter((resp) => resp?.item === step?.sequencia),
        [stepResps, step?.sequencia]
    )

    const currentStepRespNames = {
        0: stepRespsNames[0]?.etapa_descr0,
        1: stepRespsNames[0]?.etapa_descr1,
        2: stepRespsNames[0]?.etapa_descr2,
        3: stepRespsNames[0]?.etapa_descr3,
    }

    const isCurrentStepRespsCompleted = currentStepResps?.every(
        (resp) => resp?.concluido === 'T'
    )
    const isPreviousStepsCompleted = hasPreviousStepResps
        ? previousStepResps.every((resp) => resp?.concluido === 'T')
        : true

    const needsActivation =
        currentStepResps?.every(
            (resp) => resp.concluido === null || resp.concluido === 'F'
        ) && step?.app_situacao === null

    const canAdvance =
        step?.app_situacao === 1 &&
        !currentStepResps?.every((resp) => resp.concluido == 'T')

    const canSendReceipt =
        currentStepResps?.every((resp) => resp.concluido == 'T') &&
        travel?.app_situacao !== 3

    const isReceiptDeliverySent =
        stepReceipts?.length > 0
            ? stepReceipts.find(
                  (receipt) =>
                      receipt?.compr_entrega === 'T' &&
                      receipt?.itemetapa === step?.item &&
                      step?.padraocoleta !== 'T'
              )
            : false

    const isStepComplete = (currStep: ITravelStep) => {
        if (!isCurrentStepRespsCompleted) {
            return false
        }
        if (isReceiptDeliverySent) {
            return true
        }

        if (currStep?.padraocoleta === 'T') {
            return true
        }

        return false
    }

    const isConcluded = isStepComplete(step)
    const isCanceled = step?.cancelar === 'T'

    const {
        justify,
        setJustify,

        isTravelStepOptionsModalVisible,
        setIsTravelStepOptionsModalVisible,

        isTravelReceiptsModalVisible,
        setIsTravelReceiptsModalVisible,

        handleSteps,
        handleActivateStep,
        handleCancelStep,
        handleOccurrenceStep,
        handleRedeliveryStep,
        handleReceipt,

        isPendingActivateStep,
        isPendingAdvanceStep,
        isPendingCancelStep,
        isPendingOccurrenceStep,
        isPendingRedeliveryStep,
    } = useTravelStepController(step, travel)

    const handlePress = async () => {
        if (!canPress) return

        setCanPress(false)
        if (canSendReceipt) {
            await handleReceipt()
            setCanPress(true)
            return
        }

        if (needsActivation) {
            await handleActivateStep()
            setCanPress(true)
            return
        }

        if (canAdvance) {
            await handleSteps()
            setCanPress(true)
            return
        }
    }

    const isLoading = useMemo(
        () =>
            isPendingAdvanceStep ||
            isPendingCancelStep ||
            isPendingOccurrenceStep ||
            isPendingRedeliveryStep ||
            isPendingActivateStep,
        [
            isPendingAdvanceStep,
            isPendingCancelStep,
            isPendingOccurrenceStep,
            isPendingRedeliveryStep,
            isPendingActivateStep,
        ]
    )

    const StepResponse = ({ stepResp, currentStepRespNames, isLast }) => {
        const iconName =
            stepResp.concluido === 'T' ? 'check-circle' : 'circle-outline'
        return (
            <>
                <View className="flex-row gap-2">
                    <MaterialCommunityIcons
                        name={iconName}
                        size={20}
                        color="white"
                    />
                    <Card.Title>
                        {currentStepRespNames[stepResp?.tipo]}
                    </Card.Title>
                </View>
                {!isLast && (
                    <View className="flex-1 p-1 rounded-lg bg-zinc-800" />
                )}
            </>
        )
    }

    return (
        <>
            <Card>
                <View className="flex-row items-center w-full rounded-lg">
                    {/* Dummy Views */}
                    <View className="opacity-0 flex-2">
                        <View className="flex-row gap-2 opacity-0">
                            <TouchableOpacity
                                onPress={() => {
                                    undefined
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="image-search"
                                    size={22}
                                    color={colors.white}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => {
                                    undefined
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="menu"
                                    size={22}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                    {step?.nometapa ? (
                        <View className="flex-1">
                            <View className="flex-row items-center justify-center gap-2 ">
                                <MaterialCommunityIcons
                                    name="truck-delivery-outline"
                                    size={25}
                                    color={
                                        step?.cancelar === 'T'
                                            ? '#52525b'
                                            : colors.white
                                    }
                                />

                                <Card.Title
                                    className={clsx(
                                        'text-base text-white font-title',
                                        {
                                            'text-slate-600':
                                                step?.cancelar === 'T',
                                        }
                                    )}
                                >
                                    {step?.nometapa}
                                </Card.Title>
                            </View>
                        </View>
                    ) : null}

                    <View className="flex-2">
                        <View className="flex-row gap-2">
                            <TouchableOpacity
                                onPress={() => {
                                    setIsTravelReceiptsModalVisible(true)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="image-search"
                                    size={22}
                                    color={colors.white}
                                />
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => {
                                    setIsTravelStepOptionsModalVisible(true)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="menu"
                                    size={22}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <View
                    className={clsx('p-1 flex-1 rounded-lg', {
                        'bg-green-700': step?.padraoentrega === 'T',
                        'bg-blue-700': step?.padraocoleta === 'T',
                        'bg-purple-600': step?.padraoestufagem === 'T',
                        'bg-yellow-500': step?.padraoretorno === 'T',
                        'bg-red-600': step?.cancelar === 'T',
                    })}
                />

                {step?.destino ? (
                    <View>
                        <Card.Subtitle
                            className={clsx(
                                'text-[13px] leading-[20px] font-subtitle text-zinc-400',
                                {
                                    'text-slate-600': step?.cancelar === 'T',
                                    // 'text-white': step?.cancelar === 'F',
                                }
                            )}
                        >
                            Destino:
                        </Card.Subtitle>

                        <Card.Title
                            className={clsx('text-base text-white font-title', {
                                'text-slate-600': step?.cancelar === 'T',
                                // 'text-white': step?.cancelar === 'F',
                            })}
                        >
                            {step?.destino}
                        </Card.Title>
                    </View>
                ) : null}

                {step?.endereco ? (
                    <View>
                        <Card.Subtitle
                            className={clsx(
                                'text-[13px] leading-[20px] font-subtitle text-zinc-400',
                                {
                                    'text-slate-600': step?.cancelar === 'T',
                                    // 'text-white': step?.cancelar === 'F',
                                }
                            )}
                        >
                            Endereço:
                        </Card.Subtitle>

                        <Card.Title
                            className={clsx('text-base text-white font-title', {
                                'text-slate-600': step?.cancelar === 'T',
                                // 'text-white': step?.cancelar === 'F',
                            })}
                        >
                            {step?.endereco}
                        </Card.Title>
                    </View>
                ) : null}

                <View className="flex-col justify-between gap-2">
                    {currentStepResps?.map((stepResp, index) => (
                        <StepResponse
                            key={index}
                            stepResp={stepResp}
                            currentStepRespNames={currentStepRespNames}
                            isLast={index === currentStepResps.length - 1}
                        />
                    ))}
                </View>

                <Button
                    className={clsx('', {
                        'bg-blue-600': needsActivation,
                        'bg-green-800': canAdvance,
                        'bg-yellow-600': canSendReceipt,
                        'bg-zinc-600 opacity-40':
                            !isPreviousStepsCompleted ||
                            isConcluded ||
                            isCanceled,
                    })}
                    title={
                        canSendReceipt
                            ? 'Enviar Comprovante'
                            : needsActivation
                              ? 'Ativar Etapa'
                              : canAdvance
                                ? 'Avançar Etapa'
                                : 'Concluido'
                    }
                    disabled={
                        !isPreviousStepsCompleted ||
                        isConcluded ||
                        isLoading ||
                        isCanceled ||
                        !canPress
                    }
                    onPress={handlePress}
                    isLoading={isLoading}
                />
            </Card>

            <TravelReceiptsModal
                isTravelReceiptsModalVisible={isTravelReceiptsModalVisible}
                handleIsTravelReceiptsModalVisible={
                    setIsTravelReceiptsModalVisible
                }
                disabled={
                    // loading ||
                    travel?.app_situacao === 3 ||
                    travel?.app_situacao === 4 ||
                    travel?.app_situacao === 5
                }
                step={step}
                images={stepReceipts}
                loading={false}
                travel={travel}
                handleRefresh={handleRefresh}
                sendReceipts={
                    travel?.app_situacao === 3 ||
                    travel?.app_situacao === 4 ||
                    travel?.app_situacao === 5
                        ? () => undefined
                        : () => {
                              if (
                                  step?.app_situacao === null ||
                                  step?.app_situacao === undefined
                              ) {
                                  showWarningMessage(
                                      'Aviso!',
                                      'Necessário ativar a etapa para poder enviar imagens.'
                                  )
                                  return undefined
                              }
                              if (travel && step) {
                                  let stepJSON = JSON.stringify(step)
                                  let travelJSON = JSON.stringify(travel)
                                  let deliveryReceipt = {
                                      compr_entrega: 'F',
                                  }
                                  let deliveryReceiptJSON =
                                      JSON.stringify(deliveryReceipt)

                                  replace(
                                      `/(drawer)/driver/(travels)/image/${stepJSON}/${travelJSON}/${deliveryReceiptJSON}`
                                  )
                              } else {
                                  showWarningMessage(
                                      'Aviso!',
                                      'Necessário ativar a etapa para poder enviar imagens.'
                                  )
                                  return undefined
                              }
                          }
                }
            />

            <TravelStepOptionsModal
                isTravelStepOptionsModalVisible={
                    isTravelStepOptionsModalVisible
                }
                handleIsTravelStepOptionsModalVisible={
                    setIsTravelStepOptionsModalVisible
                }
                handleStepActive={!isConcluded}
                setIsCancelStepVisible={setIsCancelStepVisible}
                setIsRedeliveryStepVisible={setIsRedeliveryStepVisible}
                setIsOccurrenceStepVisible={setIsOccurrenceStepVisible}
            />

            <CancelStepModal
                justify={justify}
                onChangeJustify={(value) => setJustify(value)}
                cancelStep={handleCancelStep}
                isCancelStepVisible={isCancelStepVisible}
                //
                handleIsCancelStepVisible={setIsCancelStepVisible}
                isLoading={isPendingCancelStep}
            />

            <RedeliveryStepModal
                justify={justify}
                onChangeJustify={(value) => setJustify(value)}
                redeliveryStep={handleRedeliveryStep}
                isRedeliveryStepVisible={isRedeliveryStepVisible}
                //
                handleIsRedeliveryStepVisible={setIsRedeliveryStepVisible}
                isLoading={isPendingRedeliveryStep}
            />

            <OccurrenceStepModal
                justify={justify}
                onChangeJustify={(value) => setJustify(value)}
                occurrenceStep={handleOccurrenceStep}
                isOccurrenceStepVisible={isOccurrenceStepVisible}
                //
                handleIsOccurrenceStepVisible={setIsOccurrenceStepVisible}
                isLoading={isPendingOccurrenceStep}
            />
        </>
    )
}
