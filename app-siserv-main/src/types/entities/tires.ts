export interface ITire {
    nopneu: number
    nopneumodelo: number
    status: string
    serie: string
    marcafogo: string
    dot: string
    dataaqui: string
    vlraquisicao: number
    nonota: number
    nocli: number
    obs: string
    placa: string
    posicaoequip: string
    noarm: number
    datarodizio: string
    kmrodizio: number
    datainclusao: string
    usuarioinc: string
    nvida: number
    notipopneu: number
    nosituacaopneu: number
    nopneumarca: number
}

export interface ITireMaintenance {
    nomanutpneu: number
    datareg: string
    nopneu: number
    placa: string
    km: number
    cpfmot: string
    app_situacao: number
}

export interface ITireMaintenanceInsert {
    placa: string
    cpfmot: string
    pneus_manut: ITireMaintenanceInsertItem[]
}

export interface ITireMaintenanceInsertItem {
    nopneu: number
    calibragem: number
    valor: number
    valor2: number
    valor3: number
    valor4: number
}

export interface ITireCalibration {
    nopneucalibragem: number
    datareg: string
    valor: number
    nopneu: number
    placa: string
    nochecklistpneu: number
    km: number
    nomanutpneu: number
}

export interface ITireGroove {
    nopneusulco: number
    datareg: string
    nopneu: number
    placa: string
    nochecklistpneu: number
    km: number
    valor: number
    valor2: number
    valor3: number
    valor4: number
    nomanutpneu: number
}
