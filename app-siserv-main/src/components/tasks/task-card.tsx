import { MaterialCommunityIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import React, { Dispatch, SetStateAction, useMemo } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import { colors } from '@/styles/colors'
import { Card } from '../ui/card'
import { TaskRevertModal } from './task-revert-modal'
import { ITask } from '@/types/entities/tasks'
import { useTaskChecklistController } from '@/controllers/tasks-checklist/use-task-checklist-controller'
import { TaskConcludeModal } from './task-conclude-modal'
import { TaskOptionsModal } from './task-options-modal'
import {
    formatDateTimeString,
    formatDateTimeStringNormal,
} from '@/utils/formatters/format-date-time'

type Props = {
    item: ITask
    onPress: () => void
    disableOptions?: boolean
    handleConclude?: (any?: any) => Promise<any>
    handleRevert?: (any?: any) => Promise<any>
    isPendingConcludeTask?: boolean
    isPendingRevertTask?: boolean
}

export const TaskCard = ({
    item,
    onPress,
    disableOptions,
    handleConclude,
    handleRevert,
    isPendingConcludeTask,
    isPendingRevertTask,
}: Props) => {
    const {
        isRevertVisible,
        setIsRevertVisible,

        isConcludeVisible,
        setIsConcludeVisible,

        isTaskOptionsModalVisible,
        setIsTaskOptionsModalVisible,

        // handleConclude,
        // handleRevert,

        // isPendingConcludeTask,
        // isPendingRevertTask,
    } = useTaskChecklistController()

    return (
        <TouchableOpacity onPress={onPress}>
            <Card>
                <View className="flex-row items-center justify-between w-full gap-1 rounded-lg">
                    <View className="flex-row items-center">
                        <Card.Title>TAREFA -</Card.Title>
                        <Card.Title> {item.noosmov} </Card.Title>
                    </View>

                    <View className="flex-row">
                        {!disableOptions ? (
                            <TouchableOpacity
                                onPress={() => {
                                    setIsTaskOptionsModalVisible(true)
                                    console.log(isTaskOptionsModalVisible)
                                }}
                            >
                                <MaterialCommunityIcons
                                    name="menu"
                                    size={30}
                                    color={colors.white}
                                />
                            </TouchableOpacity>
                        ) : null}
                    </View>
                </View>

                <View
                    className={clsx('flex-1 p-1 rounded-lg', {
                        'bg-yellow-600': item.nomopos == 'ENTRADA',
                        'bg-blue-700': item.nomopos == 'SAIDA',
                        'bg-red-700': item.bloqueado == 'T',
                    })}
                />

                {item.datainiciotarefa ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Inicio:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {formatDateTimeStringNormal(item.datainiciotarefa)}
                        </Card.Title>
                    </View>
                ) : null}

                {item.dataterminotarefa ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Fim:
                        </Card.Subtitle>

                        <Card.Title className="text-base text-white font-title">
                            {formatDateTimeStringNormal(item.dataterminotarefa)}
                        </Card.Title>
                    </View>
                ) : null}
                {/* </View> */}

                <View className="flex-row justify-between">
                    {item.tipo ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Tipo:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {item.tipo}
                            </Card.Title>
                        </View>
                    ) : null}

                    {item.nonf ? (
                        <View className="flex-row gap-2">
                            <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                                Nota fiscal:
                            </Card.Subtitle>

                            <Card.Title className="text-base text-white font-title">
                                {item.nonf}
                            </Card.Title>
                        </View>
                    ) : null}
                </View>

                {item.nomcli ? (
                    <View className="flex-row gap-2">
                        <Card.Subtitle className="text-[13px] leading-[20px] font-subtitle text-zinc-400">
                            Cliente:
                        </Card.Subtitle>

                        <Text className="text-base text-white font-title">
                            {item.nomcli.length > 30
                                ? item.nomcli.slice(0, 25) + '...'
                                : item.nomcli}
                        </Text>
                    </View>
                ) : null}
            </Card>

            <TaskOptionsModal
                isTaskOptionsModalVisible={isTaskOptionsModalVisible}
                handleIsTaskOptionsModalVisible={setIsTaskOptionsModalVisible}
                setIsRevertVisible={setIsRevertVisible}
                setIsConcludeVisible={setIsConcludeVisible}
            />

            <TaskRevertModal
                task={item}
                handleRevert={handleRevert}
                isRevertVisible={isRevertVisible}
                handleIsRevertVisible={setIsRevertVisible}
                isLoading={isPendingRevertTask}
            />

            <TaskConcludeModal
                task={item}
                handleConclude={handleConclude}
                isConcludeVisible={isConcludeVisible}
                handleIsConcludeVisible={setIsConcludeVisible}
                isLoading={isPendingConcludeTask}
            />
        </TouchableOpacity>
    )
}
