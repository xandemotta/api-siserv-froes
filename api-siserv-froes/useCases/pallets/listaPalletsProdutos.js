import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function listaPalletsProdutos(req, res) {
    const { nopallet } = req.query

    if (!nopallet) {
        return res.status(400).json({
            error: true,
            message: 'Precisa informar um NOPALLET',
        })
    }

    try {
        let ssql = ` select `
        ssql += ` tabserial.*,  `
        ssql += ` tabpro.nompro,  `
        ssql += ` tabpro.codcli,  `
        ssql += ` tabpro.fconv_qtde, `
        ssql += ` TABUN.nomun   `
        ssql += ` from tabserial `
        ssql += ` inner join TABPRO on TABPRO.NOPRO = TABSERIAL.NOPRO `
        ssql += ` inner join TABUN on TABUN.NOUN = TABPRO.NOUN `
        ssql += ` left outer join TABPALLET on TABPALLET.NOPALLET = TABSERIAL.NOPALLET `
        ssql += ` where TABSERIAL.NOPALLET = ${nopallet}   `

        // ssql += `   and tabpallet.misto = 'T' `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                res.status(500).json(err)
            } else {
                const fieldsToClean = ['nompro']
                const cleanedResult = cleanResultFields(result, fieldsToClean)
                res.status(200).json(cleanedResult)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { listaPalletsProdutos }
