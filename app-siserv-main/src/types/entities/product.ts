export interface IProduct {
    total: number
    nopro: number
    nompro: string
    barpro: string
    cobpro: string
    qtdcx: number | null
    usuario: string
    tipo: string | null
    descricao: string
    notippro: string | null
    inativo: boolean | null
    preetiq: number | null
    codcli: string
    alt: number | null
    larg: number | null
    prof: number | null
    det: string | null
    perccob: number | null
    contrser: string | null
    m3: number | null
    m2: number | null
    palet: number | null
    palet_larg: number | null
    palet_prof: number | null
    kit: boolean | null
    nogrupro: string | null
    contrpeso: number | null
    notipcxcob: string | null
    noncm: string
    nocsticms: string
    pesobr: number | null
    barprocx: string | null
    fconv_qtde: number
    fconv_un: string | null
    noun: number
    nomun: string | null
    noemp: string | null
    nocli: number
    nomcli: string
    infadic: string
    mva: number | null
    nocsosn: string | null
    noclassicms: string | null
    st: string | null
    noanp: string | null
    vlrvenda: number | null
    pesoliq: number | null
    qtdeestini: number | null
    nocest: string | null
    qtdpallet: number
    qtde: number | null
    vidautil: number | null
    frota_km: number | null
    frota_dias: number | null
    metro: number | null
    qtdecaixa: number | null
    oficina: string | null
    venda: string | null
    wms: string
    vlrmedio: number | null
    qtdesaldo: number | null
    totalsaldo: number | null
    vlrunitmedio: number | null
    manutveic: string | null
    notipmanutprev: string | null
    mdosped: string
}

export interface IProductUpdate {
    nopro: number
    barpro: string
    barprocx: string
}
