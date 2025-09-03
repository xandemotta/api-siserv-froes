export interface IMaintenance {
    nosolicmanut: number
    datareg: string
    dataalt: string
    usuario: string
    placa: string
    descricao: string
    risco: string
    cpfmot: string
    nomot: number
    codigotransacao: string
    dataemi: string
    app_situacao: number
}

export interface IMaintenanceImage {
    nosolicmanut: number
    id: number
    imagem: string | undefined
    datareg: string
}

export interface IMaintenanceInsert {
    placa: string
    descricao: string
    cpfmot: string | undefined
    datareg: string
}

export interface IMaintenanceImageInsert {
    nosolicmanut: number
    id: number
    imagem: string | undefined
    datareg: string
}

export interface IMaintenanceWithImagesInsert {
    placa: string
    descricao: string
    risco: string
    cpfmot: string | undefined
    datareg: string
    imagens: { imagem: string }[]
}
