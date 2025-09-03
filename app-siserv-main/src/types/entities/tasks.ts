export interface ITask {
    noosmov: number
    data: string
    appwms: string | null
    datainiciotarefa: string
    dataterminotarefa: string
    datachegadaveiculo: string
    datasaidaveiculo: string
    vol: string
    nomcli: string
    nomopos: string
    tipo: string
    refcli: string | null
    pedido: string | null
    nonf: string
    noos: number
    nomstatus: string
    bloqueado: string
    statusseparacao: string
    separar: string
    nonot: string | null
}

export interface ITaskItem {
    noosmov: number
    nopro: number
    item: number
    qtde: number
    qtdecoletado: number
    status: string
    noarm: number
    vlrunit: number
    noos: number
    pesocx: number
    pesoliq: number
    kg_ent: number
    kg_entliq: number
    usuario: string
    lote: string
    datavalidade: Date
    vlrunitnf: number
    qtdecoletar: number
    qtdeseparado: number
    metros: number
    fatorconv: number
    ipi_aliq: number
    icms_aliq: number
    palletunico: string
    nopallet: number
    datafabricacao: Date
    totalmetros: number
    linha: string
    bloco: string
    nivel: string
    apto: string
    pallet_misto: string
}

export interface ITaskSave {
    noosmov: number
    datainiciotarefa: string
    dataterminotarefa: string
    datachegadaveiculo: string
    datasaidaveiculo: string
}

export interface ITaskChecklistImage {
    item?: number
    noosmov: number
    nochecklistwms: number
    link: string
}

export interface ITaskChecklistItem {
    nochecklistwms: number
    nomchecklistwms: string
    sequencia: number
}
