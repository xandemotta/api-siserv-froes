import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function serialProdutoSeparacao(req, res) {
    const { noos, item, barpro } = req.body

    if (!noos) {
        res.status(400).json({
            error: true,
            message: 'Precisa informar um NOOS.',
        })
    }

    if (!item) {
        res.status(400).json({
            error: true,
            message: 'Precisa informar um ITEM.',
        })
    }

    if (!barpro) {
        res.status(400).json({
            error: true,
            message: 'Precisa informar um BARPRO.',
        })
    }

    try {
        let ssql = ` select first 1 `
        ssql += ` TABSERIAL.*, tabos_pro.noos, tabos_pro.item itemos, tabpro.nompro, tabos_mov_serial.pesotara, tabpro.barpro `
        ssql += `  from TABSERIAL `
        ssql += ` INNER JOIN TABPRO ON TABPRO.NOPRO = tabserial.NOPRO `
        ssql += ` inner join tabos_mov_serial on tabserial.noserial = tabos_mov_serial.noserial `
        ssql += ` inner join tabos_pro on tabos_pro.noosmov = tabos_mov_serial.noosmov `
        ssql += `                     and tabos_pro.noosmov_item = tabos_mov_serial.item `
        ssql += ` where tabpro.barpro = ${barpro} `
        ssql += `   and (tabserial.utilizado = 'F' or tabserial.utilizado is null) `
        ssql += `   and tabos_pro.noos = ${noos} `
        ssql += `   and tabos_pro.item = ${item} `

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

export { serialProdutoSeparacao }
