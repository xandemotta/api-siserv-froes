export interface ISignUpDTO {
    username: string
    name: string
    password: string
    userType: 'ADMINISTRATOR' | 'USER'
}

export interface ISignInDTO {
    username: string
    password: string
}

export interface ISignInResponse {
    accessToken: string
    refreshToken: string
    account: User
}

export interface IFleetLogin {
    placa: string
    cpfmot: string
    tipo: string
    datalogin: string
}

export interface IAccountInfoResponse {
    user: User
}

export interface User {
    id: string
    companyId: string
    username: string
    cpf: string
    name: string
    separatorId: number
    userType: string
    createdAt: string
    updatedAt: string
    company: Company
    vehicles: VehiclesItem[]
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

interface Company {
    id: string
    companyName: string
    tradeName: string
    cnpj: string
    apiUrl: string
    logoUrl: string
    createdAt: string
    updatedAt: string
}

interface VehiclesItem {
    id: string
    accountId: string
    companyId: string
    plate: string
    vehicleType: string
    createdAt: string
    updatedAt: string
}
