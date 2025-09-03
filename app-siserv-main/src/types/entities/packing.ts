export interface IPacking {
    noosmovtransp: number
    status: number
    noseparador: number
    datareg: string
    dataemissao: string
    usuario: string
    notransp: number
    nomtransp: string
    placacav: string
    placacar: string
    nomot: number
    obs: string
    m_placacav: string
    m_placacar: string
    m_motorista: string
    m_cpfmotorista: string
    datacolent: string
    concluido: string
    list_nonf: string
}

export interface IPackingUpdate {
    noosmovtransp: number
    status: number
    appwms: string
}

export interface IPackingItem {
    noosmov: number
    status: string
    noseparador: number
    data: string
    lote: string
    vol: number
    pedido: string
    numarm: string
    codcli: string
    refcli: string
    nomcli: string
    nomtransp: string
    nonf: string
    confvolume_datahora: string
    confvolume_noseparador: number
}

export interface IPackingVolume {
    id?: number | string
    code?: number | string
    noserialvolume: number
    noosmovtransp: number
    noosmov?: number
    datareg?: number
    dataalt?: number
    usuario?: string
    conf_datahora?: string
    conf_noseparador?: number
    sent?: boolean
    error?: boolean
}

export interface IPackingCheckVolume {
    noosmovtransp: number
    noosmov: number
    itens: IPackingVolume[]
    conferir: string
}

export interface IPackingConcludeCheck {
    noosmovtransp: number
    noosmov: number
    confvolume_datahora?: string
    confvolume_noseparador?: number
}
