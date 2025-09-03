import { executeQuery } from '../../config/database.js'

export async function buscarDoc(req, res) {
    try {
        function getCTeDetails(nodoc, noemp) {
            let ssql = ` SELECT `
            ssql += ` TABCTRC.noctrc,  `
            ssql += ` TABCTRC.serie,  `
            ssql += ` TABCTRC.noemp,  `
            ssql += ` TABCTRC.chavecte,  `
            ssql += ` TABCTRC.dataemi, `
            ssql += ` (select tomadorcte.cgccli from tomadorcte(tabctrc.noctrc, tabctrc.noemp, tabctrc.serie))doccli, `
            ssql += ` tabctrc.vlrfre,  `
            ssql += ` tabctrc.vlrfre_bruto,  `
            ssql += ` tabctrc.vlrseg,  `
            ssql += ` tabctrc.vlrped,  `
            ssql += ` tabctrc.vlrout,  `
            ssql += ` tabctrc.icmsvlr,  `
            ssql += ` tabctrc.icmsali, `
            ssql += ` tabctrc.pis_aliq,  `
            ssql += ` tabctrc.pis_vlr,  `
            ssql += ` tabctrc.cofins_aliq,  `
            ssql += ` tabctrc.cofins_vlr,  `
            ssql += ` tabctrc.csll_aliq,  `
            ssql += ` tabctrc.csll_vlr, `
            ssql += ` tabctrc.irrf_aliq,  `
            ssql += ` tabctrc.irrf_vlr,  `
            ssql += ` tabctrc.nocfo `
            ssql += ` from tabctrc `
            ssql += ` where tabctrc.noctrc = ${nodoc} `
            ssql += ` and tabctrc.noemp = ${noemp} `

            return ssql
        }

        function getNFSeDetails(nocob, noemp) {
            let ssql = ` select `
            ssql += ` tabcob.nocob,  `
            ssql += ` tabcob.nonfse,  `
            ssql += ` tabcob.serie,  `
            ssql += ` tabcob.noemp,  `
            ssql += ` tabcob.dataemi, `
            ssql += ` tabcli.cgccli doccli, `
            ssql += ` tabcob.vlrliquido,  `
            ssql += ` tabcob.vlr,  `
            ssql += ` tabcob.vlriss,  `
            ssql += ` tabcob.aliqiss, `
            ssql += ` tabcob.pis_aliq,  `
            ssql += ` tabcob.pis_vlr,  `
            ssql += ` tabcob.cofins_aliq,  `
            ssql += ` tabcob.cofins_vlr,  `
            ssql += ` tabcob.csll_aliq,  `
            ssql += ` tabcob.csll_vlr, `
            ssql += ` tabcob.irrf_aliq,  `
            ssql += ` tabcob.irrf_vlr `
            ssql += ` from tabcob `
            ssql += ` inner join tabcli on tabcli.nocli = tabcob.nocli `
            ssql += ` where tabcob.nocob = ${nodoc} `
            ssql += ` and tabcob.noemp = ${noemp} `

            return ssql
        }

        let docssql

        if (tipodocfiscal == 'CTe') {
            docssql = getCTeDetails(nodoc, noemp)
        } else if (tipodocfiscal == 'NFSe') {
            docssql = getNFSeDetails(nodoc, noemp)
        } else {
            return res.status(200).json({
                error: true,
                retorno_mm: `Não foi possivel obter os campos de número dos documentos. ${JSON.stringify(
                    { nodoc, tipodocfiscal, noemp },
                    null,
                    2
                )}`,
            })
        }

        executeQuery(docssql, [], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return {
            error: true,
            error_message: error.toString(),
            retorno_mm:
                'Falha interna na API ao buscar documentos no banco de dados.',
        }
    }
}
