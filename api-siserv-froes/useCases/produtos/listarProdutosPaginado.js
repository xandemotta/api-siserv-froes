import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listarProdutosPaginado(req, res) {
    const { qtde, pag, pendentes } = req.query
    try {
        let ssql = ` SELECT  `

        if (qtde && pag) {
            ssql += ` FIRST ${qtde} SKIP ${pag * qtde} `
        } else {
            ssql += ` `
        }

        ssql += ` (select count(tabpro.NOPRO) from tabpro) AS TOTAL, `
        ssql += ` tabpro.NOPRO, `
        ssql += ` tabpro.NOMPRO, `
        ssql += ` tabpro.BARPRO, `
        ssql += ` tabpro.COBPRO, `
        ssql += ` tabpro.QTDCX, `
        ssql += ` tabpro.USUARIO, `
        ssql += ` tabpro.TIPO, `
        ssql += ` tabpro.DESCRICAO, `
        ssql += ` tabpro.NOTIPPRO, `
        ssql += ` tabpro.INATIVO, `
        ssql += ` tabpro.PREETIQ, `
        ssql += ` tabpro.CODCLI, `
        ssql += ` tabpro.ALT, `
        ssql += ` tabpro.LARG, `
        ssql += ` tabpro.PROF, `
        ssql += ` tabpro.DET, `
        ssql += ` tabpro.PERCCOB, `
        ssql += ` tabpro.CONTRSER, `
        ssql += ` tabpro.M3, `
        ssql += ` tabpro.M2, `
        ssql += ` tabpro.PALET, `
        ssql += ` tabpro.PALET_LARG, `
        ssql += ` tabpro.PALET_PROF, `
        ssql += ` tabpro.KIT, `
        ssql += ` tabpro.NOGRUPRO, `
        ssql += ` tabpro.CONTRPESO, `
        ssql += ` tabpro.NOTIPCXCOB, `
        ssql += ` tabpro.NONCM, `
        ssql += ` tabpro.NOCSTICMS, `
        ssql += ` tabpro.PESOBR, `
        ssql += ` tabpro.BARPROCX, `
        ssql += ` tabpro.FCONV_QTDE, `
        ssql += ` tabpro.FCONV_UN, `
        ssql += ` tabpro.NOUN, `
        ssql += ` tabun.nomun, `
        ssql += ` tabpro.NOEMP, `
        ssql += ` tabpro.NOCLI, `
        ssql += ` tabcli.NOMCLI, `
        ssql += ` tabpro.INFADIC, `
        ssql += ` tabpro.MVA, `
        ssql += ` tabpro.NOCSOSN, `
        ssql += ` tabpro.NOCLASSICMS, `
        ssql += ` tabpro.ST, `
        ssql += ` tabpro.NOANP, `
        ssql += ` tabpro.VLRVENDA, `
        ssql += ` tabpro.PESOLIQ, `
        ssql += ` tabpro.QTDEESTINI, `
        ssql += ` tabpro.NOCEST, `
        ssql += ` tabpro.QTDPALLET, `
        ssql += ` tabpro.QTDE, `
        ssql += ` tabpro.VIDAUTIL, `
        ssql += ` tabpro.FROTA_KM, `
        ssql += ` tabpro.FROTA_DIAS, `
        ssql += ` tabpro.METRO, `
        ssql += ` tabpro.QTDECAIXA, `
        ssql += ` tabpro.OFICINA, `
        ssql += ` tabpro.VENDA, `
        ssql += ` tabpro.WMS, `
        ssql += ` tabpro.VLRMEDIO, `
        ssql += ` tabpro.QTDESALDO, `
        ssql += ` tabpro.TOTALSALDO, `
        ssql += ` tabpro.VLRUNITMEDIO, `
        ssql += ` tabpro.MANUTVEIC, `
        ssql += ` tabpro.NOTIPMANUTPREV, `
        ssql += ` tabpro.MDOSPED `

        ssql += ` FROM tabpro `
        ssql += ` LEFT OUTER JOIN tabcli on tabcli.nocli = tabpro.nocli `
        ssql += ` LEFT OUTER JOIN tabun on tabun.noun = tabpro.noun `

        ssql += ` WHERE tabpro.NOPRO > 0 `

        pendentes == 'T'
            ? (ssql += ` AND (tabpro.BARPRO = 'SEM GTIN' or tabpro.BARPRO IS NULL) `)
            : (ssql += ` AND (tabpro.BARPRO <> 'SEM GTIN' or (tabpro.BARPRO IS NOT NULL and tabpro.BARPRO <> 'SEM GTIN')) `)

        ssql += ` ORDER BY tabpro.nopro DESC `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                const fieldsToClean = [
                    'nompro',
                    'nomcli',
                    'descricao',
                    'infadic',
                ]
                const cleaned = cleanResultFields(result, fieldsToClean)
                const newResult = {
                    offset: pag,
                    limit: qtde,
                    total: cleaned[0].total,
                    listados: cleaned.length,
                    produtos: cleaned,
                }
                res.status(200).json(newResult)
            }
        })
    } catch (error) {
        console.log(error.toString())
        res.sendStatus(500)
    }
}

export { listarProdutosPaginado }
