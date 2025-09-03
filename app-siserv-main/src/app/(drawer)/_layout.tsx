import { Redirect } from 'expo-router'
import { Drawer } from 'expo-router/drawer'

import { DrawerContent } from '@/components/ui/drawer-content'
import { Loading } from '@/components/ui/loading'
import { Screen } from '@/components/ui/screen'
import { useTravelController } from '@/controllers/travel/use-travel-controller'
import { useAuth } from '@/hooks/useAuth'
import { CustomOptions } from '@/types/navigation'
import { NOTIFICATIONS } from '@/utils/mocks/notifications'
import { useMaintenancesController } from '@/controllers/maintenances/use-maintenances-controller'
import { useTiresController } from '@/controllers/tires/use-tires-controller'
import { useTasks } from '@/hooks/tasks/use-tasks'
import { usePallets } from '@/hooks/pallets/use-pallets'
import { useSeparations } from '@/hooks/separations/use-separations'
import { useContainers } from '@/hooks/depot/use-containers'
import {
    getFirstPermission,
    getLastPermission,
} from '@/utils/helpers/has-permission'
import { useCallback, useEffect, useState } from 'react'
import { showErrorMessage } from '@/lib/toast/toasts'
import { usePackings } from '@/hooks/packings/use-packings'
import { usePackingsItens } from '@/hooks/packings/use-packings-itens'
import { packingsService } from '@/services/packings'
import { useTaskChecklist } from '@/hooks/tasks-checklist/use-task-checklist'
import { useProducts } from '@/hooks/products/use-products'
import { useThirdParty } from '@/contexts/third-party-context'
import usePermissionsController from '@/controllers/permissions/use-permissions-controller'

interface IDrawerMenu {
    name: string
    options: CustomOptions
    permission: boolean
}

export default function DrawerLayout() {
    const { isFetchingAccountInfo, signedIn } = useAuth()
    const { screens } = usePermissionsController()

    if (isFetchingAccountInfo) {
        return (
            <Screen className="bg-black">
                <Loading size="large" />
            </Screen>
        )
    }

    if (!signedIn) {
        return <Redirect href="/" />
    }

    return (
        <Drawer
            screenOptions={{
                headerShown: false,
                drawerStyle: { width: '75%' },
            }}
            drawerContent={(props) => <DrawerContent {...props} />}
        >
            {screens
                .filter((screen) => screen.permission)
                .map((screen) => (
                    <Drawer.Screen
                        key={screen.name}
                        name={screen.name}
                        options={screen.options as CustomOptions}
                    />
                ))}
        </Drawer>
    )
}
