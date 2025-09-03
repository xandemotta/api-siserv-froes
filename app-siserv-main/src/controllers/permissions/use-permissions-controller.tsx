import { usePermissions } from '@/contexts/permissions-context'
import { useContainers } from '@/hooks/depot/use-containers'
import { usePackings } from '@/hooks/packings/use-packings'
import { usePallets } from '@/hooks/pallets/use-pallets'
import { usePalletsTransfers } from '@/hooks/pallets/use-pallets-transfers'
import { useProducts } from '@/hooks/products/use-products'
import { useSeparations } from '@/hooks/separations/use-separations'
import { useTaskChecklist } from '@/hooks/tasks-checklist/use-task-checklist'
import { useTravels } from '@/hooks/use-travels'
import { useAuth } from '@/hooks/useAuth'
import { IMenu, ISection } from '@/types/entities/menu'
import { CustomOptions } from '@/types/navigation'
import {
    getFirstPermission,
    getLastPermission,
} from '@/utils/helpers/has-permission'
import { NOTIFICATIONS } from '@/utils/mocks/notifications'
import { useMemo } from 'react'
import uuid from 'react-native-uuid'
import { useMaintenancesController } from '../maintenances/use-maintenances-controller'
import { useTiresController } from '../tires/use-tires-controller'

interface IDrawerMenu {
    name: string
    options: CustomOptions
    permission: boolean
}

export default function usePermissionsController() {
    const { accountInfo, refetchAccountInfo, isFetchingAccountInfo } = useAuth()
    const {
        permissions,
        hasDriverPermission,
        hasFleetPermission,
        hasWarehousePermission,
        hasDepotPermission,
        hasOperationalPermission,
    } = usePermissions()

    const { travels, refetchTravels, isFetchingTravels, travelsLength } =
        useTravels()
    const { refetchMaintenances, isFetchingMaintenances, maintenancesLength } =
        useMaintenancesController()
    const {
        refetchTireMaintenances,
        isFetchingTireMaintenances,
        tireMaintenancesLength,
    } = useTiresController()
    const {
        taskChecklistsLength,
        refetchTaskChecklists,
        isFetchingTaskChecklists,
    } = useTaskChecklist()
    const { pallets, refetchPallets, allPalletsToAddress, isFetchingPallets } =
        usePallets()
    const {
        palletsTransferLength,
        refetchPalletsTransfer,
        isFetchingPalletsTransfer,
    } = usePalletsTransfers()
    const { refetchSeparations, separationsLength, isFetchingSeparations } =
        useSeparations()
    const { packingsPendingLength, refetchPackings, isFetchingPackings } =
        usePackings(accountInfo?.user?.separatorId)
    const { productsPendingLength, isFetchingProducts } = useProducts()
    const {
        refetchContainers,
        containersToAddressLength,
        isFetchingContainers,
    } = useContainers()

    const refetchAll = () => {
        // refetchAccountInfo()
        refetchTravels()
        // refetchMaintenances()
        // refetchTireMaintenances()
        // refetchTaskChecklists()
        // refetchPallets()
        // refetchPalletsTransfer()
        // refetchSeparations()
        // refetchPackings()
        // refetchContainers()
    }

    const isFetchingAll = useMemo(
        () => isFetchingAccountInfo || isFetchingTravels,
        // isFetchingMaintenances ||
        // isFetchingTireMaintenances ||
        // isFetchingTaskChecklists ||
        // isFetchingPallets ||
        // isFetchingPalletsTransfer ||
        // isFetchingSeparations ||
        // isFetchingPackings ||
        // isFetchingContainers ||
        // isFetchingProducts,
        [
            isFetchingAccountInfo,
            isFetchingTravels,
            // isFetchingMaintenances,
            // isFetchingTireMaintenances,
            // isFetchingTaskChecklists,
            // isFetchingPallets,
            // isFetchingPalletsTransfer,
            // isFetchingSeparations,
            // isFetchingPackings,
            // isFetchingContainers,
            // isFetchingProducts,
        ]
    )

    const pendingTravelsLength = travels.filter(
        (travel) => travel.app_situacao != 3
    ).length

    const transferPalletsLength = pallets
        .filter((pallet) => pallet.status == 'T')
        .sort((a, b) => b.nopallet - a.nopallet).length

    //Driver
    const firstDriverPermission = getFirstPermission(permissions, 'driver')
    const lastDriverPermission = getLastPermission(permissions, 'driver')

    //Fleet
    const firstFleetPermission = getFirstPermission(permissions, 'fleet')
    const lastFleetPermission = getLastPermission(permissions, 'fleet')

    //Warehouse
    const firstWarehousePermission = getFirstPermission(
        permissions,
        'warehouse'
    )
    const lastWarehousePermission = getLastPermission(permissions, 'warehouse')

    //Depot
    const firstDepotPermission = getFirstPermission(permissions, 'depot')
    const lastDepotPermission = getLastPermission(permissions, 'depot')

    //Operational
    const firstOperationalPermission = getFirstPermission(
        permissions,
        'operational'
    )
    const lastOperationalPermission = getLastPermission(
        permissions,
        'operational'
    )

    const driver: IMenu[] = [
        {
            id: uuid.v4(),
            title: 'Viagens',
            iconName: 'map-marker-path',
            notifications: pendingTravelsLength,
            redirect: '/(drawer)/driver/(travels)/(tabs)/travel-pending',
            enabled: permissions.driverTravels,
        },
        {
            id: uuid.v4(),
            title: 'Localização',
            iconName: 'map-marker',
            redirect: '/(drawer)/driver/location',
            enabled: permissions.driverLocation,
        },
        {
            id: uuid.v4(),
            title: 'Veiculos',
            iconName: 'truck',
            redirect: '/(drawer)/driver/vehicles',
            enabled: permissions.driverVehicles,
        },
        {
            id: uuid.v4(),
            title: 'Op. Portuárias',
            iconName: 'pier-crane',
            // iconNameAwesome5: 'ship',
            redirect: '/(drawer)/driver/portops/(tabs)/portops-pending',
            // enabled: permissions.driverPortOps,
            enabled: true,
        },
    ]

    const fleet: IMenu[] = [
        {
            id: uuid.v4(),
            title: 'Manutenções',
            iconName: 'wrench',
            notifications: maintenancesLength,
            redirect:
                '/(drawer)/fleet/(maintenances)/(tabs)/maintenance-pending',
            enabled: permissions.fleetMaintenances,
        },
        // {
        //     id: uuid.v4(),
        //     title: 'Checklist',
        //     iconName: 'file-document-edit',
        //     notifications: 3,
        //     redirect: '/(drawer)/driver/(travels)/(tabs)/travel-pending',
        //     enabled: permissions.fleetChecklists,
        // },
        {
            id: uuid.v4(),
            title: 'Pneus',
            iconName: 'tire',
            notifications: tireMaintenancesLength,
            redirect: '/(drawer)/fleet/(tires)/(tabs)/tire-maintenance-pending',
            enabled: permissions.fleetTires,
            inDevelopment: true,
        },
        {
            id: uuid.v4(),
            title: 'Abastecimentos',
            iconName: 'gas-station',
            notifications: 99,
            redirect: '/(drawer)/fleet/(refuellings)/',
            enabled: true,
            inDevelopment: false,
        },
    ]

    const operational: IMenu[] = [
        {
            id: uuid.v4(),
            title: 'Comprovantes',
            iconName: 'file-document',
            redirect: '/(drawer)/operational/receipts/receipts',
            enabled: permissions.operationalReceipts,
        },
    ]

    const warehouse: IMenu[] = [
        {
            id: uuid.v4(),
            title: 'Checklists',
            iconName: 'clipboard-edit',
            notifications: taskChecklistsLength,
            redirect: '/(drawer)/warehouse/(checklists)',
            enabled: permissions.warehouseChecklists,
        },
        {
            id: uuid.v4(),
            title: 'Pallets',
            iconName: 'shipping-pallet',
            notifications: allPalletsToAddress,
            redirect: '/(drawer)/warehouse/(pallets)',
            enabled: permissions.warehousePallets,
        },
        {
            id: uuid.v4(),
            title: 'Transferências',
            iconName: 'transfer',
            notifications: palletsTransferLength,
            redirect: '/(drawer)/warehouse/(transfers)/(tabs)/transfered',
            enabled: permissions.warehouseTransfers,
        },
        {
            id: uuid.v4(),
            title: 'Separações',
            iconName: 'forklift',
            notifications: separationsLength,
            redirect: '/(drawer)/warehouse/(separations)',
            enabled: permissions.warehouseSeparations,
        },
        {
            id: uuid.v4(),
            title: 'Romaneios',
            iconName: 'truck-delivery',
            notifications: packingsPendingLength,
            redirect: '/(drawer)/warehouse/(packings)/(tabs)/packings-pending',
            enabled: permissions.warehouseSeparations,
        },
        {
            id: uuid.v4(),
            title: 'Produtos',
            iconNameAwesome5: 'boxes',
            notifications: productsPendingLength,
            redirect: '/(drawer)/warehouse/(products)/(tabs)/pending',
            enabled: permissions.warehouseProducts,
        },
    ]

    const depot: IMenu[] = [
        {
            id: uuid.v4(),
            title: 'Containers',
            // iconName: 'warehouse',
            iconNameOcticons: 'container',
            notifications: containersToAddressLength,
            redirect: '/(drawer)/depot/(containers)/(tabs)/container-pending',
            enabled: permissions.depotContainers,
        },
    ]

    const sections: ISection[] = [
        {
            id: uuid.v4(),
            title: 'Driver',
            data: driver,
            enabled: hasDriverPermission,
        },
        {
            id: uuid.v4(),
            title: 'Frota',
            data: fleet,
            enabled: hasFleetPermission,
        },
        {
            id: uuid.v4(),
            title: 'Armazem',
            data: warehouse,
            enabled: hasWarehousePermission,
        },
        {
            id: uuid.v4(),
            title: 'Depot',
            data: depot,
            enabled: hasDepotPermission,
        },
        {
            id: uuid.v4(),
            title: 'Operacional',
            data: operational,
            enabled: hasOperationalPermission,
        },
    ]

    const screens: IDrawerMenu[] = [
        {
            name: '(tabs)',
            options: {
                title: 'Início',
                iconName: 'home',
                isDivider: true,
                notifications: NOTIFICATIONS.length,
            },
            permission: true,
        },
        {
            name: 'operational/receipts/receipts',
            options: {
                title: 'Comprovantes',
                iconName: 'file-document',
                sectionTitle:
                    firstOperationalPermission === 'operationalReceipts'
                        ? 'Operacional'
                        : undefined,
                isDivider: lastOperationalPermission === 'operationalReceipts',
            },
            permission: permissions.operationalReceipts,
        },
        {
            name: 'driver/(travels)',
            options: {
                title: 'Viagens',
                iconName: 'map-marker-path',
                notifications: pendingTravelsLength,
                sectionTitle:
                    firstDriverPermission === 'driverTravels'
                        ? 'Motorista'
                        : undefined,
                isDivider: lastDriverPermission === 'driverTravels',
            },
            permission: permissions.driverTravels,
        },
        {
            name: 'driver/location',
            options: {
                title: 'Localização',
                iconName: 'map-marker',
                sectionTitle:
                    firstDriverPermission === 'driverLocation'
                        ? 'Motorista'
                        : undefined,
                isDivider: lastDriverPermission === 'driverLocation',
            },
            permission: permissions.driverLocation,
        },
        {
            name: 'driver/vehicles',
            options: {
                title: 'Veículos',
                iconName: 'truck',
                sectionTitle:
                    firstDriverPermission === 'driverVehicles'
                        ? 'Motorista'
                        : undefined,
                isDivider: lastDriverPermission === 'driverVehicles',
            },
            permission: permissions.driverVehicles,
        },
        {
            name: 'fleet/(maintenances)',
            options: {
                title: 'Manutenções',
                iconName: 'hammer-wrench',
                notifications: maintenancesLength,
                sectionTitle:
                    firstFleetPermission === 'fleetMaintenances'
                        ? 'Frota'
                        : undefined,
                isDivider: lastFleetPermission === 'fleetMaintenances',
            },
            permission: permissions.fleetMaintenances,
        },
        // {
        //     name: 'fleet/checklist',
        //     options: {
        //         title: 'Checklist',
        //         iconName: 'clipboard-list-outline',
        //         sectionTitle:
        //             firstFleetPermission === 'fleetChecklists'
        //                 ? 'Frota'
        //                 : undefined,
        //         isDivider: lastFleetPermission === 'fleetChecklists',
        //     },
        //     permission: permissions.fleetChecklists,
        // },
        {
            name: 'fleet/(tires)',
            options: {
                title: 'Pneus',
                iconName: 'tire',
                notifications: tireMaintenancesLength,
                sectionTitle:
                    firstFleetPermission === 'fleetTires' ? 'Frota' : undefined,
                isDivider: lastFleetPermission === 'fleetTires',
            },
            permission: permissions.fleetTires,
        },
        {
            name: 'warehouse/(checklists)',
            options: {
                title: 'Checklists',
                iconName: 'clipboard-edit',
                notifications: taskChecklistsLength,
                sectionTitle:
                    firstWarehousePermission === 'warehouseChecklists'
                        ? 'Armazém'
                        : undefined,
                isDivider: lastWarehousePermission === 'warehouseChecklists',
            },
            permission: permissions.warehouseChecklists,
        },
        {
            name: 'warehouse/(pallets)',
            options: {
                title: 'Pallets',
                iconName: 'shipping-pallet',
                notifications: allPalletsToAddress,
                sectionTitle:
                    firstWarehousePermission === 'warehousePallets'
                        ? 'Armazém'
                        : undefined,
                isDivider: lastWarehousePermission === 'warehousePallets',
            },
            permission: permissions.warehousePallets,
        },
        {
            name: 'warehouse/(separations)',
            options: {
                title: 'Separações',
                iconName: 'forklift',
                notifications: separationsLength,
                sectionTitle:
                    firstWarehousePermission === 'warehouseSeparations'
                        ? 'Armazém'
                        : undefined,
                isDivider: lastWarehousePermission === 'warehouseSeparations',
            },
            permission: permissions.warehouseSeparations,
        },
        {
            name: 'warehouse/(packings)',
            options: {
                title: 'Romaneios',
                iconName: 'truck-delivery',
                notifications: packingsPendingLength,
                sectionTitle:
                    firstWarehousePermission === 'warehousePackings'
                        ? 'Armazém'
                        : undefined,
                isDivider: lastWarehousePermission === 'warehousePackings',
            },
            permission: permissions.warehousePackings,
        },
        {
            name: 'warehouse/(transfers)',
            options: {
                title: 'Transferências',
                iconName: 'transfer',
                notifications: transferPalletsLength,
                sectionTitle:
                    firstWarehousePermission === 'warehouseTransfers'
                        ? 'Armazém'
                        : undefined,
                isDivider: lastWarehousePermission === 'warehouseTransfers',
            },
            permission: permissions.warehouseTransfers,
        },
        {
            name: 'warehouse/(products)',
            options: {
                title: 'Produtos',
                iconNameAwesome5: 'boxes',
                notifications: productsPendingLength,
                sectionTitle:
                    firstWarehousePermission === 'warehouseProducts'
                        ? 'Armazém'
                        : undefined,
                isDivider: lastWarehousePermission === 'warehouseProducts',
            },
            permission: permissions.warehouseProducts,
        },
        {
            name: 'depot/(containers)',
            options: {
                title: 'Containers',
                iconNameOcticons: 'container',
                notifications: containersToAddressLength,
                sectionTitle:
                    firstDepotPermission === 'depotContainers'
                        ? 'Depot'
                        : undefined,
                isDivider: lastDepotPermission === 'depotContainers',
            },
            permission: permissions.depotContainers,
        },
    ]

    return {
        sections,
        screens,
        refetchAll,
        isFetchingAll,
    }
}
