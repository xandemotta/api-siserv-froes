export interface ITravel {
    id?: number
    id_user?: string
    id_sync?: string
    id_company?: string
    noviagem: number
    statusviagem: string
    data: string
    nommot: string
    placacav: string
    placacar: string
    placacar2: string
    kmpercorrer: string
    peso_carga: number
    especie: string
    prod_pred: string
    vlr_mot: number
    app_situacao: number
    end_coleta: string
    end_entrega: string
    nocli_tom: number
    nomcli_tom: string
    nomcli_contr: string
    nomcid_ori: string
    ufcid_ori: string
    nomcid_dest: string
    ufcid_dest: string
    tipo_reboque: string
    tipo_reboque2: string
    dataagend: string
    horaagend: string
    datacoleta: string
    horacoleta: string
    nfaemp?: string
    list_ctrc?: string
    route?: string
    emails?: any[]
    etapas_nomes?: any
    etapas?: ITravelStep[]
    controle_cntr?: string
    local_agend?: string
    local_vazio?: string
    datavazio?: string
    datacoletavazio?: string
    datademurge?: string
    cancelar?: string
}

export interface ITravelStep {
    id_company: string
    noviagem: number
    nomovtra: number
    nominuta: number
    nocontainner: string
    notipfre: number
    item: number
    sequencia: number
    noetapa: number
    app_situacao: number
    nometapa: string
    nomcli_tom: string
    destino: string | null
    endereco: string | null
    cep: string | null
    longitude: string | null
    latitude: string | null
    processocliente: string | null
    docfiscal: string | null
    datareg: string
    dataagend: string
    datacoleta: string
    horacoleta: string
    horaagend: string
    cancelar: string
    cancelar_motivo: string
    cancelar_data: string
    reentrega: string
    reentrega_motivo: string
    reentrega_data: string
    padraocoleta: string
    padraoentrega: string
    padraoestufagem: string
    padraoretorno: string
    lista_nf: string
    lista_cte: string
    lista_mdfe: string
}

export interface ITravelStepResp {
    noviagem: number
    id_company?: string
    itemetapa: number
    item: number
    tipo: number
    data: string
    km: number
    concluido: string
}

export interface ITravelReceipt {
    noviagem: number
    id: number | null
    itemetapa: number | null
    recebedor: string | null
    imagem: string | null
    compr_entrega: string | null
}

export interface ITravelStepOccurrence {
    noviagem: number
    id?: number
    id_ocorrencia?: number
    id_user?: string
    itemetapa: number
    data: string
    latitude: string
    longitude: string
    descricao?: string
}
