import { useAuth } from '@/hooks/useAuth'
import { hasPermission } from '@/utils/helpers/has-permission'
import React, { createContext, useContext } from 'react'
import { useThirdParty } from './third-party-context'

export interface IPermissions {
    driverTravels: boolean
    driverLocation: boolean
    driverVehicles: boolean
    driverPortOps: boolean
    fleetMaintenances: boolean
    fleetChecklists: boolean
    fleetTires: boolean
    warehouseTasks: boolean
    warehouseChecklists: boolean
    warehousePallets: boolean
    warehouseSeparations: boolean
    warehouseTransfers: boolean
    warehousePackings: boolean
    warehouseProducts: boolean
    depotContainers: boolean
    operationalReceipts: boolean
}

interface PermissionsContextType {
    permissions: IPermissions
    hasDriverPermission: boolean
    hasFleetPermission: boolean
    hasDepotPermission: boolean
    hasWarehousePermission: boolean
    hasOperationalPermission: boolean
}

export const PermissionsContext = createContext<
    PermissionsContextType | undefined
>(undefined)

export function PermissionsProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const { accountInfo } = useAuth()
    const { isThirdParty } = useThirdParty()
    const permissions = {
        driverTravels: accountInfo?.user?.driverTravels
            ? accountInfo?.user?.driverTravels
            : isThirdParty
              ? true
              : false,
        driverLocation: accountInfo?.user?.driverLocation
            ? accountInfo?.user?.driverLocation
            : isThirdParty
              ? true
              : false,
        driverVehicles: accountInfo?.user?.driverVehicles
            ? accountInfo?.user?.driverLocation
            : isThirdParty
              ? true
              : false,
        driverPortOps: isThirdParty
            ? false
            : accountInfo?.user?.driverPortOps
              ? accountInfo?.user?.driverPortOps
              : false,
        fleetMaintenances: accountInfo?.user?.fleetMaintenances,
        fleetChecklists: accountInfo?.user?.fleetChecklists,
        fleetTires: accountInfo?.user?.fleetTires,
        warehouseTasks: accountInfo?.user?.warehouseTasks,
        warehouseChecklists: accountInfo?.user?.warehouseChecklists,
        warehousePallets: accountInfo?.user?.warehousePallets,
        warehouseSeparations: accountInfo?.user?.warehouseSeparations,
        warehouseTransfers: accountInfo?.user?.warehouseTransfers,
        warehousePackings: accountInfo?.user?.warehousePackings,
        warehouseProducts: accountInfo?.user?.warehouseProducts,
        depotContainers: accountInfo?.user?.depotContainers,
        operationalReceipts: accountInfo?.user?.operationalReceipts,
    }

    const hasDriverPermission = hasPermission(permissions, 'driver')
    const hasFleetPermission = hasPermission(permissions, 'fleet')
    const hasWarehousePermission = hasPermission(permissions, 'warehouse')
    const hasDepotPermission = hasPermission(permissions, 'depot')
    const hasOperationalPermission = hasPermission(permissions, 'operational')

    const value: PermissionsContextType = {
        permissions,
        hasDriverPermission,
        hasFleetPermission,
        hasDepotPermission,
        hasWarehousePermission,
        hasOperationalPermission,
    }

    return (
        <PermissionsContext.Provider value={value}>
            {children}
        </PermissionsContext.Provider>
    )
}

export const usePermissions = () => {
    const context = useContext(PermissionsContext)
    if (!context) {
        throw new Error(
            'usePermissions must be used within a PermissionsProvider'
        )
    }
    return context
}
