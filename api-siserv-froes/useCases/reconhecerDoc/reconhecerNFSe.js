import { reconhecer } from '../../utils/reconhecer.js'

async function reconhecerNFSe(base64Image) {
    const text = await reconhecer(base64Image)
    const regexNumero = /Número e Série da NFS-e[^\d]*(\d+)/
    const regexPrestador = /PRESTADOR DE SERVIÇOS([\s\S]*?)TOMADOR DE SERVIÇOS/
    const regexTomador =
        /TOMADOR DE SERVIÇOS([\s\S]*?)DISCRIMINAÇÃO DOS SERVIÇOS/

    const regexVlrLiq = /Valor líquido da NFS-e[\s\S]*?(\d+\.\d{2})/
    const regexVlrTot = /VALOR TOTAL DOS SERVIÇOS:\s*(R\$\s*([^]*?))/

    const matchNumero = text.match(regexNumero)
    const matchPrestador = text.match(regexPrestador)
    const matchTomador = text.match(regexTomador)
    const matchVlrLiq = text.match(regexVlrLiq)
    const matchVlrTot = text.match(regexVlrTot)

    let numero
    let vlrLiq
    let vlrTot

    function extractInfo(match, role) {
        if (match) {
            let nomeFantasiaMatch
            let cpfCnpjMatch = match[0].match(/CPF\/CNPJ:\s*([\d.\/-]+)/)

            role === 'prestador'
                ? (nomeFantasiaMatch = match[0].match(
                      /Nome fantasia:\s*([^\n]+)/
                  ))
                : role === 'tomador'
                ? (nomeFantasiaMatch = match[0].match(/Nome:\s*([^\n]+)/))
                : null

            const cpfCnpj = cpfCnpjMatch ? cpfCnpjMatch[1] : null
            const nomeFantasia = nomeFantasiaMatch ? nomeFantasiaMatch[1] : null

            return { cpfCnpj, nomeFantasia }
        }

        return null
    }

    const prestador = extractInfo(matchPrestador, 'prestador')
    const tomador = extractInfo(matchTomador, 'tomador')

    try {
        numero =
            matchNumero && matchNumero[1]
                ? matchNumero[1].replace(/\s/g, '')
                : null

        vlrLiq = matchVlrLiq && matchVlrLiq[1] ? matchVlrLiq[1] : null
        vlrTot = matchVlrTot && matchVlrTot[1] ? matchVlrLiq[1] : null

        let result = {
            error: false,
            legivel: true,
            numero,
            prestador,
            tomador,
            vlrLiq,
            vlrTot,
            retorno_mm:
                'Documento reconhecido! Verifique se os dados estão de acordo.',
            text: text,
        }

        return result
    } catch (error) {
        const retorno_mm =
            'Falha ao reconhecer documento. Tente novamente com uma imagem mais nítida.'
        return { error: true, retorno_mm: retorno_mm, data: error.toString() }
    }
}

export { reconhecerNFSe }
