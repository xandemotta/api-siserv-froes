import { router, useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { showErrorMessage } from '@/lib/toast/toasts'
import { MenuHeader } from '@/components/ui/menu-header'
import { useTasks } from '@/hooks/tasks/use-tasks'
import { ITask } from '@/types/entities/tasks'
import { TaskCard } from '@/components/tasks/task-card'
import { useAuth } from '@/hooks/useAuth'
import { useTaskChecklist } from '@/hooks/tasks-checklist/use-task-checklist'
import { useTaskChecklistController } from '@/controllers/tasks-checklist/use-task-checklist-controller'

export default function Checklists() {
    const { accountInfo } = useAuth()
    const { push } = useRouter()
    const { bottom } = useSafeAreaInsets()
    const [taskToSearch, setTaskToSearch] = useState('')

    const {
        taskChecklists,
        refetchTaskChecklists,
        isLoadingTaskChecklists,
        isErrorTaskChecklists,
        isFetchingTaskChecklists,
    } = useTaskChecklist()

    const {
        handleConclude,
        handleRevert,

        isPendingConcludeTask,
        isPendingRevertTask,
    } = useTaskChecklistController()

    const renderItem = useCallback(
        ({ item }: { item: ITask }) => {
            if (item.noosmov === parseInt(taskToSearch)) {
                let taskJSON = JSON.stringify(item)
                return (
                    <TaskCard
                        item={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(checklists)/checklist/${taskJSON}`
                            )
                        }}
                        handleConclude={handleConclude}
                        handleRevert={handleRevert}
                        isPendingConcludeTask={isPendingConcludeTask}
                        isPendingRevertTask={isPendingRevertTask}
                    />
                )
            }

            if (taskToSearch == '') {
                let taskJSON = JSON.stringify(item)
                return (
                    <TaskCard
                        item={item}
                        onPress={() => {
                            push(
                                `/(drawer)/warehouse/(checklists)/checklist/${taskJSON}`
                            )
                        }}
                        handleConclude={handleConclude}
                        handleRevert={handleRevert}
                    />
                )
            }

            return null
        },
        [taskToSearch, taskChecklists, refetchTaskChecklists]
    )

    useEffect(() => {
        if (isErrorTaskChecklists) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorTaskChecklists])

    // const sortedTaskChecklists = useMemo(() => {
    //     return [...taskChecklists].sort((a, b) => b.noosmov - a.noosmov)
    //     // .filter(
    //     //     (task: any) =>
    //     //         task.appwms == 'T' &&
    //     //         task.noseparador == accountInfo?.user?.separatorId
    //     // )
    // }, [taskChecklists, refetchTaskChecklists])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar tarefas"
                    onChangeText={setTaskToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={taskToSearch}
                />
            </Input>
            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={taskChecklists}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={
                                isFetchingTaskChecklists ||
                                isLoadingTaskChecklists
                            }
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={
                        isFetchingTaskChecklists ||
                        isLoadingTaskChecklists ||
                        isPendingConcludeTask ||
                        isPendingRevertTask
                    }
                    onRefresh={refetchTaskChecklists}
                />
            </View>
        </SafeScreen>
    )
}
