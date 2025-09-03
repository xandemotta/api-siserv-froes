import { reconhecer } from '../../utils/reconhecer.js'

async function reconhecerNFe(base64Image) {
    const text = await reconhecer(base64Image)
    const regexChave =
        /\b\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\s?\d{4}\b/g
    const regexNumero = /Nº 0*([1-9][0-9]*)/
    const regexSerie = /SERIE 0*([1-9][0-9]*)/
    const regexEmi = /EMITENTE DANFE\n([^\n]+)/
    const matchChave = text.match(regexChave)
    const matchNumero = text.match(regexNumero)
    const matchSerie = text.match(regexSerie)
    const matchEmi = text.match(regexEmi)

    let chave
    let numero
    let serie
    let emitente

    try {
        chave =
            matchChave && matchChave[0]
                ? matchChave[0].replace(/\s/g, '')
                : null

        numero =
            matchNumero && matchNumero[1]
                ? matchNumero[1].replace(/\s/g, '')
                : null

        serie =
            matchSerie && matchSerie[1]
                ? matchSerie[1].replace(/\s/g, '')
                : null

        emitente =
            matchEmi && matchEmi[1]
                ? matchEmi[1].replace(/^\s+|\s+$/g, '')
                : null

        if (
            (chave && numero) ||
            (chave && serie) ||
            (chave && emitente) ||
            (numero && serie) ||
            (numero && emitente) ||
            (serie && emitente)
        ) {
            let result = {
                error: false,
                legivel: true,
                chave: chave,
                numero: numero,
                serie: serie,
                emitente: emitente,
                retorno_mm:
                    'Documento reconhecido! Verifique se os dados estão de acordo.',
                text: text,
            }

            return result
        }

        let result = {
            error: true,
            legivel: false,
            chave: chave,
            numero: numero,
            serie: serie,
            emitente: emitente,
            retorno_mm:
                'Não foi possível reconhecer documento. Tente com uma imagem mais legível ou escaneada.',
            text: text,
        }

        return result
    } catch (error) {
        const retorno_mm =
            'Falha ao reconhecer documento. Tente novamente com uma imagem mais nítida.'
        return { data: error.toString(), retorno_mm: retorno_mm }
    }
}

export { reconhecerNFe }
