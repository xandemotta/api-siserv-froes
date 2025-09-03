export interface IAddress {
    noarm: number
    linha: string
    bloco: string
    nivel: string
    apto: string
}

export interface IWarehouse {
    avar?: string
    avisar_end_ocup?: string
    bloq_end_ocup?: string
    inativo?: string
    noarm: number
    noemp?: number
    nomarm: string
    padrao?: string
    usuario?: string
}
