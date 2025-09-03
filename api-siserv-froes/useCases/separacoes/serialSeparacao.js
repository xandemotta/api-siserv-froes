import { executeQuery } from '../../config/database.js'
import { cleanResultFields } from '../../utils/formatText.js'

async function serialSeparacao(req, res) {
    const { noserial } = req.body

    if (!noserial) {
        res.status(400).json({
            error: true,
            message: 'Precisa informar um NOSERIAL.',
        })
    }

    try {
        let ssql = ` select first 1 `
        ssql += ` TABSERIAL.*, tabos_pro.noos, tabos_pro.item itemos, tabpro.nompro, tabos_mov_serial.pesotara `
        ssql += `  from TABSERIAL `
        ssql += ` INNER JOIN TABPRO ON TABPRO.NOPRO = tabserial.NOPRO `
        ssql += ` inner join tabos_mov_serial on tabserial.noserial = tabos_mov_serial.noserial `
        ssql += ` inner join tabos_pro on tabos_pro.noosmov = tabos_mov_serial.noosmov `
        ssql += `                     and tabos_pro.noosmov_item = tabos_mov_serial.item`
        ssql += ` where (((TABSERIAL.NOSERIAL_MASTER = '${noserial}') and (TABSERIAL.NOSERIAL <> '${noserial}')) OR (TABSERIAL.NOSERIAL = '${noserial}')) `
        ssql += ` and (((TABSERIAL.NOSERIAL_MASTER = '${noserial}') and (TABSERIAL.NOSERIAL <> TABSERIAL.NOSERIAL_MASTER)) `
        ssql += `      OR ((TABSERIAL.NOSERIAL = '${noserial}') and (TABSERIAL.NOSERIAL <> TABSERIAL.NOSERIAL_MASTER))) `
        ssql += `    and (tabserial.utilizado = 'F' or tabserial.utilizado is null) `
        ssql += ` and TABSERIAL.STATUS = 'E' `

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

export { serialSeparacao }
