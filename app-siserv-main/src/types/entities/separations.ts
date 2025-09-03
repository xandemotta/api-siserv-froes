export interface ISeparation {
    nosepara: number
    datareg: string
    concluido: string
    noseparador: number
    nomseparador: string | null
    noosmov: number
    refcli: string
    nomtransp: string
    list_nonf: string
}

export interface ISeparationMovItem {
    qtdeseparado: number | string
    qtdesolic?: number
    nosepara: number
    itemnoosmov: number
    noosmov: number
    nopro: number
    gen_noseparamov: number
}

export interface IGetSeparationMovItemSerial {
    id?: number
    code?: string | number
    nosepara?: number
    noosmov?: number
    itemnoosmov?: number
    qtde?: number
    noos: number
    item: number
    nopro: number
    noserial?: string
    nompro?: string
    sent?: boolean
    error?: boolean
}

export interface ISeparationMovItemSerial extends IGetSeparationMovItemSerial {
    nopro: number
    noserial: string
    noarm: number
    gon: string | null
    bloco: string
    linha: string
    nivel: string
    apto: string
    noserial_master: string
    status: string
    pesobr: number
    pesoliq: number
    noosmov: number
    itemosmov: number
    lote: string
    datavalidade: string | null
    metros: number
    barpro: string
    largura: number
    nopallet: string | null
    utilizado: string
    unitizador: string
    noos: number
    itemos: number
    nompro: string
    pesotara: number | null
}

export interface ISeparationMov {
    nosepara: number
    gen_noseparamov: number
    noosmov: number
    noos: number
    itemwms: number
    itemnoosmov: number
    nopro: number
    codcli: string
    refcli: string
    descricao: string
    numarm: string
    pedido: string
    nompro: string
    noarm: number
    nomarm: string
    qtdesolic: number
    nomun: string
    bloco: string
    linha: string
    nivel: string
    apto: string
    qtdeseparado: number
    nopallet: string | null
    obrig_leitor: string
    obrig_lerendereco_sep: string
    nomtransp: string
    nonf: string | number
    status: string
    barpro: string
    barprocx: string
    nocli: number
    nomcli: string
}
